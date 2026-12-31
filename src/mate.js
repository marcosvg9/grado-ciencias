// ---------- Fórmulas ----------
// Las fórmulas se guardan en LaTeX y las dibuja KaTeX (vendor/katex) en el navegador.
// check.mjs dibuja todas con estas mismas opciones, así que una fórmula mal escrita no llega a publicarse.
const macrosMate={
  '\\ud':'\\,\\mathrm{#1}',            // unidad en redonda, separada del número: 9,81\ud{m/s^2}
  '\\dd':'\\mathrm{d}',                // d de derivada e integral
  '\\sen':'\\operatorname{sen}',       // nombres en español
  '\\arcsen':'\\operatorname{arcsen}',
  '\\ur':'\\hat u_r','\\uth':'\\hat u_\\theta',
  '\\ut':'\\hat u_t','\\un':'\\hat u_n'
}
// La coma entre cifras es decimal. Sin llaves, LaTeX la trataría como separador y dejaría un hueco.
const comaMate=tex=>tex.replace(/(\d),(\d)/g,'$1{,}$2')
function faMate(tex,grande=false){
  const k=globalThis.katex
  // Si KaTeX no ha llegado, se ve el código LaTeX en lugar de un hueco.
  if(!k)return `<code>${faEscapar(tex)}</code>`
  return k.renderToString(comaMate(tex),{displayMode:grande,throwOnError:false,strict:false,macros:{...macrosMate}})
}
