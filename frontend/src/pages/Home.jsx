const Home = () => {
  return (
    <div>
      <h1>Dashboard</h1>
      <p>AI-powered platform for fact verification & digital trust</p>

      <div className="card">
        <h3>📊 Platform Overview</h3>
        <ul>
          <li>✔ AI-based News Fact Checking</li>
          <li>✔ Confidence Scoring Engine</li>
          <li>✔ Trusted Source Validation</li>
          <li>✔ User Profile & History</li>
        </ul>
      </div>

      <div className="card">
        <h3>📈 Usage Statistics</h3>
        <p>Total Fact Checks: <strong>124</strong></p>
        <p>Accuracy Rate: <strong>92%</strong></p>
        <p>Active Users: <strong>18</strong></p>
      </div>

      <div className="card">
        <h3>🤖 AI Modules</h3>
        <p>NLP Analysis • Semantic Matching • Source Cross-Validation</p>
      </div>
    </div>
  );
};

export default Home;

