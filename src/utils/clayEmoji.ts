const EMOJI_ONLY = /^(?:\p{Extended_Pictographic}|\p{Emoji_Component}|\u200d|\ufe0f|\s)+$/u;
const MIN_FONT_PX = 22;
const CLASS = "wonder-emoji";
const SVG_NS = "http://www.w3.org/2000/svg";

function installFilter(): void {
  if (document.getElementById("wonder-clay-emoji-defs")) return;
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("id", "wonder-clay-emoji-defs");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.setAttribute("aria-hidden", "true");
  svg.style.position = "absolute";
  svg.innerHTML = `<defs><filter id="wonder-clay-emoji" x="-25%" y="-25%" width="150%" height="160%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="2.5" result="fat"/><feFlood flood-color="#ffffff"/><feComposite in2="fat" operator="in" result="edge"/><feGaussianBlur in="fat" stdDeviation="3" result="sh"/><feOffset in="sh" dy="5" result="sho"/><feFlood flood-color="#3b2a1a" flood-opacity="0.28"/><feComposite in2="sho" operator="in" result="shadow"/><feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="bump"/><feSpecularLighting in="bump" surfaceScale="4" specularConstant="0.7" specularExponent="22" lighting-color="#fff" result="spec"><fePointLight x="-40" y="-80" z="140"/></feSpecularLighting><feComposite in="spec" in2="SourceAlpha" operator="in" result="specIn"/><feDiffuseLighting in="bump" surfaceScale="3.2" diffuseConstant="1.05" lighting-color="#fff" result="diff"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting><feComposite in="SourceGraphic" in2="diff" operator="arithmetic" k1="1.1" k2="0.08" k3="0" k4="0" result="lit"/><feComposite in="lit" in2="SourceAlpha" operator="in" result="litIn"/><feMerge><feMergeNode in="shadow"/><feMergeNode in="edge"/><feMergeNode in="litIn"/><feMergeNode in="specIn"/></feMerge></filter></defs>`;
  document.body.appendChild(svg);
}

function hasPlainBox(el: HTMLElement): boolean {
  const cs = getComputedStyle(el);
  const noBg = cs.backgroundColor === "rgba(0, 0, 0, 0)" && cs.backgroundImage === "none";
  const noBorder = parseFloat(cs.borderTopWidth) === 0 && parseFloat(cs.borderBottomWidth) === 0;
  return noBg && noBorder;
}

function tag(textNode: Text): void {
  const el = textNode.parentElement;
  if (!el || el.classList.contains(CLASS) || el.childElementCount > 0) return;
  if (el.closest("[data-no-clay-emoji]")) return;
  const text = textNode.nodeValue ?? "";
  if (!text.trim() || !EMOJI_ONLY.test(text)) return;
  if (parseFloat(getComputedStyle(el).fontSize) < MIN_FONT_PX) return;
  if (!hasPlainBox(el)) return;
  el.classList.add(CLASS);
}

function scan(root: Node): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n: Node | null;
  while ((n = walker.nextNode())) tag(n as Text);
}

export function startClayEmoji(): void {
  if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
  if (!CSS.supports("filter", "url(#x)")) return;
  installFilter();
  scan(document.body);
  let queued = false;
  const pending = new Set<Node>();
  const flush = () => {
    queued = false;
    pending.forEach((node) => {
      if (!node.isConnected) return;
      if (node.nodeType === Node.TEXT_NODE) tag(node as Text);
      else scan(node);
    });
    pending.clear();
  };
  new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === "characterData") pending.add(r.target);
      else r.addedNodes.forEach((a) => pending.add(a));
    }
    if (!queued) {
      queued = true;
      requestAnimationFrame(flush);
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
}
