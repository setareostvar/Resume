import Resume from './resume/Resume'
import resumeData from './resume/resume.json'
import './App.css'

function App() {
  return <Resume data={resumeData} />
}

export default App
