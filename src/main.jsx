import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import Sample from './sample.jsx'
// import Header from './Headerbanner.jsx'
// import Course from './CourseCard.jsx'
// import Skills from './SkillList.jsx'

import App from './App.jsx';
import UseState from './UseState.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UseState />
  </StrictMode>,
)
