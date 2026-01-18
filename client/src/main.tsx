import { createRoot } from 'react-dom/client'
import Notelist from './components/NoteList'
import "./index.css"; 

createRoot(document.getElementById('root')!).render(
    <Notelist></Notelist>
)
