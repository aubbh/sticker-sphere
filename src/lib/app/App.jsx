import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Auth from './Auth.jsx';
import InventoryPage from './pages/InventoryPage.jsx';
import InventoryCardPage from './pages/InventoryCardPage.jsx';

const App = () => (
  <Router>
    <Routes>
      <Route exact path="/" element={<Auth />} />

      <Route exact path="/inventory" element={<InventoryPage />} />
      <Route exact path="/inventory/:id" element={<InventoryCardPage />} />

      {/* <Route exact path="/ranking" element={} /> */}
    </Routes>
  </Router>
);

export default App;