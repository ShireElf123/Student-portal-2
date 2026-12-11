import { describe, expect, it } from "vitest";
import {
  countingBand,
  countingHintFromActivity,
  countingLevelForPlace,
  farmChicksVictoryLines,
  farmCountingVictoryLines,
  generateCountingScenario,
  pickCountingTemplate,
  shouldUseFarmChicksVictoryQueue,
  spokenPromptGivesCountAway,
  stripSpokenCountOut,
} from "./toddlerReplayEngine";

describe("counting growth bands", () => {
  it("keeps the first road at 1–5, then 6–10, then 11–20", () => {
    expect(countingBand(countingLevelForPlace(0, 1))).toEqual({ min: 1, max: 5, label: "1 to 5" });
    expect(countingBand(countingLevelForPlace(1, 1))).toEqual({ min: 6, max: 10, label: "6 to 10" });
    expect(countingBand(countingLevelForPlace(2, 1))).toEqual({ min: 11, max: 20, label: "11 to 20" });
    expect(countingLevelForPlace(0, 3)).toBe(1);
    expect(countingLevelForPlace(0, 2)).toBe(1);
  });

  it("never rolls a demo-sized 1–5 group on a later land", () => {
    for (let i = 0; i < 20; i++) {
      const mid = generateCountingScenario(2);
      expect(mid.targetCount).toBeGreaterThanOrEqual(6);
      expect(mid.targetCount).toBeLessThanOrEqual(10);
      const deep = generateCountingScenario(3);
      expect(deep.targetCount).toBeGreaterThanOrEqual(11);
      expect(deep.targetCount).toBeLessThanOrEqual(20);
    }
  });

  it("keeps Count the Yellow Chicks on three farm chicks and the authored line", () => {
    const pool = [
      { name: "Pond Ducks", emoji: "🦆", sound: "Quack!", bg: "from-sky-900 to-cyan-950", text: "text-yellow-200" },
      { name: "Farm Chicks", emoji: "🐤", sound: "Cheep!", bg: "from-yellow-900 to-amber-950", text: "text-yellow-200" },
    ];
    expect(pickCountingTemplate(pool, "Count the Yellow Chicks").name).toBe("Farm Chicks");
    const hint = countingHintFromActivity({
      title: "Count the Yellow Chicks",
      spokenPrompt: "Look at the cozy hay! Count the fluffy yellow chicks: one, two, three!",
      options: [
        { id: "1", label: "1 Chick", isCorrect: false },
        { id: "3", label: "3 Yellow Chicks", isCorrect: true },
        { id: "5", label: "5 Chicks", isCorrect: false },
      ],
    });
    const scenario = generateCountingScenario(1, pool, hint);
    expect(scenario.targetCount).toBe(3);
    expect(scenario.itemName).toBe("Farm Chicks");
    expect(scenario.spokenPrompt).toContain("fluffy yellow chicks");
    expect(scenario.spokenPrompt.toLowerCase()).not.toContain("one, two, three");
    expect(scenario.spokenPrompt).toContain("How many do you see?");
  });

  it("varies the count on replay when the authored total is not locked", () => {
    const pool = [
      { name: "Farm Chicks", emoji: "🐤", sound: "Cheep!", bg: "from-yellow-900 to-amber-950", text: "text-yellow-200" },
    ];
    const counts = new Set(
      Array.from({ length: 24 }, () => generateCountingScenario(1, pool, { title: "Count the Yellow Chicks" }).targetCount),
    );
    expect(counts.size).toBeGreaterThan(1);
    expect([...counts].every((count) => count >= 1 && count <= 5)).toBe(true);
  });

  it("strips count-out spoiler lines without losing the scene", () => {
    expect(spokenPromptGivesCountAway("Count the chicks: one, two, three!")).toBe(true);
    expect(stripSpokenCountOut("Look at the cozy hay! Count the fluffy yellow chicks: one, two, three!")).toBe(
      "Look at the cozy hay! Count the fluffy yellow chicks.",
    );
  });

  it("builds Animal World counting victory beats for all five friends, counts 1–20", () => {
    expect(farmChicksVictoryLines(3)).toEqual([
      "Hooray! That's right!",
      "3!",
      "Farm Chicks!",
      "Cheep!",
    ]);
    expect(farmCountingVictoryLines("Pond Ducks", 2)).toEqual([
      "Hooray! That's right!",
      "2!",
      "Pond Ducks!",
      "Quack!",
    ]);
    expect(farmCountingVictoryLines("Woolly Sheep", 8)).toEqual([
      "Hooray! That's right!",
      "8!",
      "Woolly Sheep!",
      "Baaa!",
    ]);
    expect(farmCountingVictoryLines("Muddy Pigs", 1)).toEqual([
      "Hooray! That's right!",
      "1!",
      "Muddy Pigs!",
      "Oink!",
    ]);
    expect(farmCountingVictoryLines("Barn Eggs", 14)).toEqual([
      "Hooray! That's right!",
      "14!",
      "Barn Eggs!",
      "Cluck!",
    ]);
    expect(farmChicksVictoryLines(1)?.[1]).toBe("1!");
    expect(farmChicksVictoryLines(5)?.[1]).toBe("5!");
    expect(farmChicksVictoryLines(6)?.[1]).toBe("6!");
    expect(farmChicksVictoryLines(20)?.[1]).toBe("20!");
    expect(farmChicksVictoryLines(21)).toBeNull();
    expect(farmChicksVictoryLines(0)).toBeNull();
    expect(farmCountingVictoryLines("Trail Stones", 3)).toEqual([
      "Hooray! That's right!",
      "3!",
      "Trail Stones!",
      "Clack!",
    ]);
    expect(farmCountingVictoryLines("Shiny Stars", 3)).toEqual([
      "Hooray! That's right!",
      "3!",
      "Shiny Stars!",
      "Twinkle twinkle!",
    ]);
    expect(farmCountingVictoryLines("Sweet Apples", 7)).toEqual([
      "Hooray! That's right!",
      "7!",
      "Sweet Apples!",
      "Crisp and juicy!",
    ]);
    expect(farmCountingVictoryLines("Rainbow Balloons", 2)).toEqual([
      "Hooray! That's right!",
      "2!",
      "Rainbow Balloons!",
      "Pop float up!",
    ]);
    expect(farmCountingVictoryLines("Little Dots", 11)).toEqual([
      "Hooray! That's right!",
      "11!",
      "Little Dots!",
      "Tap tap!",
    ]);
    expect(farmCountingVictoryLines("Warm Hearts", 20)).toEqual([
      "Hooray! That's right!",
      "20!",
      "Warm Hearts!",
      "Beat beat!",
    ]);
    expect(farmCountingVictoryLines("Crunchy Carrots", 3)).toEqual([
      "Hooray! That's right!",
      "3!",
      "Crunchy Carrots!",
      "Crunch crunch!",
    ]);
    expect(farmCountingVictoryLines("Sweet Strawberries", 4)).toEqual([
      "Hooray! That's right!",
      "4!",
      "Sweet Strawberries!",
      "Yummy berry!",
    ]);
    expect(farmCountingVictoryLines("Fluttering Butterflies", 9)).toEqual([
      "Hooray! That's right!",
      "9!",
      "Fluttering Butterflies!",
      "Flap flap flutter!",
    ]);
    expect(farmCountingVictoryLines("Rubber Duckies", 12)).toEqual([
      "Hooray! That's right!",
      "12!",
      "Rubber Duckies!",
      "Quack quack splash!",
    ]);
    expect(farmCountingVictoryLines("Toy Rockets", 16)).toEqual([
      "Hooray! That's right!",
      "16!",
      "Toy Rockets!",
      "Whoosh zoom!",
    ]);
    expect(farmCountingVictoryLines("Playful Puppies", 3)).toEqual([
      "Hooray! That's right!",
      "3!",
      "Playful Puppies!",
      "Woof woof wag!",
    ]);
    expect(farmCountingVictoryLines("Fluffy Kittens", 5)).toEqual([
      "Hooray! That's right!",
      "5!",
      "Fluffy Kittens!",
      "Purr meow cuddle!",
    ]);
    expect(farmCountingVictoryLines("Golden Honeybees", 8)).toEqual([
      "Hooray! That's right!",
      "8!",
      "Golden Honeybees!",
      "Buzz buzz buzz!",
    ]);
    expect(farmCountingVictoryLines("Swimming Goldfish", 13)).toEqual([
      "Hooray! That's right!",
      "13!",
      "Swimming Goldfish!",
      "Bubble bubble swish!",
    ]);
    expect(farmCountingVictoryLines("Little Acorns", 18)).toEqual([
      "Hooray! That's right!",
      "18!",
      "Little Acorns!",
      "Tap tap drop!",
    ]);
    expect(farmCountingVictoryLines("Red Tulips", 3)).toEqual([
      "Hooray! That's right!",
      "3!",
      "Red Tulips!",
      "Bloom in sun!",
    ]);
    expect(farmCountingVictoryLines("Sea Shells", 6)).toEqual([
      "Hooray! That's right!",
      "6!",
      "Sea Shells!",
      "Ocean whisper!",
    ]);
    expect(farmCountingVictoryLines("Spotted Ladybugs", 10)).toEqual([
      "Hooray! That's right!",
      "10!",
      "Spotted Ladybugs!",
      "Crawl on leaf!",
    ]);
    expect(farmCountingVictoryLines("Red Apples", 2)).toEqual([
      "Hooray! That's right!",
      "2!",
      "Red Apples!",
      "Crunch!",
    ]);
    expect(farmCountingVictoryLines("Warm Buns", 15)).toEqual([
      "Hooray! That's right!",
      "15!",
      "Warm Buns!",
      "Mmm bread!",
    ]);
    expect(farmCountingVictoryLines("Soup Spoons", 3)).toEqual([
      "Hooray! That's right!",
      "3!",
      "Soup Spoons!",
      "Stir stir!",
    ]);
    expect(farmCountingVictoryLines("Milk Cups", 4)).toEqual([
      "Hooray! That's right!",
      "4!",
      "Milk Cups!",
      "Sip sip!",
    ]);
    expect(farmCountingVictoryLines("Berry Jars", 7)).toEqual([
      "Hooray! That's right!",
      "7!",
      "Berry Jars!",
      "Pop the lid!",
    ]);
    expect(farmCountingVictoryLines("Snowflakes", 1)).toEqual([
      "Hooray! That's right!",
      "1!",
      "Snowflakes!",
      "Soft snow!",
    ]);
    expect(farmCountingVictoryLines("Penguins", 9)).toEqual([
      "Hooray! That's right!",
      "9!",
      "Penguins!",
      "Honk honk!",
    ]);
    expect(farmCountingVictoryLines("Ice Cubes", 12)).toEqual([
      "Hooray! That's right!",
      "12!",
      "Ice Cubes!",
      "Clink!",
    ]);
    expect(farmCountingVictoryLines("Seal Pups", 2)).toEqual([
      "Hooray! That's right!",
      "2!",
      "Seal Pups!",
      "Arf arf!",
    ]);
    expect(farmCountingVictoryLines("Fox Tracks", 6)).toEqual([
      "Hooray! That's right!",
      "6!",
      "Fox Tracks!",
      "Yip yip!",
    ]);
    expect(farmCountingVictoryLines("Yellow Buses", 3)).toEqual([
      "Hooray! That's right!",
      "3!",
      "Yellow Buses!",
      "Beep beep!",
    ]);
    expect(farmCountingVictoryLines("Little Cars", 11)).toEqual([
      "Hooray! That's right!",
      "11!",
      "Little Cars!",
      "Vroom!",
    ]);
    expect(farmCountingVictoryLines("Toy Planes", 16)).toEqual([
      "Hooray! That's right!",
      "16!",
      "Toy Planes!",
      "Whoosh!",
    ]);
    expect(farmCountingVictoryLines("Train Cars", 4)).toEqual([
      "Hooray! That's right!",
      "4!",
      "Train Cars!",
      "Choo choo!",
    ]);
    expect(farmCountingVictoryLines("Bike Bells", 8)).toEqual([
      "Hooray! That's right!",
      "8!",
      "Bike Bells!",
      "Ring ring!",
    ]);
    expect(farmCountingVictoryLines("Twinkle Stars", 2)).toEqual([
      "Hooray! That's right!",
      "2!",
      "Twinkle Stars!",
      "Twinkle!",
    ]);
    expect(farmCountingVictoryLines("Sleepy Owls", 14)).toEqual([
      "Hooray! That's right!",
      "14!",
      "Sleepy Owls!",
      "Hoot!",
    ]);
    expect(farmCountingVictoryLines("Night Lamps", 19)).toEqual([
      "Hooray! That's right!",
      "19!",
      "Night Lamps!",
      "Click!",
    ]);
    expect(farmCountingVictoryLines("Quiet Moons", 5)).toEqual([
      "Hooray! That's right!",
      "5!",
      "Quiet Moons!",
      "Glow!",
    ]);
    expect(farmCountingVictoryLines("Soft Socks", 10)).toEqual([
      "Hooray! That's right!",
      "10!",
      "Soft Socks!",
      "Flop!",
    ]);
    expect(farmCountingVictoryLines("Busy Bees", 3)).toEqual([
      "Hooray! That's right!",
      "3!",
      "Busy Bees!",
      "Buzz!",
    ]);
    expect(farmCountingVictoryLines("Ladybugs", 7)).toEqual([
      "Hooray! That's right!",
      "7!",
      "Ladybugs!",
      "Crawl!",
    ]);
    expect(farmCountingVictoryLines("Garden Ants", 13)).toEqual([
      "Hooray! That's right!",
      "13!",
      "Garden Ants!",
      "Tiny steps!",
    ]);
    expect(farmCountingVictoryLines("Garden Snails", 4)).toEqual([
      "Hooray! That's right!",
      "4!",
      "Garden Snails!",
      "Slide!",
    ]);
    expect(farmCountingVictoryLines("Dew Drops", 8)).toEqual([
      "Hooray! That's right!",
      "8!",
      "Dew Drops!",
      "Drip!",
    ]);
    expect(farmCountingVictoryLines("Park Trees", 2)).toEqual([
      "Hooray! That's right!",
      "2!",
      "Park Trees!",
      "Rustle!",
    ]);
    expect(farmCountingVictoryLines("Market Bags", 11)).toEqual([
      "Hooray! That's right!",
      "11!",
      "Market Bags!",
      "Rustle rustle!",
    ]);
    expect(farmCountingVictoryLines("Town Bells", 15)).toEqual([
      "Hooray! That's right!",
      "15!",
      "Town Bells!",
      "Ding!",
    ]);
    expect(farmCountingVictoryLines("Park Benches", 6)).toEqual([
      "Hooray! That's right!",
      "6!",
      "Park Benches!",
      "Sit!",
    ]);
    expect(farmCountingVictoryLines("Market Coins", 3)).toEqual([
      "Hooray! That's right!",
      "3!",
      "Market Coins!",
      "Clink!",
    ]);
    expect(farmCountingVictoryLines("Letter Cards", 1)).toEqual([
      "Hooray! That's right!",
      "1!",
      "Letter Cards!",
      "A says /æ/!",
    ]);
    expect(farmCountingVictoryLines("Counting Dots", 9)).toEqual([
      "Hooray! That's right!",
      "9!",
      "Counting Dots!",
      "Tap tap!",
    ]);
    expect(farmCountingVictoryLines("Little Books", 12)).toEqual([
      "Hooray! That's right!",
      "12!",
      "Little Books!",
      "Flip!",
    ]);
    expect(farmCountingVictoryLines("Pencils", 5)).toEqual([
      "Hooray! That's right!",
      "5!",
      "Pencils!",
      "Scribble!",
    ]);
    expect(farmCountingVictoryLines("Ten-Frames", 10)).toEqual([
      "Hooray! That's right!",
      "10!",
      "Ten-Frames!",
      "Ten!",
    ]);
    expect(farmCountingVictoryLines("Paint Drops", 2)).toEqual([
      "Hooray! That's right!",
      "2!",
      "Paint Drops!",
      "Splash colour!",
    ]);
    expect(farmCountingVictoryLines("Stickers", 8)).toEqual([
      "Hooray! That's right!",
      "8!",
      "Stickers!",
      "Stick!",
    ]);
    expect(farmCountingVictoryLines("Crayons", 4)).toEqual([
      "Hooray! That's right!",
      "4!",
      "Crayons!",
      "Scribble!",
    ]);
    expect(farmCountingVictoryLines("Studio Drums", 11)).toEqual([
      "Hooray! That's right!",
      "11!",
      "Studio Drums!",
      "Boom tap!",
    ]);
    expect(farmCountingVictoryLines("Colour Beads", 7)).toEqual([
      "Hooray! That's right!",
      "7!",
      "Colour Beads!",
      "Click!",
    ]);
    expect(farmCountingVictoryLines("Story Books", 3)).toEqual([
      "Hooray! That's right!",
      "3!",
      "Story Books!",
      "Once upon!",
    ]);
    expect(farmCountingVictoryLines("Tale Stars", 5)).toEqual([
      "Hooray! That's right!",
      "5!",
      "Tale Stars!",
      "Sparkle!",
    ]);
    expect(farmCountingVictoryLines("Tale Crowns", 9)).toEqual([
      "Hooray! That's right!",
      "9!",
      "Tale Crowns!",
      "Shine!",
    ]);
    expect(farmCountingVictoryLines("Story Boats", 14)).toEqual([
      "Hooray! That's right!",
      "14!",
      "Story Boats!",
      "Sail!",
    ]);
    expect(farmCountingVictoryLines("Family Cups", 2)).toEqual([
      "Hooray! That's right!",
      "2!",
      "Family Cups!",
      "Sip sip!",
    ]);
    expect(farmCountingVictoryLines("Home Hearts", 6)).toEqual([
      "Hooray! That's right!",
      "6!",
      "Home Hearts!",
      "Love you!",
    ]);
    expect(farmCountingVictoryLines("Toothbrushes", 8)).toEqual([
      "Hooray! That's right!",
      "8!",
      "Toothbrushes!",
      "Brush brush!",
    ]);
    expect(farmCountingVictoryLines("Soap Bars", 3)).toEqual([
      "Hooray! That's right!",
      "3!",
      "Soap Bars!",
      "Scrub!",
    ]);
    expect(farmCountingVictoryLines("Soft Pillows", 12)).toEqual([
      "Hooray! That's right!",
      "12!",
      "Soft Pillows!",
      "Yawn!",
    ]);
    expect(shouldUseFarmChicksVictoryQueue("farm-valley", "Farm Chicks", 3)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("farm-valley", "Pond Ducks", 3)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("jungle-canopy", "Farm Chicks", 8)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("ocean-reef", "Pond Ducks", 14)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("dino-valley", "Barn Eggs", 20)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("forest-trail", "Trail Stones", 3)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("forest-trail", "Cave Gems", 5)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("treasure-quest", "Treasure Coins", 14)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("forest-trail", "Farm Chicks", 3)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("fruit-stall", "Red Apples", 3)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("soup-pot", "Soup Spoons", 5)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("ice-floe", "Snowflakes", 4)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("seal-shore", "Penguins", 8)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("seal-shore", "Seal Pups", 2)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("garage-bay", "Little Cars", 4)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("town-road", "Yellow Buses", 3)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("airport-runway", "Toy Planes", 8)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("harbour-dock", "Train Cars", 4)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("bedroom-lamp", "Night Lamps", 3)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("owl-wood", "Sleepy Owls", 7)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("star-balcony", "Twinkle Stars", 5)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("porch-moths", "Quiet Moons", 5)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("flower-bed", "Busy Bees", 3)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("pond-edge", "Ladybugs", 6)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("compost-heap", "Garden Ants", 8)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("pond-edge", "Garden Snails", 4)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("park-green", "Park Trees", 3)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("market-street", "Town Bells", 5)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("library-nook", "Park Benches", 2)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("market-street", "Market Coins", 4)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("phonics-meadow", "Letter Cards", 3)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("counting-grove", "Ten-Frames", 10)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("shapes-patterns", "Pencils", 6)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("color-studio", "Paint Drops", 2)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("sticker-atelier", "Stickers", 5)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("music-garden", "Studio Drums", 8)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("barnyard-tales", "Story Books", 3)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("space-tales", "Tale Stars", 5)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("deep-sea-tales", "Story Boats", 4)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("family-home", "Home Hearts", 6)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("healthy-habits", "Toothbrushes", 8)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("healthy-habits", "Soap Bars", 3)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("family-home", "Soft Pillows", 12)).toBe(true);
    expect(shouldUseFarmChicksVictoryQueue("no-such-area", "Trail Stones", 3)).toBe(false);
  });
});
