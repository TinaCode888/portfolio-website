import React from "react";

function Profile() {
  return (
    <section id="profile">
      <div className="about-me">            
        <div className="image-container">
          <img src="./assets/my-photo.jpg" alt="Tina's Image" className="image" loading="lazy" />
          <div className="middle">
            <div className="text">Tina Patel</div>
          </div>
        </div>
        <h2 className="arial-font">Hello!</h2>
        <p>
          I am a graduate with a BSC.IT from K.B. College of Girls, Thane.
          <br />
          I'm seeking opportunities to grow as a web developer and contribute to innovative projects.
        </p>
        <a href="/assets/Tina_Patel_Resume.pdf" className="btn" download="Tina_Patel_Resume.pdf">Download My Resume</a>
      </div>
    </section>
  );
}

export default Profile; 