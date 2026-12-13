import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './hooks/ThemeContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Topic from './pages/Topic';
import Course from './pages/Course';
import Question from './pages/Question';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/course/:courseId" element={<Course />} />
            <Route path="/topic/:topicId" element={<Topic />} />
            <Route path="/question/:id" element={<Question />} />
            <Route path="*" element={<main className="not-found">صفحه موردنظر پیدا نشد</main>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
