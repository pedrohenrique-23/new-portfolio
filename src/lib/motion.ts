export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
export const smooth = (value: number) => value * value * (3 - 2 * value);

/** A classe .motion só existe com JavaScript ativo e sem "reduzir movimento" no sistema. */
export const motionEnabled = () => document.documentElement.classList.contains('motion');

/** Chama `update` no máximo uma vez por quadro, sempre que a página rola ou muda de tamanho. */
export function onScrollFrame(update: () => void) {
  let frame = 0;
  const request = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  };
  update();
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', request);
    window.removeEventListener('resize', request);
  };
}

/** Progresso de 0 a 1 de uma cena alta com conteúdo preso (sticky). */
export function sceneProgress(scene: HTMLElement) {
  const distance = scene.offsetHeight - window.innerHeight;
  return distance > 0 ? clamp(-scene.getBoundingClientRect().top / distance) : 0;
}

/** Evento usado para pedir uma rolagem suave ao SmoothScroll. */
export const scrollToY = (top: number) => window.dispatchEvent(new CustomEvent('portfolio:scroll', { detail: top }));
