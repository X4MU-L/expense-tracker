import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import AddTransaction from './pages/AddTransaction';
import Transaction from './pages/Transaction';
import Report from './pages/Report';
import Navbar from './components/Navbar';
import NotFound from './pages/NotFound';
import Dashboard from './pages/Dashboard';

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/transaction" element={<Transaction />} />
        <Route path="/reports" element={<Report />} />
        <Route path="/add-transaction" element={<AddTransaction />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {/* <Link to="/transaction">Navigate</Link> */}
    </div>
  );
};

export default App;
