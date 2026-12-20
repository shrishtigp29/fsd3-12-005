import React from 'react'

const mybutton = () => {
    let click = 0;
    function handleclick() {
        // alert ("button clicked")
    }
  return (
    <div>mybutton</div>
    <p>Click on the button</p>
     <button on Click={handleClick}>Click Me</button>)
}

export default mybutton