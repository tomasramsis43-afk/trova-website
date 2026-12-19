// The cinematic video behind every section after the light journey. It plays muted and looped, pauses while the
// tab is hidden, and never plays for visitors who ask for reduced motion: they see the still poster frame.
export function initBackdrop(doc, win, { reduced }) {
  const v = doc.getElementById('bgv');
  if (!v) return;
  if (reduced) { v.removeAttribute('autoplay'); v.pause(); return; }
  const play = () => { v.play().catch(() => {}); };
  play();
  doc.addEventListener('visibilitychange', () => { if (doc.hidden) v.pause(); else play(); });
}
