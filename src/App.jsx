// ..................................................................
// import React from 'react'
// import Card from './components/card'

// const App = () => {
//   return (
//     <div className='parent'>
//       <Card user='Aman' age={18}/>
//       <Card user='Abhi' age={18}/>
//       <Card user='rahul' age={18}/>
//       <Card user='vijay'age={18}/>
//       <Card user='laptop'age={18}/>
//     </div>
//   )
// }

// export default App
// ................Hooks............................................


// const App = () => {
//   const [count,setCount]=useState(0);
//   const increment=()=>setCount(count+1);
//   let dec=()=>setCount(count-1);
//   let Reset=()=>setCount(0);
//   let [passwordStatus,setPasswordStatus]=useState(false);
//   const MAX_LIMIT=20;
//   const[text,setText]=useState("");
//   const remaining=MAX_LIMIT-text.length;
//   const isWarning=remaining<8;
//   const isInvalid=text.length === 0 || remaining<=0;

//   return (
//     <div>
//       {/* <h1>Count:{count}</h1>
//       <button onClick={increment}>Click to increase</button>
//       <button onClick={dec}>Click to decreent</button>
//       <button onClick={Reset}>Reset to zero</button>
//       <form action="">
//         <label htmlFor="user-password">Password</label>
//         <input type={passwordStatus?'text':'password'} id='user-password' />
//         <button onClick={()=>setPasswordStatus(!passwordStatus)}>{(passwordStatus)?'Hide':'Show'}</button>
//         <br /><br />
//         <label htmlFor="text Area">write ur para</label>
//         <textarea value={text} id="text Area" onChange={(e) => setText(e.target.value)}></textarea>
//         <p style={{ color: isWarning ? 'red' : 'green' }}>
//         {remaining} characters remaining
//       </p>

//       <button disabled={isInvalid}>
//         Post
//       </button>

//       </form> */}
//       <UseEffectHooks/>
//       <AutoSaveDraft/>
//     </div>
//   )
// }

// export default App
//............................. usecontext  ..........................
// import { createContext, useState } from 'react'
// import ChildA from './components/UseContextHook/ChildA';
// const UserContext=createContext();
// const App = () => {
//   const [user,setUser]=useState({name:"love"});
//   return (
//     <div>
//       <UserContext.Provider value={user}>
//            <ChildA></ChildA>
//       </UserContext.Provider>
//     </div>
//   )
// }

// export default App
// export {UserContext}

import React, { createContext, useState } from 'react'
import ChildA from './components/UseContextHook/ChildA'
import UseRefHook from './components/UseRefHook';
const ThemeContext=createContext();
const App = () => {
  const[theme,setTheme]=useState('light');
  return (
    <div>
      <ThemeContext.Provider value={{theme,setTheme}}>
        <div id='container' style={
          {backgroundColor:theme==='light'?"beige":"black"}
        }>
          <ChildA/>
        </div>
      </ThemeContext.Provider>
      <UseRefHook/>
      
    </div>
  )
}

export default App
export {ThemeContext}

