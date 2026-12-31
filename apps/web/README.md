# shipshit.games web

`apps/web` reads committed content snapshots from `apps/web/content`. Refresh
them from GitHub and YouTube with:

```bash
bun run sync:content
```

## Game themes and art

`lib/games/showcase.ts` holds the four entries of the site (Deadrot, which leads
to deadrot.com, Neat Nook, Bus Jitters and Big Forehead) and their look: colours, display font,
button and tile shapes, gameplay text and footage size. The homepage, `/games`
and the game pages all read it. The titles, genres and pitches of the three games
come from `packages/shared/src/games.json`.

The images and clips in `public/art/games` are generated. Put the masters in one
folder per game and run:

```bash
bun scripts/game-media.ts <masters-dir>
```

Every file is optional, so a folder with one new file replaces just that file.
For example `deadrot/title.png` for the title or `neat-nook/footage.mp4` for the
clip. The script also cuts a new poster from the clip. After a change to
the titles, art or theme colours, refresh the share images and icons:

```bash
bun scripts/share-images.ts
```
