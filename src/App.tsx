import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { GenerateTryout } from './pages/GenerateTryout';
import { Tryout } from './pages/Tryout';
import { Result } from './pages/Result';
import { Review } from './pages/Review';
import { History } from './pages/History';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="tryout/generate" element={<GenerateTryout />} />
          <Route path="tryout" element={<Tryout />} />
          <Route path="result/:id" element={<Result />} />
          <Route path="review/:id" element={<Review />} />
          <Route path="history" element={<History />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
