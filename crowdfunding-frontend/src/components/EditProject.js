import React, { useEffect, useState } from 'react';
import { getProject, updateProject } from '../api';
import { useNavigate, useParams } from 'react-router-dom';

function usd(n){ return `$${Number(n||0).toLocaleString('en-US', {maximumFractionDigits:2})}`; }

export default function EditProject(){
  const { id } = useParams();
  const nav = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [goal, setGoal] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [rewards, setRewards] = useState([]);
  const [rewardDesc, setRewardDesc] = useState('');
  const [rewardMin, setRewardMin] = useState('');

  useEffect(()=>{
    getProject(id).then(p => {
      setTitle(p.title || '');
      setDescription(p.description || '');
      setGoal(p.fundingGoal || '');
      setImageUrl(p.imageUrl || '');
      setRewards(p.rewards || []);
    }).catch(err=>alert(err.message||'Failed to load project'));
  }, [id]);

  function addReward(e) {
    e.preventDefault();
    if (!rewardDesc || !rewardMin) return;
    setRewards([...rewards, { description: rewardDesc, minimumContribution: Number(rewardMin) }]);
    setRewardDesc('');
    setRewardMin('');
  }
  function removeReward(idx) {
    setRewards(rewards.filter((_, i) => i !== idx));
  }

  async function submit(e){
    e.preventDefault();
    const project = {
      title, description,
      fundingGoal: Number(goal),
      imageUrl,
      rewards
    };
    try {
      await updateProject(id, project);
      nav(`/projects/${id}`);
    } catch(err){
      alert(err.message || 'Update project failed');
    }
  }

  return (
    <div style={{maxWidth:700, background:'#fffbe6', borderRadius:8, padding:24, margin:'24px auto', boxShadow:'0 1px 6px rgba(0,0,0,0.04)'}}>
      <h3 style={{color:'#111'}}>Edit Project</h3>
      <form onSubmit={submit}>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" required />
        <textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description" rows={6} required />
        <input value={imageUrl} onChange={e=>setImageUrl(e.target.value)} placeholder="Image URL (optional)" />
        <input value={goal} onChange={e=>setGoal(e.target.value)} placeholder="Goal amount (USD)" required />
        <div style={{margin:'6px 0', color:'#555'}}>Preview goal: {usd(goal)}</div>
        <div style={{margin:'16px 0'}}>
          <h4>Rewards</h4>
          <div style={{display:'flex', gap:8, marginBottom:8}}>
            <input value={rewardDesc} onChange={e=>setRewardDesc(e.target.value)} placeholder="Reward description" style={{flex:2}} />
            <input value={rewardMin} onChange={e=>setRewardMin(e.target.value)} placeholder="Min amount (USD)" type="number" style={{width:160}} />
            <button onClick={addReward} style={{background:'#111', color:'#fdf6e3'}}>Add</button>
          </div>
          <ul style={{listStyle:'none', padding:0}}>
            {rewards.map((r, i) => (
              <li key={i} style={{background:'#fdf6e3', border:'1px solid #e5d8b0', borderRadius:6, margin:'4px 0', padding:'6px 10px', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <span><strong>{r.description}</strong> (Min: {usd(r.minimumContribution)})</span>
                <button type="button" onClick={()=>removeReward(i)} style={{background:'#e5d8b0', color:'#111', fontSize:12, padding:'2px 8px'}}>Remove</button>
              </li>
            ))}
          </ul>
        </div>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
