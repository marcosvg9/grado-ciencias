// ---------- Gráficas y esquemas ----------
// Devuelven SVG como texto. Las fichas las usan al construir la web y los laboratorios, mientras se mueven los controles.
// Los colores son variables de CSS para que se adapten al tema oscuro.
const colores=['var(--c1)','var(--c2)','var(--c3)','var(--c4)']
// Número con coma decimal y las cifras justas.
const cifra=(x,n=3)=>{
  if(!Number.isFinite(x))return '—'
  const redondo=Number(x.toPrecision(n))
  return (Object.is(redondo,-0)?0:redondo).toLocaleString('es-ES',{maximumFractionDigits:6,useGrouping:Math.abs(redondo)>=1e4})
}
// Marcas de un eje en múltiplos de 1, 2 o 5.
function marcasEje(min,max,cuantas=6){
  const bruto=(max-min)/cuantas,potencia=10**Math.floor(Math.log10(bruto)),paso=[1,2,5,10].find(k=>k*potencia>=bruto)*potencia,lista=[]
  for(let k=Math.ceil(min/paso-1e-9);k*paso<=max+paso*1e-9;k++)lista.push(k*paso||0) // El ||0 quita el signo del cero negativo.
  return lista
}
// Subíndices y negritas dentro de un rótulo: «v_{0}» y «**r**». En los esquemas, la negrita indica un vector.
const rotulo=t=>faEscapar(t).replace(/\*\*(.+?)\*\*/g,'<tspan font-weight="800">$1</tspan>')
  .replace(/_\{([^}]+)\}/g,'<tspan dy="4" font-size=".75em">$1</tspan><tspan dy="-4">\u200b</tspan>')

/* Gráfica de una o varias curvas.
   x, y: [mínimo, máximo] de cada eje.
   series: {f} (función) o {puntos:[[x,y],…]}, con nombre, color, raya (discontinua) y relleno (área hasta y=0).
   marcas: puntos sueltos {x,y,texto,color}. igual: misma escala en los dos ejes, para trayectorias. */
function grafica({x,y,ejeX,ejeY,series,marcas=[],titulo,alto=300,ancho=560,igual=false}){
  const izq=56,der=ancho-18,arr=18,aba=alto-46
  if(igual){
    // Amplía el eje que sobra para que un metro mida lo mismo en horizontal y en vertical.
    const ex=(x[1]-x[0])/(der-izq),ey=(y[1]-y[0])/(aba-arr)
    if(ex<ey){const m=(x[0]+x[1])/2,w=ey*(der-izq)/2;x=x[0]===0?[0,2*w]:[m-w,m+w]}
    else {const h=ex*(aba-arr);y=y[0]===0?[0,h]:[(y[0]+y[1]-h)/2,(y[0]+y[1]+h)/2]}
  }
  const px=v=>izq+(v-x[0])/(x[1]-x[0])*(der-izq),py=v=>aba-(v-y[0])/(y[1]-y[0])*(aba-arr)
  const marca=`rec${grafica.n=(grafica.n||0)+1}`
  let s=`<svg viewBox="0 0 ${ancho} ${alto}" role="img" aria-label="${faEscapar(titulo)}"><clipPath id="${marca}"><rect x="${izq}" y="${arr-4}" width="${der-izq}" height="${aba-arr+8}"/></clipPath>`
  for(const v of marcasEje(...x,7))s+=`<path d="M${px(v).toFixed(1)} ${arr}V${aba}" class="reja"/><text x="${px(v).toFixed(1)}" y="${aba+17}" text-anchor="middle" class="num">${cifra(v)}</text>`
  for(const v of marcasEje(...y,5))s+=`<path d="M${izq} ${py(v).toFixed(1)}H${der}" class="reja"/><text x="${izq-7}" y="${(py(v)+4).toFixed(1)}" text-anchor="end" class="num">${cifra(v)}</text>`
  // Los ejes pasan por el cero si está a la vista.
  const cx=x[0]<=0&&x[1]>=0?px(0):izq,cy=y[0]<=0&&y[1]>=0?py(0):aba
  s+=`<path d="M${cx.toFixed(1)} ${arr}V${aba}M${izq} ${cy.toFixed(1)}H${der}" class="eje"/>`
  s+=`<text x="${(izq+der)/2}" y="${alto-8}" text-anchor="middle" class="rot">${rotulo(ejeX)}</text><text transform="translate(14 ${(arr+aba)/2}) rotate(-90)" text-anchor="middle" class="rot">${rotulo(ejeY)}</text><g clip-path="url(#${marca})">`
  const rotulos=[]
  series.forEach((c,i)=>{
    const color=c.color||colores[i%4]
    const pts=c.puntos||Array.from({length:161},(_,k)=>{const v=x[0]+(x[1]-x[0])*k/160;return [v,c.f(v)]})
    const ok=pts.filter(p=>Number.isFinite(p[1]))
    if(!ok.length)return
    const d=ok.map((p,k)=>(k?'L':'M')+px(p[0]).toFixed(1)+' '+py(p[1]).toFixed(1)).join('')
    if(c.relleno)s+=`<path d="${d}L${px(ok.at(-1)[0]).toFixed(1)} ${cy.toFixed(1)}L${px(ok[0][0]).toFixed(1)} ${cy.toFixed(1)}Z" fill="${color}" opacity=".18"/>`
    s+=`<path d="${d}" fill="none" stroke="${color}" stroke-width="2.5"${c.raya?' stroke-dasharray="6 5"':''}/>`
    if(c.nombre)rotulos.push([c.nombre,color])
  })
  s+='</g>'
  for(const m of marcas){
    const X=px(m.x),Y=py(m.y),fin=X>der-90
    s+=`<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="5" fill="${m.color||'var(--tinta)'}"/>${m.texto?`<text x="${(X+(fin?-9:9)).toFixed(1)}" y="${(Y-8).toFixed(1)}" text-anchor="${fin?'end':'start'}">${rotulo(m.texto)}</text>`:''}`
  }
  s+='</svg>'
  // La leyenda va fuera del dibujo para que nunca tape una curva.
  return s+(rotulos.length?`<p class="leyenda">${rotulos.map(([n,c])=>`<span><i style="background:${c}"></i>${faTexto(n)}</span>`).join('')}</p>`:'')
}

/* Esquema con vectores. piezas es una lista de:
   ['linea',x1,y1,x2,y2,{color,raya}]      ['flecha',x1,y1,x2,y2,texto,{color,dx,dy}]
   ['circulo',x,y,r,{color,relleno}]       ['arco',x,y,r,gradosDesde,gradosHasta,texto]
   ['trazo',d,{color,raya,relleno}]                ['texto',x,y,texto,{ancla,color}]
   Coordenadas de pantalla: y crece hacia abajo. Los grados del arco crecen en sentido antihorario. */
function esquema({ancho=560,alto=260,titulo,piezas}){
  const dibujar={
    linea:(x1,y1,x2,y2,o={})=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${o.color||'var(--borde)'}" stroke-width="${o.grosor||2}" fill="none"${o.raya?' stroke-dasharray="6 5"':''}/>`,
    trazo:(d,o={})=>`<path d="${d}" stroke="${o.color||'var(--borde)'}" stroke-width="${o.grosor||2}" fill="${o.relleno||'none'}"${o.relleno?' fill-opacity=".3"':''}${o.raya?' stroke-dasharray="6 5"':''}/>`,
    flecha(x1,y1,x2,y2,texto,o={}){
      const c=o.color||'var(--c1)',l=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/l,uy=(y2-y1)/l,bx=x2-ux*10,by=y2-uy*10,n=v=>v.toFixed(1)
      return `<path d="M${x1} ${y1}L${n(bx)} ${n(by)}" stroke="${c}" stroke-width="3"/><path d="M${x2} ${y2}L${n(bx-uy*5)} ${n(by+ux*5)}L${n(bx+uy*5)} ${n(by-ux*5)}Z" fill="${c}"/>`+
        (texto?`<text x="${n(x2+(o.dx??ux*14))}" y="${n(y2+(o.dy??uy*14)+5)}" text-anchor="middle" fill="${c}">${rotulo(texto)}</text>`:'')
    },
    circulo:(x,y,r,o={})=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${o.relleno||'none'}" stroke="${o.color||'var(--borde)'}" stroke-width="2"/>`,
    arco(x,y,r,a,b,texto){
      const p=g=>[x+r*Math.cos(g*Math.PI/180),y-r*Math.sin(g*Math.PI/180)].map(v=>v.toFixed(1)),m=(a+b)/2*Math.PI/180
      return `<path d="M${p(a).join(' ')}A${r} ${r} 0 ${Math.abs(b-a)>180?1:0} ${b>a?0:1} ${p(b).join(' ')}" class="arco"/>${texto?`<text x="${(x+(r+15)*Math.cos(m)).toFixed(1)}" y="${(y-(r+15)*Math.sin(m)+5).toFixed(1)}" text-anchor="middle">${rotulo(texto)}</text>`:''}`
    },
    texto:(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.ancla||'middle'}"${o.color?` fill="${o.color}"`:''}>${rotulo(t)}</text>`
  }
  return `<svg viewBox="0 0 ${ancho} ${alto}" role="img" aria-label="${faEscapar(titulo)}">${piezas.map(([tipo,...x])=>dibujar[tipo](...x)).join('')}</svg>`
}
