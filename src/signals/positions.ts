import type { IconName } from "@/components/ui/icon-picker";
import { Signal, signal } from "@preact/signals-react";

export interface ISkillSummary {
  skill: string;
  experience: number;
  desired?: number;
  value: number;
}

export interface ICandidateJSON {
  id: string;
  firstName: string;
  lastName: string;
  score: number;
}

export interface ICandidate {
  id: string;
  firstName: Signal<string>;
  lastName: Signal<string>;
  score: Signal<number>;
}

export interface IPositionJSON {
  id: string;
  title: string;
  icon: IconName;
  about: string;
  responsibilites: string;
  requirements: string;
  isOpen: boolean;
  candidates: ICandidateJSON[];
}

export interface IPosition {
  id: string;
  title: Signal<string>;
  icon: Signal<IconName>;
  about: Signal<string>;
  responsibilites: Signal<string>;
  requirements: Signal<string>;
  isOpen: boolean;
  candidates: Signal<ICandidate[]>;
}

// Id's hardcode for consistent linking since there are no real DB records yet
export const positions = signal<IPosition[]>([
  {
    id: `pos-${1}`,
    title: signal("UX Designer"),
    icon: signal("brush"),
    about: signal("Design elegant and intutitive user workflows"),
    responsibilites: signal(`<h1>User Research & Discovery</h1>
        <ul>
            <li>Conduct user research, interviews, surveys, and usability testing to uncover user needs, pain points, and behaviors.</li>
            <li>Translate research findings into actionable insights, personas, and journey maps.</li>
            <li>Analyze quantitative and qualitative data to guide design decisions.</li>
        </ul>
        <b>Design & Prototyping</b>
        <ul>
            <li>Create wireframes, mockups, and interactive prototypes to communicate design concepts.</li>
            <li>Develop user flows, site maps, and information architectures to ensure intuitive navigation.</li>
            <li>Apply design systems, style guides, and accessibility standards consistently across products.</li>
            <li>Iterate on designs based on feedback from stakeholders, developers, and end-users.</li>
        </ul>
        <b>Collaboration</b>
        <ul>
            <li>Work closely with product managers to define requirements and align on product strategy.</li>
            <li>Partner with UI designers and developers to bring concepts to life in production.</li>
            <li>Present and communicate design ideas clearly to cross-functional teams and stakeholders.</li>
            <li>Advocate for the user’s perspective throughout the product development lifecycle.</li>
        </ul>
        <b>Testing & Validation</b>
        <ul>
             <li>Conduct usability tests and A/B experiments to evaluate design effectiveness.</li>
             <li>Identify design improvements and refine experiences based on test results.</li>
             <li>Ensure accessibility and compliance with WCAG and other relevant standards.</li>
        </ul>
        <b>Strategy & Continuous Improvement</b>
        <ul>
             <li>Contribute to the development of the company’s design system and UX best practices.</li>
             <li>Stay up to date with industry trends, emerging tools, and UX methodologies.</li>
             <li>Champion a user-centered design culture within the team and the broader organization.</li>
        </ul>`),
    requirements: signal(`<ul>
        <li>3–5+ years in UX design with a shipped product portfolio (case studies showing problem → process → outcome).</li>
        <li>Proficiency with Figma (auto-layout, components, variants) and prototyping tools.</li>
        <li>Strong skills in user research and usability testing; ability to turn insights into IA, flows, and wireframes.</li>
        <li>Experience working with and contributing to design systems; pixel-accurate developer handoff.</li>
        <li>Solid grasp of accessibility (WCAG 2.1+), responsive design, and content hierarchy.</li>
        </ul>`),
    isOpen: true,
    candidates: signal([
      {
        id: `can-${1}`,
        firstName: signal("Derek"),
        lastName: signal("Desentz"),
        score: signal(99),
      },
      {
        id: `can-${2}`,
        firstName: signal("Ryan"),
        lastName: signal("Bolyard"),
        score: signal(88),
      },
      {
        id: `can-${3}`,
        firstName: signal("Chris"),
        lastName: signal("Jones"),
        score: signal(72),
      },
    ]),
  },
  {
    id: `pos-${2}`,
    title: signal("Fontend AI Developer"),
    icon: signal("bot"),
    about: signal(
      "Work alongside a team of skilled professionals to design, develop, and deploy advanced AI-driven solutions that align with mission-critical goals. You will play a key role in supporting our federal customer by delivering innovative technologies that drive decision-making, efficiency, and modernization across government operations."
    ),
    responsibilites:
      signal(`Analyze complex technical problems and design innovative, effective solutions.<br>
Lead end-to-end development of full stack web applications, from front-end UI design to server-side logic and database integration.<br>
Collaborate with cross-functional teams, including Data Scientists, to integrate AI/ML, Big Data, or BI capabilities into web applications.<br>
Develop and consume RESTful APIs with robust authentication and error-handling practices.<br>
Ensure adherence to security best practices for all application components, particularly SQL/PostgreSQL and NoSQL databases.<br>
Work independently with minimal direction to deliver high-quality, scalable solutions.`),
    requirements:
      signal(`Full Stack Development: Proficiency in both front-end and back-end development; skilled in designing and managing all aspects of web applications.
Front-End Skills: Strong experience with React, TypeScript, JavaScript, and CSS.<br>
Back-End Skills: Expert-level Python development experience.<br>
Development Tools: Proficient with Visual Studio Code and GitLab, including CI/CD pipelines and source control best practices.<br>
Dynamic Languages: Experience with Python and other dynamic platforms such as Node.js, Ruby, or PHP.<br>
Prompt Engineering & LLMs: General knowledge and experience working with large language models and prompt design.<br>
Cloud Platforms: Experience with AWS or Azure; preference for Azure with understanding of AI-hosting infrastructure.<br>
APIs: Skilled in API development and integration; familiar with RESTful services and modern authentication techniques.<br>
Databases: Strong knowledge of SQL/PostgreSQL and NoSQL systems, including integrating both in a single application when necessary.<br>
Security: Advanced understanding of application and database security best practices.<br>
Collaboration: Comfortable working in dispersed, remote teams and cross-functional technical environments.<br>
Must be able to obtain a DoD Security Clearance`),
    isOpen: false,
    candidates: signal([
      {
        id: `can-${1}`,
        firstName: signal("Dev"),
        lastName: signal("1"),
        score: signal(89),
      },
      {
        id: `can-${2}`,
        firstName: signal("Dev"),
        lastName: signal("2"),
        score: signal(40),
      },
    ]),
  },
]);
