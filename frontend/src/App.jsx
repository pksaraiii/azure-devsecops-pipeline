import { useEffect, useState } from "react";
import "./App.css";

const deploymentUrl =
  "https://devsecops-app.whitemeadow-fc4dfaab.centralindia.azurecontainerapps.io";

const technologies = [
  { name: "GitHub", description: "Source code management", icon: "⌘" },
  { name: "GitHub Actions", description: "Automated CI/CD workflows", icon: "⚙" },
  { name: "Node.js", description: "Application development", icon: "⬡" },
  { name: "Docker", description: "Application containerization", icon: "▣" },
  { name: "Trivy", description: "Container vulnerability scanning", icon: "◈" },
  { name: "Docker Hub", description: "Container image registry", icon: "◉" },
  { name: "Terraform", description: "Infrastructure as Code", icon: "◆" },
  { name: "Microsoft Azure", description: "Cloud infrastructure and deployment", icon: "☁" },
];

const pipeline = [
  { number: "01", title: "Source Code", tool: "GitHub", description: "Application code is maintained in a GitHub repository." },
  { number: "02", title: "Build & Test", tool: "GitHub Actions", description: "Automated workflow builds and tests the application." },
  { number: "03", title: "Security Scan", tool: "Trivy", description: "Container images are scanned for vulnerabilities." },
  { number: "04", title: "Containerization", tool: "Docker", description: "Application is packaged into a Docker image." },
  { number: "05", title: "Image Publishing", tool: "Docker Hub", description: "Container image is published to Docker Hub." },
  { number: "06", title: "Cloud Deployment", tool: "Azure", description: "Application is deployed using Azure Container Apps." },
];

function App() {
  const [health, setHealth] = useState("Checking");

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch("/health");
        if (!response.ok) throw new Error("Health check failed");
        const data = await response.json();
        setHealth(data.status === "UP" ? "Healthy" : "Unavailable");
      } catch {
        setHealth("Unavailable");
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <header className="navbar">
        <a href="#" className="brand">
          <span className="brand-icon">A</span>
          <span>Azure<span className="brand-light"> DevSecOps</span></span>
        </a>

        <nav>
          <a href="#overview">Overview</a>
          <a href="#pipeline">Pipeline</a>
          <a href="#technologies">Technologies</a>
          <a href="#information">Project Info</a>
        </nav>

        <a
          href="https://github.com/pksaraiii/azure-devsecops-pipeline"
          target="_blank"
          rel="noreferrer"
          className="nav-button"
        >
          GitHub ↗
        </a>
      </header>

      <main>
        <section className="hero" id="overview">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot"></span>
              INDUSTRIAL TRAINING PROJECT
            </div>

            <h1>
              Automated <span>DevSecOps</span>
              <br /> Pipeline Using Azure
            </h1>

            <p className="hero-description">
              Building, testing, securing and deploying applications through
              an automated DevSecOps pipeline powered by modern cloud and
              automation technologies.
            </p>

            <div className="hero-author">
              <span className="author-line"></span>
              <div>
                <small>PROJECT DEVELOPED BY</small>
                <strong>Abhishek Suryavanshi</strong>
              </div>
            </div>

            <div className="hero-actions">
              <a href={deploymentUrl} target="_blank" rel="noreferrer" className="primary-button">
                Open Live Application ↗
              </a>
              <a
                href="https://github.com/pksaraiii/azure-devsecops-pipeline"
                target="_blank"
                rel="noreferrer"
                className="secondary-button"
              >
                View Source Code
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="cloud-card">
              <div className="cloud-top">
                <span>AZURE CLOUD</span>
                <span className="cloud-status"><i></i> DEPLOYED</span>
              </div>
              <div className="cloud-symbol">☁</div>
              <h3>DevSecOps Pipeline</h3>
              <p>Automated Cloud Deployment</p>
              <div className="visual-divider"></div>
              <div className="cloud-footer">
                <span>Environment</span>
                <strong>Production</strong>
              </div>
              <div className="cloud-footer">
                <span>Platform</span>
                <strong>Azure Container Apps</strong>
              </div>
            </div>
            <div className="floating-tag tag-one">Docker</div>
            <div className="floating-tag tag-two">CI / CD</div>
          </div>
        </section>

        <section className="status-section">
          <div className="section-heading">
            <div>
              <span className="section-label">APPLICATION MONITORING</span>
              <h2>Deployment Overview</h2>
            </div>
            <span className="refresh-label">Auto-check every 30 seconds</span>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-icon blue">☁</span>
              <div>
                <small>Cloud Platform</small>
                <h3>Microsoft Azure</h3>
                <p>Central India Region</p>
              </div>
            </div>

            <div className="stat-card">
              <span className="stat-icon green">✓</span>
              <div>
                <small>Application Health</small>
                <h3 className={health === "Healthy" ? "healthy-text" : ""}>{health}</h3>
                <p>Live health endpoint</p>
              </div>
            </div>

            <div className="stat-card">
              <span className="stat-icon purple">▣</span>
              <div>
                <small>Container Platform</small>
                <h3>Docker</h3>
                <p>Azure Container Apps</p>
              </div>
            </div>

            <div className="stat-card">
              <span className="stat-icon orange">⚙</span>
              <div>
                <small>Automation</small>
                <h3>GitHub Actions</h3>
                <p>CI/CD workflow</p>
              </div>
            </div>
          </div>
        </section>

        <section className="pipeline-section" id="pipeline">
          <div className="section-heading">
            <div>
              <span className="section-label">AUTOMATION WORKFLOW</span>
              <h2>DevSecOps Pipeline</h2>
              <p className="section-description">
                From source code to secure cloud deployment.
              </p>
            </div>
          </div>

          <div className="pipeline-grid">
            {pipeline.map((step) => (
              <div className="pipeline-card" key={step.number}>
                <div className="pipeline-number">{step.number}</div>
                <div className="pipeline-arrow">↗</div>
                <h3>{step.title}</h3>
                <span className="tool-tag">{step.tool}</span>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="tech-section" id="technologies">
          <div className="section-heading">
            <div>
              <span className="section-label">TOOLS & PLATFORMS</span>
              <h2>Technology Stack</h2>
              <p className="section-description">
                Technologies used to build and automate the project.
              </p>
            </div>
          </div>

          <div className="tech-grid">
            {technologies.map((tech) => (
              <div className="tech-card" key={tech.name}>
                <span className="tech-icon">{tech.icon}</span>
                <div>
                  <h3>{tech.name}</h3>
                  <p>{tech.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="information-section" id="information">
          <div className="info-main">
            <span className="section-label">ABOUT THE PROJECT</span>
            <h2>Project Information</h2>
            <p>
              This industrial training project demonstrates the practical
              implementation of DevSecOps principles by integrating development,
              security and operations into an automated delivery process.
            </p>
            <p>
              The application is built with Node.js and Express, containerized
              using Docker, and deployed on Microsoft Azure. GitHub Actions
              automates the CI/CD workflow, while Trivy provides container
              vulnerability scanning and Terraform manages cloud infrastructure.
            </p>
          </div>

          <div className="objectives-card">
            <h3>Project Objectives</h3>
            <ul>
              <li>Automate application build and testing.</li>
              <li>Integrate security scanning into CI/CD.</li>
              <li>Use Docker for application containerization.</li>
              <li>Automate cloud infrastructure with Terraform.</li>
              <li>Deploy applications on Microsoft Azure.</li>
              <li>Understand secure and reliable software delivery.</li>
            </ul>
          </div>
        </section>

        <section className="final-banner">
          <div>
            <span className="section-label">EXPLORE THE PROJECT</span>
            <h2>From Code to Cloud.</h2>
            <p>Automated. Secured. Deployed.</p>
          </div>
          <a href={deploymentUrl} target="_blank" rel="noreferrer" className="primary-button">
            Visit Azure Deployment ↗
          </a>
        </section>
      </main>

      <footer>
        <a href="#" className="brand">
          <span className="brand-icon">A</span>
          <span>Azure<span className="brand-light"> DevSecOps</span></span>
        </a>
        <p>Industrial Training Project · Developed by Abhishek Suryavanshi</p>
        <span>© 2026</span>
      </footer>
    </div>
  );
}

export default App;