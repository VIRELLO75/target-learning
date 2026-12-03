import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import './Target.css'
import { supabase } from './lib/supabase'
import StudentApp from './learning/StudentApp'

function Icon({children}:{children:ReactNode}){return <span className="tl-icon" aria-hidden="true">{children}</span>}
const check=<svg viewBox="0 0 24 24"><path d="M5 12l4 4L19 7"/></svg>
const arrow=<svg viewBox="0 0 24 24"><path d="M5 12h14M14 7l5 5-5 5"/></svg>

function Brand({light=false}:{light?:boolean}){return <a className={`brand ${light?'brand-light':''}`} href="#top" aria-label="Target Learning home"><span className="brand-mark">TL</span><strong>Target <b>Learning</b></strong></a>}

export default function TargetApp(){
 const [menu,setMenu]=useState(false)
 const [auth,setAuth]=useState<'login'|'signup'|null>(null)
 const [signedInEmail,setSignedInEmail]=useState<string|null>(null)
 const [authStatus,setAuthStatus]=useState('')
 const [authBusy,setAuthBusy]=useState(false)
 const modalRef=useRef<HTMLDivElement|null>(null)

 useEffect(()=>{
  if(!supabase){ setAuthStatus('Authentication is not configured.'); return }
  supabase.auth.getSession().then(({data})=>setSignedInEmail(data.session?.user.email??null))
  const {data}=supabase.auth.onAuthStateChange((_event,session)=>setSignedInEmail(session?.user.email??null))
  return ()=>data.subscription.unsubscribe()
 },[])

 useEffect(()=>{
  if(!auth)return
  document.body.style.overflow='hidden'
  window.requestAnimationFrame(()=>modalRef.current?.querySelector<HTMLInputElement>('input')?.focus())
  const handleEscape=(event:KeyboardEvent)=>{if(event.key==='Escape')setAuth(null)}
  window.addEventListener('keydown',handleEscape)
  return()=>{document.body.style.overflow='';window.removeEventListener('keydown',handleEscape)}
 },[auth])

 async function handleAuthSubmit(event:FormEvent<HTMLFormElement>){
  event.preventDefault()
  if(!supabase){setAuthStatus('Supabase is not configured.');return}
  setAuthBusy(true);setAuthStatus('')
  const form=new FormData(event.currentTarget)
  const email=String(form.get('email')??'').trim()
  const password=String(form.get('password')??'')
  const name=String(form.get('name')??'').trim()

  if(auth==='signup'){
   const {error}=await supabase.auth.signUp({email,password,options:{data:{full_name:name||undefined}}})
   if(error)setAuthStatus(error.message)
   else {setAuthStatus('Account created. Check your email if confirmation is required.');setSignedInEmail(email)}
  } else {
   const {error}=await supabase.auth.signInWithPassword({email,password})
   if(error)setAuthStatus(error.message)
   else {setAuthStatus('Signed in successfully.');setAuth(null)}
  }
  setAuthBusy(false)
 }

 async function handleSignOut(){
  if(supabase)await supabase.auth.signOut()
  setSignedInEmail(null);setMenu(false)
 }

 const paths=[['Target English','Build fluent communication and confident everyday English.','EN'],['Target Math','Strengthen problem-solving with clear, structured learning.','Σ'],['Target IELTS','Prepare for every IELTS skill with focused practice.','IELTS'],['Target SAT','Create a disciplined, measurable path to your SAT goals.','SAT']]
 const plans=[['Free','$0','forever','Core learning resources','Basic practice exercises'],['Plus','$4.99','per month','Full course access','Personalized practice'],['Pro','$9.99','per month','Everything in Plus','AI Tutor access']]

 if(signedInEmail) return <StudentApp email={signedInEmail} onSignOut={handleSignOut}/>

 return <div id="top">
  <header className="header"><div className="container navwrap"><Brand/><button className="mobile" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-controls="primary-navigation" aria-label="Toggle navigation">{menu?'×':'☰'}</button><nav id="primary-navigation" className={menu?'nav open':'nav'} aria-label="Primary navigation"><a href="#learning" onClick={()=>setMenu(false)}>Learning</a><a href="#features" onClick={()=>setMenu(false)}>Why Target</a><a href="#pricing" onClick={()=>setMenu(false)}>Pricing</a><a href="#about" onClick={()=>setMenu(false)}>About</a>{signedInEmail?<><button className="btn ghost" onClick={()=>setMenu(false)} title={signedInEmail}>Account</button><button className="btn primary" onClick={handleSignOut}>Log out</button></>:<><button className="btn ghost" onClick={()=>setAuth('login')}>Log in</button><button className="btn primary" onClick={()=>setAuth('signup')}>Sign up</button></>}</nav></div></header>
  <main>
   <section className="hero"><div className="container herogrid"><div className="herocopy"><div className="eyebrow"><i/> Learn. Improve. Achieve.</div><h1>Set your target.<br/><em>Build your future.</em></h1><p>A focused learning platform for English, mathematics, IELTS, SAT preparation, and intelligent study support.</p><div className="herobtns"><button className="btn primary large" onClick={()=>setAuth('signup')}>Start learning <Icon>{arrow}</Icon></button><a className="textlink" href="#learning">Explore courses <Icon>{arrow}</Icon></a></div></div><div className="herovisual"><div className="ring ring1"/><div className="ring ring2"/><div className="progresscard"><div className="cardtop"><span><i/> TODAY'S TARGET</span><b>18 min</b></div><div className="lessonmark">EN</div><small>Target English</small><h2>Academic vocabulary</h2><div className="progresslabel"><span>Daily progress</span><strong>72%</strong></div><div className="bar"><i/></div></div><div className="float top"><strong>+12</strong> new words</div><div className="float bottom"><b><Icon>{check}</Icon></b><div><strong>Practice complete</strong><small>Keep your momentum</small></div></div></div></div></section>
   <section className="section" id="learning"><div className="container"><div className="heading"><div><small>Learning paths</small><h2>Choose your direction</h2></div><p>Structured learning designed to turn clear goals into measurable progress.</p></div><div className="pathgrid">{paths.map(([name,text,mark])=><article className="path" key={name}><div className="pathmark">{mark}</div><h3>{name}</h3><p>{text}</p><button onClick={()=>setAuth('signup')}>Explore program <Icon>{arrow}</Icon></button></article>)}<article className="path ai"><span className="soon">Coming soon</span><div className="pathmark">AI</div><h3>AI Tutor</h3><p>Receive explanations and practice shaped around your learning needs.</p><button onClick={()=>setAuth('signup')}>Discover AI Tutor <Icon>{arrow}</Icon></button></article></div></div></section>
   <section className="section features" id="features"><div className="container featuregrid"><div className="featureintro"><small>Why Target Learning</small><h2>Purposeful learning.<br/>Built for progress.</h2><p>Every feature is designed to help learners focus, understand more deeply, and know exactly what to do next.</p></div><div className="featurelist"><article><b>01</b><span>▦</span><div><h3>A clear learning plan</h3><p>Move through structured lessons with a focused progression designed around your goals.</p></div></article><article><b>02</b><span>↗</span><div><h3>Visible progress</h3><p>Understand what you know, what needs attention, and what to practice next.</p></div></article><article><b>03</b><span>◎</span><div><h3>Personalized practice</h3><p>AI-assisted learning adapts exercises and explanations to individual needs.</p></div></article></div></div></section>
   <section className="section pricing" id="pricing"><div className="container"><div className="pricinghead"><small>Simple pricing</small><h2>Choose how you want to learn</h2><p>Start free. Upgrade when you're ready.</p></div><div className="pricegrid">{plans.map(([name,price,period,a,b],i)=><article className={i===1?'price popular':'price'} key={name}>{i===1&&<em>Most popular</em>}<h3>{name}</h3><div className="cost"><strong>{price}</strong><span>{period}</span></div><ul><li><Icon>{check}</Icon>{a}</li><li><Icon>{check}</Icon>{b}</li></ul><button className={i===1?'btn primary':'btn outline'} onClick={()=>setAuth('signup')}>Choose {name}</button></article>)}</div></div></section>
   <section className="section about" id="about"><div className="container aboutgrid"><div><small>About Target Learning</small><h2>Education should feel<br/>clear and achievable.</h2></div><div><p>Target Learning is an international education technology platform built around focused preparation, clear explanations, and consistent progress.</p><p>Our approach brings structured courses and emerging AI-powered support into one trustworthy learning experience.</p><a className="btn white" href="#learning">Explore learning <Icon>{arrow}</Icon></a></div></div></section>
  </main>
  <footer><div className="container footgrid"><div><Brand light/><p>Learn. Improve. Achieve.</p></div><div className="footlinks"><div><b>Platform</b><a href="#learning">Learning paths</a><a href="#features">How it works</a><a href="#pricing">Pricing</a></div><div><b>Company</b><a href="#about">About</a><a href="mailto:hello@targetlearning.com">Contact</a></div></div></div><div className="container footbottom"><span>© 2026 Target Learning</span><span>Privacy · Terms</span></div></footer>
  {auth&&<div className="backdrop" onMouseDown={e=>{if(e.currentTarget===e.target)setAuth(null)}}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="auth-title" ref={modalRef}><button className="close" onClick={()=>setAuth(null)} aria-label="Close">×</button><Brand/><div className="tabs" role="tablist"><button role="tab" aria-selected={auth==='login'} className={auth==='login'?'active':''} onClick={()=>setAuth('login')}>Log in</button><button role="tab" aria-selected={auth==='signup'} className={auth==='signup'?'active':''} onClick={()=>setAuth('signup')}>Sign up</button></div><h2 id="auth-title">{auth==='signup'?'Create your account':'Welcome back'}</h2><p>{auth==='signup'?'Start building a focused learning plan.':'Continue your learning journey.'}</p><form onSubmit={handleAuthSubmit}>{auth==='signup'&&<label>Full name<input type="text" name="name" autoComplete="name" placeholder="Your name"/></label>}<label>Email address<input type="email" name="email" required autoComplete="email" placeholder="name@example.com"/></label><label>Password<input type="password" name="password" required minLength={6} autoComplete={auth==='signup'?'new-password':'current-password'} placeholder="••••••••"/></label><button className="btn primary" type="submit" disabled={authBusy}>{authBusy?'Please wait…':auth==='signup'?'Create account':'Log in'}</button><div className="status" role="status" aria-live="polite">{authStatus}</div></form></section></div>}
 </div>
}
