# Toddler Wonderland art bible

Reusable visual spec for one illustrated product. Destinations keep their own personality; they share light, materials, and character language.

The experience is an **illustrated world the interface lives inside** — not pictures dropped onto cards.

## Character language

- **Brand teddy** (home mark): honey-brown polymer-clay fur, round head a little larger than the body, cream muzzle, peach inner ears, small stitched smile, glossy dark eyes with a white catchlight. Short round limbs. Cream belly patch. Greeting pose (one paw raised) is the home mark.
- **Buddy / Pip**: a **soft purple clay cyclops monster**, not a humanoid toy. Round grape-blob body, one enormous glossy eye, small nubby horns, a tuft of purple hair, stubby feet, mischievous smile. Default colour grape-violet (`#7c3aed`). Portrait: `/cast/pip-clay.png`. Hats and colours overlay the same blob species via SVG — never a second character. Idle bob + blink. Do not replace Pip with a fox, robot, or person.
- Proportions: toddler-toy (about 1.2 head-to-body). Eyes sit low on the face.
- Lighting: soft key from the **upper left**. Warm cream highlights, cool-green bounce in shadow.
- Outline: none, or a hairline darker-than-local-color edge. No thick cartoon ink.
- Surface: clay fingerprint + painted gouache. Not plastic, not photoreal fur.
- Expressions (Pip SVG states, not new species): idle, greeting (home tray), happy, celebrating (existing motion). Do not invent extra faces that change silhouette.

## Environmental language

- Sky `#38bdf8` → `#bae6fd`. Meadow `#86efac` → `#16a34a`. Cream paper `#fffdf7`.
- Home is a **layered clay diorama**: sky plate, meadow with path, overlay sun/cloud, a clay tree at the left, one butterfly, picture-cards in the open grass, treasure tray as a meadow shelf.
- Destinations are **rooms you walk into**: plaster walls, honey wood floor, arched window, furniture hugging the side walls. Same clay material. Not gouache landscapes.
- Room photographs are **empty stages**. Personality lives in wall color, window view, and furniture on the sides. The center floor stays bare so games, posters, and icons can sit on it.
- Never put floating picture-cards, arcade cabinets, ABC cubes, numbered pebbles, or launcher-twin toys in a destination photo — those fight the real games and icons.
- Foreground darker and sharper; distant hills bluer and softer.
- Clouds are clay puffs, not emoji. Flowers are clay dots, not clip-art.
- Interface sits **in** the scene (paper plates, clay tiles) — never a screenshot floating on empty gradient.
- Worlds chrome is sky-to-meadow (sky / emerald), never banana-yellow plates.

## Object and icon language

- 3/4 view, strong silhouette, one hero object per icon.
- Same upper-left light and clay material as teddy.
- Transparent PNG. Home launcher shows them as **clay picture-cards** (cream plate, colored frame) sitting on the meadow.
- Icon size about 70px on phones, 92–108px on landscape tablets.
- Toys scatter on the meadow (tilted cream picture-cards). Portrait wraps four-across; landscape spreads all eight. Treasure tray is a designed meadow shelf (Pip on the left, rewards on the right).
- **One tap** lifts and straightens the card, then walks into the room. Do not speak the category name on Home. Do not auto-greet when Home opens. Honour `prefers-reduced-motion`.
- No text baked into icons. No emoji.
- Grown-up chrome stays in a slim strip.
- Never lock web orientation. Use `dvh`.

## Colour direction

| Place     | Accent              | Interior feeling                                      |
|-----------|---------------------|-------------------------------------------------------|
| Worlds    | sky + meadow        | atlas playroom, window onto a lush forest path        |
| Stories   | warm amber paper    | clay story-nook shelves and a window seat             |
| Games     | teal play-lawn      | indoor toy arcade (keep arcade stills)                |
| Focus     | quiet teal          | calm room, window onto a still pond                   |
| Playhouse | lilac + peach       | indoor toy theatre (keep show covers)                 |
| Phonics   | rose letter-meadow  | letter-block playroom, window onto flowers            |
| Counting  | periwinkle pebbles  | number-stone playroom                                 |
| My Buddy  | pink studio         | empty character workshop, keep customiser / Buddy SVG |

Do not impose one accent everywhere. Do not restyle Games or Playhouse meadows to match Worlds.

## Motion

Idle only: slow cloud drift, gentle teddy bob, Pip blink / breathe, a few meadow blooms swaying, one butterfly, tree stays still. Honour `prefers-reduced-motion`. Never animate everything at once.

## How to make things (Phase 7)

- **CSS**: clay lighting, per-room stage washes, dest chips/choices, playhouse theatre plate, restrained motion.
- **SVG**: customisable Pip parts (hats/accessories overlay the clay portrait), ClayMark tokens, meadow sparkles.
- **Generated artwork**: only where sculpture needs photographic clay detail (default Pip portrait). Do not wallpaper destinations with unrelated AI plates. Keep existing room photographs.

## Preserve

Worlds atlas covers, Games arcade stills, Playhouse posters, book covers/spreads, Buddy customiser engine, eight-tile launcher, cream picture-cards, star jar / stickers / quests, Toddler Wonderland name, teddy mark, Safari photographs when `artSrc` is set.
