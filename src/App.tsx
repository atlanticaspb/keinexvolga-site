import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import BlogPage from './pages/BlogPage'
import ArticlePage from './pages/ArticlePage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/блог" element={<BlogPage />} />
        <Route path="/блог/:id" element={<ArticlePage />} />
      </Route>
    </Routes>
  )
}
