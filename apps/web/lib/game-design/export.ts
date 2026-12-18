/** Spreadsheet and CSV versions of the game design vocabulary. */
import writeExcelFile from "write-excel-file/node";

import { BRIEF_FORMULA, GLOSSARY, PHRASES, REFERENCES, UPDATED, type Phrase } from "./vocabulary";

const INK = "#16130F";
const EMBER = "#B5341C";
const BONE = "#F5EFE3";
const INPUT = "#FFF4C2";
const RULE = "#D8D0C2";

const PAGE_URL = "https://shipshit.games/game-design";

const PHRASE_COLUMNS: readonly { title: string; width: number; value: (phrase: Phrase) => string }[] = [
  { title: "Area", width: 10, value: (p) => p.area },
  { title: "What people say", width: 26, value: (p) => p.vague },
  { title: "What it usually means", width: 34, value: (p) => p.means },
  { title: "Say this instead", width: 52, value: (p) => p.say },
  { title: "Question to settle it", width: 34, value: (p) => p.ask },
  { title: "Game design terms", width: 34, value: (p) => p.terms.join(", ") },
  { title: "It's right when", width: 42, value: (p) => p.check },
  { title: "Reference game", width: 20, value: (p) => p.reference ?? "" },
];

const BRIEF_FIELDS: readonly [field: string, help: string, example: string][] = [
  ["Game", "Which game is it for?", "Sample runner"],
  ["Moment", "The exact second you are talking about.", "The courier lands after a long jump"],
  ["Now", "What happens today.", "He touches down with no sound and keeps running"],
  ["Feeling", "How it should feel.", "Heavy, but still fast"],
  ["Like", "A game that does it well, and the part to copy.", "Titanfall 2: how movement keeps its speed"],
  ["Say this", "The sentence for the agent. Start from the Phrasebook sheet.", "Give the landing weight: a knee bend, dust, a thud, and no loss of speed."],
  ["Terms", "Words from the Terms sheet.", "squash and stretch, impact effect, haptics"],
  ["It's right when", "Something anyone can see pass or fail.", "With the sound off, a tester can tell a long jump from a short one"],
  ["Leave alone", "What must not change.", "Jump height and run speed"],
];

function header(title: string) {
  return {
    value: title,
    fontWeight: "bold" as const,
    textColor: BONE,
    backgroundColor: INK,
    alignVertical: "center" as const,
    height: 26,
  };
}

function cell(value: string, bold = false) {
  return {
    value,
    wrap: true,
    alignVertical: "top" as const,
    bottomBorderStyle: "thin" as const,
    bottomBorderColor: RULE,
    ...(bold ? { fontWeight: "bold" as const } : {}),
  };
}

/** Excel does not grow wrapped rows on its own, so size them from the text. */
function rowHeight(values: readonly string[], widths: readonly number[]): number {
  const lines = values.map((value, i) => Math.ceil((value.length * 1.15) / (widths[i] ?? 10)));
  return Math.max(1, ...lines) * 14 + 6;
}

/** A header row, wrapped body rows and filter buttons over the whole range. */
function table(titles: readonly string[], widths: readonly number[], rows: readonly string[][], boldColumn: number) {
  return {
    autoFilter: {
      from: { row: 1, column: 1 },
      to: { row: rows.length + 1, column: titles.length },
    },
    data: [
      titles.map(header),
      ...rows.map((row) => {
        const height = rowHeight(row, widths);
        return row.map((value, i) => ({ ...cell(value, i === boldColumn), height }));
      }),
    ],
    columns: widths.map((width) => ({ width })),
    stickyRowsCount: 1,
    showGridLines: false,
    orientation: "landscape" as const,
  };
}

export async function buildWorkbook(): Promise<Buffer> {
  const intro: [string, string][] = [
    ["What this is", "Plain sentences for asking for better games, with the proper game design terms and a check for each."],
    ["Phrasebook", "Find what you would normally say, then use the sentence beside it. Filter by area."],
    ["Terms", "Every term in one plain sentence."],
    ["References", "Games to look at, and the one thing to look at in each."],
    ["Brief", "Fill in the yellow cells, then give the column to an agent or a teammate."],
    ["The sentence", BRIEF_FORMULA],
    ["Latest version", PAGE_URL],
    ["Updated", UPDATED],
  ];

  return writeExcelFile(
    [
      {
        sheet: "Start here",
        data: [
          [{ value: "Game design vocabulary", fontWeight: "bold", fontSize: 20, textColor: EMBER, height: 34 }],
          [{ value: "Ship Shit Games", textColor: "#6B6255", height: 22 }],
          ...intro.map(([label, text]) => {
            const height = rowHeight([label, text], [20, 90]);
            return [
              { ...cell(label, true), height },
              { ...cell(text), height },
            ];
          }),
        ],
        columns: [{ width: 20 }, { width: 90 }],
        showGridLines: false,
        orientation: "landscape",
      },
      {
        sheet: "Phrasebook",
        ...table(
          PHRASE_COLUMNS.map((column) => column.title),
          PHRASE_COLUMNS.map((column) => column.width),
          PHRASES.map((phrase) => PHRASE_COLUMNS.map((column) => column.value(phrase))),
          3
        ),
      },
      {
        sheet: "Terms",
        ...table(
          ["Term", "Area", "Plain meaning"],
          [30, 12, 84],
          GLOSSARY.map((entry) => [entry.term, entry.area, entry.meaning]),
          0
        ),
      },
      {
        sheet: "References",
        ...table(
          ["Game", "Look at", "Official store page"],
          [24, 40, 56],
          Object.entries(REFERENCES).map(([name, { lookAt, url }]) => [name, lookAt, url]),
          0
        ),
      },
      {
        sheet: "Brief",
        data: [
          ["Field", "What to write", "Your brief (fill in)", "Example"].map(header),
          ...BRIEF_FIELDS.map(([field, help, example]) => [
            { ...cell(field, true), height: 48 },
            { ...cell(help), height: 48 },
            { ...cell(""), backgroundColor: INPUT, height: 48 },
            { ...cell(example), textColor: "#6B6255", height: 48 },
          ]),
        ],
        columns: [{ width: 18 }, { width: 36 }, { width: 56 }, { width: 46 }],
        stickyRowsCount: 1,
        showGridLines: false,
        orientation: "landscape",
      },
    ],
    { fontFamily: "Arial", fontSize: 11 }
  ).toBuffer();
}

function csvField(value: string): string {
  return /[",\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}

/** The phrasebook sheet as CSV. The byte order mark keeps Excel on UTF-8. */
export function buildCsv(): string {
  const rows = [
    PHRASE_COLUMNS.map((column) => column.title),
    ...PHRASES.map((phrase) => PHRASE_COLUMNS.map((column) => column.value(phrase))),
  ];
  return `\uFEFF${rows.map((row) => row.map(csvField).join(",")).join("\r\n")}\r\n`;
}
