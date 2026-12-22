import { Route, Routes } from 'react-router'
import AppLayout from './components/AppLayout.tsx'
import PlaceholderPage from './pages/PlaceholderPage.tsx'
import StyleGuidePage from './pages/StyleGuidePage.tsx'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<PlaceholderPage title="Your Experiment Library" subtitle="All your experiments, one place to explore" />} />
        <Route path="/create" element={<PlaceholderPage title="Create an Experiment" subtitle="Every great experiment starts with an idea." />} />
        <Route path="/preview" element={<PlaceholderPage title="Preview Variations" subtitle="Explore every version of your landing page before launching." />} />
        <Route path="/insights" element={<PlaceholderPage title="Experiment Insights" subtitle="Explore how your landing page variations perform." />} />
        <Route path="/styleguide" element={<StyleGuidePage />} />
      </Route>
    </Routes>
  )
}
