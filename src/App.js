import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Catalog from './pages/Catalog.jsx';
import Visit from './pages/Visit.jsx';

const h = React.createElement;

function App() {
  return h(
    'div',
    { className: 'min-h-screen bg-canvas text-graphite' },
    h(Navbar),
    h(
      'main',
      null,
      h(
        Routes,
        null,
        h(Route, { path: '/', element: h(Home) }),
        h(Route, { path: '/catalog', element: h(Catalog) }),
        h(Route, { path: '/visit', element: h(Visit) })
      )
    ),
    h(Footer)
  );
}

export default App;
