export default function NoteCard({notes,deleteNote}){
    return(
        <div className="w-full md:p-4  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5  ">            
                {
                    notes.map((note)=>(                    
                    <div 
                        key={note._id}
                        className="bg-slate-200 rounded-xl w-full   border-3 border-orange-400 shadow-lg shadow-orange-700 hover:shadow-xl">
                            <div className="bg-black w-full h-30 rounded-lg flex justify-center items-center font-bold text-xl">{note.title.toUpperCase()}</div>                                                 
                            <p className="text-slate-900 text-lg min-h-[100px]">{note.description}</p>
                            <div className="p-2 flex flex-col md:flex-row gap-5">
                                <button className="bg-gray-600 px-6 py-2 text-lg rounded-lg hover:bg-gray-700 transition-colors">Edit</button>                            
                                <button
                                onClick={() => deleteNote(note._id)}
                                className="bg-red-600 px-6 py-2 text-lg rounded-lg hover:bg-red-700 transition-colors">Delete</button>
                            </div>
                     </div>
                    
                    ))
                }
            
        </div>
    )
        
}