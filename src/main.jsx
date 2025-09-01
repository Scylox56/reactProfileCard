import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const skills = [
  {
    skill: "HTML+CSS",
    level: "intermediate",
    color: "#d859ffff",
  },
  {
    skill: "JavaScript",
    level: "advanced",
    color: "#fde000ff",
  },
  {
    skill: "Web Design",
    level: "intermediate",
    color: "#C3DCAF",
  },
  {
    skill: "Git and GitHub",
    level: "beginner",
    color: "#E84F33",
  },
  {
    skill: "React",
    level: "advanced",
    color: "#60DAFB",
  },
  {
    skill: "Node.js",
    level: "advanced",
    color: "#FF3B00",
  },
];

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        {/* Should contain one Skill component
        for each web dev skill that you have,
        customized with props */}
        <SkillList />
      </div>
    </div>
  );

  function Avatar() {
    return <img className="avatar" src="/1.gif" alt="scylox" />;
  }

  function Intro() {
    return (
      <div>
        <h1>Scylox</h1>
        <p>
          Full-stack web developer in training with a passion for crafting
          clean, interactive, and modern applications. When I’m not deep into
          code, you’ll usually find me exploring open-world games, diving into
          thriller stories, or experimenting with new project ideas. Outside the
          screen, I’m equally hooked on cars and motorcycles, always curious
          about performance, design, and the thrill of the ride.
        </p>
      </div>
    );
  }

  function SkillList() {
    return (
      <div className="skill-list">
        {skills.map((skill) => (
          <Skill skill={skill.skill} color={skill.color} level={skill.level} />
        ))}
      </div>
    );
  }

  function Skill({ skill, color, level }) {
    return (
      <div className="skill" style={{ backgroundColor: color }}>
        <span>{skill}</span>
        <span>
          {level === "beginner" && "☀️"}
          {level === "intermediate" && "😑"}
          {level === "advanced" && "💀"}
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
