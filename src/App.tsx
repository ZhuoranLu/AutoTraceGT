import { CopyCitation } from './CopyCitation';

const authors = [
  ['Zhuoran Lu', '1'],
  ['Jie Gao', '2'],
  ['Yangyang Yu', '3'],
  ['Zhuoyan Li', '1'],
  ['Nan Jiang', '5'],
  ['Yibo Meng', '6'],
  ['Chengxi Zang', '6'],
  ['Ziang Xiao', '2'],
] as const;

const stages = [
  {
    number: '01',
    title: 'Open coding',
    body: 'OpenCode reads long trajectories in chunks and anchors behavioral codes to exact spans and quotes.',
    tone: 'green',
  },
  {
    number: '02',
    title: 'Axial coding',
    body: 'AxialCode groups codes into categories and typed relations while retaining their evidence pointers.',
    tone: 'purple',
  },
  {
    number: '03',
    title: 'Constant comparison',
    body: 'Manage compares each batch with a versioned codebook and records every add, merge, split, flag, and relation update.',
    tone: 'gold',
  },
  {
    number: '04',
    title: 'Theory building',
    body: 'TheoreticalCode reads the saturated codebook and revision log to form a core category and corpus-level narrative.',
    tone: 'lavender',
  },
] as const;

const taxonomyResults = [
  { dataset: 'ALFWorld', recall: '75.0%', precision: '60.0%', match: '82.4%' },
  { dataset: 'GAIA', recall: '73.7%', precision: '63.2%', match: '58.0%' },
  { dataset: 'WebShop', recall: '90.9%', precision: '88.9%', match: '87.9%' },
] as const;

const citation = [
  '@inproceedings{lu2026groundedtheory,',
  '  title={Using Grounded Theory for Agent Behavior Analysis at Scale},',
  '  author={Lu, Zhuoran and Gao, Jie and Yu, Yangyang and Li, Zhuoyan and Jiang, Nan and Meng, Yibo and Zang, Chengxi and Xiao, Ziang},',
  '  booktitle={Findings of the Association for Computational Linguistics: EMNLP 2026},',
  '  year={2026},',
  '  publisher={Association for Computational Linguistics}',
  '}',
].join('\n');

const asset = (path: string) => import.meta.env.BASE_URL + path;

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <nav className="page-shell site-nav" aria-label="Primary navigation">
          <a className="wordmark" href="#top" aria-label="AutoTraceGT home">
            <span className="wordmark-mark" aria-hidden="true">A</span>
            <span>AutoTraceGT</span>
          </a>
          <div className="nav-links">
            <a href="#abstract">Abstract</a>
            <a href="#method">Method</a>
            <a href="#evidence">Evidence</a>
            <a href="#citation">Citation</a>
          </div>
          <a
            className="nav-paper"
            href={asset('pdfs/using-grounded-theory-for-agent-behavior-analysis.pdf')}
            target="_blank"
            rel="noreferrer"
          >
            Paper <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main id="main-content">
        <section className="publication-hero" id="top">
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="page-shell hero-content">
            <p className="eyebrow">Findings of EMNLP 2026</p>
            <h1>Using Grounded Theory for Agent Behavior Analysis at Scale</h1>
            <p className="hero-deck">
              Turning agent trajectories into task-specific, auditable
              behavioral taxonomies and theories.
            </p>

            <div className="author-list" aria-label="Authors">
              {authors.map(([name, affiliation], index) => (
                <span key={name}>
                  {name}<sup>{affiliation}</sup>{index < authors.length - 1 ? ',' : ''}
                </span>
              ))}
            </div>

            <div className="affiliations">
              <span><sup>1</sup>Purdue University</span>
              <span><sup>2</sup>Johns Hopkins University</span>
              <span><sup>3</sup>Stevens Institute of Technology</span>
              <span><sup>5</sup>University of Texas at El Paso</span>
              <span><sup>6</sup>Cornell University</span>
            </div>

            <p className="correspondence">
              Correspondence: <a href="mailto:ziang.xiao@jhu.edu">ziang.xiao@jhu.edu</a>
            </p>

            <div className="hero-actions" aria-label="Paper resources">
              <a
                className="button button-primary"
                href={asset('pdfs/using-grounded-theory-for-agent-behavior-analysis.pdf')}
                target="_blank"
                rel="noreferrer"
              >
                <span aria-hidden="true">↗</span> Paper
              </a>
              <a
                className="button button-secondary"
                href="https://anonymous.4open.science/r/Agent-Behavior-Analysis-411E"
                target="_blank"
                rel="noreferrer"
              >
                <span aria-hidden="true">⌘</span> Code
              </a>
              <a className="button button-secondary" href="mailto:ziang.xiao@jhu.edu">
                <span aria-hidden="true">@</span> Contact
              </a>
            </div>
          </div>
        </section>

        <section className="teaser-section" aria-labelledby="teaser-title">
          <div className="page-shell">
            <div className="section-heading centered">
              <p className="section-kicker">Multi-agent qualitative coding</p>
              <h2 id="teaser-title">From trajectories to grounded theory</h2>
              <p>
                Open, axial, and theoretical coding are joined by constant
                comparison and an explicit saturation criterion.
              </p>
            </div>
            <figure className="figure-card overview-figure">
              <a
                className="image-zoom"
                href={asset('images/framework.webp')}
                target="_blank"
                rel="noreferrer"
                aria-label="Open the AutoTraceGT pipeline figure at full resolution"
              >
                <span className="scroll-frame method-frame">
                  <img
                    src={asset('images/framework.webp')}
                    width="1377"
                    height="831"
                    alt="AutoTraceGT pipeline with open coding, axial coding, codebook management, and theoretical coding agents"
                    fetchPriority="high"
                  />
                </span>
              </a>
              <figcaption>
                AutoTraceGT maintains categories, relations, and an append-only
                revision log as the codebook moves toward saturation.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="abstract-section" id="abstract" aria-labelledby="abstract-title">
          <div className="page-shell abstract-layout">
            <div>
              <p className="section-kicker">Abstract</p>
              <h2 id="abstract-title">Analyzing what agents actually do</h2>
            </div>
            <div className="abstract-copy">
              <p>
                Understanding agent behavior requires methods that scale to
                thousands of trajectories and surface new patterns in long,
                often unfamiliar tasks where pre-built classifiers fall short.
                We bring grounded theory into agent trajectory analysis: a
                six-decade-old qualitative method with a principled saturation
                criterion and an auditable trail from data to theory.
              </p>
              <p>
                Across six trajectory corpora, AutoTraceGT produces codebooks
                that recover 73–91% of the failure modes in human-annotated
                taxonomies and surface additional patterns those taxonomies
                miss. The emergent theoretical narrative aligns with prior
                expert accounts, while the codebook provides useful features
                for downstream failure forecasting.
              </p>
            </div>
          </div>
        </section>

        <section className="problem-section" aria-labelledby="problem-title">
          <div className="page-shell problem-grid">
            <div className="problem-copy">
              <p className="section-kicker">Why qualitative analysis?</p>
              <h2 id="problem-title">Success scores hide behavior.</h2>
              <p className="lead">
                Aggregate outcomes tell us whether an agent finished. They do
                not explain which decisions sustained progress, which clues
                were ignored, or why a locally reasonable trajectory failed.
              </p>
              <div className="comparison-list">
                <div>
                  <span className="comparison-label">Process-blind</span>
                  <p>Lengths, retries, token counts, and final status.</p>
                </div>
                <div>
                  <span className="comparison-label is-accent">Process-grounded</span>
                  <p>Behaviors tied to exact steps, quotes, and evolving context.</p>
                </div>
              </div>
            </div>
            <figure className="motivation-card">
              <a
                href={asset('images/motivation.webp')}
                target="_blank"
                rel="noreferrer"
                aria-label="Open the motivation figure at full resolution"
              >
                <img
                  src={asset('images/motivation.webp')}
                  width="1200"
                  height="1798"
                  loading="lazy"
                  alt="A failed agent trajectory contrasted with process-blind metadata and grounded behavioral descriptions"
                />
              </a>
            </figure>
          </div>
        </section>

        <section className="method-section" id="method" aria-labelledby="method-title">
          <div className="page-shell">
            <div className="section-heading split-heading">
              <div>
                <p className="section-kicker">How AutoTraceGT works</p>
                <h2 id="method-title">An iterative path from evidence to theory</h2>
              </div>
              <p>
                Each stage has a distinct role. Local evidence is created only
                during open coding; later stages organize, compare, and
                synthesize without inventing new trajectory evidence.
              </p>
            </div>

            <ol className="stage-grid">
              {stages.map((stage) => (
                <li className={'stage-card tone-' + stage.tone} key={stage.number}>
                  <span className="stage-number">{stage.number}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.body}</p>
                </li>
              ))}
            </ol>

            <div className="method-note">
              <span className="method-note-label">Stopping rule</span>
              <p>
                The main experiments use batches of 30 trajectories and stop
                when the add rate stays below 0.2 for two consecutive rounds.
              </p>
            </div>
          </div>
        </section>

        <section className="audit-section" aria-labelledby="audit-title">
          <div className="page-shell">
            <div className="section-heading centered">
              <p className="section-kicker">Auditability</p>
              <h2 id="audit-title">Every theory can be traced back.</h2>
              <p>
                The evidence chain links theoretical patterns to codebook
                categories, codebook edits, open codes, and exact trajectory
                spans.
              </p>
            </div>
            <figure className="figure-card audit-figure">
              <a
                className="image-zoom"
                href={asset('images/audit-trace.webp')}
                target="_blank"
                rel="noreferrer"
                aria-label="Open the audit trace figure at full resolution"
              >
                <span className="scroll-frame trace-frame">
                  <img
                    src={asset('images/audit-trace.webp')}
                    width="2800"
                    height="640"
                    loading="lazy"
                    alt="An evidence chain from agent trajectory spans through open and axial coding to a theoretical pattern"
                  />
                </span>
              </a>
              <figcaption>
                An auditable drill-down from a corpus-level pattern to the
                trajectory evidence supporting it. Open full resolution to
                inspect the labels.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="evidence-section" id="evidence" aria-labelledby="evidence-title">
          <div className="page-shell">
            <div className="section-heading split-heading">
              <div>
                <p className="section-kicker">Empirical evidence</p>
                <h2 id="evidence-title">Saturation, recovery, and stability</h2>
              </div>
              <p>
                The evaluation tests both what the pipeline discovers and
                whether its iterative process behaves consistently across
                repeated runs and backbone models.
              </p>
            </div>

            <div className="stat-grid" aria-label="Key results">
              <article className="stat-card">
                <strong>73–91%</strong>
                <span>failure-mode recall against human taxonomies</span>
              </article>
              <article className="stat-card">
                <strong>0.929</strong>
                <span>median same-configuration replicate similarity</span>
              </article>
              <article className="stat-card">
                <strong>6 × 4</strong>
                <span>trajectory corpora × backbone LLMs studied</span>
              </article>
            </div>

            <article className="result-panel">
              <div className="result-copy">
                <p className="result-index">01 / Saturation</p>
                <h3>The codebook stabilizes as comparison continues.</h3>
                <p>
                  New-category additions fall while confirmations rise,
                  category count levels off, and trajectory coverage approaches
                  saturation.
                </p>
              </div>
              <figure className="plot-card">
                <a
                  href={asset('images/convergence.webp')}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open the convergence plot at full resolution"
                >
                  <span className="scroll-frame convergence-frame">
                    <img
                      src={asset('images/convergence.webp')}
                      width="1966"
                      height="358"
                      loading="lazy"
                      alt="Four plots showing codebook actions, category count, and trajectory coverage converging over rounds"
                    />
                  </span>
                </a>
              </figure>
            </article>

            <div className="taxonomy-block">
              <div className="taxonomy-intro">
                <p className="result-index">02 / Human-taxonomy recovery</p>
                <h3>Emergent codebooks recover known failure modes—and add valid ones.</h3>
                <p>
                  Two annotators agreed that all 17 evaluated categories absent
                  from the reference taxonomies were valid; 14 were unanimously
                  judged failure-related.
                </p>
              </div>
              <div className="taxonomy-grid">
                {taxonomyResults.map((result) => (
                  <article className="taxonomy-card" key={result.dataset}>
                    <h4>{result.dataset}</h4>
                    <strong>{result.recall}</strong>
                    <span className="primary-metric">Recall</span>
                    <dl>
                      <div>
                        <dt>Precision</dt>
                        <dd>{result.precision}</dd>
                      </div>
                      <div>
                        <dt>Trajectory match</dt>
                        <dd>{result.match}</dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            </div>

            <article className="stability-block">
              <div className="stability-copy">
                <p className="result-index">03 / Reproducibility</p>
                <h3>Repeated runs converge on similar behavioral structure.</h3>
                <p>
                  Same-configuration codebooks reach 0.929 median cosine
                  similarity, above a 0.901 cross-configuration null threshold.
                  Cross-model comparisons on the same dataset also exceed their
                  permutation nulls.
                </p>
              </div>
              <div className="stability-plots">
                <figure className="plot-card compact">
                  <a href={asset('images/within-config.webp')} target="_blank" rel="noreferrer">
                    <img
                      src={asset('images/within-config.webp')}
                      width="966"
                      height="365"
                      loading="lazy"
                      alt="Within-configuration replicate codebook coverage similarities"
                    />
                  </a>
                  <figcaption>Replicate stability within each configuration.</figcaption>
                </figure>
                <figure className="plot-card compact">
                  <a href={asset('images/within-dataset.webp')} target="_blank" rel="noreferrer">
                    <img
                      src={asset('images/within-dataset.webp')}
                      width="1271"
                      height="425"
                      loading="lazy"
                      alt="Same-dataset cross-model codebook similarity compared with null distributions"
                    />
                  </a>
                  <figcaption>Cross-model stability within each dataset.</figcaption>
                </figure>
              </div>
            </article>

            <aside className="forecast-card" aria-labelledby="forecast-title">
              <div className="forecast-badge" aria-hidden="true">04</div>
              <div>
                <p className="result-index">Downstream use</p>
                <h3 id="forecast-title">The taxonomy becomes a feature space for failure forecasting.</h3>
                <p>
                  AutoTraceGT features provide predictive signal from the first
                  half of a trajectory. Combined with complementary few-shot
                  features, they outperform both comparison baselines in 20 of
                  24 model–dataset–metric cells.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="scope-section" aria-labelledby="scope-title">
          <div className="page-shell scope-grid">
            <div>
              <p className="section-kicker">Responsible interpretation</p>
              <h2 id="scope-title">Patterns are hypotheses, not ground truth.</h2>
            </div>
            <div className="scope-copy">
              <p>
                AutoTraceGT is designed for offline corpus analysis. Its coding
                agents and evaluators may share model blind spots, and absolute
                coverage scores remain judge-conditional.
              </p>
              <p>
                The current evidence covers English-language, single-agent
                trajectories on public benchmarks. Discovered categories should
                guide human review rather than replace it.
              </p>
            </div>
          </div>
        </section>

        <section className="citation-section" id="citation" aria-labelledby="citation-title">
          <div className="page-shell citation-grid">
            <div>
              <p className="section-kicker">Citation</p>
              <h2 id="citation-title">Cite the paper</h2>
              <p className="citation-note">
                Findings of the Association for Computational Linguistics:
                EMNLP 2026.
              </p>
            </div>
            <div className="citation-card">
              <CopyCitation text={citation} />
              <pre><code>{citation}</code></pre>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-grid">
          <div>
            <strong>AutoTraceGT</strong>
            <p>Using Grounded Theory for Agent Behavior Analysis at Scale</p>
          </div>
          <p>
            Page adapted from the{' '}
            <a href="https://github.com/Nan-Jiang-Group/SQS" target="_blank" rel="noreferrer">
              SQS project page
            </a>{' '}
            and the{' '}
            <a href="https://github.com/eliahuhorwitz/Academic-project-page-template" target="_blank" rel="noreferrer">
              Academic Project Page Template
            </a>.
          </p>
        </div>
      </footer>
    </>
  );
}
