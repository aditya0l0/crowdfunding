import React, { useEffect, useState } from 'react';
import { fetchMyInvestments } from '../api';

function usd(n){ return `$${Number(n||0).toLocaleString('en-US', {maximumFractionDigits:2})}`; }

export default function MyRewards({ user }){
  const [investments, setInvestments] = useState([]);

  useEffect(()=>{
    console.log('Fetching investments for user:', user.id);
    fetchMyInvestments(user.id)
      .then(investments => {
        console.log('Fetched investments:', investments);
        setInvestments(investments);
      })
      .catch(err => {
        console.error('Failed to fetch investments:', err);
      });
  }, [user]);

  // Filter investments that have rewards
  const investmentsWithRewards = investments.filter(inv => inv.reward);

  return (
    <div>
      <h3 style={{color:'#111'}}>My Rewards</h3>
      {investmentsWithRewards.length === 0 ? (
        <div className="no-rewards">
          <p>You haven't received any rewards yet.</p>
          <p>Start funding projects to earn rewards!</p>
        </div>
      ) : (
        <div className="grid">
          {investmentsWithRewards.map(inv => (
            <div className="card reward-card" key={inv.id}>
              <h4>Project: {inv.projectTitle || 'Unknown Project'}</h4>
              <div className="reward-details">
                <p><strong>Investment Amount:</strong> {usd(inv.amount)}</p>
                <p><strong>Reward:</strong> {inv.reward.description}</p>
                <p><strong>Minimum Required:</strong> {usd(inv.reward.minimumContribution)}</p>
                <p><strong>Date:</strong> {new Date(inv.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="reward-status">
                <span className="status-badge">🎁 Reward Earned</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
