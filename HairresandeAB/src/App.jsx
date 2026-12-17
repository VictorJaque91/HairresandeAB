import './App.css'
import { useState } from 'react'
import AddCustomer from './modules/AddCustomer'
import ValjFrisor from './modules/valj-frisor'

function App() {
  const [customers, setCustomers] = useState([])

  function addCustomer(customer) {
    setCustomers((prev) => [...prev, customer])
  }

  return (
    <>
      <h1>Hairresande AB</h1>
      <AddCustomer onAdd={addCustomer} />
      <ValjFrisor kunder={customers} />
    </>
  )
}

export default App
