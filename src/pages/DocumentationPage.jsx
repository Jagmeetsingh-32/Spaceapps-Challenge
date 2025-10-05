function DocumentationPage() {
  return (
    <div className="documentation-page">
      <h1>User Guide</h1>
      
      <section>
        <h2>How to Use the Dashboard</h2>
        <div className="guide-step">
          <h3>Step 1: Select Location</h3>
          <p>Use the map, search bar, or enter coordinates to choose your area of interest.</p>
        </div>
        
        <div className="guide-step">
          <h3>Step 2: Choose Date</h3>
          <p>Select the day of year you're interested in (month and day).</p>
        </div>
        
        <div className="guide-step">
          <h3>Step 3: Set Parameters</h3>
          <p>Select which weather variables to analyze and set your thresholds.</p>
        </div>
      </section>
      
      <section>
        <h2>Interpreting Results</h2>
        <p>Learn how to read probability charts and risk assessments...</p>
        <p>
            And be ready for our future work.....
        </p>
      </section>
    </div>
  );
}
export default DocumentationPage;