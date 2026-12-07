export type Target = { x: number; y: number; size: number };

/**
 * Samples the rendered DOM title into particle targets (viewport coords).
 * Each character is drawn at its real DOM position, so tracking matches.
 */
export function sampleText(wordEl: HTMLElement, baselineEl: HTMLElement): Target[] {
  const textNode = wordEl.firstChild;
  if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return [];
  const str = textNode.textContent ?? "";

  const cs = getComputedStyle(wordEl);
  const fontSize = parseFloat(cs.fontSize);
  const wr = wordEl.getBoundingClientRect();
  const baseY = baselineEl.getBoundingClientRect().top;
  const pad = Math.ceil(fontSize * 0.3);
  const w = Math.ceil(wr.width + pad * 2);
  const h = Math.ceil(wr.height + pad * 2);

  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const c = off.getContext("2d", { willReadFrequently: true });
  if (!c) return [];
  c.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  c.fillStyle = "#000";
  c.textBaseline = "alphabetic";

  const range = document.createRange();
  for (let i = 0; i < str.length; i++) {
    if (!str[i].trim()) continue;
    range.setStart(textNode, i);
    range.setEnd(textNode, i + 1);
    const r = range.getBoundingClientRect();
    c.fillText(str[i], r.left - wr.left + pad, baseY - wr.top + pad);
  }

  // STCaiyun has thin outline strokes → sample fine
  const step = Math.min(4, Math.max(2, Math.round(fontSize / 32)));
  const data = c.getImageData(0, 0, w, h).data;
  const out: Target[] = [];
  for (let y = step >> 1; y < h; y += step)
    for (let x = step >> 1; x < w; x += step)
      if (data[(y * w + x) * 4 + 3] > 110)
        out.push({ x: wr.left - pad + x, y: wr.top - pad + y, size: step * 0.95 });
  return out;
}

export function sampleBox(el: Element): Target {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, size: r.width };
}
