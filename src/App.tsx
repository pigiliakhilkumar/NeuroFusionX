import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import DiseaseHub from './pages/DiseaseHub'
import DiseaseDetail from './pages/DiseaseDetail'
import GeneExplorer from './pages/GeneExplorer'
import GeneDetail from './pages/GeneDetail'
import DrugDiscovery from './pages/DrugDiscovery'
import DrugDetail from './pages/DrugDetail'
import BrainAtlas from './pages/BrainAtlas'
import RegionDetail from './pages/RegionDetail'
import BiomarkerEngine from './pages/BiomarkerEngine'
import PathwayExplorer from './pages/PathwayExplorer'
import Publications from './pages/Publications'
import Datasets from './pages/Datasets'
import SearchResults from './pages/SearchResults'
import AiAssistant from './pages/AiAssistant'
import KnowledgeGraph from './pages/KnowledgeGraph'
import AdminDashboard from './pages/AdminDashboard'
import Login from './pages/Login'
import Register from './pages/Register'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/diseases" element={<DiseaseHub />} />
        <Route path="/diseases/:slug" element={<DiseaseDetail />} />
        <Route path="/genes" element={<GeneExplorer />} />
        <Route path="/genes/:id" element={<GeneDetail />} />
        <Route path="/drugs" element={<DrugDiscovery />} />
        <Route path="/drugs/:id" element={<DrugDetail />} />
        <Route path="/brain-atlas" element={<BrainAtlas />} />
        <Route path="/brain-atlas/:id" element={<RegionDetail />} />
        <Route path="/biomarkers" element={<BiomarkerEngine />} />
        <Route path="/pathways" element={<PathwayExplorer />} />
        <Route path="/publications" element={<Publications />} />
        <Route path="/datasets" element={<Datasets />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/ai-assistant" element={<AiAssistant />} />
        <Route path="/knowledge-graph" element={<KnowledgeGraph />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>
    </Routes>
  )
}
