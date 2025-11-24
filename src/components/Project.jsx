import React from "react";
import "./Project.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  const projectList = [
    // Dự án 1: SWP391 (Cũ)
    {
      id: 1,
      title: "Hệ thống Quản lý Đại lý Bảo hiểm",
      description:
        "Dự án SWP391. Hệ thống quản lý toàn diện cho đại lý bảo hiểm. Tôi đảm nhận vai trò Fullstack Developer, xử lý logic backend phức tạp và giao diện người dùng.",
      image:
        "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Java Servlet", "JSP", "MySQL", "Bootstrap", "MVC"],
      github: "https://github.com/tungtoxic/SWP391---G4",
      demo: "#",
    },
    // Dự án 2: Quản lý Sự kiện (Mới)
    {
      id: 2,
      title: "Website Quản lý Sự kiện",
      description:
        "Nền tảng cho phép người dùng tạo, quản lý và đăng ký tham gia các sự kiện. Tích hợp tính năng điểm danh QR Code và thống kê báo cáo cho ban tổ chức.",
      image:
        "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["Java", "JDBC", "SQL Server", "HTML/CSS"], // Bạn có thể sửa lại nếu dùng stack khác
      github: "https://github.com/tungtoxic/Website-Event-Manager",
      demo: "#",
    },
    // Dự án 3: Quiz Tiếng Anh (Mới)
    {
      id: 3,
      title: "Quản lý Đề thi Tiếng Anh Online",
      description:
        "Ứng dụng thi trắc nghiệm trực tuyến với giao diện React hiện đại. Tính năng: Trộn đề ngẫu nhiên, chấm điểm tự động thời gian thực và xem lại lịch sử làm bài.",
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["ReactJS", "Redux"], // Stack phổ biến cho React
      github: "https://github.com/React-website-English-test-management",
      demo: "#",
    },
    // Dự án 4: Portfolio (Cũ)
    {
      id: 4,
      title: "Personal Portfolio Website",
      description:
        "Trang web cá nhân hiện đại để hiển thị hồ sơ năng lực. Tối ưu hóa hiệu năng với Vite, giao diện Responsive và thiết kế Clean UI.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tags: ["ReactJS", "Vite", "CSS3", "Responsive"],
      github: "https://github.com/yourname/portfolio",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Dự Án Nổi Bật</h2>

      <div className="project-grid">
        {projectList.map((project) => (
          <div key={project.id} className="project-card">
            <div className="card-image-wrapper">
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />
            </div>

            <div className="project-info">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag, index) => (
                  <span key={index} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  className="btn-link btn-github"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub /> GitHub
                </a>
                <a
                  href={project.demo}
                  className="btn-link btn-demo"
                  target="_blank"
                  rel="noreferrer"
                >
                  Demo{" "}
                  <FaExternalLinkAlt
                    style={{ marginLeft: "5px", fontSize: "0.8em" }}
                  />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
