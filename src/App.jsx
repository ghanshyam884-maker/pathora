import React from 'react';import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';import Auth from './pages/Auth';import Dashboard from './pages/Dashboard';import Profile from './pages/Profile';import Discover from './pages/Discover';import Roadmap from './pages/Roadmap';import Library from './pages/Library';import Learn from './pages/Learn';import { getUser } from './lib/storage';import { ArrowRight, Compass } from 'lucide-react';
const landingSlides=[
  {image:'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=90',alt:'Students collaborating around a table',tag:'CAREER CLARITY FOR EVERY STUDENT',title:<>Your next step,<br/><em>made clear.</em></>,description:'Understand where your skills can take you. Explore career paths, build a learning roadmap and make more confident decisions about your future.'},
  {image:'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2000&q=90',alt:'Students learning together with a laptop',tag:'LEARN WITH A CLEAR DIRECTION',title:<>Turn curiosity<br/><em>into a plan.</em></>,description:'Connect what you are learning today to the opportunities you want tomorrow, one useful step at a time.'},
  {image:'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=2000&q=90',alt:'Students studying together in a bright learning space',tag:'YOUR FUTURE, WITHIN REACH',title:<>Build skills<br/><em>that move you.</em></>,description:'Discover career paths, strengthen your skills and keep your learning journey moving forward.'}
];
const landingFeatures=[
  {image:'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=85',alt:'Students sharing ideas while studying',title:'Career discovery',description:'Explore directions that fit your strengths and interests.'},
  {image:'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85',alt:'Student working through an online learning task',title:'Personal roadmaps',description:'Turn your goals into practical, manageable milestones.'},
  {image:'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85',alt:'Teacher guiding students in a classroom',title:'PDF study companion',description:'Ask questions and learn from your own study materials.'},
  {image:'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=85',alt:'Learners collaborating around a laptop',title:'Better learning habits',description:'Find techniques that make focus and understanding easier.'}
];
function Landing({user}){
 const [activeSlide,setActiveSlide]=React.useState(0);
 React.useEffect(()=>{const timer=window.setInterval(()=>setActiveSlide(index=>(index+1)%landingSlides.length),6000);return()=>window.clearInterval(timer)},[]);
 const changeSlide=direction=>setActiveSlide(index=>(index+direction+landingSlides.length)%landingSlides.length);
 const slide=landingSlides[activeSlide];
 return <div className="landing"><header className="landing-nav"><a className="brand" href="/"><span className="brand-mark"><Compass size={21}/></span><span>pathora<span className="brand-dot">.</span></span></a><nav><a href="#how">How it works</a><a href="#features">What you can do</a></nav><div className="landing-actions">{user?<a className="button primary" href="/app">Dashboard <ArrowRight size={16}/></a>:<><a className="login-link" href="/login">Log in</a><a className="button primary" href="/signup">Get started <ArrowRight size={16}/></a></>}</div></header>
 <section className="landing-hero" aria-roledescription="carousel" aria-label="Pathora learning highlights">
  {landingSlides.map((item,index)=><img key={item.image} className={`landing-slide${index===activeSlide?' active':''}`} src={item.image} alt={item.alt} aria-hidden={index!==activeSlide}/>)}
  <div className="landing-hero-shade"/>
  <div className="landing-copy" aria-live="polite"><span className="eyebrow"><span className="orange-line"/> {slide.tag}</span><h1 key={activeSlide}>{slide.title}</h1><p>{slide.description}</p><div className="landing-cta"><a className="button primary" href={user?'/app':'/signup'}>{user?'Go to dashboard':'Find your direction'} <ArrowRight size={17}/></a><a className="text-link" href="#how">See how it works <ArrowRight size={15}/></a></div><div className="landing-proof"><div className="proof-avatars"><span>S</span><span>L</span><span>R</span></div><p>Built around <b>your actual skills</b><br/>and academic journey.</p></div></div>
  <div className="landing-carousel-controls"><button type="button" className="carousel-arrow" aria-label="Previous image" onClick={()=>changeSlide(-1)}><ArrowRight className="arrow-back" size={18}/></button><div className="carousel-dots">{landingSlides.map((item,index)=><button type="button" key={item.image} className={`carousel-dot${index===activeSlide?' active':''}`} aria-label={`Show slide ${index+1}`} aria-pressed={index===activeSlide} onClick={()=>setActiveSlide(index)}/>)}</div><button type="button" className="carousel-arrow" aria-label="Next image" onClick={()=>changeSlide(1)}><ArrowRight size={18}/></button><span>{String(activeSlide+1).padStart(2,'0')} / {String(landingSlides.length).padStart(2,'0')}</span></div>
 </section>
 <section className="landing-strip" id="how"><div><span className="eyebrow">A MORE USEFUL KIND OF GUIDANCE</span><h2>From “what could I do?”<br/>to “here's how I start.”</h2></div><p>Career decisions can feel overwhelming when you don't know how your current studies connect to the real world. Pathora helps make those connections visible, then gives you a place to begin.</p></section>
 <section className="landing-features" id="features"><div className="section-heading"><div><span className="eyebrow">ONE CONNECTED LEARNING SPACE</span><h2>Everything links to your next step.</h2></div></div><div className="landing-feature-grid">{landingFeatures.map(feature=><article className="feature-photo" key={feature.title}><img src={feature.image} alt={feature.alt}/><div className="feature-photo-copy"><h3>{feature.title}</h3><p>{feature.description}</p></div></article>)}</div></section>
 <footer className="landing-footer"><a className="brand" href="/"><span className="brand-mark"><Compass size={19}/></span>pathora<span className="brand-dot">.</span></a><span>Make your next move a well-informed one.</span><a href={user?'/app':'/signup'}>{user?'Dashboard':'Start exploring'} <ArrowRight size={14}/></a></footer></div>
}
export default function App(){
 const [user,setUser]=React.useState(getUser());
 const location=useLocation();
 React.useEffect(()=>{setUser(getUser());},[location.pathname]);
 const update=u=>setUser(u);
 const protect=element=>user?<Layout user={user}>{React.cloneElement(element,{user,onUpdate:update})}</Layout>:<Navigate to="/login" replace/>;
 return <Routes>
  <Route path="/" element={<Landing user={user}/>}/>
  <Route path="/login" element={user?<Navigate to="/app"/>:<Auth mode="login"/>}/>
  <Route path="/signup" element={user?<Navigate to="/app"/>:<Auth mode="signup"/>}/>
  <Route path="/app" element={protect(<Dashboard/> )}/>
  <Route path="/app/profile" element={protect(<Profile/> )}/>
  <Route path="/app/discover" element={protect(<Discover/> )}/>
  <Route path="/app/roadmap" element={protect(<Roadmap/> )}/>
  <Route path="/app/library" element={protect(<Library/> )}/>
  <Route path="/app/learn" element={protect(<Learn/> )}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>
}
