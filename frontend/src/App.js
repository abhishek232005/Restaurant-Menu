import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Menu from './pages/Menu';
import Login from './pages/Login';
import ViewCart from './pages/ViewCart';
import OrderList from './admin/OrderList';

function App() {
  return (
    <>
        <BrowserRouter>
       <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/viewcart" element={<ViewCart />} />
        <Route path="/orderlist" element={<OrderList />} />
        
      </Routes>

    </BrowserRouter>

    
    </>
  );
}

export default App;
