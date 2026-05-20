function Projects() {
  return (
    <section id="projects"  className="projects">
      <h2>Projects</h2>

      <div className="project-card">
        <h3>QR Code Threat Detection System</h3>

        <p>
          Machine learning based system to detect
          malicious QR codes and phishing attacks.
        </p>
      </div>
       <div class="project-card">
    <h3>Real-Time Sentiment Analysis Dashboard</h3>
    <p>
      Built a Streamlit-based NLP application using Python and Pandas
      to analyze real-time user feedback and visualize sentiment trends.
    </p>
    <p><strong>Tech Stack:</strong> Python, Pandas, Streamlit, Matplotlib</p>
  </div>

  <div class="project-card">
    <h3>Interactive Business Dashboard</h3>
    <p>
      Designed an interactive Power BI dashboard to visualize business KPIs
      and performance metrics for data-driven decision making.
    </p>
    <p><strong>Tech Stack:</strong> Power BI, Data Visualization</p>
  </div>

  <div class="project-card">
    <h3>College Event Management System</h3>
    <p>
      Developed a MySQL-based database system to manage event registrations
      and organizers efficiently.
    </p>
    <p><strong>Tech Stack:</strong> MySQL, Database Design</p>
  </div>

      <div className="project-card">
        <h3>College Event Management System</h3>

        <p>
          Full-stack DBMS project to manage college
          events, registrations, and results.
        </p>
      </div>
    </section>
  );
}

export default Projects;