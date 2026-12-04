import './About.css';

const About = () => {
  return (
    <section id="about" className="about" tabIndex={-1}>
      <div className="about-container">
        <div className="about-content">
          <h2 className="section-title">About Utthan Foundation</h2>
          <p className="about-description">
            Utthan Foundation is a non-governmental organization committed to uplifting 
            underserved communities. Founded on the principles of equity, dignity, and
            empowerment, we aim to widen access to learning and professional guidance.
          </p>
          <p className="about-description">
            Our focused programmes are being prepared around individual mentorship,
            a career guidance workshop for college students and responsible AI learning, with a tuition centre
            in development. We believe every learner deserves the opportunity to build
            confidence and make informed choices.
          </p>
        </div>

        <div className="mission-vision">
          <div className="mv-card">
            <img className="mv-image" src="/images/about/vision.webp"
              alt="Illustration of Indian learners looking ahead together on a welcoming campus."
              width="1200" height="675" loading="lazy" />
            <div className="mv-card-content">
              <h3>Our Vision</h3>
              <p>
                A society where every individual has equitable access to learning
                and opportunity, enabling them to reach their full potential and
                contribute to community development.
              </p>
            </div>
          </div>

          <div className="mv-card">
            <img className="mv-image" src="/images/about/mission.webp"
              alt="Illustration of an educator guiding learners through a practical learning plan."
              width="1200" height="675" loading="lazy" />
            <div className="mv-card-content">
              <h3>Our Mission</h3>
              <p>
                To support learners through education, practical skills and personalised
                guidance, with dignity, equality and care.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
