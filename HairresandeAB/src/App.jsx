import { useState } from 'react'
import './App.css'
import AddCustomer from './modules/AddCustomer'
import ValjFrisor from './modules/valj-frisor'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ValjFrisor />
     <AddCustomer onAdd={(customer) => console.log('New customer added:', customer)} />
    </>
  )
}

export default App
