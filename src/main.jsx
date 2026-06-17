import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, BarChart3, Brain, BriefcaseBusiness, Database, Download, Mail, MapPin, ExternalLink, LineChart, Code2 } from 'lucide-react';
import './styles.css';

const links = {
  linkedin: 'https://www.linkedin.com/in/viswanath-reddy-saribala-21948850/',
  github: 'https://github.com/ViswanathSaribala',
  email: 'mailto:viswanathreddysaribala@gmail.com',
  dashboard: 'https://datastudio.google.com/s/hvaDBH_dE2o',
  shoeApp: 'https://climbing-shoe-advisor.vercel.app/',
  shoeGithub: 'https://github.com/ViswanathSaribala/Climbing_Shoe_App'
};

const skills = [
  { title: 'Analytics & BI', icon: <BarChart3 />, items: ['SQL', 'Google BigQuery', 'Looker Studio', 'KPI Reporting', 'Dashboard Development', 'Data Visualization'] },
  { title: 'Programming', icon: <Code2 />, items: ['Python', 'JavaScript', 'MATLAB', 'Data Cleaning', 'Data Transformation', 'Data Validation'] },
  { title: 'Data & ML', icon: <Brain />, items: ['Machine Learning', 'Predictive Analytics', 'Model Evaluation', 'Data Pipelines', 'Preprocessing', 'Automation'] },
  { title: 'Business', icon: <BriefcaseBusiness />, items: ['Business Intelligence', 'Requirements Analysis', 'Stakeholder Communication', 'Process Analysis', 'Reporting', 'Decision Support'] }
];

const projects = [
  {
    title: 'Climbing Store Analytics Dashboard',
    label: 'Business Intelligence',
    image: '/assets/executive-dashboard.png',
    text: 'An end-to-end Business Intelligence dashboard built with SQL, Google BigQuery, and Looker Studio. Built on a synthetic retail dataset designed to simulate real-world sales, inventory, customer, and product analytics scenarios while preserving data privacy.',
    stack: ['SQL', 'BigQuery', 'Looker Studio', 'KPI Analytics'],
    link: links.dashboard
  },
  {
    title: 'Product Performance Analytics',
    label: 'KPI Dashboard',
    image: '/assets/product-dashboard.png',
    text: 'A product-focused analytics dashboard tracking total units sold, estimated profit, profit margin, top products by revenue, top products by profit, and category-level profitability for retail decision support.',
    stack: ['Profit Analysis', 'Product Ranking', 'Dashboard Design', 'Data Visualization'],
    link: links.dashboard
  },
  {
    title: 'Climbing Shoe Advisor App',
    label: 'Data Product',
    image: null,
    text: 'A data-driven climbing shoe recommendation platform built using JavaScript, Supabase, and Vercel. The database is continuously expanded using manually curated climbing shoe performance insights and domain expertise.',
    stack: ['JavaScript', 'Supabase', 'Vercel', 'Database Design'],
    link: links.shoeApp,
    github: links.shoeGithub
  },
  {
    title: 'Machine Learning Pipeline Automation',
    label: 'Professional Work',
    image: null,
    text: 'Designed and implemented automated data workflows for data acquisition, preprocessing, model training, evaluation, scoring, and iterative model refinement during Research Associate work.',
    stack: ['Python', 'ML Pipelines', 'Automation', 'Model Evaluation'],
    link: null
  },
  {
    title: 'Diesel Spray Simulation & Data Analysis',
    label: 'Engineering Analytics',
    image: null,
    text: 'Analyzed complex CFD simulation results, validated engineering models against experimental observations, and communicated findings through plots, reports, and technical interpretation.',
    stack: ['CFD', 'Data Analysis', 'Validation', 'Technical Reporting'],
    link: null
  }
];

const insights = [
  ['Built a retail analytics dashboard using BigQuery and Looker Studio to identify revenue trends, product performance, and customer behavior.'],
  ['Applied SQL window functions such as ROW_NUMBER, RANK, DENSE_RANK, and LAG to support KPI analytics and business reporting.'],
  ['Built a domain-specific climbing shoe database using Supabase to combine product knowledge, sizing behavior, and performance observations.'],
  ['Automated ML workflows for preprocessing, model training, evaluation, and iterative improvement during research work.']
];

function App() {
  return (
    <main>
      <nav className="nav">
        <a href="#home" className="brand">VS</a>
        <div>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero section">
        <div className="heroText">
          <p className="eyebrow"><MapPin size={16}/> Berlin, Germany</p>
          <h1>Hi, I'm <span>Viswanath Saribala</span></h1>
          <h2>Data Analyst | Business Intelligence | Machine Learning</h2>
          <p className="lead">Transforming data into actionable business insights through SQL, BigQuery, dashboard development, KPI analytics, and machine learning workflows.</p>
          <div className="actions">
            <a className="button primary" href="#projects">View Projects <ArrowRight size={18}/></a>
            <a className="button" href="/Viswanath_Saribala_Data_Analyst_Resume.pdf" target="_blank">Download Resume <Download size={18}/></a>
          </div>
          <div className="socials">
            <a href={links.linkedin} target="_blank"><ExternalLink size={20}/> LinkedIn</a>
            <a href={links.github} target="_blank"><ExternalLink size={20}/> GitHub</a>
            <a href={links.email}><Mail size={20}/> Email</a>
          </div>
        </div>
        <div className="portraitWrap"><img src="/assets/profile.jpeg" alt="Viswanath Saribala" className="portrait" /></div>
      </section>

      <section className="stats section compact">
        {['2+ Analytics Dashboards', '5+ Portfolio Projects', '10+ SQL Concepts Applied', '2 Data-Focused Roles'].map((s) => <div className="stat" key={s}>{s}</div>)}
      </section>

      <section id="about" className="section twoCol">
        <div><p className="eyebrow">About</p><h2>Engineer turned Data Analyst.</h2></div>
        <p>I am a Data Analyst based in Berlin with experience in KPI reporting, dashboard development, business intelligence, machine learning pipelines, and data-driven decision making. Currently, I support business performance analysis through reporting, visualization, and analytics solutions. My background combines engineering problem-solving, machine learning, and business intelligence to transform complex datasets into meaningful insights.</p>
      </section>

      <section id="projects" className="section">
        <p className="eyebrow">Featured Work</p>
        <h2>Projects that show analytics, BI, and product thinking.</h2>
        <div className="projectGrid">
          {projects.map((project) => <ProjectCard key={project.title} {...project} />)}
        </div>
      </section>

      <section id="skills" className="section">
        <p className="eyebrow">Skills</p>
        <h2>Technical and business skills.</h2>
        <div className="skillGrid">
          {skills.map((group) => <div className="skillCard" key={group.title}><div className="skillTitle">{group.icon}<h3>{group.title}</h3></div>{group.items.map((item) => <span className="pill" key={item}>{item}</span>)}</div>)}
        </div>
      </section>

      <section id="experience" className="section">
        <p className="eyebrow">Experience</p>
        <h2>Professional timeline.</h2>
        <div className="timeline">
          <Timeline title="Data Analyst — Mont K" date="June 2025 — Present | Berlin" text="Analyze business and operational data, develop KPI dashboards and reporting solutions, perform data transformation and validation, and support data-driven decision-making." />
          <Timeline title="Research Associate / Software Engineer — LOGE GmbH" date="Oct 2023 — Mar 2024 | Cottbus" text="Built automated machine learning workflows for data preprocessing, model training, evaluation, scoring, and iterative improvement." />
          <Timeline title="M.Sc. Chemical & Energy Engineering — OVGU Magdeburg" date="2019 — 2023" text="Developed a strong foundation in quantitative analysis, technical modeling, engineering systems, and data-driven problem solving." />
        </div>
      </section>

      <section className="section">
        <p className="eyebrow">Insights</p>
        <h2>Short analytics notes.</h2>
        <div className="insightGrid">
          {insights.map((i, idx) => <article className="insight" key={idx}><LineChart /><p>{i[0]}</p></article>)}
        </div>
      </section>

      <section id="contact" className="section contact">
        <p className="eyebrow">Contact</p>
        <h2>Let's connect.</h2>
        <p>Open to Data Analyst, BI Analyst, Reporting Analyst, Analytics Consultant, and SAP Analytics opportunities in Germany.</p>
        <div className="actions center">
          <a className="button primary" href={links.email}>Email Me <Mail size={18}/></a>
          <a className="button" href={links.linkedin} target="_blank">LinkedIn <ExternalLink size={18}/></a>
          <a className="button" href={links.github} target="_blank">GitHub <ExternalLink size={18}/></a>
        </div>
      </section>
    </main>
  );
}

function ProjectCard({ title, label, image, text, stack, link, github }) {
  return <article className="projectCard">
    {image ? <img src={image} alt={title} /> : <div className="placeholder"><Database size={42}/></div>}
    <div className="cardBody"><span className="tag">{label}</span><h3>{title}</h3><p>{text}</p><div>{stack.map((item) => <span className="pill small" key={item}>{item}</span>)}</div><div className="cardLinks">{link && <a className="cardLink" href={link} target="_blank">Open project <ExternalLink size={16}/></a>}{github && <a className="cardLink" href={github} target="_blank">GitHub <ExternalLink size={16}/></a>}</div></div>
  </article>;
}

function Timeline({ title, date, text }) {
  return <div className="timelineItem"><h3>{title}</h3><span>{date}</span><p>{text}</p></div>;
}

createRoot(document.getElementById('root')).render(<App />);
