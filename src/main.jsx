import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const skills = [
  {
    skill: "Express.js",
    level: "intermediate",
    color: "#6e7681",
    className: "express",
  },
  {
    skill: "JavaScript",
    level: "advanced",
    color: "#fde000ff",
    className: "javascript",
  },
  {
    skill: "Web Design",
    level: "intermediate",
    color: "#C3DCAF",
    className: "web-design",
  },
  {
    skill: "Git and GitHub",
    level: "beginner",
    color: "#E84F33",
    className: "git",
  },
  {
    skill: "React",
    level: "advanced",
    color: "#60DAFB",
    className: "react",
  },
  {
    skill: "Node.js",
    level: "advanced",
    color: "#FF3B00",
    className: "nodejs",
  },
];

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        <SkillList />
      </div>
    </div>
  );

  function Avatar() {
    return (
      <div className="avatar-container">
        <img className="avatar" src="/1.gif" alt="scylox" />
        <div className="avatar-overlay"></div>
      </div>
    );
  }

  function Intro() {
    return (
      <div>
        <h1>Scylox</h1>
        <p>
          Full-stack web developer in training with a passion for crafting
          clean, interactive, and modern applications. When I'm not deep into
          code, you'll usually find me exploring open-world games, diving into
          thriller stories, or experimenting with new project ideas. Outside the
          screen, I'm equally hooked on cars and motorcycles, always curious
          about performance, design, and the thrill of the ride.
        </p>
      </div>
    );
  }

  function SkillList() {
    return (
      <div className="skill-list">
        {skills.map((skill, index) => (
          <Skill
            key={index}
            skill={skill.skill}
            level={skill.level}
            className={skill.className}
          />
        ))}
      </div>
    );
  }

  function Skill({ skill, level, className }) {
    return (
      <div className={`skill ${className}`}>
        <span className="skill-text">{skill}</span>
        <span className="skill-icon">
          {level === "beginner" && "🌱"}
          {level === "intermediate" && "⚡"}
          {level === "advanced" && "🔥"}
        </span>
      </div>
    );
  }
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);
