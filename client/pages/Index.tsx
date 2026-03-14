import { useState } from "react";

export default function Index() {
  const [activeTab, setActiveTab] = useState("python");

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-xl font-bold text-foreground">PaperFlow</div>
          <div className="hidden md:flex gap-8 items-center text-sm">
            <a href="#features" className="hover:text-accent transition-colors">
              Features
            </a>
            <a href="#quick-start" className="hover:text-accent transition-colors">
              Quick Start
            </a>
            <a href="#parsers" className="hover:text-accent transition-colors">
              Parsers
            </a>
            <a href="#enterprise" className="hover:text-accent transition-colors">
              Enterprise
            </a>
          </div>
          <a
            href="https://github.com"
            className="text-sm px-4 py-2 border border-border rounded-full hover:bg-card transition-colors"
          >
            GitHub
          </a>
        </div>
      </nav>

      <main className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="py-20 md:py-32">
          <div className="grid md:grid-cols-[1.45fr_0.9fr] gap-8 md:gap-12">
            <div className="flex flex-col justify-center gap-6">
              <div className="inline-flex items-center gap-2 w-fit">
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                <span className="text-sm text-accent font-medium">
                  Open Source • Self-Hosted • MIT License
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
                PDF parsers give you text. PaperFlow gives you knowledge.
              </h1>

              <p className="text-lg text-muted max-w-2xl">
                Local-first web UI for document processing. Extract text with structured enrichment: footnotes, LaTeX, figure links, and YAML metadata.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <a
                  href="#quick-start"
                  className="px-6 py-3 bg-accent text-black font-semibold rounded-full hover:bg-accent/90 transition-colors text-center"
                >
                  Get Started
                </a>
                <a
                  href="https://github.com"
                  className="px-6 py-3 border border-accent text-accent font-semibold rounded-full hover:bg-accent hover:text-black transition-colors text-center"
                >
                  GitHub
                </a>
                <a
                  href="https://pypi.org"
                  className="px-6 py-3 border border-border text-foreground font-semibold rounded-full hover:bg-card transition-colors text-center"
                >
                  PyPI
                </a>
              </div>

              <p className="text-muted text-sm pt-2">
                Run it on your machine, your server, or your own document stack.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="border border-border rounded-lg p-4 bg-card backdrop-blur">
                <div className="text-xs text-accent font-mono mb-3">Core Idea</div>
                <div className="font-mono text-xs space-y-2 text-muted">
                  <div>raw parser output</div>
                  <div className="ml-4 text-accent">↓ normalize</div>
                  <div>fix delimiters, remove noise</div>
                  <div className="ml-4 text-accent">↓ enrich</div>
                  <div>footnotes, links, metadata</div>
                  <div className="ml-4 text-accent">↓ output</div>
                  <div className="text-accent">structured markdown</div>
                </div>
              </div>

              <div className="border border-border rounded-lg p-4 bg-card backdrop-blur">
                <div className="text-xs text-accent font-mono mb-3">Use it with</div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    PyMuPDF (local)
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    PaddleOCR-VL
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    Marker API
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Local Web UI Section */}
        <section id="features" className="py-20 md:py-32 border-t border-border">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="text-xs text-accent font-medium">Local-first workflow</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Local Web UI - runs on your machine
            </h2>
            <p className="text-muted max-w-2xl">
              Privacy-first document processing. Your files never leave your machine. Process PDFs locally with powerful parsing and enrichment.
            </p>
          </div>

          <div className="border border-border rounded-lg p-8 bg-card backdrop-blur mb-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex flex-col justify-center gap-6">
                <h3 className="text-lg font-semibold">Choose Parser</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-background rounded border border-border">
                    <div className="text-sm font-mono text-accent">PyMuPDF</div>
                    <div className="text-xs text-muted">Fast, works locally</div>
                  </div>
                  <div className="p-3 bg-background rounded border border-border">
                    <div className="text-sm font-mono text-accent">PaddleOCR-VL</div>
                    <div className="text-xs text-muted">OCR with vision</div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-center gap-6">
                <h3 className="text-lg font-semibold">Key Features</h3>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2">
                    <span className="text-accent">✓</span>
                    <span>100% local - files never leave your machine</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent">✓</span>
                    <span>Batch processing - convert multiple PDFs</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-accent">✓</span>
                    <span>Scenario-driven parser selection</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Before/After Section */}
        <section className="py-20 md:py-32 border-t border-border">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              From raw text to structured knowledge
            </h2>
            <p className="text-muted max-w-2xl">
              PaperFlow transforms parser output into production-ready markdown for your workflows.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="border border-border rounded-lg p-6 bg-card backdrop-blur">
              <h3 className="font-semibold mb-4">Raw Parser Output</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li className="flex gap-2">
                  <span>✗</span>
                  <span>Dead text and wrong delimiters</span>
                </li>
                <li className="flex gap-2">
                  <span>✗</span>
                  <span>Lost structure and metadata</span>
                </li>
                <li className="flex gap-2">
                  <span>✗</span>
                  <span>No citations or figure links</span>
                </li>
              </ul>
            </div>

            <div className="border border-accent/30 rounded-lg p-6 bg-card backdrop-blur bg-accent/5">
              <h3 className="font-semibold mb-4 text-accent">After PaperFlow</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-accent">✓</span>
                  <span>Footnotes and citations</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">✓</span>
                  <span>LaTeX rendering preserved</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">✓</span>
                  <span>YAML metadata injected</span>
                </li>
              </ul>
            </div>
          </div>

          <p className="text-center text-muted mb-8">
            Works with any markdown editor: Obsidian, Logseq, Roam, Notion, etc.
          </p>
          <p className="text-center text-sm text-muted italic">
            Parsing is commoditized. Post-processing is the product.
          </p>
        </section>

        {/* Quick Start Section */}
        <section id="quick-start" className="py-20 md:py-32 border-t border-border">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="text-xs text-accent font-medium">Local Web UI first</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get started in 60 seconds
            </h2>
            <p className="text-muted">
              Run PaperFlow locally with a single command.
            </p>
          </div>

          <div className="border border-border rounded-lg p-6 bg-card backdrop-blur mb-8">
            <div className="bg-background rounded p-4 font-mono text-sm text-muted">
              <div className="text-accent">$ git clone https://github.com/paperflow/paperflow</div>
              <div className="text-accent">$ cd paperflow</div>
              <div className="text-accent">$ pip install -e .</div>
              <div className="text-accent">$ paperflow</div>
              <div className="mt-2 text-foreground">→ Open http://localhost:8000</div>
            </div>
          </div>

          <div className="mb-8">
            <div className="flex gap-4 border-b border-border mb-6 overflow-x-auto">
              {["python", "mcp", "api"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
                    activeTab === tab
                      ? "border-accent text-accent"
                      : "border-transparent text-muted hover:text-foreground"
                  }`}
                >
                  {tab === "python"
                    ? "Python Package"
                    : tab === "mcp"
                      ? "MCP Server"
                      : "API Calls"}
                </button>
              ))}
            </div>

            {activeTab === "python" && (
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-accent font-mono mb-2">Install</div>
                  <div className="bg-background rounded p-4 font-mono text-sm text-muted overflow-x-auto">
                    <div className="text-foreground">pip install paperflow</div>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-accent font-mono mb-2">Usage</div>
                  <div className="bg-background rounded p-4 font-mono text-sm text-muted overflow-x-auto">
                    <div className="text-foreground">from paperflow import parse_pdf</div>
                    <div className="mt-2">
                      result = parse_pdf(
                      <span className="text-accent">"document.pdf"</span>)
                    </div>
                    <div>print(result.markdown)</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "mcp" && (
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-accent font-mono mb-2">
                    Mac/Linux Config
                  </div>
                  <div className="bg-background rounded p-4 font-mono text-sm text-muted overflow-x-auto">
                    <div className="text-foreground"># .bashrc or .zshrc</div>
                    <div className="mt-2">export PAPERFLOW_HOST=localhost:8000</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "api" && (
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-accent font-mono mb-2">
                    POST Request
                  </div>
                  <div className="bg-background rounded p-4 font-mono text-sm text-muted overflow-x-auto">
                    <div className="text-foreground">curl -X POST \\</div>
                    <div>  -F <span className="text-accent">"pdf=@document.pdf"</span> \\</div>
                    <div>  http://localhost:8000/api/parse</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Parser Options Section */}
        <section id="parsers" className="py-20 md:py-32 border-t border-border">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="text-xs text-accent font-medium">Quick decision guide</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Parser Options
            </h2>
            <p className="text-muted">
              Choose the parser by workflow, not by raw specs.
            </p>
          </div>

          <div className="border border-border rounded-lg overflow-hidden bg-card backdrop-blur">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-4 py-3 text-accent font-semibold text-sm">
                      Parser
                    </th>
                    <th className="text-left px-4 py-3 text-accent font-semibold text-sm">
                      Use it when
                    </th>
                    <th className="text-left px-4 py-3 text-accent font-semibold text-sm">
                      Positioning
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      name: "PyMuPDF",
                      when: "Need speed and local processing",
                      position: "Best for simple PDFs",
                    },
                    {
                      name: "PaddleOCR-VL",
                      when: "Processing scanned documents",
                      position: "Vision-language model",
                    },
                    {
                      name: "Marker API",
                      when: "Cloud-hosted solution preferred",
                      position: "Hosted by Datalab.to",
                    },
                    {
                      name: "Docling",
                      when: "Complex document layouts",
                      position: "Advanced layout analysis",
                    },
                    {
                      name: "LlamaParse",
                      when: "Using LlamaIndex stack",
                      position: "LlamaIndex integration",
                    },
                  ].map((parser, i) => (
                    <tr
                      key={i}
                      className="border-b border-border hover:bg-background/50 transition-colors"
                    >
                      <td className="px-4 py-3 font-mono text-sm text-accent">
                        {parser.name}
                      </td>
                      <td className="px-4 py-3 text-sm text-muted">
                        {parser.when}
                      </td>
                      <td className="px-4 py-3 text-sm">{parser.position}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-center text-sm text-muted italic mt-8">
            Parsing is commoditized. Post-processing is the product.
          </p>
        </section>

        {/* Pipeline Section */}
        <section className="py-20 md:py-32 border-t border-border">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="text-xs text-accent font-medium">Extract → Normalize → Enrich → Output</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Pipeline
            </h2>
            <p className="text-muted">
              Four steps from parser output to workflow-ready markdown.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {[
              {
                num: "1",
                title: "Extract",
                desc: "Your chosen parser outputs raw markdown.",
              },
              {
                num: "2",
                title: "Normalize",
                desc: "LaTeX delimiters unified, cleaned formatting, noise removed.",
              },
              {
                num: "3",
                title: "Enrich",
                desc: "Citations become footnotes, figures become links, YAML metadata injected.",
              },
              {
                num: "4",
                title: "Output",
                desc: "Structured markdown for editors, note systems, etc.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="border border-border rounded-lg p-6 bg-card backdrop-blur"
              >
                <div className="mb-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent text-black font-bold">
                    {step.num}
                  </div>
                </div>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Enterprise Section */}
        <section id="enterprise" className="py-20 md:py-32 border-t border-border">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="text-xs text-accent font-medium">Enterprise options</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need PaperFlow in your organization?
            </h2>
            <p className="text-muted">
              Deploy privately, hosted API, or integrated into existing systems.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              {
                title: "Private Deployment",
                desc: "Docker, air-gapped, data stays private",
              },
              {
                title: "Commercial API",
                desc: "Hosted endpoint with SLA",
              },
              {
                title: "Custom Integration",
                desc: "Connect to SharePoint, NetDocuments, etc.",
              },
            ].map((option, i) => (
              <div
                key={i}
                className="border border-border rounded-lg p-6 bg-card backdrop-blur"
              >
                <h3 className="font-semibold mb-2 text-accent">{option.title}</h3>
                <p className="text-sm text-muted">{option.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="mailto:support@paperflowing.com"
              className="inline-block px-6 py-3 bg-accent text-black font-semibold rounded-full hover:bg-accent/90 transition-colors"
            >
              Contact us - support@paperflowing.com
            </a>
          </div>

          <p className="text-center text-sm text-muted mt-6">
            PaperFlow is already used by researchers and developers in 40+ countries. MIT licensed for all use cases.
          </p>
        </section>

        {/* Stats Section */}
        <section className="py-20 md:py-32 border-t border-border">
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-card border border-border mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              <span className="text-xs text-accent font-medium">Momentum exists</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Community Adoption
            </h2>
            <p className="text-muted">
              Used by researchers and developers worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {[
              { label: "Reddit Views", value: "77K" },
              { label: "Upvotes", value: "810" },
              { label: "Pages Processed", value: "10,000+" },
              { label: "Countries", value: "40+" },
            ].map((stat, i) => (
              <div
                key={i}
                className="border border-border rounded-lg p-6 bg-card backdrop-blur text-center"
              >
                <div className="text-3xl font-bold text-accent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-border">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="text-sm text-muted mb-2">PaperFlow</div>
              <h3 className="text-xl font-bold mb-2">MIT License • Built by Philip Liu</h3>
              <p className="text-sm text-muted">
                Open-source infrastructure for turning parser output into structured knowledge. Host and modify freely.
              </p>
            </div>
            <div className="flex flex-col justify-end gap-4">
              <div className="flex gap-6">
                <a
                  href="https://github.com"
                  className="text-sm text-accent hover:text-accent/80 transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://pypi.org"
                  className="text-sm text-accent hover:text-accent/80 transition-colors"
                >
                  PyPI
                </a>
                <a
                  href="https://www.npmjs.com"
                  className="text-sm text-accent hover:text-accent/80 transition-colors"
                >
                  npm
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
