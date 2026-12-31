import React, { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import styled, { createGlobalStyle } from 'styled-components';
import { Button } from '../components/ui';
import { email } from '../data/profile';

// Prints to two US Letter pages. Check the page count after adding content.
const PrintStyles = createGlobalStyle`
  @page { size: letter; margin: 0.6in 0.7in; }

  @media print {
    html, body, #root { height: auto; }
    nav, footer, .no-print { display: none !important; }
  }
`;

const Page = styled.article`
  max-width: 820px;
  margin: 0 auto;
  padding: 2rem 2rem 5rem;
  font-size: 1rem;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.inkSoft};

  @media (max-width: 600px) {
    padding: 1.5rem 1.25rem 3.5rem;
  }

  strong, h1, h2, h3 {
    color: ${({ theme }) => theme.colors.ink};
  }

  a {
    color: ${({ theme }) => theme.colors.accent};
  }

  h1 {
    font-size: 2.2em;
    line-height: 1.1;
    margin: 0 0 0.2em;
  }

  h2 {
    font-size: 1.15em;
    margin: 1.7em 0 0.6em;
    padding-bottom: 0.3em;
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
    break-after: avoid;
  }

  h3 {
    font-size: 1.12em;
    margin: 0;
  }

  p {
    margin: 0 0 0.5em;
  }

  ul {
    margin: 0.4em 0 0;
    padding-left: 1.35em;
  }

  li {
    margin-bottom: 0.3em;
    break-inside: avoid;
  }

  @media print {
    max-width: none;
    padding: 0;
    font-size: 9.2pt;
    line-height: 1.36;

    h2 {
      margin: 1.15em 0 0.4em;
    }

    p {
      margin-bottom: 0.25em;
    }

    li {
      margin-bottom: 0.15em;
    }
  }
`;

const Bar = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 1.5rem;
`;

const Headline = styled.p`
  font-size: 1.12em;
  font-weight: 600;
`;

const Contact = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: 0.1em 1.3em;
  font-size: 0.95em;

  @media print {
    column-gap: 0.9em;
    font-size: 0.92em;
  }
`;

const JobHead = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 0.9em;
  break-inside: avoid;
  break-after: avoid;

  p {
    margin: 0;
  }

  > p {
    white-space: nowrap;
  }
`;

const Title = styled.p`
  font-weight: 600;
`;

// Entries without a company belong to the company above them.
const jobs = [
  {
    company: 'Amazon Web Services',
    place: 'Atlanta, GA',
    title: 'Principal Observability Customer Success Specialist',
    dates: 'April 2026 – Present',
    points: [
      ['AI observability', 'Lead customer success projects for large enterprises across industries: monitoring agentic AI workloads, and using AI for early detection, alerting and root cause analysis.'],
      ['Pipeline growth', 'Developed the team’s customer pipeline, increasing customer engagements by 400%.'],
      ['Playbooks', 'Created the team’s operating playbook, and a partner playbook for scaling delivery through AWS partners.'],
      ['Agentic delivery', 'Created an agentic AI assistant that helps scale project delivery, and the team’s content strategy.'],
    ],
  },
  {
    title: 'Senior Manager, Worldwide Specialist Solutions Architecture',
    dates: '2023 – April 2026',
    points: [
      ['Team leadership', 'Built and led a worldwide specialist team of 8 supporting a $4.2B Cloud Operations business. Set its operating model: goals, project priorities, hiring, performance and talent development.'],
    ],
  },
  {
    title: 'Senior Solutions Architect, promoted to Principal Specialist Solutions Architect in 2021',
    dates: '2018 – 2023',
    points: [
      ['Service launches', 'Core team member on 3 tier-1 launches (Amazon Managed Service for Prometheus, Amazon Managed Grafana, AWS Distro for OpenTelemetry) and 9 tier-2 launches. Owned technical strategy, beta programs and field enablement for services generating $200M+ in annual revenue.'],
      ['Workshop', 'Created the AWS Observability Workshop, which influences $470M in revenue each year. Grew it from a solo effort to 120+ contributors, 60,000+ users and 5M+ page views, in English, Japanese and Korean.'],
      ['Accelerators', 'Architected and delivered Terraform and CDK accelerators for observability, used by 100+ organizations in 30,000+ customer environments.'],
    ],
  },
  {
    title: 'Across AWS roles',
    points: [
      ['Hiring', 'Conducted 100+ interviews and directly hired 6 people.'],
      ['Mentoring', 'Founding member of a technical community that is now 1,500+ people. Mentored 75+ of its members and helped create opportunities that led to promotions for 25+.'],
      ['Customer impact', 'Senior technical authority for 35+ enterprise accounts, influencing $700M+ in revenue and working directly with CTOs, CIOs and VPs of Engineering.'],
      ['Maturity Model', 'Led the design of the AWS Observability Maturity Model, which covers basic monitoring through AI-driven observability. It underpins 4 go-to-market programs and all Observability Customer Success projects.'],
      ['Best practices', 'Led two public guides with 250,000+ combined annual views, and grew internal contributors to 250+.'],
    ],
  },
  {
    company: 'Bisk Education',
    place: 'Tampa, FL',
    title: 'Director of Software Engineering',
    dates: '2015 – 2018',
    points: [
      ['Organization', 'Managed 5 senior architects and a software development manager with 20 developers, with dotted-line oversight of 33 more in QA, marketing technology and infrastructure. Hired 10+ people and promoted 7.'],
      ['Budget', 'Reported to the CTO. Owned a $10M team budget and a $20M software licensing budget.'],
      ['Architecture', 'Led the architect team responsible for enterprise architecture strategy and design. Set up the Architecture Review Board process and a tool selection method that reduced technology footprint, cost and complexity.'],
      ['Marketing', 'Modernized marketing technology and lead generation systems, cutting lead qualification time by 25%.'],
      ['Development', 'Modernized software development with Agile, CI/CD and code reviews, raising throughput by 20% and enabling in-place Learning Management System releases with zero downtime. Restructured five technology teams.'],
      ['Integration', 'Rolled out cloud-based messaging systems that quickly connected 12+ university systems.'],
      ['Customer service', 'Helped move on-premises telephony to a cloud-based system (Five9), raising uptime from 95% to 99.9%. Led the evaluation and deployment of call analytics to improve customer service quality and performance.'],
      ['Platforms', 'Led the evaluation of and migration to Salesforce (CRM), and directed the design of AWS systems for student applications, payments and university partner integrations.'],
    ],
  },
  {
    company: 'Convene Technologies',
    place: 'Tampa, FL',
    title: 'Senior Solutions Architect',
    dates: '2014 – 2015',
    points: [
      [null, 'Architected and built a web and mobile healthcare product on Azure that automated doctor office visits, raising productivity 60% and cutting travel costs 25%.'],
      [null, 'Worked with ServiceNow on self-service provisioning for AWS, Azure and Rackspace, later adopted as native features.'],
    ],
  },
  {
    company: 'Microsoft',
    place: 'Hyderabad, India and US',
    title: 'Associate Consultant, then Program Manager',
    dates: '2006 – 2014',
    points: [
      ['Early-adopter programs', 'Managed 3 global programs for pre-release Windows Server, SQL Server and SharePoint across 15 countries and 150+ enterprise customers, coordinating teams of 18–20.'],
      ['Exchange migration', 'Lead developer for a 650,000-mailbox migration over 18 months, the largest in Microsoft history. The third-party vendor built my tooling into its product.'],
      ['Windows 7', 'Led modernization of 50,000+ devices and 5,000+ apps for large retail, telecom and technology companies.'],
      ['Mediaroom television', 'Led deployments in 15+ US and Mexican cities, including the architecture for AT&T’s 500,000+ subscribers. Automation cut deployment errors 45% and timelines 60%.'],
      ['Big data', 'Managed early Hadoop and big data initiatives for US enterprises.'],
    ],
  },
  {
    company: 'Hewlett Packard and Virtusa',
    title: 'Software Engineer',
    dates: '2002 – 2006',
    points: [[null, 'Lead developer on several projects, building enterprise applications and systems integrations.']],
  },
];

// The phone number is added only while printing or saving as PDF, so it is not
// on the public page. Kept in parts so simple scrapers don't match it here.
const phone = ['813', '362', '2924'];

const usePrinting = () => {
  const [printing, setPrinting] = useState(false);
  useEffect(() => {
    // flushSync puts the number on the page before the browser captures it.
    const start = () => flushSync(() => setPrinting(true));
    const end = () => setPrinting(false);
    window.addEventListener('beforeprint', start);
    window.addEventListener('afterprint', end);
    return () => {
      window.removeEventListener('beforeprint', start);
      window.removeEventListener('afterprint', end);
    };
  }, []);
  return printing;
};

const Resume = () => {
  const printing = usePrinting();
  return (
    <Page>
      <PrintStyles />
      <Bar className="no-print">
        <Button as="button" type="button" onClick={() => window.print()}>Print or save as PDF</Button>
      </Bar>

      <h1>Imaya Kumar Jagannathan</h1>
      <Headline>Solutions architecture leader for cloud and AI observability</Headline>
      <Contact>
        <span>Atlanta, GA</span>
        <span>US Green Card holder</span>
        {printing && <a href={`tel:+1${phone.join('')}`}>+1 ({phone[0]}) {phone[1]}-{phone[2]}</a>}
        <a href={`mailto:${email}`}>{email}</a>
        <a href="https://linkedin.com/in/imaya">linkedin.com/in/imaya</a>
        <a href="https://imayakumar.com">imayakumar.com</a>
      </Contact>

      <h2>Summary</h2>
      <p>
        Solutions architecture and engineering leader with 22+ years in technology, including AWS and Microsoft. Led a
        worldwide specialist team at AWS supporting a $4.2B business, now leads agentic AI observability projects for
        large enterprises, and before AWS ran a 26-person software
        organization with a $10M budget. Known for turning specialist knowledge into tools and programs that scale: work
        used by 60,000+ people and deployed in 30,000+ customer environments. Co-author of a book on resilient
        architecture and a re:Invent speaker every year since 2018.
      </p>

      <h2>Experience</h2>
      {jobs.map((job) => (
        <section key={job.title}>
          <JobHead>
            <div>
              {job.company && <h3>{job.company}{job.place && `, ${job.place}`}</h3>}
              <Title>{job.title}</Title>
            </div>
            <p>{job.dates}</p>
          </JobHead>
          {job.points.length > 0 && (
            <ul>
              {job.points.map(([label, text]) => (
                <li key={text}>{label && <strong>{label}: </strong>}{text}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <h2>Skills</h2>
      <p><strong>Leadership:</strong> solutions architecture, operating models, technical strategy, go-to-market, executive engagement, budgets</p>
      <p><strong>Cloud and platforms:</strong> AWS, Azure, Kubernetes, Docker, Amazon EKS and ECS, Lambda, Terraform, AWS CDK, CI/CD</p>
      <p><strong>Observability and data:</strong> OpenTelemetry, Prometheus, Grafana, CloudWatch, X-Ray, SQL Server, Oracle, Amazon RDS</p>
      <p><strong>AI:</strong> agentic observability, monitoring AI agents, AI-assisted detection and root cause analysis</p>
      <p><strong>Languages and tools:</strong> Python, C#, JavaScript, SQL, Git, Azure DevOps</p>

      <h2>Speaking and writing</h2>
      <ul>
        <li>Co-author, <em>Building Resilient Architectures on AWS</em>, and author of 45+ posts on official AWS blogs</li>
        <li>Speaker at AWS re:Invent (2018–2026), KubeCon, AWS Summits, RenderATL and SLOconf</li>
        <li>Creator and host of the AWS Cloud Operations Show, a livestream held every two weeks, with 25,000+ views</li>
      </ul>

      <h2>Awards</h2>
      <ul>
        <li>AWS Inspiration Award for mentoring architects (2023); Top Resolver (2021, 2022); 25+ accolades from AWS leaders</li>
        <li>Microsoft “Big Team” Global Award from Steve Ballmer (2009); CPE Champion customer satisfaction award (2008, 2011)</li>
        <li>Bill Gates “Think Week”: innovation paper on smart television advertising, recognized by Bill Gates</li>
      </ul>

      <h2>Certification and education</h2>
      <p>AWS Certified AI Practitioner (current)</p>
      <p>Bachelor of Information Technology, University of Madras, 2002</p>
      <p>Diploma in Information Technology, Government Polytechnic College, Krishnagiri, 1999</p>
    </Page>
  );
};

export default Resume;
