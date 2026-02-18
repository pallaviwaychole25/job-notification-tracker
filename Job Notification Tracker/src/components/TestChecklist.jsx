import React, { useState, useEffect } from 'react';
import './TestChecklist.css';

const TEST_ITEMS = [
  {
    label: 'Preferences persist after refresh',
    howTo: 'Change preferences, refresh, and verify settings remain.'
  },
  {
    label: 'Match score calculates correctly',
    howTo: 'Check job cards for accurate match scores.'
  },
  {
    label: '"Show only matches" toggle works',
    howTo: 'Toggle and verify only matching jobs are shown.'
  },
  {
    label: 'Save job persists after refresh',
    howTo: 'Save a job, refresh, and ensure it remains saved.'
  },
  {
    label: 'Apply opens in new tab',
    howTo: 'Click Apply and confirm a new tab opens.'
  },
  {
    label: 'Status update persists after refresh',
    howTo: 'Change job status, refresh, and verify update.'
  },
  {
    label: 'Status filter works correctly',
    howTo: 'Filter by status and check results.'
  },
  {
    label: 'Digest generates top 10 by score',
    howTo: 'Generate digest and confirm top 10 jobs.'
  },
  {
    label: 'Digest persists for the day',
    howTo: 'Generate digest, reload, and confirm it persists.'
  },
  {
    label: 'No console errors on main pages',
    howTo: 'Open dev tools and check for errors.'
  }
];

const STORAGE_KEY = 'jt_test_checklist';

export default function TestChecklist() {
  const [checked, setChecked] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : Array(TEST_ITEMS.length).fill(false);
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked]);

  const passed = checked.filter(Boolean).length;
  const allPassed = passed === TEST_ITEMS.length;

  const reset = () => setChecked(Array(TEST_ITEMS.length).fill(false));

  return (
    <div className="test-checklist-container">
      <div className="test-summary">
        <span className="test-summary-main">Tests Passed: {passed} / {TEST_ITEMS.length}</span>
        {!allPassed && (
          <span className="test-warning">Resolve all issues before shipping.</span>
        )}
        <button className="test-reset-btn" onClick={reset}>Reset Test Status</button>
      </div>
      <ul className="test-checklist">
        {TEST_ITEMS.map((item, i) => (
          <li key={item.label} className="test-checklist-item">
            <label>
              <input
                type="checkbox"
                checked={checked[i]}
                onChange={() => {
                  const next = [...checked];
                  next[i] = !next[i];
                  setChecked(next);
                }}
              />
              <span>{item.label}</span>
              <span className="test-tooltip" title={item.howTo}> ⓘ </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
