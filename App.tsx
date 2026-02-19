import React from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Layout>
      <div className="animate-fade-in">
        <Dashboard />
      </div>
    </Layout>
  );
}

export default App;