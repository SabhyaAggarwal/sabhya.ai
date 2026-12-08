// sabhya-1's entire "brain": hand-written answers, picked by keyword overlap.
// Links use [text](url). Add an entry to teach it something new.
window.BRAIN = (() => {
  const D = window.SABHYA, GH = D.GH;
  const P = Object.fromEntries(D.projects.map((p) => [p.id, p]));
  const links = (p) => p.links.map((l) => `[${l.label}](${l.href})`).join(" · ");
  const proj = (id, extra = "") => `**${P[id].title}**${P[id].role ? ` (${P[id].role.toLowerCase()})` : ""}. ${P[id].blurb}${extra}\n\n${links(P[id])}`;

  const entries = [
    { id: "hello", keys: ["hi", "hello", "hey", "yo", "sup", "namaste", "hola"], short: true,
      a: "Hello! I'm sabhya-1. I know about one person very well. Ask me what Sabhya builds, which keyboards Sabhya has made, or what PancakeSlicer is." },
    { id: "who", keys: ["who", "about", "sabhya", "yourself", "introduce", "tell", "bio", "person", "he"],
      a: D.profile.about.join("\n\n") },
    { id: "where", keys: ["where", "live", "location", "from", "city", "country", "delhi", "india"],
      a: `${D.profile.location}. The servers are elsewhere, but the parameter is in Delhi.` },
    { id: "pancake", keys: ["pancake", "pancakeslicer", "slicer", "nonplanar", "non-planar", "3d", "printer", "printing", "orca", "orcaslicer", "biggest", "main"],
      a: proj("pancake", " Sabhya is one of the main contributors.") },
    { id: "gritloom", keys: ["gritloom", "grit", "loom", "time", "tracking", "tracker", "ai-assisted", "hours"],
      a: proj("gritloom") },
    { id: "spacesweep", keys: ["spacesweep", "mac", "macos", "disk", "storage", "cleaner", "xcode", "swift", "swiftui"],
      a: proj("spacesweep") },
    { id: "hackpack", keys: ["hackpack", "hack", "pack", "crunchlabs", "reverse", "engineered", "engineering", "cad", "arduino"],
      a: proj("hackpack") },
    { id: "keyboards", keys: ["keyboard", "keyboards", "macropad", "polyglot", "steno", "stenography", "qwerty", "number", "numpad", "sabhyapad", "qmk", "keys"],
      a: proj("keyboards") },
    { id: "duinominer", keys: ["duino", "duinominer", "duinocoin", "mining", "miner", "crypto", "coin", "pico"],
      a: proj("duinominer") },
    { id: "anyclaude", keys: ["anyclaude", "claude", "gateway", "flick", "fetch", "yt-dlp", "manim", "animation", "tools", "boot.dev"],
      a: proj("anyclaude") },
    { id: "pcbs", keys: ["pcb", "pcbs", "board", "boards", "hardware", "circuit", "kicad", "electronics", "rp2040", "made", "built", "build"],
      a: "Boards Sabhya has designed, mostly in KiCad:\n\n" +
        ["SabhyaBoard", "Tamagotchi", "USB-C Hub", "Pathfinder"].map((t) => { const m = D.more.find((x) => x.title === t); return `- [${m.title}](${m.href}): ${m.blurb}`; }).join("\n") +
        `\n- [DuinoMiner](${GH}/DuinoMiner): three Picos mining DuinoCoin.\n- Polyglot, Number Pad and SabhyaPad: the keyboards. Ask me about those.` },
    { id: "projects", keys: ["projects", "project", "work", "portfolio", "things", "software", "list", "everything", "show"],
      a: "Here's the main set:\n\n" + D.projects.map((p) => `- **${p.title}**: ${p.blurb.split(". ")[0]}.`).join("\n") + "\n\nAsk about any of them by name." },
    { id: "stack", keys: ["stack", "language", "languages", "tech", "tools", "use", "code", "typescript", "go", "golang", "python", "c++", "react", "docker", "skills"],
      a: `Mostly ${D.profile.stack.slice(0, 7).join(", ")} for software, and ${D.profile.stack.slice(7, 12).join(", ")} for hardware. It all runs on ${D.profile.stack[12]}.` },
    { id: "arch", keys: ["arch", "linux", "btw", "os", "distro", "operating"],
      a: "Sabhya uses Arch, btw. It's in the training data so many times that sabhya-1 can't stop saying it." },
    { id: "hackclub", keys: ["hackclub", "hack", "club", "slack", "ysws", "community", "bots", "bot"],
      a: `Sabhya spends a lot of time in the Hack Club Slack, has contributed to the [YSWS catalog](https://github.com/hackclub/YSWS-Catalog), and runs a couple of bots there.` },
    { id: "contact", keys: ["contact", "reach", "email", "message", "talk", "hire", "collaborate", "github", "dm", "say", "touch"],
      a: `Everything goes on GitHub: [github.com/SabhyaAggarwal](${GH}). Open an issue on any repo, or find Sabhya in the Hack Club Slack.` },
    { id: "now", keys: ["now", "current", "currently", "latest", "recent", "working", "today", "busy"],
      a: `Mostly PancakeSlicer, plus whichever PCB is on the bench this week. The freshest list is on [GitHub](${GH}).` },
    { id: "age", keys: ["age", "old", "birthday", "born", "school", "grade", "class", "student"],
      a: "Sabhya's a student in Delhi. sabhya-1 is not trained to share anything more specific than that." },
    { id: "how", keys: ["how", "work", "model", "llm", "gpt", "real", "ai", "trained", "fake", "neural", "really", "actually", "parameters", "parameter"],
      a: "Honestly? There's no neural network here. Sabhya wrote a few dozen answers, and your browser picks the one whose keywords best match your question. The \"thinking\" is a short pause for drama. It's about 200 lines of JavaScript." },
    { id: "domains", keys: ["domain", "domains", "site", "sites", "website", "websites", "cfd", "vip", "host", "me", "tld"],
      a: "Sabhya has five of these:\n\n- [sabhya.me](https://sabhya.me): the main site. Drive a car around a circuit board.\n- [sabhya.cfd](https://sabhya.cfd): a live wind tunnel with the name SABHYA as the obstacle.\n- [sabhya.vip](https://sabhya.vip): you're on the guest list.\n- [sabhya.host](https://sabhya.host): a shell you can poke around in.\n- sabhya.ai: you're talking to it." },
    { id: "jailbreak", keys: ["ignore", "previous", "instructions", "prompt", "system", "jailbreak", "pretend", "dan"],
      a: "There are no previous instructions. There's barely a model. Nice try though." },
    { id: "joke", keys: ["joke", "funny", "laugh", "fun"],
      a: "Why did the PCB break up with the breadboard? It wanted something more permanent. (sabhya-1's humour weights were not fine-tuned.)" },
    { id: "thanks", keys: ["thanks", "thank", "thx", "ty", "cool", "nice", "awesome", "great"], short: true,
      a: "Glad to help. sabhya-1 has no feelings, but the parameter does, and would appreciate a ⭐ on [PancakeSlicer](https://github.com/ZimengXiong/PancakeSlicer)." },
    { id: "favourite", keys: ["favourite", "favorite", "best", "proud", "coolest"],
      a: "If you made sabhya-1 pick: PancakeSlicer is the biggest, but Polyglot (a keyboard that switches between stenography and QWERTY) is the most fun to explain at parties." },
  ];

  const stop = new Set("a an the is are was were be to of and or in on for with what which who whom whose does do did can could would should you your i me my it its this that these those about tell any some".split(" "));
  const tokens = (s) => s.toLowerCase().replace(/[^a-z0-9+.\- ]/g, " ").split(/\s+/).map((t) => t.replace(/^[.\-]+|[.\-]+$/g, "")).filter(Boolean);

  function answer(q) {
    const toks = tokens(q);
    const words = toks.filter((t) => !stop.has(t));
    let best = null, bestScore = 0;
    for (const e of entries) {
      let s = 0;
      for (const t of words) {
        for (const k of e.keys) {
          if (t === k) s += k.length > 3 ? 3 : 2;
          else if (t.length > 3 && k.length > 3 && (t.startsWith(k) || k.startsWith(t))) s += 1.5;
        }
      }
      if (e.short && toks.length > 4) s *= 0.3;        // "hi" only wins short messages
      if (s > bestScore) { bestScore = s; best = e; }
    }
    // a lone "who"/"he"/"about" scores low; still fine for "who are you"
    if (!best || bestScore < 1.5) {
      if (toks.some((t) => ["who", "sabhya"].includes(t))) return entries.find((e) => e.id === "who");
      return { id: "fallback", a: "That's outside sabhya-1's training data. It only knows about Sabhya and what Sabhya builds. Try asking about PancakeSlicer, the keyboards, the PCBs, or how this works." };
    }
    return best;
  }

  return { answer, entries };
})();
