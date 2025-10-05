function AboutPage() {
  return (
    <div className="about-page">
      <h1>About ClimateRisk Dashboard</h1>
      <section>
        <h2>NASA Data Sources</h2>
        <ul>
          <li>NASA POWER - Temperature & Solar Data</li>
          <li>GPM - Precipitation Measurements</li>
          <li>MERRA-2 - Wind Speed Analysis</li>
          <li>MODIS - Air Quality Indicators</li>
        </ul>
      </section>
      
      <section>
        <h2>Methodology</h2>
        <p>Our probability calculations are based on historical NASA Earth observation data...</p>
      </section>
      
      <section>
        <h2>Team</h2>
        <p>Created for NASA Space Apps Challenge 2025</p>
        <p>Work is done by Agrim , Himanshu , Arun and Jagmeet</p>
      </section>
    </div>
  );
}

export default AboutPage;