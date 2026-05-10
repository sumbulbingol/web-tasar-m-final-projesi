import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import WorldMap from './pages/WorldMap';
import CountryComparison from './pages/CountryComparison';
import DataManagement from './pages/DataManagement';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="map" element={<WorldMap />} />
            <Route path="compare" element={<CountryComparison />} />
            <Route path="data" element={<DataManagement />} />
          </Route>
        </Routes>
      </Router>
    </HelmetProvider>
  );
}

export default App;
