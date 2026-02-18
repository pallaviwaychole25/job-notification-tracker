import React, { useEffect, useState } from 'react';

const STORAGE_KEYS = {
  checklist: 'jt_test_checklist',
  links: 'jt_proof_links'
};

export default function JTShipPage() {
  const [allPassed, setAllPassed] = useState(false);
  const [allLinksProvided, setAllLinksProvided] = useState(false);
  const [isShipped, setIsShipped] = useState(false);

  useEffect(() => {
    const checklistSaved = localStorage.getItem(STORAGE_KEYS.checklist);
    const linksSaved = localStorage.getItem(STORAGE_KEYS.links);
    
    if (checklistSaved) {
      const checked = JSON.parse(checklistSaved);
      setAllPassed(checked.length === 10 && checked.every(Boolean));
    }
    
    if (linksSaved) {
      const links = JSON.parse(linksSaved);
      setAllLinksProvided(links.lovable && links.github && links.deployed);
    }
    
    setIsShipped(checklistSaved && linksSaved && 
      JSON.parse(checklistSaved).every(Boolean) && 
      JSON.parse(linksSaved).lovable && 
      JSON.parse(linksSaved).github && 
      JSON.parse(linksSaved).deployed);
  }, []);

  if (!allPassed || !allLinksProvided) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f7fafd',
        fontFamily: 'Inter, sans-serif',
        flexDirection: 'column',
      }}>
        <div style={{
          background: '#fff',
          borderRadius: 16,
          boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
          padding: '40px 36px',
          textAlign: 'center',
          maxWidth: 480
        }}>
          <h2 style={{ color: '#2d8cff', marginBottom: 16 }}>Ship Locked</h2>
          <p style={{ color: '#222', fontSize: '1rem', marginBottom: 20 }}>
            Complete requirements before shipping:
          </p>
          <ul style={{ textAlign: 'left', color: '#222', lineHeight: 1.8, marginBottom: 20 }}>
            <li style={{ color: allPassed ? '#4caf50' : '#f44336' }}>
              {allPassed ? '✓' : '✗'} All 10 test checklist items passed
            </li>
            <li style={{ color: allLinksProvided ? '#4caf50' : '#f44336' }}>
              {allLinksProvided ? '✓' : '✗'} All 3 links provided
            </li>
          </ul>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            {!allPassed && (
              <a href="/jt/07-test" style={{ color: '#2d8cff', textDecoration: 'underline', fontWeight: 500 }}>
                Test Checklist
              </a>
            )}
            {!allLinksProvided && (
              <a href="/jt/proof" style={{ color: '#2d8cff', textDecoration: 'underline', fontWeight: 500 }}>
                Proof Page
              </a>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f7fafd', fontFamily: 'Inter, sans-serif' }}>
      <div style={{
        maxWidth: 520,
        margin: '60px auto',
        background: '#fff',
        borderRadius: 16,
        boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
        padding: '40px 36px',
        textAlign: 'center',
      }}>
        <div style={{
          background: '#e8f5e9',
          border: '1px solid #c8e6c9',
          borderRadius: 8,
          padding: '20px',
          marginBottom: 24,
          color: '#2e7d32',
          fontSize: '1.1rem',
          fontWeight: 500
        }}>
          Project 1 Shipped Successfully.
        </div>
        <p style={{ color: '#222', fontSize: '1rem', marginBottom: 20 }}>
          All requirements met. Your project is ready for submission.
        </p>
        <a href="/jt/proof" style={{
          display: 'inline-block',
          padding: '12px 24px',
          background: '#2d8cff',
          color: '#fff',
          textDecoration: 'none',
          borderRadius: 8,
          fontWeight: 600
        }}>
          View Proof Page
        </a>
      </div>
    </div>
  );
}
