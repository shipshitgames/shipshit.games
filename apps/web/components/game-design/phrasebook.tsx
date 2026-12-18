"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { FilterPill, FilterRow } from "@/components/site/filter-pills";
import { externalLinkAttrs } from "@/lib/external-link";
import { AREAS, REFERENCES, TERMS, findPhrases, type Area, type Phrase } from "@/lib/game-design/vocabulary";
import { useHydrated } from "@/lib/use-hydrated";

const LABEL = "font-display text-[11px] font-bold uppercase tracking-[0.2em] text-ash";

function PhraseEntry({ phrase }: { phrase: Phrase }) {
  return (
    <li
      id={phrase.id}
      data-testid="phrase"
      className="grid scroll-mt-24 gap-6 border-t border-gunmetal py-8 md:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] md:gap-10"
    >
      <div>
        <p className={LABEL}>You say</p>
        <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-ash">
          “{phrase.vague}”
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ash">{phrase.means}</p>
      </div>
      <div>
        <p className={LABEL}>Say this instead</p>
        <p className="mt-2 text-xl leading-snug text-bone sm:text-2xl">{phrase.say}</p>
        <dl className="mt-6 grid gap-5 text-sm leading-relaxed sm:grid-cols-2">
          <div>
            <dt className={LABEL}>It&apos;s right when</dt>
            <dd className="mt-1 text-bone">{phrase.check}</dd>
          </div>
          <div>
            <dt className={LABEL}>Ask first</dt>
            <dd className="mt-1 text-bone">{phrase.ask}</dd>
          </div>
        </dl>
        {phrase.reference ? (
          <p className="mt-5 text-sm text-ash">
            Look at{" "}
            <a
              href={REFERENCES[phrase.reference].url}
              {...externalLinkAttrs(REFERENCES[phrase.reference].url)}
              className="font-bold text-bone underline decoration-hellfire underline-offset-4 hover:text-hellfire"
            >
              {phrase.reference}
            </a>
          </p>
        ) : null}
        <details className="mt-5 text-sm">
          <summary className="cursor-pointer py-1 text-ash hover:text-bone">
            Terms: {phrase.terms.join(", ")}
          </summary>
          <dl className="mt-3 space-y-2 border-l border-gunmetal pl-4">
            {phrase.terms.map((term) => (
              <div key={term}>
                <dt className="inline font-bold text-bone">{term}: </dt>
                <dd className="inline text-ash">{TERMS[term]}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </li>
  );
}

export function Phrasebook() {
  const [area, setArea] = useState<Area | null>(null);
  const [query, setQuery] = useState("");
  const hydrated = useHydrated();
  const phrases = findPhrases(area, query);

  return (
    <div data-testid="phrasebook" data-hydrated={hydrated ? "true" : "false"}>
      <div className="relative max-w-xl">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ash"
        />
        <input
          type="search"
          aria-label="Search the vocabulary"
          placeholder="Try boring, lighting or hit-stop"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full rounded-md border border-gunmetal bg-coal py-3 pl-11 pr-4 text-bone placeholder:text-ash/60 focus:border-hellfire focus:outline-none"
        />
      </div>
      <div className="mt-5">
        <FilterRow label="Area">
          <FilterPill
            label="All"
            count={findPhrases(null, query).length}
            active={area === null}
            onClick={() => setArea(null)}
          />
          {AREAS.map((option) => (
            <FilterPill
              key={option}
              label={option}
              count={findPhrases(option, query).length}
              active={area === option}
              onClick={() => setArea(option)}
            />
          ))}
        </FilterRow>
      </div>
      {phrases.length > 0 ? (
        <ul className="mt-10 border-b border-gunmetal">
          {phrases.map((phrase) => (
            <PhraseEntry key={phrase.id} phrase={phrase} />
          ))}
        </ul>
      ) : (
        <p className="mt-10 rounded-md border border-gunmetal bg-coal p-6 font-mono text-sm text-ash">
          Nothing matches. Try a shorter word or choose All.
        </p>
      )}
    </div>
  );
}
