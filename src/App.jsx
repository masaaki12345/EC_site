import React from 'react';
import { BrowserRouter as Router,Route, Routes} from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import CartBg from './components/CartBg';
import CheckOut from './components/CheckOut';

const App = () => {
  return (
  <div className='overflow-hidden'>
    <Router>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/product/:id' element={<ProductDetails />} />
        <Route path='/cart' element={<CartBg />} />
        <Route path='/CheckOut' element={<CheckOut />} />
      </Routes>
      <Sidebar />
      <Footer />
    </Router>
    </div>
  )
};

export default App;
