// src/pages/DashboardPage.jsx
import React from 'react';
import { useClimateData } from '../context/ClimateDataContext';
import LocationSelector from '../components/input/LocationSelector';
import DateSelector from '../components/input/DateSelector';
import ParameterSelector from '../components/input/ParameterSelector';
import RiskSummary from '../components/visualization/RiskSummary';
import ProbabilityCharts from '../components/visualization/ProbabilityCharts';
import HistoricalTrends from '../components/visualization/HistoricalTrends';
import DataExport from '../components/data/DataExport';

// Fallback components in case imports fail
const FallbackComponent = ({ name }) => (
  <div style={{ padding: '20px', background: '#ffebee', border: '1px solid #f44336', borderRadius: '4px', margin: '10px 0' }}>
    Component {name} failed to load. Please check the import.
  </div>
);

// Safe component loader
const SafeComponent = ({ component: Component, fallbackName, ...props }) => {
  try {
    return <Component {...props} />;
  } catch (error) {
    console.error(`Error loading ${fallbackName}:`, error);
    return <FallbackComponent name={fallbackName} />;
  }
};

function DashboardPage() {
  const {
    location,
    selectedDate,
    parameters,
    climateData,
    loading,
    error,
    fetchClimateData,
    setLocation,
    setSelectedDate,
    setParameters
  } = useClimateData();

  const handleAnalyze = () => {
    if (location) {
      // Mock data for demo - replace with actual API call
      const mockData = {
        temperature: { probability: 68, range: { min: 72, max: 102 }, average: 85 },
        precipitation: { probability: 25, range: { min: 0, max: 2.5 }, average: 0.15 },
        windspeed: { probability: 45, range: { min: 5, max: 25 }, average: 8 },
        historicalTrends: {}
      };
      fetchClimateData(location, selectedDate, parameters);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-layout">
        {/* Input Sidebar */}
        <aside className="input-sidebar">
          <SafeComponent 
            component={LocationSelector}
            fallbackName="LocationSelector"
            location={location}
            onLocationChange={setLocation}
          />
          
          <SafeComponent 
            component={DateSelector}
            fallbackName="DateSelector"
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
          />
          
          <SafeComponent 
            component={ParameterSelector}
            fallbackName="ParameterSelector"
            selectedParams={parameters}
            onParamsChange={setParameters}
          />
          
          <button 
            className={`analyze-btn ${!location ? 'disabled' : ''}`}
            onClick={handleAnalyze}
            disabled={!location || loading}
            style={{
              width: '100%',
              padding: '1rem',
              backgroundColor: !location || loading ? '#bdc3c7' : '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1.1rem',
              cursor: !location || loading ? 'not-allowed' : 'pointer',
              marginTop: '1rem'
            }}
          >
            {loading ? 'Analyzing...' : 'Analyze Climate Probability'}
          </button>
        </aside>

        {/* Main Visualization Area */}
        <main className="visualization-area">
          {error && (
            <div style={{
              padding: '15px',
              background: '#ffebee',
              border: '1px solid #f44336',
              borderRadius: '4px',
              marginBottom: '20px',
              color: '#c62828'
            }}>
              <strong>Error:</strong> {error}
            </div>
          )}
          
          {loading && (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                border: '4px solid #f3f3f3',
                borderTop: '4px solid #3498db',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 20px'
              }}></div>
              <p>Loading climate data from NASA...</p>
            </div>
          )}
          
          {!climateData && !loading && (
            <WelcomeMessage />
          )}
          
          {climateData && !loading && (
            <>
              <SafeComponent 
                component={RiskSummary}
                fallbackName="RiskSummary"
                data={climateData}
                location={location}
                date={selectedDate}
              />
              
              <div className="charts-grid">
                {parameters.map(param => (
                  <SafeComponent 
                    key={param}
                    component={ProbabilityCharts}
                    fallbackName="ProbabilityCharts"
                    type={param}
                    data={climateData[param]}
                  />
                ))}
              </div>
              
              <SafeComponent 
                component={HistoricalTrends}
                fallbackName="HistoricalTrends"
                data={climateData.historicalTrends}
                location={location}
              />
              
              <SafeComponent 
                component={DataExport}
                fallbackName="DataExport"
                data={climateData}
                location={location}
                date={selectedDate}
                parameters={parameters}
              />
            </>
          )}
        </main>
      </div>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .charts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 20px;
          margin: 20px 0;
        }
      `}</style>
    </div>
  );
}

function WelcomeMessage() {
  return (
    <div className="welcome-message" style={{
      textAlign: 'center',
      padding: '60px 20px',
      background: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <h2>Welcome to ClimateRisk Dashboard</h2>
      <p style={{ margin: '20px 0', fontSize: '1.1em', color: '#666' }}>
        Select a location and parameters to analyze climate probabilities
      </p>
      <div className="welcome-steps" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginTop: '40px'
      }}>
        <div className="step" style={{ padding: '20px', background: '#e8f4fd', borderRadius: '8px' }}>
          <div style={{ fontSize: '2em', marginBottom: '10px' }}>1</div>
          <h3>Choose Location</h3>
          <p>Use map, search, or coordinates</p>
        </div>
        <div className="step" style={{ padding: '20px', background: '#e8f4fd', borderRadius: '8px' }}>
          <div style={{ fontSize: '2em', marginBottom: '10px' }}>2</div>
          <h3>Select Parameters</h3>
          <p>Pick weather variables to analyze</p>
        </div>
        <div className="step" style={{ padding: '20px', background: '#e8f4fd', borderRadius: '8px' }}>
          <div style={{ fontSize: '2em', marginBottom: '10px' }}>3</div>
          <h3>Get Analysis</h3>
          <p>View probability charts</p>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;