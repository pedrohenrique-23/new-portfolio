/** Rabisco de marca-texto que se desenha quando o bloco entra na tela. */
export function Scribble() {
  return (
    <svg className="scribble" viewBox="0 0 400 160" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <path
        pathLength="1"
        d="M262 14C176 2 44 22 18 72c-24 48 92 76 200 70 104-6 172-40 164-82C374 20 250 6 150 24 96 34 52 56 40 84"
      />
      <path pathLength="1" d="M96 152c84-14 190-16 288-6" />
    </svg>
  );
}
