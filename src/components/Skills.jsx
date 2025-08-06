import React, { useEffect } from "react";

function Skills() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    const elements = document.querySelectorAll(".slide-in");
    elements.forEach((element) => observer.observe(element));
  }, []);

  return (
    <section id="skills">
      <div className="more-info">
        <h2 className="arial-font">My Skills</h2>
        <div className="skills-grid slide-in">
          <div className="left-image">
            <img src="./assets/computer.png" alt="computer" width="150px" />
          </div>
          <div className="right-info">
            <h3>Technical Knowledge</h3>
            <p>I have a strong command of HTML, CSS, JavaScript, React, Node.js, Express.js, and MongoDB.</p>
          </div>
          <div className="left-image">
            <img src="./assets/dev-laptop.png" alt="computer" width="160px" />
          </div>
          <div className="right-info">
            <h3>Soft Skills</h3>
            <p>As a developer, I bring strong problem-solving skills, effective communication, adaptibility to new technologies, and a collaboration mindset to deliver high-quality web applications.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;