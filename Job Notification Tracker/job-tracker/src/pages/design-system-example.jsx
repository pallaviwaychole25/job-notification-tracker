import React, { useState } from 'react';
import '../design-system/index.css';
import {
  TopBar,
  ContextHeader,
  MainContent,
  PrimaryWorkspace,
  SecondaryPanel,
  SecondaryPanelSection,
  ProofFooter,
  Button,
  Card
} from '../design-system/components';

export default function DesignSystemExample() {
  const [proofItems, setProofItems] = useState([
    { label: 'UI Built', checked: false },
    { label: 'Logic Working', checked: false },
    { label: 'Test Passed', checked: false },
    { label: 'Deployed', checked: false }
  ]);

  const handleProofCheck = (index) => {
    const updated = [...proofItems];
    updated[index].checked = !updated[index].checked;
    setProofItems(updated);
  };

  return (
    <div className="app-container">
      <TopBar
        projectName="KodNest Premium Build System"
        step={1}
        totalSteps={8}
        status="In Progress"
      />

      <ContextHeader
        title="Design System Example"
        subtitle="Demonstrating the calm, intentional, coherent design philosophy."
      />

      <MainContent>
        <PrimaryWorkspace>
          <Card>
            <h2>Primary Workspace</h2>
            <p style={{ marginTop: '16px' }}>
              This is where the main product interaction happens. Clean cards,
              predictable components, no crowding.
            </p>
          </Card>
        </PrimaryWorkspace>

        <SecondaryPanel>
          <SecondaryPanelSection
            title="Step Explanation"
            description="Short, clear explanation of what this step accomplishes."
            prompt="Copy this prompt and use it in Lovable to build the feature."
            actions={
              <>
                <Button variant="primary">Copy Prompt</Button>
                <Button variant="secondary">Build in Lovable</Button>
                <Button variant="secondary">It Worked</Button>
                <Button variant="secondary">Report Error</Button>
              </>
            }
          />
        </SecondaryPanel>
      </MainContent>

      <ProofFooter items={proofItems} onCheck={handleProofCheck} />
    </div>
  );
}
