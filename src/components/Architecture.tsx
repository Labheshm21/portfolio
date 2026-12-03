import { ArrowRight, Braces, Database, Fingerprint, Network, Workflow } from 'lucide-react';

export function Pipeline({ steps, label }: { steps: string[]; label: string }) {
  return <ol className="pipeline" aria-label={label}>
    {steps.map((step, index) => <li key={step}><span className="pipeline-node"><span className="node-index">0{index + 1}</span>{step}</span>{index < steps.length - 1 && <ArrowRight size={14} aria-hidden="true" />}</li>)}
  </ol>;
}

export function AgentDiagram({ lab = false }: { lab?: boolean }) {
  return <div className={'agent-diagram' + (lab ? ' lab-diagram' : '')} role="img" aria-label={lab ? 'Conceptual feedback loop: an agent acts, observes feedback, evaluates the outcome, and adapts its next decision. This is a research direction, not an experiment result.' : 'Conceptual agent architecture connecting requests, retrieval, tools, and evaluation around an agent runtime.'}>
    <svg className="diagram-wires" viewBox="0 0 480 360" aria-hidden="true">
      <path className="wire" d="M95 85 H205 Q240 85 240 120 V180 M385 85 H275 Q240 85 240 120 M95 275 H205 Q240 275 240 240 V180 M385 275 H275 Q240 275 240 240" />
      <path className="wire wire-loop" d="M95 85 V255 Q95 275 115 275 H365 Q385 275 385 255 V105 Q385 85 365 85" />
      <path className="signal" d="M95 85 H205 Q240 85 240 120 V180" />
      <path className="signal signal-delay" d="M240 180 V240 Q240 275 275 275 H385" />
      <path className="signal signal-loop" d="M385 275 V105 Q385 85 365 85 H275 Q240 85 240 120 V180" />
      <circle cx="240" cy="180" r="75" className="diagram-orbit" />
      <circle cx="240" cy="180" r="90" className="diagram-orbit outer" />
    </svg>
    <div className="diagram-node node-input"><Braces size={18} /><span>{lab ? 'ACTION' : 'REQUEST'}</span><small>{lab ? 'Agent decision' : 'User intent'}</small></div>
    <div className="diagram-node node-retrieval"><Database size={18} /><span>{lab ? 'OBSERVATION' : 'RETRIEVAL'}</span><small>{lab ? 'Environment' : 'Relevant context'}</small></div>
    <div className="diagram-core"><Network size={31} strokeWidth={1.4} /><strong>{lab ? 'Adaptive agent' : 'Agent runtime'}</strong><span>{lab ? 'RESEARCH IN PROGRESS' : 'REASON · ACT · EVALUATE'}</span></div>
    <div className="diagram-node node-tools"><Workflow size={18} /><span>{lab ? 'ADAPTATION' : 'TOOLS'}</span><small>{lab ? 'Next decision' : 'APIs & actions'}</small></div>
    <div className="diagram-node node-evaluation"><Fingerprint size={18} /><span>EVALUATION</span><small>{lab ? 'Feedback signal' : 'Grounded outcomes'}</small></div>
  </div>;
}
