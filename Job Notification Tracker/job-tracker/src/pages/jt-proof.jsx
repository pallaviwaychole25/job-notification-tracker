import React, { useState, useEffect } from 'react';

const STEPS = [
  'Concept & Planning',
  'Core Features',
  'Match Scoring',
  'Digest System',
  'Status Tracking',
  'UI Polish',
  'Testing',
  'Deployment'
];

const STORAGE_KEYS = {
  links: 'jt_proof_links',
  checklist: 'jt_test_checklist'
};

export default function JTProofPage() {
  const [links, setLinks] = useState({
    lovable: '',
    github: '',
    deployed: ''
  });
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('Not Started');

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.links);
    if (saved) setLinks(JSON.parse(saved));
    updateStatus();
  }, []);

  const updateStatus = () => {
    const saved = localStorage.getItem(STORAGE_KEYS.links);
    const checklistSaved = localStorage.getItem(STORAGE_KEYS.checklist);
    
    const linksData = saved ? JSON.parse(saved) : { lovable: '', github: '', deployed: '' };
    const checklist = checklistSaved ? JSON.parse(checklistSaved) : [];
    
    const allLinksProvided = linksData.lovable && linksData.github && linksData.deployed;
    const allTestsPassed = checklist.length === 10 && checklist.every(Boolean);
    
    if (allLinksProvided && allTestsPassed) {
      setStatus('Shipped');
    } else if (allLinksProvided || checklist.some(Boolean)) {
      setStatus('In Progress');
    } else {
      setStatus('Not Started');
    }
  };

  const validateURL = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleChange = (field, value) => {
    const newLinks = { ...links, [field]: value };
    setLinks(newLinks);
    
    if (value && !validateURL(value)) {
      setErrors({ ...errors, [field]: 'Invalid URL format' });
    } else {
      const newErrors = { ...errors };
      delete newErrors[field];
      setErrors(newErrors);
      localStorage.setItem(STORAGE_KEYS.links, JSON.stringify(newLinks));
      updateStatus();
    }
  };

  const copySubmission = () => {
    const text = `------------------------------------------
Job Notification Tracker — Final Submission

Lovable Project:
${links.lovable}

GitHub Repository:
${links.github}

Live Deployment:
${links.deployed}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced
------------------------------------------`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const canCopy = links.lovable && links.github && links.deployed && Object.keys(errors).length === 0;

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f7fafd',
      fontFamily: 'Inter, sans-serif',
      padding: '60px 20px'
    }}>
      <div style={{
        maxWidth: 680,
        margin: '0 auto',
        background: '#fff',
        borderRadius: 16,
        boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
        padding: '40px 36px'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <h1 style={{ color: '#2d8cff', margin: 0 }}>Project 1 — Job Notification Tracker</h1>
          <span style={{
            padding: '6px 14px',
            borderRadius: 20,
            fontSize: '0.85rem',
            fontWeight: 600,
            background: status === 'Shipped' ? '#e8f5e9' : status === 'In Progress' ? '#fff3e0' : '#f5f5f5',
            color: status === 'Shipped' ? '#2e7d32' : status === 'In Progress' ? '#e65100' : '#666'
          }}>
            {status}
          </span>
        </div>

        {status === 'Shipped' && (
          <div style={{
            background: '#e8f5e9',
            border: '1px solid #c8e6c9',
            borderRadius: 8,
            padding: '16px 20px',
            marginBottom: 32,
            color: '#2e7d32',
            fontSize: '0.95rem'
          }}>
            Project 1 Shipped Successfully.
          </div>
        )}

        <section style={{ marginBottom: 36 }}>
          <h2 style={{ color: '#222', fontSize: '1.1rem', marginBottom: 16 }}>Step Completion Summary</h2>
          <div style={{ display: 'grid', gap: 10 }}>
            {STEPS.map((step, i) => (
              <div key={i} style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px 14px',
                background: '#f9fafb',
                borderRadius: 6,
                fontSize: '0.9rem'
              }}>
                <span style={{ color: '#222' }}>{step}</span>
                <span style={{ color: '#4caf50', fontWeight: 500 }}>Completed</span>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 36 }}>
          <h2 style={{ color: '#222', fontSize: '1.1rem', marginBottom: 16 }}>Artifact Collection</h2>
          
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', color: '#222', fontWeight: 500, marginBottom: 6 }}>
              Lovable Project Link *
            </label>
            <input
              type="text"
              value={links.lovable}
              onChange={(e) => handleChange('lovable', e.target.value)}
              placeholder="https://lovable.dev/projects/..."
              style={{
                width: '100%',
                padding: '10px 12px',
                border: errors.lovable ? '1px solid #f44336' : '1px solid #ddd',
                borderRadius: 6,
                fontSize: '0.95rem',
                fontFamily: 'inherit'
              }}
            />
            {errors.lovable && <span style={{ color: '#f44336', fontSize: '0.85rem' }}>{errors.lovable}</span>}
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', color: '#222', fontWeight: 500, marginBottom: 6 }}>
              GitHub Repository Link *
            </label>
            <input
              type="text"
              value={links.github}
              onChange={(e) => handleChange('github', e.target.value)}
              placeholder="https://github.com/username/repo"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: errors.github ? '1px solid #f44336' : '1px solid #ddd',
                borderRadius: 6,
                fontSize: '0.95rem',
                fontFamily: 'inherit'
              }}
            />
            {errors.github && <span style={{ color: '#f44336', fontSize: '0.85rem' }}>{errors.github}</span>}
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ display: 'block', color: '#222', fontWeight: 500, marginBottom: 6 }}>
              Deployed URL (Vercel or equivalent) *
            </label>
            <input
              type="text"
              value={links.deployed}
              onChange={(e) => handleChange('deployed', e.target.value)}
              placeholder="https://your-app.vercel.app"
              style={{
                width: '100%',
                padding: '10px 12px',
                border: errors.deployed ? '1px solid #f44336' : '1px solid #ddd',
                borderRadius: 6,
                fontSize: '0.95rem',
                fontFamily: 'inherit'
              }}
            />
            {errors.deployed && <span style={{ color: '#f44336', fontSize: '0.85rem' }}>{errors.deployed}</span>}
          </div>
        </section>

        <button
          onClick={copySubmission}
          disabled={!canCopy}
          style={{
            width: '100%',
            padding: '14px',
            background: canCopy ? '#2d8cff' : '#ccc',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            fontSize: '1rem',
            fontWeight: 600,
            cursor: canCopy ? 'pointer' : 'not-allowed',
            fontFamily: 'inherit'
          }}
        >
          {copied ? 'Copied!' : 'Copy Final Submission'}
        </button>
      </div>
    </div>
  );
}
