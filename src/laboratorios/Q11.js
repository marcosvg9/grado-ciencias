// Laboratorios de química analítica. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con las soluciones exactas (ver src/laboratorios/comprobar-Q11.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}


// ---------- Recta de calibrado ----------
const calibrado={
  // Desviaciones fijas, en unidades del ruido elegido: así el dibujo no salta con cada cambio de mando.
  ruido:[.4,-.9,.7,1.1,-1.2,.3],
  // Seis patrones de 0 a cmax. La señal verdadera es 0,05 por mg/L; curva resta un término cuadrático.
  puntos(cmax,sigma,curva){return this.ruido.map((e,i)=>{const c=cmax*i/5;return [c,.05*c-curva*c*c+sigma*e]})},
  // Mínimos cuadrados: pendiente, ordenada, desviación de los residuos, r² y centro de la recta.
  ajuste(p){
    const n=p.length,mx=p.reduce((a,q)=>a+q[0],0)/n,my=p.reduce((a,q)=>a+q[1],0)/n
    const sxx=p.reduce((a,q)=>a+(q[0]-mx)**2,0),sxy=p.reduce((a,q)=>a+(q[0]-mx)*(q[1]-my),0),syy=p.reduce((a,q)=>a+(q[1]-my)**2,0)
    const b=sxy/sxx,a=my-b*mx,res=p.reduce((s,q)=>s+(q[1]-a-b*q[0])**2,0)
    return {a,b,s:Math.sqrt(res/(n-2)),r2:1-res/syy,mx,my,sxx,n}
  },
  // Concentración leída para una señal y su incertidumbre típica con m repeticiones.
  leer(f,y,m=1){const c=(y-f.a)/f.b;return [c,f.s/Math.abs(f.b)*Math.sqrt(1/m+1/f.n+(c-f.mx)**2/f.sxx)]}
}
laboratorio('recta-calibrado',{
  titulo:'Traza una recta de calibrado',
  texto:'Seis patrones y una recta. La línea naranja es la señal de tu muestra: se lee abajo su concentración, con su incertidumbre. Las unidades son mg/L.',
  fichas:['Q11.02','Q11.04'],
  probar:['Pon más ruido. ¿Qué le pasa al límite de detección?','Añade curvatura. ¿Baja mucho r²? ¿Te avisa de que la recta no vale?','Mueve la señal. ¿Dónde es menor la incertidumbre?'],
  modelo:calibrado,
  montar(host){
    simple(host,{max:['Patrón más alto',2,20,1,10,'mg/L'],s:['Ruido',1,40,1,8,'milésimas'],k:['Curvatura',0,10,1,0,''],y:['Señal de la muestra',.02,1,.01,.25,'']},v=>{
      const p=calibrado.puntos(v.max,v.s/1000,v.k/10000),f=calibrado.ajuste(p),[c,u]=calibrado.leer(f,v.y),lod=3.3*f.s/f.b,yM=Math.max(.06*v.max,.1)
      const fuera=c>v.max?'por encima del último patrón: dilúyela':c<lod?'por debajo del límite: «no detectado»':'dentro de la recta'
      return grafica({x:[0,v.max*1.1],y:[0,yM],ejeX:'concentración (mg/L)',ejeY:'señal',titulo:'Recta de calibrado',series:[{f:x=>f.a+f.b*x,nombre:'recta ajustada'},...(v.y<=yM?[{puntos:[[0,v.y],[v.max*1.1,v.y]],nombre:'señal de la muestra',raya:true}]:[])],marcas:p.map(([x,y])=>({x,y:Math.max(0,y),color:'var(--c1)'}))})+
        datos([['Concentración',`${cifra(c)} ± ${cifra(u)} mg/L`],['Límite de detección',cifra(lod)+' mg/L'],['r²',f.r2.toFixed(4).replace('.',',')],['La muestra está',fuera]])
    })
  }
})

// ---------- Dos picos en una columna ----------
const picos={
  // Ecuación de Purnell, con la retención del segundo pico.
  Rs(N,a,k){return Math.sqrt(N)/4*(a-1)/a*k/(1+k)},
  // Tiempos y anchuras en la base. k es la retención del segundo pico y a la selectividad.
  tiempos(N,a,k,t0=1){const t1=t0*(1+k/a),t2=t0*(1+k),w=4/Math.sqrt(N);return {t1,t2,w1:w*t1,w2:w*t2}},
  // Señal de una campana de área A centrada en t con anchura w.
  campana(x,t,w,A){const s=w/4;return A/(s*Math.sqrt(2*Math.PI))*Math.exp(-((x-t)**2)/(2*s*s))}
}
laboratorio('dos-picos',{
  titulo:'Separa dos picos',
  texto:'Dos sustancias salen de una columna. Mueve los platos, la selectividad y la retención hasta separarlas. La línea gruesa es lo que ve el detector; las de rayas, cada sustancia.',
  fichas:['Q11.08'],
  probar:['Con α = 1,05, ¿cuántos platos necesitas para llegar a 1,5?','Ahora deja 5000 platos y sube α. ¿Qué cuesta menos?','Sube la retención de 5 a 10. ¿Compensa el tiempo que añade?'],
  modelo:picos,
  montar(host){
    simple(host,{N:['Platos',500,40000,500,5000,''],a:['Selectividad α',1,1.5,.01,1.1,''],k:['Retención del segundo',.5,15,.5,5,''],A:['Segundo entre primero',.1,2,.1,1,'veces']},v=>{
      const t=picos.tiempos(v.N,v.a,v.k),Rs=picos.Rs(v.N,v.a,v.k),de=Math.max(0,t.t1-1.5*t.w1),a=t.t2+1.5*t.w2
      const uno=x=>picos.campana(x,t.t1,t.w1,1),dos=x=>picos.campana(x,t.t2,t.w2,v.A)
      const puntos=Array.from({length:401},(_,i)=>{const x=de+(a-de)*i/400;return [x,uno(x),dos(x)]}),alto=Math.max(...puntos.map(p=>p[1]+p[2]))
      return grafica({x:[de,a],y:[0,1.1],ejeX:'tiempo (min)',ejeY:'señal relativa',titulo:'Cromatograma',series:[{puntos:puntos.map(p=>[p[0],(p[1]+p[2])/alto]),nombre:'detector'},{puntos:puntos.map(p=>[p[0],p[1]/alto]),nombre:'primera',raya:true},{puntos:puntos.map(p=>[p[0],p[2]/alto]),nombre:'segunda',raya:true}]})+
        datos([['Resolución',cifra(Rs)],['Separación',Rs>=1.5?'completa':Rs>=1?'casi completa':Rs>.5?'parcial':'ninguna a la vista'],['Tiempos',`${cifra(t.t1)} y ${cifra(t.t2)} min`],['Platos para llegar a 1,5',v.a>1?Math.round(v.N*(1.5/Rs)**2).toLocaleString('es-ES'):'imposible: salen a la vez']])
    })
  }
})

// ---------- Patrón de isótopos ----------
const isotopico={
  // Abundancias por unidades de masa de más: carbono, cloro, bromo y azufre.
  elementos:{C:[.9893,.0107],Cl:[.7576,0,.2424],Br:[.5069,0,.4931],S:[.9499,.0075,.0425,0,.0001]},
  // Producto de dos patrones: cada combinación suma masas y multiplica probabilidades.
  combina(a,b){const r=Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>{r[i+j]+=x*y}));return r},
  patron(formula){let p=[1];for(const [e,n] of Object.entries(formula))for(let i=0;i<n;i++)p=this.combina(p,this.elementos[e]);return p}
}
laboratorio('huella-isotopos',{
  titulo:'La firma de los isótopos',
  texto:'Elige cuántos átomos hay y mira las barras que da el ion molecular en un espectrómetro de masas. La más alta vale 100.',
  fichas:['Q11.07'],
  probar:['Busca la firma de un bromo y la de un cloro. ¿En qué se distinguen?','¿Qué átomos dan tres barras casi 1 : 2 : 1?','Sube los carbonos hasta que M+1 supere a M. ¿Cuántos hacen falta?'],
  modelo:isotopico,
  montar(host){
    simple(host,{C:['Carbonos',0,120,1,6,''],Cl:['Cloros',0,6,1,1,''],Br:['Bromos',0,4,1,0,''],S:['Azufres',0,4,1,0,'']},v=>{
      const p=isotopico.patron({C:v.C,Cl:v.Cl,Br:v.Br,S:v.S}),m=Math.max(...p),n=13,rel=Array.from({length:n},(_,i)=>100*(p[i]||0)/m)
      return esquema({alto:240,titulo:'Patrón isotópico',piezas:[['linea',20,200,540,200,{}],
        ...rel.flatMap((h,i)=>{const x=42+i*40;return [...(h>.3?[['linea',x,200,x,200-h*1.6,{color:'var(--c1)',grosor:12}]]:[]),['texto',x,220,i?'+'+i:'M'],...(h>=1?[['texto',x,193-h*1.6,String(Math.round(h))]]:[])]})]})+
        datos([['M+1 respecto a M',cifra(100*(p[1]||0)/p[0])+' %'],['M+2 respecto a M',cifra(100*(p[2]||0)/p[0])+' %'],['Moléculas con todos los átomos ligeros',cifra(100*p[0])+' %']])
    })
  }
})

// ---------- Multiplicidad en resonancia ----------
const vecindad={
  // Líneas [posición en Hz, intensidad] de un protón con dos grupos de vecinos. Primer orden: cada vecino parte en dos.
  lineas(n1,J1,n2,J2){
    let l=[[0,1]]
    for(const J of [...Array(n1).fill(J1),...Array(n2).fill(J2)]){
      const m=new Map();for(const [x,a] of l)for(const s of [-J/2,J/2]){const k=Math.round((x+s)*1e6)/1e6;m.set(k,(m.get(k)||0)+a/2)}
      l=[...m]
    }
    return l.sort((a,b)=>a[0]-b[0])
  }
}
laboratorio('vecinos-rmn',{
  titulo:'Parte la señal de un protón',
  texto:'Un protón tiene dos grupos de vecinos, A y B, cada uno con su constante J. Mira en cuántas puntas se parte su señal. Con un imán mayor, la misma señal ocupa menos ppm.',
  fichas:['Q11.06'],
  probar:['Con tres vecinos A y ninguno B, comprueba la regla n + 1 y las alturas 1 : 3 : 3 : 1.','Pon un A con J = 16 y un B con J = 6: un doblete de dobletes.','Iguala las dos J. ¿Cuántas puntas quedan y por qué?'],
  modelo:vecindad,
  montar(host){
    simple(host,{n1:['Vecinos A',0,6,1,3,''],J1:['J con A',0,18,.5,7,'Hz'],n2:['Vecinos B',0,3,1,0,''],J2:['J con B',0,18,.5,7,'Hz'],M:['Imán',60,800,20,400,'MHz']},v=>{
      const l=vecindad.lineas(v.n1,v.J1,v.n2,v.J2),lim=Math.max(12,1.15*Math.abs(l[0][0])+4),an=.5
      const f=x=>l.reduce((s,[c,a])=>s+a*an*an/((x-c)**2+an*an),0),pts=Array.from({length:801},(_,i)=>{const x=-lim+2*lim*i/800;return [x,f(x)]}),m=Math.max(...pts.map(p=>p[1]))
      const min=Math.min(...l.map(x=>x[1])),alturas=l.map(x=>cifra(x[1]/min)).join(' : ')
      return grafica({x:[-lim,lim],y:[0,1.1],ejeX:'distancia al centro (Hz)',ejeY:'señal relativa',titulo:'Multiplete',series:[{puntos:pts.map(p=>[p[0],p[1]/m])}]})+
        datos([['Puntas',String(l.length)],['Alturas',l.length>8?'más de ocho líneas':alturas],['Anchura total',`${cifra(l.at(-1)[0]-l[0][0])} Hz = ${cifra((l.at(-1)[0]-l[0][0])/v.M)} ppm`]])
    })
  }
})
