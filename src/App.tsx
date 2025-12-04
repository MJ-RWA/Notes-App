import './App.css'
import NotesApp from './Components/NotesApp'
import { useEffect, useState, useRef } from 'react'

function App() {
  const [note, setNote] = useState('')
  const [ notes, setNotes] = useState<string[]>([])
  const isFirstRender = useRef(true)
// this runs only once when the component mounts(Loads data)
  useEffect(() => {
    const savedNotes = localStorage.getItem('notes')
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }
  }, [])



// this runs when ours notes state is updated
  useEffect(() => {
    if(isFirstRender.current){
      isFirstRender.current=false;
      return;
    }
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const addNote = () => {
   if (note.trim() === '') {
   return; 
   }
    setNotes([...notes, note])
    setNote('')
  }

  const deleteNote = (index: number) => {
    setNotes(notes.filter((_, i) => i !== index))
  }
    
  return (
    
    <NotesApp 
      note={note} 
      setNote={setNote}
      notes={notes} 
      addNote={addNote}
      deleteNote={deleteNote}
    />
      
    
  )
}

export default App