import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import Bookings from './pages/Bookings';
import Payment from './pages/Payment';
import { BookingProvider } from './context/BookingContext';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <BookingProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login onLogin={() => setIsAuthenticated(true)} />} />
          
          <Route path="/" element={<Layout isAuthenticated={isAuthenticated} />}>
            <Route index element={<Home />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="services" element={<Services />} />
            <Route path="bookings" element={<Bookings />} />
            <Route path="payment" element={<Payment />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </BookingProvider>
  );
}

export default App;
