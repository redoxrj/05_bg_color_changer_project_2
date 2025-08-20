import { useEffect, useState } from 'react'
import './App.css'

function App() {
const [color,setColor] = useState('#343434')

//WRONG X
// const buttons =  document.querySelectorAll('button')//as we trying this from actual dom
// console.log(buttons); // getting empty nodelist here coz you're calling it inside the React component body, before the buttons are actually rendered to the DOM.
// in REACT JSX gets converted to virtual DOM.
//Actual DOM is not available until the component is rendered on the screen (i.e., after the first render).
//So if you run document.querySelectorAll() during the initial component execution, the DOM doesn't have any buttons yet → returns empty list.

//✅ Correct Way: Use useEffect to access (actual) DOM after render
// useEffect(()=>{

//   const buttons =  document.querySelectorAll('button')//as we trying this from actual dom
// console.log(buttons);  // now will get filled nodeList of buttons as whatver writtern in useEffeect hook runs after the react component has rendered so is actual DOM is must be painted after this (virtaul DOM)

// buttons.forEach((button)=>{

//   button.addEventListener('click',(e)=>{
//     console.log(e.target);
    
//     setColor(e.target.id)
//   })

// })

// },[])

// But above method is not recommnded / Avoid directly querying DOM in React apps — use React state and event handlers  like onClick instead.
//Why avoid document.querySelectorAll() in React? React is built around the idea of a Virtual DOM, not directly manipulating the real DOM like in vanilla JS.
// ❌Direct DOM Access -> Bypasses React's state management
//  	✅ react way -> Keeps everything in sync with state

//We will use method 2(best) : using onClick event handler given by react
const colorList = ['red', 'green', 'yellow', 'pink', 'aqua', 'blue', 'orange', 'purple', 'brown', 'teal'];

  return (
    <>
     <div id="main" style={{backgroundColor:color}}>
      <div id="container">
        {/* style jab bhi dena hai ksi element ko jsx ke ander hmesha doulbe {{}} use kartye hai or camcalcase mein properties use hoti like backgroundColor  */}
        {/* onClick ko hmesha ek function chayiie hota hai either refrence(one problem : argument pass ni kr skety otherise whi execute hojayega) ya callback(BEST/use arrow func) usi ke ander likh do(jo return mein koi func hi return krein/ya beech mein call ho rha ho koi func/✅ React doesn’t care about what the function returns — it just wants a function that gets executed when the button is clicked.) but value ni chahyie hoti  agar direct setColor('red') likh denegy toh return mein value aajeygi naki func so wont't work propely  */}
        {/* <button id='red' style={{backgroundColor:'red'}} onClick={()=>setColor('red')}>red</button>
        <button id='yellow' style={{backgroundColor:'yellow'}} onClick={()=>setColor('yellow')}>yellow</button>
        <button id='green' style={{backgroundColor:'green'}} onClick={()=>setColor('green')}>green</button>
        <button id='aqua' style={{backgroundColor:'aqua'}} onClick={()=>setColor('aqua')}>aqua</button>
        <button id='pink' style={{backgroundColor:'pink'}} onClick={()=>setColor('pink')}>pink</button> */}

        {/* Above is painful code/ DRY princple todta hai so hum automaticaly butotn/dynamically generate buttons from a color array List  using map /power of REACT to generate unlimited dynamic component using map(by returning jsx each time) instead writing one by one */}

        {
        colorList.map((color)=>(
          // returtning jsx is compulsory to make sure it renders or else use impleicty retrun () so need to write retrun keyrod

           <button key={color}  style={{backgroundColor:color}} onClick={()=>setColor(color)}>
            {color}
          </button>

        ))
        }
      </div>
     </div>
    </>
  )
}

//Code                         //Return Type                  //    Useful?
//() => setColor('red')     ✅ Implicit return                  ✅ Cleanest(BEST)
// () => { setColor('red') }   ❌ No return                    //	✅ Works fine
// () => { return setColor('red') }     ✅ Explicit return          ❌ Unnecessary

export default App
