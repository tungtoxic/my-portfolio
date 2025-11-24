import React from "react";
import "./Skills.css";

// 1. Import các icon từ bộ FontAwesome (fa)
// Thêm FaDatabase vào đây để dùng thay thế
import {
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaNodeJs,
  FaBootstrap,
  FaGitAlt,
  FaDatabase,
} from "react-icons/fa";

// 2. Import từ bộ Simple Icons (si)
// TẠM THỜI BỎ SiMicrosoftsqlserver ĐI ĐỂ TRÁNH LỖI
import { SiMysql, SiVite, SiJavascript } from "react-icons/si";

const Skills = () => {
  const skillsData = [
    { name: "Java", icon: <FaJava color="#e76f00" /> },
    { name: "JavaScript", icon: <SiJavascript color="#f7df1e" /> },
    { name: "React", icon: <FaReact color="#61dafb" /> },
    { name: "NodeJS", icon: <FaNodeJs color="#339933" /> },
    { name: "HTML5", icon: <FaHtml5 color="#e34f26" /> },

    { name: "CSS3", icon: <FaCss3Alt color="#1572b6" /> },
    { name: "Bootstrap", icon: <FaBootstrap color="#7952b3" /> },
    { name: "Vite", icon: <SiVite color="#646cff" /> },
    { name: "MySQL", icon: <SiMysql color="#00758f" /> },

    // Thay icon lỗi bằng FaDatabase và tô màu Đỏ của SQL Server
    { name: "SQL Server", icon: <FaDatabase color="#cc2927" /> },

    { name: "Git", icon: <FaGitAlt color="#f05032" /> },
  ];

  return (
    <section id="skills" className="skills-section">
      <h2 className="section-title">Kỹ Năng Của Tôi</h2>

      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <div key={index} className="skill-card">
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
