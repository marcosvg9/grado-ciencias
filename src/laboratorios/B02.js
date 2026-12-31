// Laboratorios de biología molecular. Los cálculos van separados del dibujo, en modelo, para que
// check.mjs los contraste con soluciones conocidas (ver src/laboratorios/comprobar-B02.mjs).
const datos=lista=>`<div class="lab-datos">${lista.map(([n,v])=>`<div>${n}<b>${v}</b></div>`).join('')}</div>`
// Prepara un laboratorio corriente: controles arriba y dibujo debajo, que se rehace con cada cambio.
function simple(host,defs,pintar){
  host.innerHTML='<div></div><div class="lab-vista"></div>'
  const [mandos,vista]=host.children
  const v=controles(mandos,defs,x=>{vista.innerHTML=pintar(x)})
  vista.innerHTML=pintar(v)
}

// ---------- Traductor ----------
const traductor={
  // Código estándar en el orden U, C, A, G para la primera, la segunda y la tercera letra.
  tabla:'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG',
  nombres:{A:'Ala',R:'Arg',N:'Asn',D:'Asp',C:'Cys',Q:'Gln',E:'Glu',G:'Gly',H:'His',I:'Ile',L:'Leu',K:'Lys',M:'Met',F:'Phe',P:'Pro',S:'Ser',T:'Thr',W:'Trp',Y:'Tyr',V:'Val','*':'fin'},
  // Acepta ADN o ARN, en mayúsculas o minúsculas, y descarta lo que no sea una base.
  arn:s=>s.toUpperCase().replace(/T/g,'U').replace(/[^ACGU]/g,''),
  codon(c){const i=[...c].map(x=>'UCAG'.indexOf(x));return this.tabla[16*i[0]+4*i[1]+i[2]]},
  // Lee desde el primer AUG hasta una señal de fin o el final del mensajero.
  leer(texto){
    const s=this.arn(texto),inicio=s.indexOf('AUG'),codones=[]
    let fin=false
    if(inicio>=0)for(let i=inicio;i+3<=s.length;i+=3){const c=s.slice(i,i+3),a=this.codon(c);codones.push([c,a]);if(a==='*'){fin=true;break}}
    return {s,inicio,codones,fin,proteina:codones.filter(x=>x[1]!=='*').map(x=>x[1]).join('')}
  }
}
laboratorio('traductor',{
  titulo:'Traduce tu propio gen',
  texto:'Escribe la cadena codificante de un gen, o su ARN. Se busca el primer AUG y se traduce hasta la señal de fin. Después puedes cambiar, quitar o añadir una letra.',
  fichas:['B02.06','B02.03'],
  probar:['Cambia la letra 13 por A. ¿Qué tipo de mutación es?','Quita una letra cerca del principio. ¿Cuántos aminoácidos cambian?','Busca un cambio en la tercera letra de un codón que no altere la proteína.'],
  modelo:traductor,
  montar(host){
    host.innerHTML=`<p><label>Secuencia, de 5′ a 3′<br><input type="text" data-k="s" value="GCATGGCTTACTGGAAATGCCGATTTTGAGC" maxlength="300" spellcheck="false" autocomplete="off" style="width:100%;font-family:monospace"></label></p>
<p><label>Mutación <select data-k="t"><option value="">ninguna</option><option value="c">cambiar</option><option value="q">quitar</option><option value="p">añadir detrás</option></select></label> <label>en la letra <input type="number" data-k="n" value="13" min="1" max="300" style="width:5em"></label> <label>nueva letra <select data-k="b"><option>A</option><option>C</option><option>G</option><option value="U">T/U</option></select></label></p><div class="lab-vista" aria-live="polite"></div>`
    const de=k=>host.querySelector(`[data-k=${k}]`).value,vista=host.querySelector('.lab-vista')
    const fila=(nombre,x)=>`<p><strong>${nombre}</strong></p><p style="overflow-wrap:anywhere;font-family:monospace">${x.inicio<0?'No hay ningún AUG.':x.codones.map(([c,a])=>`${c}&nbsp;(${traductor.nombres[a]})`).join(' ')+(x.fin?'':' … sin señal de fin')}</p>`
    const pintar=()=>{
      const s=traductor.arn(de('s')),t=de('t'),i=Math.floor(Number(de('n')))-1,a=traductor.leer(s)
      let html=fila('Original',a)
      if(t&&s[i]){
        const m=s.slice(0,i)+(t==='c'?de('b'):t==='q'?'':s[i]+de('b'))+s.slice(i+1),b=traductor.leer(m)
        const tipo=a.inicio<0?'—':b.inicio!==a.inicio&&a.inicio<=i+1?'cambia el punto de inicio':a.proteina===b.proteina&&a.fin===b.fin?'la proteína no cambia':t!=='c'?'desplaza el marco de lectura':b.proteina.length<a.proteina.length?'aparece antes la señal de fin':b.proteina.length>a.proteina.length?'desaparece la señal de fin':'cambia un aminoácido'
        html+=fila('Con la mutación',b)+datos([['Efecto',tipo],['Aminoácidos, antes y después',a.proteina.length+' y '+b.proteina.length]])
      }else html+=datos([['Letras',s.length],['Aminoácidos',a.proteina.length],['Contenido en G+C',s?cifra(100*(s.match(/[GC]/g)||[]).length/s.length)+' %':'—']])
      vista.innerHTML=html
    }
    host.oninput=pintar
    pintar()
  }
})

// ---------- Orígenes de replicación ----------
const replicacion={
  // Orígenes repartidos por igual en un cromosoma lineal: los extremos quedan a media separación.
  tiempo:(L,n,v)=>L/(2*n*v),
  // Fracción copiada en el instante t (segundos).
  copiado(L,n,v,t){return Math.min(1,2*n*v*t/L)}
}
laboratorio('replicacion',{
  titulo:'¿Cuántos orígenes hacen falta?',
  texto:'Un cromosoma se copia desde varios orígenes repartidos por igual, que se encienden a la vez. De cada uno salen dos horquillas.',
  fichas:['B02.02'],
  probar:['Copia un cromosoma humano de 150 millones de pares con un solo origen. ¿Cuánto tarda?','¿Cuántos orígenes hacen falta para acabar en 8 horas?','Pon los datos de una bacteria: 4,6 millones de pares, un origen y 1000 pares por segundo.'],
  modelo:replicacion,
  montar(host){
    simple(host,{L:['Longitud',1,250,.1,150,'millones de pares'],n:['Orígenes',1,1000,1,100,''],v:['Velocidad de la horquilla',10,1000,10,50,'pares/s']},v=>{
      const T=replicacion.tiempo(v.L*1e6,v.n,v.v),h=T/3600,u=h>72?['días',86400]:h>2?['horas',3600]:['minutos',60],m=T/u[1]
      return grafica({x:[0,m*1.15],y:[0,100],ejeX:`tiempo (${u[0]})`,ejeY:'ADN copiado (%)',titulo:'Porcentaje de ADN copiado según el tiempo',series:[{f:t=>100*replicacion.copiado(v.L*1e6,v.n,v.v,t*u[1])}],marcas:[{x:m,y:100,color:'var(--c2)'}]})+
        datos([['Tiempo total',cifra(m)+' '+u[0]],['Horquillas',2*v.n],['Distancia entre orígenes',cifra(v.L*1000/v.n)+' mil pares'],['Orígenes para acabar en 8 h',cifra(Math.ceil(v.L*1e6/(2*v.v*28800)),6)]])
    })
  }
})

// ---------- Encender y apagar un gen ----------
const expresion={
  // Solución exacta de dm/dt = b - gm·m, dp/dt = k·m - gp·p desde cero, con el gen encendido hasta toff.
  niveles({b,tm,k,tp},t,toff=Infinity){
    const gm=Math.LN2/tm,gp=Math.LN2/tp*(tm===tp?1.000001:1)
    const fase=(m0,p0,b,t)=>{
      const mi=b/gm,m=mi+(m0-mi)*Math.exp(-gm*t),c=k*(m0-mi)/(gp-gm),pi=k*mi/gp
      return [m,pi+c*Math.exp(-gm*t)+(p0-pi-c)*Math.exp(-gp*t)]
    }
    if(t<=toff)return fase(0,0,b,t)
    const [m,p]=fase(0,0,b,toff)
    return fase(m,p,0,t-toff)
  }
}
laboratorio('expresion',{
  titulo:'Encender y apagar un gen',
  texto:'El gen se enciende en el instante cero y se apaga cuando tú digas. Compara lo que tardan en responder el ARN y la proteína.',
  fichas:['B02.01','B02.07'],
  probar:['Duplica la producción de ARN. ¿Cambia el tiempo que tarda en subir?','Acorta la semivida de la proteína. ¿Qué ganas y qué pierdes?','¿Cuánto tarda la proteína en notar que el gen se ha apagado?'],
  modelo:expresion,
  montar(host){
    simple(host,{b:['ARN por minuto',.1,10,.1,3,''],tm:['Semivida del ARN',1,60,1,4,'min'],k:['Proteínas por ARN y minuto',1,40,1,20,''],tp:['Semivida de la proteína',2,240,2,40,'min'],off:['El gen se apaga a los',10,400,10,200,'min']},v=>{
      const me=v.b*v.tm/Math.LN2,pe=v.k*me*v.tp/Math.LN2,de=(i,e)=>t=>100*expresion.niveles(v,t,v.off)[i]/e
      return grafica({x:[0,500],y:[0,105],ejeX:'tiempo (min)',ejeY:'% del equilibrio',titulo:'Niveles de ARN y proteína al encender y apagar un gen',series:[{f:de(0,me),nombre:'ARN'},{f:de(1,pe),nombre:'proteína'}]})+
        datos([['ARN en equilibrio',cifra(me)],['Proteína en equilibrio',cifra(pe)],['Proteína al apagar el gen',cifra(expresion.niveles(v,v.off)[1])],['Proteínas fabricadas por minuto',cifra(v.k*me)]])
    })
  }
})

// ---------- Operón de la lactosa ----------
const lac={
  // Modelo de equilibrio de un promotor: libre, con polimerasa, con represor o con CAP, que ayuda a la polimerasa.
  // Las concentraciones van divididas entre sus constantes. Es ilustrativo: los números son del orden de los medidos.
  actividad({lactosa,glucosa},{R=1000,P=.02,ayuda=50}={}){
    const rep=R/(1+(lactosa/.1)**2)**2,camp=1/(1+(glucosa/.2)**2),cap=20*camp
    const con=P*(1+cap*ayuda),sin=1+cap+rep
    return con/(con+sin)
  }
}
laboratorio('lac',{
  titulo:'La bacteria que elige su azúcar',
  texto:'Expresión del operón de la lactosa según los dos azúcares del medio. Es un modelo de equilibrio con constantes orientativas. Interesa la forma de la respuesta más que los valores.',
  fichas:['B02.08'],
  probar:['Pon mucha lactosa y mucha glucosa. ¿Cuánto se expresa?','Quita la glucosa poco a poco. ¿Cuándo se dispara?','Reduce el represor a cero, como en un mutante. ¿Qué controla ahora el operón?'],
  modelo:lac,
  montar(host){
    simple(host,{lactosa:['Lactosa',0,2,.01,1,'mM'],glucosa:['Glucosa',0,5,.05,.1,'mM'],R:['Represor (1000 = normal)',0,2000,50,1000,'']},v=>{
      const max=lac.actividad({lactosa:1e3,glucosa:0},{R:0}),y=(l,g)=>100*lac.actividad({lactosa:l,glucosa:g},{R:v.R})/max
      return grafica({x:[0,2],y:[0,100],ejeX:'lactosa (mM)',ejeY:'expresión (% del máximo)',titulo:'Expresión del operón según la lactosa',series:[{f:l=>y(l,v.glucosa),nombre:'con la glucosa elegida'},{f:l=>y(l,0),nombre:'sin glucosa',raya:true},{f:l=>y(l,5),nombre:'con 5 mM de glucosa',raya:true}],marcas:[{x:v.lactosa,y:y(v.lactosa,v.glucosa),color:'var(--c1)'}]})+
        datos([['Expresión',cifra(y(v.lactosa,v.glucosa))+' %'],['Sin lactosa sería',cifra(y(0,v.glucosa))+' %'],['La lactosa la multiplica por',cifra(y(v.lactosa,v.glucosa)/y(0,v.glucosa))]])
    })
  }
})
