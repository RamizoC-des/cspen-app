import {
  createBrowserRouter,
  RouterProvider,
  Routes,
  Route,
  createRoutesFromElements
} from 'react-router-dom';

// pages
import Home from './pages/Home';
import About from './pages/About';
import Advocacy from './pages/Advocacy';
import Resources from './pages/Resources';
import Contact from './pages/Contact';

// layouts
import RootLayout from './layout/RootLayout';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="advocacy" element={<Advocacy />} />
      <Route path="resources" element={<Resources />} />
      <Route path="contact" element={<Contact />} />
    </Route>
  )
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
