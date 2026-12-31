// Página de los laboratorios. Los propios laboratorios están en src/laboratorios/, uno por bloque.
seccion('laboratorio',{menu:'Laboratorio',orden:10,pintar(id){
  const l=resumen.laboratorios.find(x=>x.id===id)
  if(!l){
    main.innerHTML=`<article class="fa"><h1>Laboratorio</h1><p>Simulaciones para mover los datos de un problema y ver qué cambia. Cada una sale también dentro de sus fichas.</p>${disciplinas.map(d=>{
      const suyos=resumen.laboratorios.filter(x=>x.fichas[0][0]===d.letra)
      return suyos.length?`<h2>${d.nombre}</h2>${suyos.map(x=>`<a class="row d-${d.letra}" href="#laboratorio/${x.id}"><small>${x.fichas[0].slice(0,3)}</small><div>${x.titulo}</div><span>Abrir →</span></a>`).join('')}`:''
    }).join('')}</article>`
    return
  }
  main.innerHTML=`<article class="fa d-${l.fichas[0][0]}"><a href="#laboratorio">← Laboratorio</a><h1>${l.titulo}</h1>${htmlLab(id)}<p class="datos"><strong>Fichas</strong> ${l.fichas.map(faEnlace).join(' · ')}</p></article>`
  cleanup=laboratorios[id].montar($('#lab-'+id))||(()=>{})
}})
