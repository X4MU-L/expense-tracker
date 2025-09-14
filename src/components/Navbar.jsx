import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';
import { useState } from 'react';
import { RiCloseFill, RiMenu3Line } from 'react-icons/ri';
function Navbar() {
  const location = useLocation();
  const [quote, setQuote] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navigate = useNavigate();
  const fetchQuote = async () => {
    try {
      const response = await fetch('https://quotes-api-self.vercel.app/quote');
      const data = await response.json();
      console.log(data);
      setQuote(data.quote);
      setIsModalOpen(true);
    } catch (error) {
      console.log(error);
    }
  };
  function handleReset() {
    localStorage.clear();
    navigate('/');
  }

  return (
    // <nav className="navbar">
    //   <h1 className="logo">Expense Tracker</h1>
    //   <ul className="nav-links">
    //     <li className={location.pathname === '/' ? 'active' : ''}>
    //       <Link to={'/'}>📊 Dashboard</Link>
    //     </li>
    //     <li className={location.pathname === '/transaction' ? 'active' : ''}>
    //       <Link to={'/transaction'}>📄 Transaction</Link>
    //     </li>
    //     <li className={location.pathname === '/reports' ? 'active' : ''}>
    //       <Link to={'/reports'}>⏳ Reports</Link>
    //     </li>
    //     <li>
    //       <div className="quote-btn" onClick={fetchQuote}>
    //         💡 Get Quote
    //       </div>
    //     </li>
    //     <li>
    //       <div className="reset-btn" onClick={handleReset}>
    //         🔄 Reset
    //       </div>
    //     </li>
    //   </ul>

    //   {/* hambuger Icons: for mobile */}
    //   <div className="md:hidden">
    //     <button
    //       onClick={toggleMenu}
    //       className="text-white focus:outline-none"
    //       aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
    //     >
    //       {isOpen ? <RiCloseFill /> : <RiMenu3Line />}
    //     </button>
    //   </div>

    //   {isOpen && (
    //     <ul className="nav-links">
    //       <li className={location.pathname === '/' ? 'active' : ''}>
    //         <Link to={'/'}>📊 Dashboard</Link>
    //       </li>
    //       <li className={location.pathname === '/transaction' ? 'active' : ''}>
    //         <Link to={'/transaction'}>📄 Transaction</Link>
    //       </li>
    //       <li className={location.pathname === '/reports' ? 'active' : ''}>
    //         <Link to={'/reports'}>⏳ Reports</Link>
    //       </li>
    //       <li>
    //         <div className="quote-btn" onClick={fetchQuote}>
    //           💡 Get Quote
    //         </div>
    //       </li>
    //       <li>
    //         <div className="reset-btn" onClick={handleReset}>
    //           🔄 Reset
    //         </div>
    //       </li>
    //     </ul>
    //   )}

    //   {isModalOpen && (
    //     <div className="modal-overlay">
    //       <div className="modal-content">
    //         <p>{quote}</p>
    //         <button className="cls-btn" onClick={() => setIsModalOpen(false)}>
    //           Close
    //         </button>
    //       </div>
    //     </div>
    //   )}
    // </nav>

    // <nav className="bg-blue-600 p-4 text-white">
    //   <div className="container mx-auto flex justify-between items-center">
    //     <h1 className="text-2xl font-bold">Expense Tracker</h1>

    //     {/* Desktop Nav */}
    //     <ul className="hidden md:flex gap-6">
    //       <li className={location.pathname === '/' ? 'active' : ''}>
    //         <Link to="/">📊 Dashboard</Link>
    //       </li>
    //       <li className={location.pathname === '/transaction' ? 'active' : ''}>
    //         <Link to="/transaction">📄 Transaction</Link>
    //       </li>
    //       <li className={location.pathname === '/reports' ? 'active' : ''}>
    //         <Link to="/reports">⏳ Reports</Link>
    //       </li>
    //       <li>
    //         <button className="quote-btn" onClick={fetchQuote}>
    //           💡 Get Quote
    //         </button>
    //       </li>
    //       <li>
    //         <button className="reset-btn" onClick={handleReset}>
    //           🔄 Reset
    //         </button>
    //       </li>
    //     </ul>

    //     {/* Hamburger Icon for Mobile */}
    //     <div className="md:hidden">
    //       <button
    //         onClick={toggleMenu}
    //         className="text-white focus:outline-none"
    //         aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
    //       >
    //         {isOpen ? <RiCloseFill size={28} /> : <RiMenu3Line size={28} />}
    //       </button>
    //     </div>
    //   </div>

    //   {/* Mobile Nav Dropdown */}
    //   {isOpen && (
    //     <ul className="md:hidden flex flex-col gap-4 bg-blue-700 p-4 mt-2 rounded-md shadow-lg">
    //       <li className={location.pathname === '/' ? 'active' : ''}>
    //         <Link to="/" onClick={toggleMenu}>
    //           📊 Dashboard
    //         </Link>
    //       </li>
    //       <li className={location.pathname === '/transaction' ? 'active' : ''}>
    //         <Link to="/transaction" onClick={toggleMenu}>
    //           📄 Transaction
    //         </Link>
    //       </li>
    //       <li className={location.pathname === '/reports' ? 'active' : ''}>
    //         <Link to="/reports" onClick={toggleMenu}>
    //           ⏳ Reports
    //         </Link>
    //       </li>
    //       <li>
    //         <button className="quote-btn" onClick={fetchQuote}>
    //           💡 Get Quote
    //         </button>
    //       </li>
    //       <li>
    //         <button className="reset-btn" onClick={handleReset}>
    //           🔄 Reset
    //         </button>
    //       </li>
    //     </ul>
    //   )}

    //   {/* Quote Modal */}
    //   {isModalOpen && (
    //     <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
    //       <div className="bg-white p-6 rounded-lg shadow-lg text-black">
    //         <p>{quote}</p>
    //         <button
    //           className="mt-4 p-2 bg-blue-600 text-white rounded-lg"
    //           onClick={() => setIsModalOpen(false)}
    //         >
    //           Close
    //         </button>
    //       </div>
    //     </div>
    //   )}
    // </nav>

    <nav className="p-4 border-b border-gray-300 shadow-md text-black">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/">
          <h1 className="text-2xl font-bold text-blue-400">Expense Tracker</h1>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-6 justify-center items-center">
          <li className={location.pathname === '/' ? 'active' : ''}>
            <Link to="/">📊 Dashboard</Link>
          </li>
          <li className={location.pathname === '/transaction' ? 'active' : ''}>
            <Link to="/transaction">📄 Transaction</Link>
          </li>
          <li className={location.pathname === '/reports' ? 'active' : ''}>
            <Link to="/reports">⏳ Reports</Link>
          </li>
          <li>
            <button className="quote-btn bg-blue-400" onClick={fetchQuote}>
              💡 Get Quote
            </button>
          </li>
          <li>
            <button className="reset-btn bg-blue-400" onClick={handleReset}>
              🔄 Reset
            </button>
          </li>
        </ul>

        {/* Hamburger Icon for Mobile */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className="text-white bg-blue-400 focus:outline-none transition-transform duration-300"
            aria-label={isOpen ? 'Close Menu' : 'Open Menu'}
          >
            {isOpen ? (
              <RiCloseFill
                size={28}
                className="transition-transform duration-300 rotate-180"
              />
            ) : (
              <RiMenu3Line
                size={28}
                className="transition-transform duration-300 rotate-0"
              />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Dropdown with Smooth Transition */}
      <div
        className={`md:hidden flex flex-col gap-4 mt-2 rounded-md shadow-lg transition-all duration-300 ease-in-out 
    ${
      isOpen
        ? 'max-h-screen opacity-100 translate-y-0'
        : 'max-h-0 opacity-0 -translate-y-2 overflow-hidden'
    }
  `}
      >
        <Link to="/" className="block" onClick={toggleMenu}>
          📊 Dashboard
        </Link>
        <Link to="/transaction" className="block" onClick={toggleMenu}>
          📄 Transaction
        </Link>
        <Link to="/reports" className="block" onClick={toggleMenu}>
          ⏳ Reports
        </Link>
        <button className="quote-btn block bg-blue-400" onClick={fetchQuote}>
          💡 Get Quote
        </button>
        <button className="reset-btn block bg-blue-400" onClick={handleReset}>
          🔄 Reset
        </button>
      </div>

      {/* Quote Modal */}
      {isModalOpen && (
        <div className="fixed  inset-0 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white p-6 rounded-lg shadow-lg text-black w-[400px]">
            <p>{quote}</p>
            <button
              className="mt-4 p-2 bg-blue-400 text-white rounded-lg"
              onClick={() => setIsModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
export default Navbar;
