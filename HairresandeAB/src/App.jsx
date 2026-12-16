import { useState } from 'react'
import './App.css'
import AddCustomer from './modules/AddCustomer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <AddCustomer onAdd={(customer) => console.log('New customer added:', customer)} />
    </>
  )
}

export default App
