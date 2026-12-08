
import React,{useContext} from 'react'
// import { UserContext } from '../../App'
import { ThemeContext } from '../../App';

const ChildC = () => {
    // const user=useContext(UserContext);
    const {theme,setTheme}=useContext(ThemeContext);
    function handleclick()
    {
      if(theme==='light')
        setTheme('dark')
      else
        setTheme('light')

    }
  return (
    <div>
     {/* data: {user.name} */}
     {/* {theme} */}
     <button onClick={handleclick}>Change Theme</button>
    </div>
  )
}

export default ChildC
