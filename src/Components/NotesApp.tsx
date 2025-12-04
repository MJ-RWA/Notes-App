   
import {FaTrash} from 'react-icons/fa'


interface NotesAppProps {
  note: string;
  setNote: (note: string) => void;
  notes: string[];
  addNote: () => void;
  deleteNote: (index: number) => void;
}
function NotesApp({note, setNote,notes, addNote, deleteNote }: NotesAppProps) {
   return (

   <div>
     <div className='bg-blue-500 min-h-screen flex justify-center items-center flex-col'>
     <h1 className='text-white text-4xl font-bold flex justify'>Welcome to Notes App</h1>
      

      <div className="max-w-md w-full bg-white p-7 rounded-lg shadow-black shadow-md mt-6 ">
        <h1 className='text-center font-bold text-2xl'>Notes</h1>

        <div>
          
          <textarea 
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Take a note..." className='border border-gray-400 p-2 w-full rounded-md mt-4 resize-none h-28'>
         </textarea>

        </div>
        <div className='flex justify-end'>
          <button className='bg-blue-500 text-white px-4 py-2 rounded-md mt-3 hover:bg-blue-600'
          onClick={()=> addNote()}>Add</button>
    

        </div>
        <div>
             <h1 className='text-center text-1xl font-bold mt-6'>Saved Notes</h1>
              {notes.map((item, index) => (
                <div key={index}
                 className='bg-blue-200 p-2 rounded-md flex justify-between my-2 items-center'>
    
              <p>{item}</p>
              <div className='flex items-center gap-2 justify-center'>
                 <FaTrash className='cursor-pointer hover:text-red-400 '
                 onClick={()=> deleteNote(index)}/>
              </div>
                </div>))}
         </div>


     </div> 
    </div>
   </div>)
}
export default NotesApp
