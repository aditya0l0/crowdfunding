import React from 'react';

export default function About(){
  return (
    <div style={{maxWidth:800, background:'#fffbe6', borderRadius:8, padding:24, margin:'24px auto', boxShadow:'0 1px 6px rgba(0,0,0,0.04)'}}>
      <h2 style={{color:'#111'}}>About CrowdFundr</h2>
      <p>Welcome to CrowdFundr, a reward-based crowdfunding platform where creators bring their ideas to life and backers receive meaningful rewards instead of direct monetary returns.</p>
      <p>Creators can launch projects, set funding goals, and offer reward tiers to supporters. Backers can explore projects, select a tier, and contribute securely—tracking progress in real time.</p>
      <p>Our mission is to empower innovation with a clean, minimal experience that focuses on trust, transparency, and community.</p>
    </div>
  );
}
