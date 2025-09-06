import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux';
import store from './store';
import './index.css'
import './styles/global.css'; // Import global styles
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx' // Import AboutPage
import PostsPage from './pages/PostsPage.jsx' // Import PostsPage
import { BrowserRouter, Routes, Route } from 'react-router-dom'; // Import routing components

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter> {/* Wrap the application with BrowserRouter */}
        <Routes> {/* Define routes */}
          <Route path="/" element={<HomePage />} /> {/* Home page route */}
          <Route path="/about" element={<AboutPage />} /> {/* About page route */}
          <Route path="/posts" element={<PostsPage />} /> {/* Posts page route */}
          {/* Add more routes here as needed */}
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
)
