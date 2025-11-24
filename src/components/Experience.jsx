import React from "react";
import "./Experience.css";
import { FaGraduationCap, FaBriefcase, FaCalendarAlt } from "react-icons/fa";

const Experience = () => {
  // Dữ liệu Học vấn
  const educationData = [
    {
      school: "Trường THPT A Phủ Lý",
      role: "Học sinh",
      date: "2020 - 2023",
      description: "Chuyên Hóa.",
    },
    {
      school: "Đại học FPT (FPT University)",
      role: "Sinh viên chuyên ngành Kỹ thuật phần mềm",
      date: "2023 - Hiện tại",
      description:
        "Đang theo học chuyên sâu về Java, Web Development và Quy trình phát triển phần mềm (Agile/Scrum).",
    },
  ];

  // Dữ liệu Kinh nghiệm / Dự án
  const experienceData = [
    {
      company: "Unemployed",
      role: "  ",
      date: "2005 - 2024",
      description: "No information.",
    },
    {
      company: "Freelance / Tự học",
      role: "Frontend Developer",
      date: "2024 - Nay",
      description:
        "Tự nghiên cứu và xây dựng các dự án cá nhân với ReactJS, NodeJS để nâng cao tay nghề.",
    },
  ];

  return (
    <section id="experience" className="timeline-section">
      {/* Phần 1: Học vấn */}
      <h2 className="timeline-title">
        <FaGraduationCap style={{ marginRight: "10px" }} /> Học Vấn
      </h2>
      <div className="timeline-container">
        {educationData.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">
              <FaCalendarAlt /> {item.date}
            </div>
            <div className="timeline-content">
              <h3>{item.school}</h3>
              <h4>{item.role}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Phần 2: Kinh nghiệm */}
      <h2 className="timeline-title" style={{ marginTop: "60px" }}>
        <FaBriefcase style={{ marginRight: "10px" }} /> Kinh Nghiệm & Dự Án
      </h2>
      <div className="timeline-container">
        {experienceData.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-date">
              <FaCalendarAlt /> {item.date}
            </div>
            <div className="timeline-content">
              <h3>{item.company}</h3>
              <h4>{item.role}</h4>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
