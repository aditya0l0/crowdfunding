import React, { useEffect, useState } from 'react';
import { fetchMyProjects } from '../api';
import { Link, useNavigate } from 'react-router-dom';

function usd(n){ return `$${Number(n||0).toLocaleString('en-US', {maximumFractionDigits:2})}`; }

function ProgressBar({ value, max }) {
  const percent = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="progress-bar-bg">
      <div className="progress-bar-fill" style={{ width: percent + '%' }} />
    </div>
  );
}

export default function MyProjects({ user }){
  const [projects, setProjects] = useState([]);
  const nav = useNavigate();

  useEffect(()=>{
    fetchMyProjects(user.id).then(setProjects).catch(err=>console.error(err));
  }, [user]);

  return (
    <div>
      <h3 style={{color:'#111'}}>My Projects</h3>
      <div className="grid">
        {projects.map(p => (
          <div className="card" key={p.id}>
            {p.imageUrl && <img src={p.imageUrl} alt={p.title} style={{width:'100%', height:140, objectFit:'cover', borderRadius:6, marginBottom:8}} />}
            <h4>{p.title}</h4>
            <ProgressBar value={p.currentFunding} max={p.fundingGoal} />
            <small>Goal: {usd(p.fundingGoal)} • Raised: {usd(p.currentFunding)}</small>
            <div style={{margin:'8px 0'}}>
              {p.rewards && p.rewards.length > 0 ? (
                <ul style={{listStyle:'none', padding:0, margin:0}}>
                  {p.rewards.slice(0,2).map(r => (
                    <li key={r.id} style={{fontSize:13, color:'#333'}}>
                      <strong>{r.description}</strong> (Min: {usd(r.minimumContribution)})
                    </li>
                  ))}
                  {p.rewards.length > 2 && <li style={{fontSize:12, color:'#888'}}>+{p.rewards.length-2} more rewards</li>}
                </ul>
              ) : <span style={{fontSize:13, color:'#888'}}>No rewards</span>}
            </div>
            <div style={{marginTop:8, display:'flex', gap:8}}>
              <Link to={`/projects/${p.id}`}><button>View</button></Link>
              <button onClick={()=>nav(`/projects/${p.id}/edit`)} style={{background:'#111'}}>Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
