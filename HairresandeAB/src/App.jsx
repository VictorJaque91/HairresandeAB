import { useState } from 'react'
import './App.css'
import AddCustomer from './modules/AddCustomer'
import ValjFrisor from './modules/valj-frisor'

function App() {
  const [customers, setCustomers] = useState([])

  function addCustomer(customer) {
    setCustomers((prev) => [...prev, customer])
  }

  return (
    <>
      <ValjFrisor />
     <AddCustomer onAdd={(customer) => console.log('New customer added:', customer)} />
    </>
  )
}

export default App
