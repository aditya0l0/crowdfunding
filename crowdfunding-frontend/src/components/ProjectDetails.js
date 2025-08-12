import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProject, invest } from '../api';

function usd(n){ return `$${Number(n||0).toLocaleString('en-US', {maximumFractionDigits:2})}`; }

function ProgressBar({ value, max }) {
  const percent = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="progress-bar-bg">
      <div className="progress-bar-fill" style={{ width: percent + '%' }} />
    </div>
  );
}

export default function ProjectDetails({ user }){
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [amount, setAmount] = useState('');
  const [selectedReward, setSelectedReward] = useState(null);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardType: 'credit',
    cardholderName: '',
    expiryDate: '',
    cvv: ''
  });

  useEffect(()=>{
    getProject(id).then(setProject).catch(err=>console.error(err));
  }, [id]);

  function handlePaymentChange(e) {
    setPaymentData({
      ...paymentData,
      [e.target.name]: e.target.value
    });
  }

  async function handleFund(){
    if(!user){ alert('Please login to fund'); return; }
    if(!amount || Number(amount) <= 0){ alert('Enter valid amount'); return; }
    if(!selectedReward){ alert('Select a reward tier'); return; }
    if(!showPayment) { setShowPayment(true); return; }

    // Validate payment data
    if(!paymentData.cardNumber || !paymentData.cardholderName || !paymentData.expiryDate || !paymentData.cvv) {
      alert('Please fill in all payment details');
      return;
    }

    const inv = {
      amount: Number(amount),
      investorId: user.id,
      projectId: project.id,
      rewardId: selectedReward.id,
      payment: paymentData
    };

    try {
      await invest(inv);
      const updated = await getProject(id);
      setProject(updated);
      setAmount('');
      setSelectedReward(null);
      setShowPayment(false);
      setPaymentData({ cardNumber: '', cardType: 'credit', cardholderName: '', expiryDate: '', cvv: '' });
      alert('Thanks for funding!');
    } catch(err){
      alert(err.message || 'Funding failed');
    }
  }

  if(!project) return <div className="loading">Loading...</div>;

  return (
    <div className="project-details">
      {project.imageUrl && (
        <div className="project-image-container">
          <img src={project.imageUrl} alt={project.title} className="project-image" />
        </div>
      )}
      <div className="project-content">
        <h2 className="project-title">{project.title}</h2>
        <p className="project-description">{project.description}</p>
        <ProgressBar value={project.currentFunding} max={project.fundingGoal} />
        <p className="funding-info">
          <strong>Goal:</strong> {usd(project.fundingGoal)} &nbsp; 
          <strong>Current:</strong> {usd(project.currentFunding)}
        </p>
        
        <div className="rewards-section">
          <h4>Rewards</h4>
          <div className="rewards-list">
            {project.rewards && project.rewards.length > 0 ? (
              <div className="reward-options">
                {project.rewards.map(r => (
                  <label key={r.id} className={`reward-option ${selectedReward?.id===r.id ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="reward" 
                      checked={selectedReward?.id===r.id} 
                      onChange={()=>setSelectedReward(r)} 
                    />
                    <span><strong>{r.description}</strong> (Min: {usd(r.minimumContribution)})</span>
                  </label>
                ))}
              </div>
            ) : <span>No rewards specified.</span>}
          </div>
        </div>

        <div className="funding-section">
          <div className="funding-input">
            <input 
              value={amount} 
              onChange={e=>setAmount(e.target.value)} 
              placeholder="Amount (USD)" 
              className="amount-input"
            />
            <button onClick={handleFund} className="fund-button">
              {showPayment ? 'Complete Payment' : 'Fund Project'}
            </button>
          </div>

          {showPayment && (
            <div className="payment-form">
              <h4>Payment Information</h4>
              <div className="payment-fields">
                <div className="form-row">
                  <input
                    type="text"
                    name="cardholderName"
                    value={paymentData.cardholderName}
                    onChange={handlePaymentChange}
                    placeholder="Cardholder Name"
                    className="payment-input"
                  />
                  <select
                    name="cardType"
                    value={paymentData.cardType}
                    onChange={handlePaymentChange}
                    className="payment-input"
                  >
                    <option value="credit">Credit Card</option>
                    <option value="debit">Debit Card</option>
                  </select>
                </div>
                <input
                  type="text"
                  name="cardNumber"
                  value={paymentData.cardNumber}
                  onChange={handlePaymentChange}
                  placeholder="Card Number"
                  className="payment-input"
                  maxLength="16"
                />
                <div className="form-row">
                  <input
                    type="text"
                    name="expiryDate"
                    value={paymentData.expiryDate}
                    onChange={handlePaymentChange}
                    placeholder="MM/YY"
                    className="payment-input"
                    maxLength="5"
                  />
                  <input
                    type="text"
                    name="cvv"
                    value={paymentData.cvv}
                    onChange={handlePaymentChange}
                    placeholder="CVV"
                    className="payment-input"
                    maxLength="4"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
