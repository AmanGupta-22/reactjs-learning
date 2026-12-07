import { useState ,useEffect } from 'react'
// • The Goal: Build a <textarea> for writing notes. Every time the user
//  types, automatically save the text to localStorage. When the page
//  refreshes, load the saved note as the initial state.
// • Key Concept: Syncing React state with an external browser API
//  (localStorage).
// • Bonus: Add a "Saved!" status indicator that briefly appears when 
// the save occurs.


const AutoSaveDraft = () => 
    {
    const[write,setWrite]=useState(()=>{
        const saved=localStorage.getItem('text');
        return saved ||"";
    });
    const[isSaved,setIsSaved]=useState(false);
    useEffect(()=>
        {
        localStorage.setItem('text',write);
        setIsSaved(true);

    },[write]);
    
    
  return (
    
    <div id='textId'>
        <h1>Auto Save Draft</h1>
      <textarea rows={5}  placeholder='write your text'
      value={write}
      onChange={(e)=>{setWrite(e.target.value); 
        setIsSaved(false);}}
      />
       <p>{isSaved ? "Draft Saved!" : "Saving..."}</p>
    </div>
  )
}

export default AutoSaveDraft
