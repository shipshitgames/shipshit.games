"use client";

import { Search } from "lucide-react";
import { useState } from "react";

import { FilterPill, FilterRow } from "@/components/site/filter-pills";
import { externalLinkAttrs } from "@/lib/external-link";
import { AREAS, REFERENCES, TERMS, findPhrases, type Area, type Phrase } from "@/lib/game-design/vocabulary";
import { useHydrated } from "@/lib/use-hydrated";

const LABEL = " text-[11px] font-bold text-muted-foreground";

function PhraseEntry({ phrase }: { phrase: Phrase }) {
  return (
    <li
      id={phrase.id}
      data-testid="phrase"
      className="grid scroll-mt-24 gap-6 border-t border-border py-8 md:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] md:gap-10"
    >
      <div>
        <p className={LABEL}>You say</p>
        <h3 className="mt-2 font-display text-2xl leading-tight text-muted-foreground">
          “{phrase.vague}”
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{phrase.means}</p>
      </div>
      <div>
        <p className={LABEL}>Say this instead</p>
        <p className="mt-2 text-xl leading-snug text-foreground sm:text-2xl">{phrase.say}</p>
        <dl className="mt-6 grid gap-5 text-sm leading-relaxed sm:grid-cols-2">
          <div>
            <dt className={LABEL}>It&apos;s right when</dt>
            <dd className="mt-1 text-foreground">{phrase.check}</dd>
          </div>
          <div>
            <dt className={LABEL}>Ask first</dt>
            <dd className="mt-1 text-foreground">{phrase.ask}</dd>
          </div>
        </dl>
        {phrase.reference ? (
          <p className="mt-5 text-sm text-muted-foreground">
            Look at{" "}
            <a
              href={REFERENCES[phrase.reference].url}
              {...externalLinkAttrs(REFERENCES[phrase.reference].url)}
              className="font-bold text-foreground underline decoration-hellfire underline-offset-4 hover:text-accent"
            >
              {phrase.reference}
            </a>
          </p>
        ) : null}
        <details className="mt-5 text-sm">
          <summary className="cursor-pointer py-1 text-muted-foreground hover:text-foreground">
            Terms: {phrase.terms.join(", ")}
          </summary>
          <dl className="mt-3 space-y-2 border-l border-border pl-4">
            {phrase.terms.map((term) => (
              <div key={term}>
                <dt className="inline font-bold text-foreground">{term}: </dt>
                <dd className="inline text-muted-foreground">{TERMS[term]}</dd>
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
          className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="search"
          aria-label="Search the vocabulary"
          placeholder="Try boring, lighting or hit-stop"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full rounded-md border border-border bg-card py-3 pl-11 pr-4 text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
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
        <ul className="mt-10 border-b border-border">
          {phrases.map((phrase) => (
            <PhraseEntry key={phrase.id} phrase={phrase} />
          ))}
        </ul>
      ) : (
        <p className="mt-10 rounded-md border border-border bg-card p-6 font-mono text-sm text-muted-foreground">
          Nothing matches. Try a shorter word or choose All.
        </p>
      )}
    </div>
  );
}
