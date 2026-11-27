import './public-demo.css';

const metrics = [
  ['93.51%', 'Test accuracy'],
  ['95.10%', 'Fraud precision'],
  ['90.65%', 'Fraud recall'],
  ['92.82%', 'Fraud F1'],
  ['0.9610', 'ROC–AUC'],
];

function Shield() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 4 40 10v12c0 10-6.8 17.8-16 22C14.8 39.8 8 32 8 22V10L24 4Z" stroke="currentColor" strokeWidth="2" />
      <path d="m17 24 5 5 10-11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionLabel({ children }: { children: string }) {
  return <div className="pd-eyebrow"><span />{children}</div>;
}

export default function PublicDemo() {
  return (
    <div className="public-site">
      <header className="pd-header">
        <a className="pd-brand" href="#top" aria-label="FAKE JOB TRAP home">
          <span className="pd-mark"><Shield /></span>
          <span>FAKE JOB <b>TRAP</b></span>
        </a>
        <div className="pd-header-meta"><span className="pd-dot" /> Academic project · CDS301</div>
      </header>

      <main id="top">
        <section className="pd-hero">
          <div>
            <SectionLabel>RECRUITMENT SCAM RESEARCH PROTOTYPE</SectionLabel>
            <h1>Detect recruitment<br /><span>red flags</span> before you apply.</h1>
            <p className="pd-lede">FAKE JOB TRAP explores how a Bidirectional LSTM can screen job-ad text for patterns associated with recruitment fraud.</p>
            <div className="pd-unavailable" role="status">
              <span className="pd-alert-mark">!</span>
              <div><strong>Live public prediction is unavailable</strong><p>The public site is informational only. It does not accept job ads, call a prediction API, or run the model.</p></div>
            </div>
            <a className="pd-cta" href="#approach">Explore the project <span aria-hidden="true">↓</span></a>
          </div>
          <div className="pd-hero-art" aria-hidden="true">
            <div className="pd-orbit pd-orbit-one" /><div className="pd-orbit pd-orbit-two" />
            <div className="pd-shield"><Shield /></div>
            <span className="pd-float pd-float-top">TEXT CLASSIFICATION</span>
            <span className="pd-float pd-float-bottom">ADVISORY SCREENING</span>
          </div>
        </section>

        <section className="pd-section" id="approach">
          <div className="pd-section-heading"><div><SectionLabel>01 / THE PROBLEM</SectionLabel><h2>Scams can look like opportunity.</h2></div><p>Fraudulent recruitment posts can put job seekers at risk of financial loss and exposure of personal information. This project investigates text-based screening as an early, advisory signal.</p></div>
          <div className="pd-card-grid pd-three">
            <article className="pd-card"><span className="pd-card-index">01</span><h3>Misleading offers</h3><p>A job advertisement may imitate legitimate hiring language while concealing a deceptive purpose.</p></article>
            <article className="pd-card"><span className="pd-card-index">02</span><h3>Real consequences</h3><p>Applicants may lose money, share sensitive information, or spend time pursuing a nonexistent role.</p></article>
            <article className="pd-card"><span className="pd-card-index">03</span><h3>Careful screening</h3><p>Automated text analysis can help prioritize review, but cannot verify an employer or establish fraud by itself.</p></article>
          </div>
        </section>

        <section className="pd-section pd-solution">
          <div className="pd-section-heading"><div><SectionLabel>02 / THE PROPOSED SOLUTION</SectionLabel><h2>A second look at job-ad text.</h2></div><p>The local prototype accepts a job description and uses its trained BiLSTM to return an advisory label and an uncalibrated score. The public information site does not provide that live functionality.</p></div>
          <div className="pd-flow" aria-label="Proposed local application flow">
            <div><span>01</span><strong>Job-ad text</strong><small>Manual entry or supported file</small></div><b aria-hidden="true">→</b>
            <div><span>02</span><strong>Text preparation</strong><small>Consistent normalization and tokenization</small></div><b aria-hidden="true">→</b>
            <div><span>03</span><strong>BiLSTM model</strong><small>Sequence-based classification</small></div><b aria-hidden="true">→</b>
            <div><span>04</span><strong>Advisory result</strong><small>Requires independent verification</small></div>
          </div>
        </section>

        <section className="pd-section">
          <div className="pd-section-heading"><div><SectionLabel>03 / MODEL DESIGN</SectionLabel><h2>Read context in both directions.</h2></div><p>A BiLSTM processes the token sequence from beginning to end and from end to beginning. The two contextual representations feed a compact binary classifier.</p></div>
          <div className="pd-model-panel">
            <div className="pd-model-steps">
              <div><span className="pd-model-icon">01</span><strong>Tokens</strong><small>Vocabulary learned from training text</small></div><i aria-hidden="true">→</i>
              <div><span className="pd-model-icon">02</span><strong>Embedding</strong><small>64-dimensional word vectors</small></div><i aria-hidden="true">→</i>
              <div><span className="pd-model-icon">03</span><strong>BiLSTM</strong><small>32 hidden units per direction</small></div><i aria-hidden="true">→</i>
              <div><span className="pd-model-icon">04</span><strong>Classifier</strong><small>Dropout 0.35 · one output logit</small></div>
            </div>
            <p className="pd-model-note">Training uses BCEWithLogitsLoss. The sigmoid-derived score is uncalibrated and is not a measure of certainty.</p>
          </div>
        </section>

        <section className="pd-section pd-data-section">
          <div className="pd-section-heading"><div><SectionLabel>04 / DATA & PREPROCESSING</SectionLabel><h2>What the evaluation represents.</h2></div><p>The selected balanced English corpus is derived from EMSCAD-related job-ad data. Its provenance and underlying advertisement rights are unresolved; it is not an independent collection.</p></div>
          <div className="pd-data-grid">
            <div className="pd-data-facts">
              <div><strong>1,732</strong><span>downloaded rows</span></div><div><strong>866 / 866</strong><span>legitimate / fraudulent</span></div><div><strong>1,542</strong><span>unique rows after duplicate handling</span></div>
            </div>
            <div className="pd-method-card"><h3>Leakage-aware preparation</h3><ul><li>Combines job title, company profile, description, requirements, and benefits.</li><li>Removes 190 repeated rows across 54 identical-text groups; conflicting labels were not found.</li><li>Splits identical normalized text groups together to prevent cross-split overlap.</li><li>Fits the vocabulary on training text only.</li></ul><div className="pd-splits"><span>Train <b>1,079</b></span><span>Validation <b>232</b></span><span>Test <b>231</b></span></div></div>
          </div>
          <p className="pd-rights-note"><strong>Rights notice:</strong> GPLSI's hosted dataset card declares CC BY 4.0, but that declaration does not independently establish rights in all underlying job ads. The EMSCAD paper's CC BY notice applies to the paper. The dataset and trained-model public-use rights remain unresolved.</p>
        </section>

        <section className="pd-metrics-section">
          <div className="pd-section-heading"><div><SectionLabel>05 / HELD-OUT TEST RESULTS</SectionLabel><h2>Measured on this dataset split.</h2></div><p>These are the project's reported held-out test results—not an estimate of performance on current job-market postings.</p></div>
          <div className="pd-metrics">{metrics.map(([value, label]) => <div className="pd-metric" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
          <div className="pd-confusion"><strong>Confusion matrix</strong><span>Actual legitimate → 119 correctly legitimate · 5 false alarms</span><span>Actual fraudulent → 97 detected · 10 missed</span></div>
          <p className="pd-caveat">Small, balanced, same-source data; EMSCAD lineage; no independent external validation. The results do not establish real-world or current-market generalization. Fraud and legitimate labels are model assessments, not proof.</p>
        </section>

        <section className="pd-section">
          <div className="pd-section-heading"><div><SectionLabel>06 / SYSTEM ARCHITECTURE</SectionLabel><h2>Local prototype architecture.</h2></div><p>The public site is a static project overview. It is intentionally disconnected from the local FastAPI service and saved model.</p></div>
          <div className="pd-architecture" aria-label="Local architecture: user to React frontend to FastAPI backend to preprocessing to PyTorch BiLSTM to result display">
            <span>User</span><b>→</b><span>React + TypeScript</span><b>→</b><span>FastAPI</span><b>→</b><span>Preprocessing</span><b>→</b><span>PyTorch BiLSTM</span><b>→</b><span>Advisory result</span>
          </div>
          <div className="pd-tech"><span>Python</span><span>PyTorch</span><span>FastAPI</span><span>React</span><span>TypeScript</span><span>Vite</span></div>
        </section>

        <section className="pd-section pd-limitations">
          <div className="pd-section-heading"><div><SectionLabel>07 / LIMITATIONS & NEXT STEPS</SectionLabel><h2>A prototype, not a trust decision.</h2></div><p>Text-only screening cannot replace checking the company, recruiter, contact details, and application process through independently verified channels.</p></div>
          <div className="pd-card-grid pd-two">
            <article className="pd-card"><h3>Known limitations</h3><ul><li>Small, balanced historical dataset with EMSCAD lineage.</li><li>No independent external validation or score calibration.</li><li>Potential source and time-period bias; test results may overstate performance elsewhere.</li><li>Underlying dataset/model public-use rights are not cleared.</li></ul></article>
            <article className="pd-card"><h3>Future improvements</h3><ul><li>Obtain a rights-cleared, independently sourced dataset.</li><li>Validate on current, external data before making performance claims.</li><li>Study calibration, multilingual text, and transparent explanations.</li><li>Review privacy, security, and deployment requirements before any live service.</li></ul></article>
          </div>
        </section>
      </main>

      <footer className="pd-footer"><a className="pd-brand" href="#top"><span className="pd-mark"><Shield /></span><span>FAKE JOB <b>TRAP</b></span></a><p>Academic prototype · Informational site only · No live public prediction</p><a href="https://www.mdpi.com/1999-5903/9/1/6" target="_blank" rel="noreferrer">EMSCAD research paper ↗</a></footer>
    </div>
  );
}
