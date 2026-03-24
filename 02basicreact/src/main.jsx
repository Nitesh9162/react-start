import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx'
function Myapp() {
  return (
    <div>
      <h1>hello world</h1>
    </div>
  )
}

/*const reactElement={
    type:'a',
    props:{
        href:'http://google.com',
        target:'_blank'
    },
    children: 'Click me to visit google'
}
    */

const anotherElement=(
  <a href="http://google.com" target='_blank'>Click me to visit google</a>
)
const reactElement=React.createElement(
  'a',
  {
    href:'http://google.com',
    target:'_blank'
  },
  'Click me to visit google'
)

ReactDOM.createRoot(document.getElementById('root')).
render(
  <App/>
)
