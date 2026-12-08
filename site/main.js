(() => {
  const D = window.SABHYA, B = window.BRAIN;
  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, reduce ? 0 : ms));

  // ---------- static bits ----------
  $("#loc").textContent = D.profile.location;
  for (const s of D.profile.stack) $("#stack").append(el("li", null, s));

  const evals = [
    ["BoardEval", "PCBs designed and published on GitHub", "8", "What PCBs has Sabhya made?"],
    ["KeebBench", "Keyboards and macropads designed", "3", "Tell me about the keyboards"],
    ["SliceQA", "Non-planar 3D printer slicers contributed to", "1", "What is PancakeSlicer?"],
    ["PolyglotEval", "Programming languages in regular use", "5", "What's your tech stack?"],
    ["MacApps-Verified", "Native macOS apps shipped", "1", "What is SpaceSweep?"],
    ["ReverseEng-Hard", "CrunchLabs Hack Pack boxes documented", "all of them", "Tell me about the Hack Pack project"],
    ["ArchBench (btw)", "Unprompted mentions of Arch Linux", "≥ 1 per bio", "Do you use Arch?"],
    ["DomainCount", "Personal TLDs, all with a different website", "5", "What other domains are there?"],
  ];
  for (const [name, what, score, q] of evals) {
    const tr = el("tr");
    tr.tabIndex = 0;
    tr.append(el("td", "bench", name), el("td", null, what), el("td", "num", score));
    const go = () => { $("#chat").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); ask(q); };
    tr.addEventListener("click", go);
    tr.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    $("#evrows").append(tr);
  }

  const releases = [
    ["sabhya-0.1", "Learned to route a PCB. Shipped SabhyaBoard, a dev board that looks cheap on purpose, and Pathfinder."],
    ["sabhya-0.4", "Keyboard fine-tune: Polyglot (steno + QWERTY), the Number Pad and SabhyaPad."],
    ["sabhya-0.6", "Tool use. AnyClaude, Flick-Fetch, a Manim generator, and a Mac app called SpaceSweep."],
    ["sabhya-0.8", "Joined PancakeSlicer and started slicing in curves."],
    ["sabhya-1", "Current release. Adds GritLoom, the Hack Pack docs, and five domains' worth of websites."],
  ];
  for (const [v, t] of releases) { const li = el("li"); li.append(el("code", null, v), el("span", null, t)); $("#releases").append(li); }

  // ---------- tiny markdown → DOM (no innerHTML, so nothing typed can inject markup) ----------
  function inline(parent, text) {
    const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
    let last = 0, m;
    while ((m = re.exec(text))) {
      if (m.index > last) parent.append(text.slice(last, m.index));
      if (m[1]) parent.append(el("strong", null, m[1]));
      else { const a = el("a", null, m[2]); a.href = m[3]; a.rel = "noopener"; a.target = "_blank"; parent.append(a); }
      last = re.lastIndex;
    }
    if (last < text.length) parent.append(text.slice(last));
  }
  function render(target, md) {
    target.replaceChildren();
    for (const block of md.split(/\n\n+/)) {
      const lines = block.split("\n");
      if (lines.every((l) => l.startsWith("- "))) {
        const ul = el("ul");
        for (const l of lines) { const li = el("li"); inline(li, l.slice(2)); ul.append(li); }
        target.append(ul);
      } else {
        const p = el("p"); inline(p, block); target.append(p);
      }
    }
  }

  // ---------- chat ----------
  const log = $("#log"), q = $("#q"), form = $("#ask"), send = $("#send");
  let busy = false, tokens = 0;
  const greet = "Hi, I'm **sabhya-1**. I know one person really well. Ask me what Sabhya builds, or pick a question below.";

  function bubble(role) {
    const row = el("div", "msg " + role);
    if (role === "bot") row.append(el("span", "mark sm", ""));
    const body = el("div", "body");
    row.append(body);
    log.append(row);
    log.scrollTop = log.scrollHeight;
    return body;
  }

  async function stream(body, text) {
    const parts = text.match(/\S+\s*/g) || [];
    let out = "";
    const md = el("div", "md");
    body.append(md);
    for (let i = 0; i < parts.length; i++) {
      out += parts[i];
      tokens++;
      if (i % 2 === 0 || i === parts.length - 1) {
        render(md, out);
        $("#tok").textContent = `${tokens} tokens`;
        log.scrollTop = log.scrollHeight;
        await sleep(14 + Math.random() * 30);
      }
    }
    // keep paragraph breaks that \S+\s* collapsed
    render(md, text);
  }

  async function ask(text) {
    text = text.trim();
    if (!text || busy) return;
    busy = true; send.disabled = true;
    bubble("user").textContent = text;
    q.value = ""; grow();

    const body = bubble("bot");
    const think = el("div", "thinking", "Thinking");
    body.append(think);
    const t0 = performance.now();
    const hit = B.answer(text);
    window.sa && sa("ask", { id: hit.id });
    await sleep(450 + Math.random() * 500);
    const secs = ((performance.now() - t0) / 1000).toFixed(1);
    think.remove();

    const det = el("details", "thought");
    const sum = el("summary", null, `Thought for ${secs}s`);
    const words = text.toLowerCase().match(/[a-z0-9+]+/g) || [];
    const why = hit.id === "fallback"
      ? "No keywords matched well enough. Falling back to the polite refusal."
      : `Looked at: ${words.slice(0, 8).join(", ")}. Best match: the "${hit.id}" answer.`;
    det.append(sum, el("p", null, why));
    body.append(det);

    await stream(body, hit.a);
    busy = false; send.disabled = false;
    if (matchMedia("(hover: hover)").matches) q.focus({ preventScroll: true });
  }

  const suggestions = ["Who is Sabhya?", "What's PancakeSlicer?", "Show me the keyboards", "What PCBs has Sabhya made?", "How do you actually work?", "What other domains are there?"];
  for (const s of suggestions) {
    const b = el("button", "chip", s);
    b.type = "button";
    b.addEventListener("click", () => ask(s));
    $("#chips").append(b);
  }

  function grow() { q.style.height = "auto"; q.style.height = Math.min(q.scrollHeight, 140) + "px"; }
  q.addEventListener("input", grow);
  q.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(q.value); } });
  form.addEventListener("submit", (e) => { e.preventDefault(); ask(q.value); });
  $("#clear").addEventListener("click", () => { if (busy) return; log.replaceChildren(); tokens = 0; $("#tok").textContent = "0 tokens"; start(); });

  function start() { const b = bubble("bot"); const md = el("div", "md"); b.append(md); render(md, greet); }
  start();

  // ?q=... asks straight away, so answers can be linked
  const pre = new URLSearchParams(location.search).get("q");
  if (pre) ask(pre.slice(0, 400));
})();
