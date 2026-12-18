/**
 * Game design vocabulary: the single source for the /game-design page and its
 * .xlsx and .csv downloads. Edit here and bump UPDATED; nothing else to sync.
 */

export const UPDATED = "2026-12-18";

export const BRIEF_FORMULA =
  "In [game], when [moment], I want to feel [feeling], like [game I know]. It's right when I can see [result].";

export const AREAS = ["Look", "Feel", "Play", "Puzzle", "Sound"] as const;
export type Area = (typeof AREAS)[number];

/** Games cited as references. Links go to the official store page. */
export const REFERENCES = {
  "Void Bastards": {
    lookAt: "Flat ink, big impact",
    url: "https://store.steampowered.com/app/857980",
  },
  "Borderlands 3": {
    lookAt: "Inked detail and boss scale",
    url: "https://store.steampowered.com/app/397540",
  },
  "DOOM Eternal": {
    lookAt: "Enemies that stand out from the room",
    url: "https://store.steampowered.com/app/782330",
  },
  "Deep Rock Galactic": {
    lookAt: "Cold room, hot action",
    url: "https://store.steampowered.com/app/548430",
  },
  "Titanfall 2": {
    lookAt: "Haze and depth",
    url: "https://store.steampowered.com/app/1237970",
  },
  "Hades II": {
    lookAt: "Attack warnings on the floor",
    url: "https://store.steampowered.com/app/1145350",
  },
  "Vampire Survivors": {
    lookAt: "Weak to unstoppable in one run",
    url: "https://store.steampowered.com/app/1794680",
  },
  "Candy Crush Saga": {
    lookAt: "Celebration that fills the board",
    url: "https://apps.apple.com/us/app/id553834731",
  },
  "Royal Match": {
    lookAt: "Calm, polished board",
    url: "https://apps.apple.com/us/app/id1482155847",
  },
  "Block Blast": {
    lookAt: "Relaxed play with no clock",
    url: "https://apps.apple.com/us/app/id1617391485",
  },
  "Bus Out": {
    lookAt: "Dense planning puzzle",
    url: "https://apps.apple.com/us/app/id6736378756",
  },
  "Bus Jam": {
    lookAt: "Visible danger when space runs out",
    url: "https://apps.apple.com/us/app/id6450176534",
  },
} as const satisfies Record<string, { lookAt: string; url: string }>;
export type ReferenceGame = keyof typeof REFERENCES;

/** Plain-word meaning of every term used in PHRASES. */
export const TERMS = {
  "cel shading": "Light drawn in two or three flat steps, like a comic, not a smooth fade.",
  "value grouping": "Keeping big areas to a few brightness levels so shapes read fast.",
  "texture noise": "Small surface detail that competes with the things that matter.",
  readability: "How fast a player understands what is on screen.",
  silhouette: "The outline of a shape filled in solid black.",
  "value contrast": "The brightness gap between a subject and what is behind it.",
  "rim light": "A thin bright edge that separates a subject from the background.",
  "key light": "The main light. It decides where shadows fall.",
  "fill light": "A softer light that stops shadows from going fully black.",
  "warm-cool contrast": "Orange light against blue light, so one draws the eye.",
  "focal point": "The spot the eye should land on first.",
  palette: "The fixed set of colors a game or level is allowed to use.",
  "accent color": "One strong color reserved for one meaning.",
  "saturation hierarchy": "Strong color for what matters, dull color for the rest.",
  "atmospheric perspective": "Distant things get paler and hazier.",
  parallax: "Near layers move faster than far layers when the camera moves.",
  "depth layers": "Clear near, middle and far zones in one frame.",
  "isometric view": "A fixed, angled view from above that shows the top and sides of objects.",
  "camera tilt": "How far the camera leans from straight down toward the horizon.",
  "orthographic camera": "A camera with no perspective: objects stay the same size at any distance.",
  "art direction": "The rules that make every asset look like one game.",
  "style consistency": "No asset looks like it came from another game.",
  "shape language": "Using shapes for meaning, such as round for friendly and spiky for danger.",
  "physically based rendering": "Materials that react to light the way real ones do.",
  "global illumination": "Light that bounces off surfaces and tints what is nearby.",
  stylization: "Simplifying or exaggerating reality on purpose.",
  "hit-stop": "A freeze of a few frames when a hit lands.",
  recoil: "The kick of a weapon after it fires.",
  knockback: "The target is pushed away by the hit.",
  "impact effect": "The flash, sparks or debris where a hit lands.",
  "screen shake": "A short camera shake that sells force.",
  haptics: "Phone or controller vibration tied to an event.",
  juice: "All the extra reaction that makes an action feel good.",
  anticipation: "A small move before the big one, so the eye is ready.",
  overshoot: "Going slightly past the end point, then settling back.",
  "squash and stretch": "Objects deform as they move, which gives them weight.",
  "escalating pitch": "Each repeat of a sound plays a little higher.",
  "input latency": "The delay between a tap and the first visible reaction.",
  "animation cancel": "Letting a new action cut the current animation short.",
  "input buffering": "Remembering an early tap and using it as soon as possible.",
  easing: "Speeding up or slowing down a movement instead of keeping it constant.",
  acceleration: "How fast something reaches full speed.",
  friction: "How fast something stops.",
  "gravity scale": "How strongly a character is pulled down.",
  "coyote time": "A moment after leaving a ledge when a jump still works.",
  "thumb zone": "The part of the screen a thumb reaches comfortably.",
  "touch target": "The area that accepts a tap. It can be larger than the art.",
  "aim assist": "Quiet help that pulls aim toward a target.",
  "dead zone": "Small movements the controls ignore.",
  "field of view": "How wide the camera sees.",
  "follow damping": "How softly the camera catches up with the player.",
  framing: "What the camera keeps in the picture, and where.",
  "look-ahead": "The camera shifts toward where the player is going.",
  telegraph: "A clear warning before an attack or a danger.",
  "wind-up": "The pose an enemy takes before striking.",
  "dodge window": "The time a player has to get out of the way.",
  "failure feedback": "Showing why the player lost.",
  "difficulty curve": "How challenge changes from level to level.",
  pacing: "The rhythm of busy and quiet moments.",
  sawtooth: "Difficulty that climbs, drops for a rest, then climbs higher.",
  "rescue mechanic": "A tool that gets a stuck player moving again.",
  "core loop": "The few actions a player repeats all game.",
  "meaningful choice": "A decision with a real difference in outcome.",
  escalation: "Stakes, speed or numbers that keep rising.",
  "power curve": "How the player's strength grows over time.",
  onboarding: "How a new player learns the game.",
  affordance: "A look that shows what an object does.",
  "guided first move": "The first action is made obvious, and it works.",
  "progressive disclosure": "Showing each feature only when it is needed.",
  scale: "How big something feels next to the player.",
  phases: "Parts of a fight with different rules.",
  "attack pattern": "A sequence of attacks the player can learn.",
  "mechanic variety": "New rules, not more copies of the same thing.",
  "combination depth": "How many useful ways mechanics work together.",
  payoff: "The reward moment that earlier moves built up to.",
  cascade: "One success that triggers the next.",
  "win sequence": "The short show between the last move and the results.",
  "celebration skip": "One tap ends the show.",
  "near-miss": "A loss that was visibly close to a win.",
  "fail state": "The exact condition that ends the attempt.",
  undo: "Taking back the last move.",
  "free retry": "Trying again with no cost and no wait.",
  "read size": "The smallest size at which a character is still recognizable.",
  "idle animation": "What a character does while nothing happens.",
  reaction: "A character visibly responds to the player.",
  "hero moment": "A few seconds when one character owns the screen.",
  hook: "The one idea that makes someone want to try the game.",
  "signature element": "Something a player would only see in this game.",
  "first-frame read": "What a stranger understands from one screenshot.",
  "session length": "How long one sitting lasts.",
  "level arc": "How a level starts, builds and ends.",
  collection: "Things a player gathers and keeps.",
  "win streak": "Consecutive wins that are counted and shown.",
  "event coverage": "Every important event has its own sound.",
  ambience: "The quiet background sound of a place.",
  "music bed": "Low, steady music under the action.",
  variation: "Several versions of one sound, so it does not grate.",
  "voice limiting": "A cap on how many copies of a sound play at once.",
  ducking: "Lowering one sound so another is heard.",
  mix: "The balance of volume between all sounds.",
  "dynamic layers": "Music parts that join or leave with the action.",
  "build-up": "Rising tension before a peak.",
  drop: "The moment the tension releases.",
  "silence before impact": "A short gap that makes the next sound feel bigger.",
} as const satisfies Record<string, string>;
export type Term = keyof typeof TERMS;

export interface Phrase {
  id: string;
  area: Area;
  /** The vague version people start with. */
  vague: string;
  /** What it usually turns out to mean. */
  means: string;
  /** The sentence to give an agent or a teammate instead. */
  say: string;
  /** The question that settles what is meant. */
  ask: string;
  terms: readonly Term[];
  /** Something anyone can watch pass or fail. */
  check: string;
  reference?: ReferenceGame;
}

export const PHRASES: readonly Phrase[] = [
  {
    id: "messy",
    area: "Look",
    vague: "It looks messy",
    means: "Too much surface detail.",
    say: "Clean comic ink: thick black outlines, two or three flat tones per surface, no texture noise.",
    ask: "Flat ink or detailed surfaces?",
    terms: ["cel shading", "value grouping", "texture noise"],
    check: "At phone size, the main subject is found in under a second.",
    reference: "Void Bastards",
  },
  {
    id: "cant-see",
    area: "Look",
    vague: "I can't see anything",
    means: "The subject and the background are equally bright.",
    say: "Enemies must pop: keep the background dark and quiet, and give them one glowing color nothing else uses.",
    ask: "What must I notice first in this frame?",
    terms: ["readability", "silhouette", "value contrast", "rim light"],
    check: "The subject still stands out in a black-and-white screenshot.",
    reference: "DOOM Eternal",
  },
  {
    id: "lighting",
    area: "Look",
    vague: "The lighting is bad",
    means: "Nothing leads the eye, or everything is one color.",
    say: "Cold dark room, hot bright action. The light shows me where to look first.",
    ask: "Cold room with hot action, or even light everywhere?",
    terms: ["key light", "fill light", "warm-cool contrast", "focal point"],
    check: "Testers look at the intended spot first.",
    reference: "Deep Rock Galactic",
  },
  {
    id: "dull",
    area: "Look",
    vague: "It looks dull",
    means: "There is no accent color, or every color is loud.",
    say: "Mute the whole scene and keep one loud color for the thing I should touch or fear.",
    ask: "One loud color, or many?",
    terms: ["palette", "accent color", "saturation hierarchy"],
    check: "The accent color appears only on the objects it was given to.",
  },
  {
    id: "flat",
    area: "Look",
    vague: "It feels like a small box",
    means: "Near and far look the same.",
    say: "Three layers: dark things close, the fight in the middle, pale haze far away.",
    ask: "What is close, what is in the middle and what is far?",
    terms: ["atmospheric perspective", "parallax", "depth layers"],
    check: "Three layers can be pointed out in one frame.",
    reference: "Titanfall 2",
  },
  {
    id: "isometric",
    area: "Look",
    vague: "Make it 3D, like isometric",
    means: "The camera looks straight down, so objects have no visible sides.",
    say: "Lean the camera over so I see the roof and the side of every object, on a plain, quiet ground.",
    ask: "How much of each object's side should show, and what may it hide behind it?",
    terms: ["isometric view", "camera tilt", "orthographic camera", "silhouette"],
    check: "Every object shows its top and one side, and none hides something I need to tap.",
    reference: "Bus Jam",
  },
  {
    id: "cheap",
    area: "Look",
    vague: "It looks cheap",
    means: "Mixed styles, default buttons or placeholder shapes.",
    say: "Make the game match its key art: same outlines, same colors, same shapes, including the buttons.",
    ask: "Which single asset looks like the game you want?",
    terms: ["art direction", "style consistency", "shape language"],
    check: "Key art and a gameplay screenshot look like one product.",
    reference: "Royal Match",
  },
  {
    id: "realistic",
    area: "Look",
    vague: "Make it realistic",
    means: "Often it means more polished, not more real.",
    say: "Keep the style, but make materials and light believable: metal shines, cloth does not, shadows touch the ground.",
    ask: "Realistic, or stylized with more polish?",
    terms: ["physically based rendering", "global illumination", "stylization"],
    check: "It matches the reference frame that was chosen.",
  },
  {
    id: "weak-hits",
    area: "Feel",
    vague: "Hits feel weak",
    means: "Nothing reacts to the hit.",
    say: "Every hit needs a flash, a kick, a sound and a tiny freeze. A kill must feel bigger than a hit.",
    ask: "Which event must feel the biggest?",
    terms: ["hit-stop", "recoil", "knockback", "impact effect", "screen shake", "haptics"],
    check: "With the sound off, a tester can tell a kill from a hit.",
    reference: "Void Bastards",
  },
  {
    id: "not-satisfying",
    area: "Feel",
    vague: "It's not satisfying",
    means: "The reward is small, late or silent.",
    say: "Make each success in a row bigger and higher-pitched than the last, and start the reaction on the tap.",
    ask: "Party, cosy or crisp?",
    terms: ["juice", "anticipation", "overshoot", "squash and stretch", "escalating pitch"],
    check: "The third success in a row is clearly bigger than the first, on mute and with eyes closed.",
    reference: "Candy Crush Saga",
  },
  {
    id: "slow",
    area: "Feel",
    vague: "It feels slow",
    means: "The tap reacts late, or animations block the next move.",
    say: "React on the frame I tap, and let my next move interrupt the animation.",
    ask: "Is it the tap, or the wait after it?",
    terms: ["input latency", "animation cancel", "input buffering", "easing"],
    check: "Something visible changes within 100 ms of the tap.",
  },
  {
    id: "floaty",
    area: "Feel",
    vague: "It's floaty",
    means: "Gravity is weak, or stopping takes too long.",
    say: "Give the character weight: quick start, quick stop, and fall faster than you rise.",
    ask: "Heavy or light?",
    terms: ["acceleration", "friction", "gravity scale", "coyote time"],
    check: "The stopping distance matches the number in the brief.",
  },
  {
    id: "controls",
    area: "Feel",
    vague: "The controls are annoying",
    means: "Buttons are hard to reach, too small or under a thumb.",
    say: "Everything I use often must work with one thumb, and my hand must never cover the action.",
    ask: "One thumb or two?",
    terms: ["thumb zone", "touch target", "aim assist", "dead zone"],
    check: "Every main action works in the intended grip, with targets of at least 44 pt on iPhone.",
  },
  {
    id: "camera",
    area: "Feel",
    vague: "The camera is bad",
    means: "It is too close, too far, or it moves on its own.",
    say: "Keep me and the next threat in the picture, and never move the camera faster than I can follow.",
    ask: "Wide and calm, or close and tense?",
    terms: ["field of view", "follow damping", "framing", "look-ahead"],
    check: "The next threat is visible before it can act.",
  },
  {
    id: "unfair",
    area: "Play",
    vague: "It's unfair",
    means: "There was no warning, or the cause was unclear.",
    say: "Every attack warns me first with a pose, a marker and a sound, and gives me time to move.",
    ask: "What killed you last time?",
    terms: ["telegraph", "wind-up", "dodge window", "failure feedback"],
    check: "After losing, a tester can say why.",
    reference: "Hades II",
  },
  {
    id: "difficulty",
    area: "Play",
    vague: "It's too hard, or too easy",
    means: "One level spikes, or the whole curve is off.",
    say: "Mostly relaxed, with a hard level about every fifth one and an easy one right after it.",
    ask: "Relaxed, brainy or tense?",
    terms: ["difficulty curve", "pacing", "sawtooth", "rescue mechanic"],
    check: "The first-try win rate of each level is in the agreed range.",
    reference: "Block Blast",
  },
  {
    id: "boring",
    area: "Play",
    vague: "It's boring",
    means: "No decisions, no growth or no surprise.",
    say: "Start easy and end in chaos. Every minute I get one choice that visibly changes how I play.",
    ask: "In which minute did it get boring?",
    terms: ["core loop", "meaningful choice", "escalation", "power curve"],
    check: "A new choice or event arrives within the number of seconds set in the brief.",
    reference: "Vampire Survivors",
  },
  {
    id: "lost",
    area: "Play",
    vague: "I don't know what to do",
    means: "The goal is hidden, or too much appears at once.",
    say: "Teach me by letting me do it: one obvious first move, no wall of text, one new idea at a time.",
    ask: "Learn by doing, or a short prompt?",
    terms: ["onboarding", "affordance", "guided first move", "progressive disclosure"],
    check: "A new player makes the first correct move without help.",
  },
  {
    id: "boss",
    area: "Play",
    vague: "The boss is boring",
    means: "It has no presence, or only one pattern.",
    say: "Low camera, huge shape, heavy slow steps. I should recognize it from its shadow alone.",
    ask: "Huge and slow, or fast and wild?",
    terms: ["scale", "anticipation", "phases", "attack pattern"],
    check: "Each phase is recognizable in a silent clip.",
    reference: "Borderlands 3",
  },
  {
    id: "more-stuff",
    area: "Play",
    vague: "Add more stuff",
    means: "More variety, not more objects.",
    say: "Add one new rule that changes what I do, and make it combine with what is already there.",
    ask: "New rules, or more things?",
    terms: ["mechanic variety", "combination depth"],
    check: "The new item changes a decision.",
    reference: "Vampire Survivors",
  },
  {
    id: "weak-win",
    area: "Puzzle",
    vague: "Winning is meh",
    means: "There is no peak at the end.",
    say: "My last move sets off a chain across the whole board, then the win screen. One tap skips it.",
    ask: "Which should be bigger: the last move or the win screen?",
    terms: ["payoff", "cascade", "win sequence", "celebration skip"],
    check: "The last move starts the celebration, and one tap skips it.",
    reference: "Candy Crush Saga",
  },
  {
    id: "annoying-loss",
    area: "Puzzle",
    vague: "Losing is annoying",
    means: "It is sudden, or it feels like a sales pitch.",
    say: "Show me the danger filling up before I lose, show what went wrong, and let me retry at once for free.",
    ask: "Warning or surprise?",
    terms: ["near-miss", "fail state", "undo", "free retry"],
    check: "The danger shows at least one move before the loss.",
    reference: "Bus Jam",
  },
  {
    id: "no-charm",
    area: "Puzzle",
    vague: "The characters have no charm",
    means: "They are too small, too many, or they never react.",
    say: "Fewer, bigger characters with faces I can read, and they react when I do something good.",
    ask: "A few big ones, or a crowd?",
    terms: ["read size", "idle animation", "reaction", "hero moment"],
    check: "Kind and mood are readable on a phone at arm's length.",
  },
  {
    id: "generic",
    area: "Puzzle",
    vague: "It looks like every other one",
    means: "Nothing in it belongs only to this game.",
    say: "Put one thing on the first screen that no rival has, and make it the biggest thing there.",
    ask: "Beside the closest rival, what is ours?",
    terms: ["hook", "signature element", "first-frame read"],
    check: "A stranger can say what is unique from one screenshot.",
  },
  {
    id: "keep-playing",
    area: "Puzzle",
    vague: "Keep them playing",
    means: "Clear goals and good places to stop.",
    say: "Short levels, a visible next goal, and something to keep after a few wins. No timers and no pressure.",
    ask: "Relaxed or competitive?",
    terms: ["session length", "level arc", "collection", "win streak"],
    check: "No forced wait or false urgency is used.",
    reference: "Block Blast",
  },
  {
    id: "empty-sound",
    area: "Sound",
    vague: "It feels empty",
    means: "Events happen in silence.",
    say: "List every event and give each one its own sound, over a quiet background that fits the place.",
    ask: "Which events are silent today?",
    terms: ["event coverage", "ambience", "music bed"],
    check: "Every event in the brief has a sound.",
  },
  {
    id: "annoying-sound",
    area: "Sound",
    vague: "The sound is annoying",
    means: "One sample repeats, or it is too loud.",
    say: "Give frequent sounds several soft versions, and never stack the same one on itself.",
    ask: "Which sound bothers you first?",
    terms: ["variation", "voice limiting", "ducking", "mix"],
    check: "No sample plays twice in a row at the same pitch.",
  },
  {
    id: "epic",
    area: "Sound",
    vague: "Make it epic",
    means: "It needs a build-up and a release.",
    say: "Let the music grow with the action, cut to silence for a beat, then land the biggest sound.",
    ask: "Where is the peak?",
    terms: ["dynamic layers", "build-up", "drop", "silence before impact"],
    check: "The peak is the loudest moment of the level.",
  },
];

/** Every term once, in the order the phrases introduce it, with its area. */
export const GLOSSARY: readonly { term: Term; area: Area; meaning: string }[] = (() => {
  const seen = new Map<Term, Area>();
  for (const phrase of PHRASES) {
    for (const term of phrase.terms) if (!seen.has(term)) seen.set(term, phrase.area);
  }
  return [...seen].map(([term, area]) => ({ term, area, meaning: TERMS[term] }));
})();

function searchText(phrase: Phrase): string {
  return [
    phrase.vague,
    phrase.means,
    phrase.say,
    phrase.check,
    phrase.reference ?? "",
    ...phrase.terms.flatMap((term) => [term, TERMS[term]]),
  ]
    .join(" ")
    .toLowerCase();
}

const SEARCH_INDEX = new Map(PHRASES.map((phrase) => [phrase.id, searchText(phrase)]));

/** Phrases in `area` (null = all) that contain every word of `query`. */
export function findPhrases(area: Area | null, query: string): readonly Phrase[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return PHRASES.filter((phrase) => {
    if (area !== null && phrase.area !== area) return false;
    const text = SEARCH_INDEX.get(phrase.id) ?? "";
    return words.every((word) => text.includes(word));
  });
}
