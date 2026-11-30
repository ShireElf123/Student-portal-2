// @vitest-environment jsdom
/**
 * Farm Valley counting PoC: Farm Chicks correct-answer victory chain.
 * Runtime resolution (lookups → registry → playback order), not MP3 existence alone.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { narrationClipForText } from "../data/toddler/audioRegistry";
import { farmChicksVictoryLines, farmCountingVictoryLines } from "../data/toddler/toddlerReplayEngine";
import { narrationClipLookups } from "./speechUtils";
import { type AudioLike } from "./toddlerAudio";

class FakeClip implements AudioLike {
  src: string;
  volume = 1;
  playCalls = 0;
  pauseCalls = 0;
  failPlay = false;
  onended: AudioLike["onended"] = null;
  onerror: AudioLike["onerror"] = null;

  constructor(src: string, failPlay = false) {
    this.src = src;
    this.failPlay = failPlay;
  }

  play() {
    this.playCalls += 1;
    if (this.failPlay) return Promise.reject(new Error("missing-file"));
    return Promise.resolve();
  }

  pause() {
    this.pauseCalls += 1;
  }
}

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function clipSrc(text: string): string {
  for (const lookup of narrationClipLookups(text)) {
    const asset = narrationClipForText(lookup);
    if (asset) return asset.src;
  }
  throw new Error(`no clip for ${text}`);
}

async function loadQueue() {
  vi.resetModules();
  const audio = await import("./toddlerAudio");
  const created: FakeClip[] = [];
  const played: string[] = [];
  audio.resetToddlerAudioForTests();
  audio.setAudioFactoryForTests((src) => {
    const node = new FakeClip(src);
    created.push(node);
    const originalPlay = node.play.bind(node);
    node.play = () => {
      played.push(src);
      return originalPlay();
    };
    return node;
  });
  const speech = await import("./speechUtils");
  const endLatest = () => {
    created[created.length - 1]?.onended?.(new Event("ended"));
  };
  return { audio, speech, created, played, endLatest };
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe("Farm Chicks victory clip resolution", () => {
  it("registers the three new beats and reuses tap number clips 1!–5!", () => {
    expect(clipSrc("Hooray! That's right!")).toBe("/audio/voice/count-farm-chicks-hooray.mp3");
    expect(clipSrc("Farm Chicks!")).toBe("/audio/voice/count-farm-chicks-item.mp3");
    expect(clipSrc("Cheep!")).toBe("/audio/voice/count-farm-chicks-cheep.mp3");
    for (const n of [1, 2, 3, 4, 5]) {
      expect(clipSrc(`${n}!`)).toBe(`/audio/voice/count-cheer-${n}.mp3`);
    }
  });

  it("registers Pond Ducks, Woolly Sheep, Muddy Pigs, and Barn Eggs victory beats", () => {
    expect(clipSrc("Pond Ducks!")).toBe("/audio/voice/count-pond-ducks-item.mp3");
    expect(clipSrc("Quack!")).toBe("/audio/voice/park-cue-quack.mp3");
    expect(clipSrc("Woolly Sheep!")).toBe("/audio/voice/count-woolly-sheep-item.mp3");
    expect(clipSrc("Baaa!")).toBe("/audio/voice/count-woolly-sheep-baaa.mp3");
    expect(clipSrc("Muddy Pigs!")).toBe("/audio/voice/count-muddy-pigs-item.mp3");
    expect(clipSrc("Oink!")).toBe("/audio/voice/count-muddy-pigs-oink.mp3");
    expect(clipSrc("Barn Eggs!")).toBe("/audio/voice/count-barn-eggs-item.mp3");
    expect(clipSrc("Cluck!")).toBe("/audio/voice/count-barn-eggs-cluck.mp3");
  });

  it("registers Forest Trail counting victory beats", () => {
    expect(clipSrc("Trail Stones!")).toBe("/audio/voice/count-trail-stones-item.mp3");
    expect(clipSrc("Clack!")).toBe("/audio/voice/count-trail-stones-clack.mp3");
    expect(clipSrc("Forest Leaves!")).toBe("/audio/voice/count-forest-leaves-item.mp3");
    expect(clipSrc("Rustle!")).toBe("/audio/voice/count-forest-leaves-rustle.mp3");
    expect(clipSrc("Treasure Coins!")).toBe("/audio/voice/count-treasure-coins-item.mp3");
    expect(clipSrc("Clink!")).toBe("/audio/voice/count-treasure-coins-clink.mp3");
    expect(clipSrc("Trail Boots!")).toBe("/audio/voice/count-trail-boots-item.mp3");
    expect(clipSrc("Thud!")).toBe("/audio/voice/count-trail-boots-thud.mp3");
    expect(clipSrc("Cave Gems!")).toBe("/audio/voice/count-cave-gems-item.mp3");
    expect(clipSrc("Sparkle!")).toBe("/audio/voice/games-bubble-sparkle.mp3");
    expect(clipSrc("Shiny Stars!")).toBe("/audio/voice/count-shiny-stars-item.mp3");
    expect(clipSrc("Twinkle twinkle!")).toBe("/audio/voice/count-shiny-stars-twinkle.mp3");
    expect(clipSrc("Sweet Apples!")).toBe("/audio/voice/count-sweet-apples-item.mp3");
    expect(clipSrc("Crisp and juicy!")).toBe("/audio/voice/count-sweet-apples-crisp.mp3");
    expect(clipSrc("Rainbow Balloons!")).toBe("/audio/voice/count-rainbow-balloons-item.mp3");
    expect(clipSrc("Pop float up!")).toBe("/audio/voice/count-rainbow-balloons-pop.mp3");
    expect(clipSrc("Little Dots!")).toBe("/audio/voice/count-little-dots-item.mp3");
    expect(clipSrc("Tap tap!")).toBe("/audio/voice/count-little-dots-tap.mp3");
    expect(clipSrc("Warm Hearts!")).toBe("/audio/voice/count-warm-hearts-item.mp3");
    expect(clipSrc("Beat beat!")).toBe("/audio/voice/count-warm-hearts-beat.mp3");
    expect(clipSrc("Crunchy Carrots!")).toBe("/audio/voice/count-crunchy-carrots-item.mp3");
    expect(clipSrc("Crunch crunch!")).toBe("/audio/voice/count-crunchy-carrots-crunch.mp3");
    expect(clipSrc("Sweet Strawberries!")).toBe("/audio/voice/count-sweet-strawberries-item.mp3");
    expect(clipSrc("Yummy berry!")).toBe("/audio/voice/count-sweet-strawberries-yummy.mp3");
    expect(clipSrc("Fluttering Butterflies!")).toBe("/audio/voice/count-fluttering-butterflies-item.mp3");
    expect(clipSrc("Flap flap flutter!")).toBe("/audio/voice/count-fluttering-butterflies-flap.mp3");
    expect(clipSrc("Rubber Duckies!")).toBe("/audio/voice/count-rubber-duckies-item.mp3");
    expect(clipSrc("Quack quack splash!")).toBe("/audio/voice/count-rubber-duckies-splash.mp3");
    expect(clipSrc("Toy Rockets!")).toBe("/audio/voice/count-toy-rockets-item.mp3");
    expect(clipSrc("Whoosh zoom!")).toBe("/audio/voice/count-toy-rockets-whoosh.mp3");
    expect(clipSrc("Playful Puppies!")).toBe("/audio/voice/count-playful-puppies-item.mp3");
    expect(clipSrc("Woof woof wag!")).toBe("/audio/voice/count-playful-puppies-woof.mp3");
    expect(clipSrc("Fluffy Kittens!")).toBe("/audio/voice/count-fluffy-kittens-item.mp3");
    expect(clipSrc("Purr meow cuddle!")).toBe("/audio/voice/count-fluffy-kittens-purr.mp3");
    expect(clipSrc("Golden Honeybees!")).toBe("/audio/voice/count-golden-honeybees-item.mp3");
    expect(clipSrc("Buzz buzz buzz!")).toBe("/audio/voice/count-golden-honeybees-buzz.mp3");
    expect(clipSrc("Swimming Goldfish!")).toBe("/audio/voice/count-swimming-goldfish-item.mp3");
    expect(clipSrc("Bubble bubble swish!")).toBe("/audio/voice/count-swimming-goldfish-swish.mp3");
    expect(clipSrc("Little Acorns!")).toBe("/audio/voice/count-little-acorns-item.mp3");
    expect(clipSrc("Tap tap drop!")).toBe("/audio/voice/count-little-acorns-drop.mp3");
    expect(clipSrc("Red Tulips!")).toBe("/audio/voice/count-red-tulips-item.mp3");
    expect(clipSrc("Bloom in sun!")).toBe("/audio/voice/count-red-tulips-bloom.mp3");
    expect(clipSrc("Sea Shells!")).toBe("/audio/voice/count-sea-shells-item.mp3");
    expect(clipSrc("Ocean whisper!")).toBe("/audio/voice/count-sea-shells-whisper.mp3");
    expect(clipSrc("Spotted Ladybugs!")).toBe("/audio/voice/count-spotted-ladybugs-item.mp3");
    expect(clipSrc("Crawl on leaf!")).toBe("/audio/voice/count-spotted-ladybugs-crawl.mp3");
    expect(clipSrc("Red Apples!")).toBe("/audio/voice/count-red-apples-item.mp3");
    expect(clipSrc("Crunch!")).toBe("/audio/voice/count-red-apples-crunch.mp3");
    expect(clipSrc("Warm Buns!")).toBe("/audio/voice/count-warm-buns-item.mp3");
    expect(clipSrc("Mmm bread!")).toBe("/audio/voice/count-warm-buns-mmm.mp3");
    expect(clipSrc("Soup Spoons!")).toBe("/audio/voice/count-soup-spoons-item.mp3");
    expect(clipSrc("Stir stir!")).toBe("/audio/voice/count-soup-spoons-stir.mp3");
    expect(clipSrc("Milk Cups!")).toBe("/audio/voice/count-milk-cups-item.mp3");
    expect(clipSrc("Sip sip!")).toBe("/audio/voice/count-milk-cups-sip.mp3");
    expect(clipSrc("Berry Jars!")).toBe("/audio/voice/count-berry-jars-item.mp3");
    expect(clipSrc("Pop the lid!")).toBe("/audio/voice/count-berry-jars-pop.mp3");
    expect(clipSrc("Snowflakes!")).toBe("/audio/voice/count-snowflakes-item.mp3");
    expect(clipSrc("Soft snow!")).toBe("/audio/voice/count-snowflakes-snow.mp3");
    expect(clipSrc("Penguins!")).toBe("/audio/voice/count-penguins-item.mp3");
    expect(clipSrc("Honk honk!")).toBe("/audio/voice/count-penguins-honk.mp3");
    expect(clipSrc("Ice Cubes!")).toBe("/audio/voice/count-ice-cubes-item.mp3");
    expect(clipSrc("Clink!")).toBe("/audio/voice/count-treasure-coins-clink.mp3");
    expect(clipSrc("Seal Pups!")).toBe("/audio/voice/count-seal-pups-item.mp3");
    expect(clipSrc("Arf arf!")).toBe("/audio/voice/count-seal-pups-arf.mp3");
    expect(clipSrc("Fox Tracks!")).toBe("/audio/voice/count-fox-tracks-item.mp3");
    expect(clipSrc("Yip yip!")).toBe("/audio/voice/count-fox-tracks-yip.mp3");
    expect(clipSrc("Yellow Buses!")).toBe("/audio/voice/count-yellow-buses-item.mp3");
    expect(clipSrc("Beep beep!")).toBe("/audio/voice/open-play-beep.mp3");
    expect(clipSrc("Little Cars!")).toBe("/audio/voice/count-little-cars-item.mp3");
    expect(clipSrc("Vroom!")).toBe("/audio/voice/count-little-cars-vroom.mp3");
    expect(clipSrc("Toy Planes!")).toBe("/audio/voice/count-toy-planes-item.mp3");
    expect(clipSrc("Whoosh!")).toBe("/audio/voice/count-toy-planes-whoosh.mp3");
    expect(clipSrc("Train Cars!")).toBe("/audio/voice/count-train-cars-item.mp3");
    expect(clipSrc("Choo choo!")).toBe("/audio/voice/count-train-cars-choo.mp3");
    expect(clipSrc("Bike Bells!")).toBe("/audio/voice/count-bike-bells-item.mp3");
    expect(clipSrc("Ring ring!")).toBe("/audio/voice/count-bike-bells-ring.mp3");
    expect(clipSrc("Twinkle Stars!")).toBe("/audio/voice/count-twinkle-stars-item.mp3");
    expect(clipSrc("Twinkle!")).toBe("/audio/voice/count-twinkle-stars-twinkle.mp3");
    expect(clipSrc("Sleepy Owls!")).toBe("/audio/voice/count-sleepy-owls-item.mp3");
    expect(clipSrc("Hoot!")).toBe("/audio/voice/count-sleepy-owls-hoot.mp3");
    expect(clipSrc("Night Lamps!")).toBe("/audio/voice/count-night-lamps-item.mp3");
    expect(clipSrc("Click!")).toBe("/audio/voice/count-night-lamps-click.mp3");
    expect(clipSrc("Quiet Moons!")).toBe("/audio/voice/count-quiet-moons-item.mp3");
    expect(clipSrc("Glow!")).toBe("/audio/voice/count-quiet-moons-glow.mp3");
    expect(clipSrc("Soft Socks!")).toBe("/audio/voice/count-soft-socks-item.mp3");
    expect(clipSrc("Flop!")).toBe("/audio/voice/count-soft-socks-flop.mp3");
    expect(clipSrc("Busy Bees!")).toBe("/audio/voice/count-busy-bees-item.mp3");
    expect(clipSrc("Buzz!")).toBe("/audio/voice/count-busy-bees-buzz.mp3");
    expect(clipSrc("Ladybugs!")).toBe("/audio/voice/count-ladybugs-item.mp3");
    expect(clipSrc("Crawl!")).toBe("/audio/voice/count-ladybugs-crawl.mp3");
    expect(clipSrc("Garden Ants!")).toBe("/audio/voice/count-garden-ants-item.mp3");
    expect(clipSrc("Tiny steps!")).toBe("/audio/voice/count-garden-ants-steps.mp3");
    expect(clipSrc("Garden Snails!")).toBe("/audio/voice/count-garden-snails-item.mp3");
    expect(clipSrc("Slide!")).toBe("/audio/voice/count-garden-snails-slide.mp3");
    expect(clipSrc("Dew Drops!")).toBe("/audio/voice/count-dew-drops-item.mp3");
    expect(clipSrc("Drip!")).toBe("/audio/voice/count-dew-drops-drip.mp3");
    expect(clipSrc("Park Trees!")).toBe("/audio/voice/count-park-trees-item.mp3");
    expect(clipSrc("Rustle!")).toBe("/audio/voice/count-forest-leaves-rustle.mp3");
    expect(clipSrc("Market Bags!")).toBe("/audio/voice/count-market-bags-item.mp3");
    expect(clipSrc("Rustle rustle!")).toBe("/audio/voice/count-market-bags-rustle.mp3");
    expect(clipSrc("Town Bells!")).toBe("/audio/voice/count-town-bells-item.mp3");
    expect(clipSrc("Ding!")).toBe("/audio/voice/count-town-bells-ding.mp3");
    expect(clipSrc("Park Benches!")).toBe("/audio/voice/count-park-benches-item.mp3");
    expect(clipSrc("Sit!")).toBe("/audio/voice/count-park-benches-sit.mp3");
    expect(clipSrc("Market Coins!")).toBe("/audio/voice/count-market-coins-item.mp3");
    expect(clipSrc("Clink!")).toBe("/audio/voice/count-treasure-coins-clink.mp3");
    expect(clipSrc("Letter Cards!")).toBe("/audio/voice/count-letter-cards-item.mp3");
    expect(clipSrc("A says /æ/!")).toBe("/audio/voice/count-letter-cards-a.mp3");
    expect(clipSrc("Counting Dots!")).toBe("/audio/voice/count-counting-dots-item.mp3");
    expect(clipSrc("Tap tap!")).toBe("/audio/voice/count-little-dots-tap.mp3");
    expect(clipSrc("Little Books!")).toBe("/audio/voice/count-little-books-item.mp3");
    expect(clipSrc("Flip!")).toBe("/audio/voice/count-little-books-flip.mp3");
    expect(clipSrc("Pencils!")).toBe("/audio/voice/count-pencils-item.mp3");
    expect(clipSrc("Scribble!")).toBe("/audio/voice/count-pencils-scribble.mp3");
    expect(clipSrc("Ten-Frames!")).toBe("/audio/voice/count-ten-frames-item.mp3");
    expect(clipSrc("Ten!")).toBe("/audio/voice/count-ten-frames-ten.mp3");
    expect(clipSrc("Paint Drops!")).toBe("/audio/voice/count-paint-drops-item.mp3");
    expect(clipSrc("Splash colour!")).toBe("/audio/voice/count-paint-drops-splash.mp3");
    expect(clipSrc("Stickers!")).toBe("/audio/voice/count-stickers-item.mp3");
    expect(clipSrc("Stick!")).toBe("/audio/voice/count-stickers-stick.mp3");
    expect(clipSrc("Crayons!")).toBe("/audio/voice/count-crayons-item.mp3");
    expect(clipSrc("Scribble!")).toBe("/audio/voice/count-pencils-scribble.mp3");
    expect(clipSrc("Studio Drums!")).toBe("/audio/voice/count-studio-drums-item.mp3");
    expect(clipSrc("Boom tap!")).toBe("/audio/voice/count-studio-drums-boom.mp3");
    expect(clipSrc("Colour Beads!")).toBe("/audio/voice/count-colour-beads-item.mp3");
    expect(clipSrc("Click!")).toBe("/audio/voice/count-night-lamps-click.mp3");
    expect(clipSrc("Story Books!")).toBe("/audio/voice/count-story-books-item.mp3");
    expect(clipSrc("Once upon!")).toBe("/audio/voice/count-story-books-once.mp3");
    expect(clipSrc("Tale Stars!")).toBe("/audio/voice/count-tale-stars-item.mp3");
    expect(clipSrc("Sparkle!")).toBe("/audio/voice/games-bubble-sparkle.mp3");
    expect(clipSrc("Tale Crowns!")).toBe("/audio/voice/count-tale-crowns-item.mp3");
    expect(clipSrc("Shine!")).toBe("/audio/voice/count-tale-crowns-shine.mp3");
    expect(clipSrc("Story Boats!")).toBe("/audio/voice/count-story-boats-item.mp3");
    expect(clipSrc("Sail!")).toBe("/audio/voice/count-story-boats-sail.mp3");
    expect(clipSrc("Family Cups!")).toBe("/audio/voice/count-family-cups-item.mp3");
    expect(clipSrc("Sip sip!")).toBe("/audio/voice/count-milk-cups-sip.mp3");
    expect(clipSrc("Home Hearts!")).toBe("/audio/voice/count-home-hearts-item.mp3");
    expect(clipSrc("Love you!")).toBe("/audio/voice/count-home-hearts-love.mp3");
    expect(clipSrc("Toothbrushes!")).toBe("/audio/voice/count-toothbrushes-item.mp3");
    expect(clipSrc("Brush brush!")).toBe("/audio/voice/habits-cue-brush.mp3");
    expect(clipSrc("Soap Bars!")).toBe("/audio/voice/count-soap-bars-item.mp3");
    expect(clipSrc("Scrub!")).toBe("/audio/voice/count-soap-bars-scrub.mp3");
    expect(clipSrc("Soft Pillows!")).toBe("/audio/voice/count-soft-pillows-item.mp3");
    expect(clipSrc("Yawn!")).toBe("/audio/voice/count-soft-pillows-yawn.mp3");
  });

  it("queues Jungle 6–10 with the same friends and louder 6! clip", () => {
    expect(clipSrc("6!")).toBe("/audio/voice/count-cheer-6.mp3");
    expect(clipSrc("10!")).toBe("/audio/voice/count-cheer-10.mp3");
    expect(farmCountingVictoryLines("Pond Ducks", 8)).toEqual([
      "Hooray! That's right!",
      "8!",
      "Pond Ducks!",
      "Quack!",
    ]);
  });

  it("does not change authored chick prompt lookup", () => {
    const prompt = "Look at the cozy hay! Count the fluffy yellow chicks: one, two, three!";
    expect(narrationClipForText(prompt)?.promptText).toBe(prompt);
  });
});

describe("Farm Chicks speakQueuedNarration", () => {
  it.each([1, 2, 3, 4, 5])("plays four beats in order for count %i", async (count) => {
    const { speech, played, endLatest } = await loadQueue();
    const lines = farmChicksVictoryLines(count)!;
    let ended = 0;
    const started = speech.speakQueuedNarration(lines, {
      closedKit: true,
      requireClips: true,
      gapMs: 15,
      onEnd: () => {
        ended += 1;
      },
    });
    expect(started).toBe(true);
    expect(played).toEqual(["/audio/voice/count-farm-chicks-hooray.mp3"]);

    endLatest();
    await wait(25);
    expect(played).toEqual([
      "/audio/voice/count-farm-chicks-hooray.mp3",
      `/audio/voice/count-cheer-${count}.mp3`,
    ]);

    endLatest();
    await wait(25);
    expect(played.at(-1)).toBe("/audio/voice/count-farm-chicks-item.mp3");

    endLatest();
    await wait(25);
    expect(played.at(-1)).toBe("/audio/voice/count-farm-chicks-cheep.mp3");
    expect(ended).toBe(0);

    endLatest();
    expect(ended).toBe(1);
    expect(played).toEqual([
      "/audio/voice/count-farm-chicks-hooray.mp3",
      `/audio/voice/count-cheer-${count}.mp3`,
      "/audio/voice/count-farm-chicks-item.mp3",
      "/audio/voice/count-farm-chicks-cheep.mp3",
    ]);
  });

  it("does not overlap clips and fires onEnd only after the final beat", async () => {
    const { speech, played, endLatest } = await loadQueue();
    let ended = 0;
    speech.speakQueuedNarration(farmChicksVictoryLines(3)!, {
      closedKit: true,
      requireClips: true,
      gapMs: 15,
      onEnd: () => {
        ended += 1;
      },
    });
    expect(played).toHaveLength(1);
    endLatest();
    expect(played).toHaveLength(1);
    expect(ended).toBe(0);
    await wait(25);
    expect(played).toHaveLength(2);
    endLatest();
    await wait(25);
    endLatest();
    await wait(25);
    expect(ended).toBe(0);
    endLatest();
    expect(ended).toBe(1);
    endLatest();
    expect(ended).toBe(1);
  });

  it("restarts the full sequence on a second speakQueued call", async () => {
    const { speech, played, endLatest } = await loadQueue();
    const playAll = async () => {
      speech.speakQueuedNarration(farmChicksVictoryLines(2)!, {
        closedKit: true,
        requireClips: true,
        gapMs: 10,
      });
      for (let i = 0; i < 4; i++) {
        endLatest();
        await wait(15);
      }
    };
    await playAll();
    const first = [...played];
    expect(first).toEqual([
      "/audio/voice/count-farm-chicks-hooray.mp3",
      "/audio/voice/count-cheer-2.mp3",
      "/audio/voice/count-farm-chicks-item.mp3",
      "/audio/voice/count-farm-chicks-cheep.mp3",
    ]);
    await playAll();
    expect(played).toEqual([...first, ...first]);
  });

  it("cancels remaining segments on stopSpeaking and ignores a late onEnd", async () => {
    const { speech, played, created } = await loadQueue();
    let ended = 0;
    speech.speakQueuedNarration(farmChicksVictoryLines(4)!, {
      closedKit: true,
      requireClips: true,
      gapMs: 15,
      onEnd: () => {
        ended += 1;
      },
    });
    const first = created[0];
    speech.stopSpeaking();
    first?.onended?.(new Event("ended"));
    await wait(40);
    expect(played).toEqual(["/audio/voice/count-farm-chicks-hooray.mp3"]);
    expect(ended).toBe(0);
  });

  it("blocks the queue while a parent recording is playing", async () => {
    const { speech, audio, played } = await loadQueue();
    audio.toddlerAudio.beginParentPlayback();
    let ended = 0;
    const started = speech.speakQueuedNarration(farmChicksVictoryLines(1)!, {
      closedKit: true,
      requireClips: true,
      onEnd: () => {
        ended += 1;
      },
    });
    expect(started).toBe(false);
    expect(played).toEqual([]);
    expect(ended).toBe(0);
    audio.toddlerAudio.endParentPlayback();
  });

  it("does not start later beats if parent playback begins mid-sequence", async () => {
    const { speech, audio, played, endLatest } = await loadQueue();
    let ended = 0;
    speech.speakQueuedNarration(farmChicksVictoryLines(5)!, {
      closedKit: true,
      requireClips: true,
      gapMs: 15,
      onEnd: () => {
        ended += 1;
      },
    });
    expect(played).toHaveLength(1);
    audio.toddlerAudio.beginParentPlayback();
    endLatest();
    await wait(40);
    expect(played).toHaveLength(1);
    expect(ended).toBe(0);
    audio.toddlerAudio.endParentPlayback();
  });

  it("does not play a partial sentence when a required clip is missing", async () => {
    const { speech, played } = await loadQueue();
    let ended = 0;
    const started = speech.speakQueuedNarration(
      ["Hooray! That's right!", "3!", "Missing Farm Goats!", "Cheep!"],
      {
        closedKit: true,
        requireClips: true,
        onEnd: () => {
          ended += 1;
        },
      },
    );
    expect(started).toBe(false);
    expect(played).toEqual([]);
    expect(ended).toBe(0);
  });

  it("does not fall through to Web Speech on a closed-kit missing segment", async () => {
    const { speech } = await loadQueue();
    const engineLog: string[] = [];
    const synth = {
      speaking: false,
      paused: false,
      pending: false,
      getVoices: () => [],
      speak: (utterance: { text: string }) => {
        engineLog.push(utterance.text);
      },
      cancel: () => {},
      resume: () => {},
      pause: () => {},
    };
    Object.defineProperty(window, "speechSynthesis", { value: synth, configurable: true });
    speech.speakQueuedNarration(["Hooray! That's right!", "no-such-farm-clip"], {
      closedKit: true,
      requireClips: true,
    });
    await wait(30);
    expect(engineLog).toEqual([]);
  });
});
