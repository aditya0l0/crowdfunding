import React, { useEffect, useState } from 'react';
import { fetchMyInvestments } from '../api';
import { Link } from 'react-router-dom';

export default function MyInvestments({ user }){
  const [investments, setInvestments] = useState([]);

  useEffect(()=>{
    fetchMyInvestments(user.id).then(setInvestments).catch(err=>console.error(err));
  }, [user]);

  return (
    <div>
      <h3 style={{color:'#111'}}>My Investments</h3>
      {investments.length === 0 && <p>No investments yet.</p>}
      <div className="grid">
        {investments.map(inv => (
          <div className="card" key={inv.id}>
            <h4>Project: {inv.project?.title || inv.project?.id}</h4>
            <p>Amount: {inv.amount}</p>
            {inv.reward && <div style={{fontSize:13, color:'#333'}}>Reward: <strong>{inv.reward.description}</strong></div>}
            <Link to={`/projects/${inv.project?.id}`}><button>View Project</button></Link>
          </div>
        ))}
      </div>
    </div>
  );
}
