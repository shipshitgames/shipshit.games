# shipshit.games web

`apps/web` reads committed content snapshots from `apps/web/content`. Local
content refreshes still read the sibling Deadrot checkout:

```bash
bun run sync:content
```

## Game themes and art

`lib/games/showcase.ts` holds the look of every game: colours, display font,
button and tile shapes, gameplay text and footage size. The homepage, `/games`
and the game pages all read it. Titles, genres and pitches come from
`packages/shared/src/games.json`.

The images and clips in `public/art/games` are generated. Put the masters in one
folder per game and run:

```bash
bun scripts/game-media.ts <masters-dir>
```

Every file is optional, so a folder with one new file replaces just that file.
For example `scourge-survivors/footage.mp4` for the main clip, or
`scourge-survivors/fighters/bulwark.webp` and `bulwark.mp4` for one fighter. The
script also cuts a new poster from each clip. After a change to
the titles, art or theme colours, refresh the share images and icons:

```bash
bun scripts/share-images.ts
```
