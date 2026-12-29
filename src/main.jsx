import {createRoot} from 'react-dom/client'
import {useEffect,useState,useRef} from 'react'
import {ArrowDown,ArrowUpRight,ArrowLeft,ArrowRight,Bookmark,X,Gauge} from 'lucide-react'
import {cars,filters} from './cars'
import './style.css'

function Logo(){
 return <a href="#home" className="logo" aria-label="Prism Motor Club home">
  <svg viewBox="0 0 55 46" width="47" aria-hidden="true">
   <path fill="#39e7f2" d="M0 43L25 1L30 10L10 43Z"/>
   <path fill="#9b76ff" d="M27 1L53 43H42L22 10Z"/>
   <path fill="#fff" d="M14 43L26 22L32 31L29 35H36L41 43Z"/>
  </svg><span>PRISM<small>MOTOR CLUB</small></span></a>
}
function Detail({car,close,save,saved}){
 const dialog=useRef()
 useEffect(()=>{const d=dialog.current;d.showModal();return ()=>d.close()},[])
 return <dialog ref={dialog} onCancel={close} aria-labelledby="title" style={{'--accent':car.color}} onClick={e=>{if(e.target===dialog.current)close()}}>
  <div>
   <button className="round glass close" aria-label="Close details" onClick={close}><X/></button>
   <img src={car.src} alt={car.name+' illustrative render'}/>
   <section>
    <div className="flex justify-between items-center gap-4"><h2 id="title">{car.name}</h2>
    <button className="round glass" onClick={save} aria-pressed={saved} aria-label="Save car"><Bookmark fill={saved?'currentColor':'none'}/></button></div>
    <p>{car.note}</p>
    <dl className="glass">{[['Power',car.power],['Engine',car.engine],['Powertrain',car.intake],['Transmission',car.gear]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <div className="flex justify-between items-center text-xs text-slate-400"><span>Illustrative render</span><a className="flex gap-1" href={car.url} target="_blank" rel="noreferrer">Model source <ArrowUpRight size={15}/></a></div>
   </section>
  </div>
 </dialog>
}
function App(){
 const [slide,setSlide]=useState(0),[filter,setFilter]=useState('All'),[detail,open]=useState(null)
 const [saved,setSaved]=useState(()=>{try{return cars.filter(c=>JSON.parse(localStorage.prismSaved).includes(c.id)).map(c=>c.id)}catch{return []}})
 const [scrolled,setScrolled]=useState(false)
 useEffect(()=>{
  const update=()=>setScrolled(window.scrollY>document.querySelector('header').offsetHeight-120)
  update();window.addEventListener('scroll',update);return ()=>window.removeEventListener('scroll',update)
 },[])
 function save(id){
  const next=saved.includes(id)?saved.filter(n=>n!==id):[...saved,id]
  setSaved(next);try{localStorage.prismSaved=JSON.stringify(next)}catch{}
 }
 const hero=cars[slide], shown=cars.filter(c=>filter==='All'||(filter==='Saved'?saved.includes(c.id):filter===c.brand))
 return <>
 <nav className="glass"><Logo/><div className="links">
 <a href="#home" aria-current={!scrolled?'location':undefined}>Showcase</a>
 <a href="#collection" aria-current={scrolled?'location':undefined} onClick={()=>setFilter('All')}>Collection</a></div>
 <a className="saved" href="#collection" onClick={()=>setFilter('Saved')}><Bookmark size={17}/>Saved <span>{saved.length}</span></a></nav>
 <header id="home" style={{'--accent':hero.color}}>
  <img className={'banner car'+slide} key={slide} src={hero.src} alt={hero.name+' illustrative render'}/>
  <div className="intro"><div className="eyebrow">Automotive showcase</div>
   <h1>Built to<br/>turn heads<span>.</span></h1>
   <a className="cta" href="#collection" onClick={()=>setFilter('All')}>Explore the collection <ArrowDown size={18}/></a>
  </div>
  <div className="rail">
   <div className="flex items-center gap-3">
    <button className="round glass" aria-label="Previous car" onClick={()=>setSlide((slide+5)%6)}><ArrowLeft/></button>
    <button className="round glass" aria-label="Next car" onClick={()=>setSlide((slide+1)%6)}><ArrowRight/></button>
    <div className="progress">0{slide+1}<i><b style={{width:(slide+1)*100/6+'%'}}/></i><span>06</span></div>
   </div>
   <button className="caption" onClick={()=>open(hero)} aria-live="polite"><div>{hero.name}<small>Illustrative render</small></div><ArrowUpRight/></button>
  </div>
 </header>
 <main id="collection">
  <div className="toolbar"><h2>{filter==='Saved'?'Saved cars':'The collection'}<span>.</span></h2>
   <div className="filters glass" role="group" aria-label="Filter cars">{filters.map((f,i)=><button key={f} onClick={()=>setFilter(f)} aria-pressed={filter===f} style={{'--accent':cars[Math.max(0,i-1)*2].color}}>{i>0&&<i/>}{f}</button>)}</div>
  </div>
  <div className="gallery">{shown.map(c=><article key={c.id} style={{'--accent':c.color}}>
   <button className="card" onClick={()=>open(c)} aria-label={'View '+c.name}>
    <img src={c.src} alt={c.name+' illustrative render'}/>
    <div className="info"><div className="make">{c.brand}</div><h3>{c.model}</h3><div className="spec"><Gauge size={17}/>{c.power}</div></div>
    <span className="round glass"><ArrowUpRight/></span>
   </button>
   <button className="mark glass round" onClick={()=>save(c.id)} aria-label={'Save '+c.name} aria-pressed={saved.includes(c.id)}><Bookmark size={17} fill={saved.includes(c.id)?'currentColor':'none'}/></button>
  </article>)}</div>
  {!shown.length&&<p>Use the bookmark on a car to save it here. <button className="underline" onClick={()=>setFilter('All')}>View all cars</button></p>}
 </main>
 <footer><Logo/><p>All vehicles shown as AI-generated illustrative renders.</p><a href="#home">Back to top ↑</a></footer>
 {detail&&<Detail car={detail} saved={saved.includes(detail.id)} close={()=>open(null)} save={()=>save(detail.id)}/>}
 </>
}
createRoot(document.getElementById('root')).render(<App/>)
