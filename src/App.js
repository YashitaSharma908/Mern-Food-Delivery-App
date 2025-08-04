import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Container, Button } from 'react-bootstrap';
import Home from './screens/Home';
import './App.css';
import Footer from './components/Footer';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom"
import Login from './screens/Login';
import Signup from './screens/Signup';
import { CartProvider } from './components/ContextReducer';


function App() {
  return (
    <CartProvider>
    <Router>
   <div >
    <Routes>
      <Route exact path="/" element={<Home />} />
      <Route exact path="/Login" element={<Login />} />
      <Route exact path="/CreateUser" element={<Signup />} />
    </Routes>
   </div>
   </Router>
   </CartProvider>
  );
}

export default App;

