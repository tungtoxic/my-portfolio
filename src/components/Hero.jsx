import React from "react";
import "./Hero.css";
import myAvatar from "../assets/avatar.jpg";
const Hero = () => {
  return (
    <section id="about" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Chào mừng đến với thế giới của{" "}
          <span style={{ color: "#007bff" }}>Nguyễn Tùng</span>
        </h1>
        <p className="hero-description">
          Sinh viên Công nghệ thông tin tại Đại học FPT. Đam mê lập trình Web
          (Java, ReactJS) và xây dựng các giải pháp sáng tạo.
        </p>
        <a href="#projects" className="hero-btn">
          Xem Dự Án Của Tôi
        </a>
      </div>

      <div className="hero-image">
        <div className="img-container">
          <img src={myAvatar} alt="Nguyễn Tùng Avatar" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
