import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Compass, FileText, Route, Lightbulb } from 'lucide-react';

export default function Dashboard({ user }) {
  const profile = user.profile;
  const roadmap = user.roadmap;
  const completed = user.completed || [];

  return (
    <>
      <div className="welcome-row">
        <div>
          <span className="eyebrow">YOUR PERSONAL LEARNING SPACE</span>
          <h1>Good to see you, {user.name.split(' ')[0]}.</h1>
          <p className="muted">A little clarity can change what comes next.</p>
        </div>
        <Link className="button primary" to="/app/discover"><Lightbulb size={17}/> Discover careers</Link>
      </div>

      <section className="hero-panel">
        <div className="hero-copy">
          <span className="hero-kicker"><span/> YOUR JOURNEY STARTS HERE</span>
          <h2>Make your next move<br/>a <em>well-informed</em> one.</h2>
          <p>Explore careers that connect with your interests, understand the skills they need, and turn that knowledge into a plan.</p>
          <Link to={profile ? '/app/discover' : '/app/profile'} className="button dark">
            {profile ? 'Explore your direction' : 'Complete your profile'} <ArrowUpRight size={17}/>
          </Link>
        </div>
        <div className="hero-photo">
          <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85" alt="University students studying together"/>
        </div>
      </section>

      <div className="section-heading">
        <div><span className="eyebrow">YOUR WORKSPACE</span><h2>Pick up where you are</h2></div>
        <span className="muted tiny">Built around your learning journey</span>
      </div>
      <div className="feature-grid">
        <Link to="/app/discover" className="feature-card">
          <div className="feature-icon orange"><Compass size={20}/></div>
          <span className="card-arrow"><ArrowUpRight size={17}/></span>
          <h3>Career discovery</h3>
          <p>Find career directions that connect with your skills, interests and studies.</p>
          <span className="text-link">Explore careers <ArrowUpRight size={14}/></span>
        </Link>
        <Link to="/app/roadmap" className="feature-card">
          <div className="feature-icon peach"><Route size={20}/></div>
          <span className="card-arrow"><ArrowUpRight size={17}/></span>
          <h3>Your roadmap</h3>
          <p>{roadmap ? `${completed.length} of ${roadmap.steps?.length || 0} milestones completed.` : 'Turn a career goal into clear learning milestones.'}</p>
          <span className="text-link">View roadmap <ArrowUpRight size={14}/></span>
        </Link>
        <Link to="/app/library" className="feature-card">
          <div className="feature-icon cream"><FileText size={20}/></div>
          <span className="card-arrow"><ArrowUpRight size={17}/></span>
          <h3>PDF reader</h3>
          <p>Read your study material and ask questions grounded in its content.</p>
          <span className="text-link">Open library <ArrowUpRight size={14}/></span>
        </Link>
        <Link to="/app/learn" className="feature-card">
          <div className="feature-icon sage"><BookOpen size={20}/></div>
          <span className="card-arrow"><ArrowUpRight size={17}/></span>
          <h3>Learning tips</h3>
          <p>Practical techniques for better focus, retention and understanding.</p>
          <span className="text-link">Learn better <ArrowUpRight size={14}/></span>
        </Link>
      </div>

      <div className="bottom-grid">
        <div className="soft-panel">
          <div className="panel-top">
            <div><span className="eyebrow">PROFILE SNAPSHOT</span><h3>Your starting point</h3></div>
            <Link to="/app/profile" className="subtle-link">Edit profile <ArrowUpRight size={14}/></Link>
          </div>
          {profile ? (
            <div className="snapshot">
              <div><small>FIELD OF STUDY</small><b>{profile.study || 'Not added'}</b></div>
              <div><small>EDUCATION LEVEL</small><b>{profile.level || 'Not added'}</b></div>
              <div><small>INTERESTS</small><b>{profile.interests || 'Not added'}</b></div>
            </div>
          ) : (
            <div className="empty-inline">
              <p>Add your academic background and interests to make your recommendations meaningful.</p>
              <Link to="/app/profile" className="text-link">Set up your profile <ArrowUpRight size={14}/></Link>
            </div>
          )}
        </div>
        <div className="quote-panel">
          <div className="quote-mark">“</div>
          <h3>Small, consistent learning beats occasional intensity.</h3>
          <p>Build a habit of making progress, even when you only have a little time.</p>
          <span className="quote-source">A reminder for your learning journey</span>
        </div>
      </div>
    </>
  );
}
