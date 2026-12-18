export interface Chapter<S> {
  framePrompt?(state: S): string | undefined;
  start(): { state: S; lines: string[] };
  choices(state: S): Record<string, string>;
  requiresConfirmation?(state: S, action: string): boolean;
  interpret(text: string, state: S): string | undefined;
  resolve(state: S, action: string): { state: S; lines: string[] };
  view(state: S): { ending?: string; [key: string]: unknown };
}

export interface Session<S> {
  state: S;
  turns: { text: string; action: string; lines: string[] }[];
}

export function start<S>(chapter: Chapter<S>): Session<S> {
  const { state, lines } = chapter.start();
  return { state, turns: [{ text: "", action: "", lines }] };
}

export function project<S>(chapter: Chapter<S>, session: Session<S>) {
  return {
    ...chapter.view(session.state),
    choices: Object.values(chapter.choices(session.state)),
    revision: session.turns.length,
    messages: session.turns.map(({ text, lines }) => ({ text, lines })),
  };
}

export type Classifier = (text: string, choices: string[]) => Promise<string | undefined>;

export async function play<S>(chapter: Chapter<S>, session: Session<S>, input: string, classify?: Classifier) {
  const text = input.trim();
  if (!text || text.length > 500 || chapter.view(session.state).ending) throw new Error("Invalid turn");
  const state = structuredClone(session.state);
  const choices = chapter.choices(state);
  const actions = Object.keys(choices);
  const exact = actions.find((key) => choices[key] === text);
  let action = exact;
  if (!action && classify) {
    try {
      const match = await classify(text, Object.values(choices));
      action = actions.find((key) => choices[key] === match);
    } catch {
      // An unavailable provider must not block authored play.
    }
  }
  action ??= chapter.interpret(text, state);
  const confirmed = action && !exact && chapter.requiresConfirmation?.(state, action);
  const result = confirmed
    ? { state, lines: ["Please confirm your decision using the controls below."] }
    : action && Object.hasOwn(choices, action)
      ? chapter.resolve(state, action)
      : { state, lines: ["I’m not sure what you mean. What should I do?"] };
  return {
    state: result.state,
    turns: [...session.turns, { text, action: confirmed ? "" : (action ?? ""), lines: result.lines }],
  };
}

// An opt-in chat completions endpoint sees only the message and public options.
export function classifier(endpoint: string, model: string, key?: string): Classifier {
  return async (text, choices) => {
    const response = await fetch(endpoint, {
      method: "POST",
      signal: AbortSignal.timeout(4500),
      headers: { "Content-Type": "application/json", ...(key && { Authorization: `Bearer ${key}` }) },
      body: JSON.stringify({
        model,
        temperature: 0,
        messages: [
          {
            role: "system",
            content: `Return only the zero-based index of the option matching the user's intent, or -1 if unclear. Options: ${JSON.stringify(choices)}`,
          },
          { role: "user", content: text },
        ],
      }),
    });
    if (!response.ok) return;
    const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    const number = data.choices?.[0]?.message?.content?.trim();
    return number && /^\d+$/.test(number) ? choices[Number(number)] : undefined;
  };
}
