import './App.css'
import { useState } from 'react'
import AddCustomer from './modules/AddCustomer'
import ValjFrisor from './modules/valj-frisor'
import Inloggning from './modules/inloggning'

function App() {
  const [customers, setCustomers] = useState([])
  const [inloggadFrisor, setInloggadFrisor] = useState(
    () => sessionStorage.getItem('inloggadFrisor') || ''
  )

  function addCustomer(customer) {
    setCustomers((prev) => [...prev, customer])
  }

  function loggaIn(frisor) {
    sessionStorage.setItem('inloggadFrisor', frisor)
    setInloggadFrisor(frisor)
  }

  function loggaUt() {
    sessionStorage.removeItem('inloggadFrisor')
    setInloggadFrisor('')
  }

  if (!inloggadFrisor) {
    return (
      <>
        <h1>Hairresande AB</h1>
        <Inloggning onLogin={loggaIn} />
      </>
    )
  }

  return (
    <>
      <h1>Hairresande AB</h1>
      <div className="logged-in-bar">
        <span>Inloggad som <strong>{inloggadFrisor}</strong></span>
        <button type="button" onClick={loggaUt}>Logga ut</button>
      </div>
      <AddCustomer onAdd={addCustomer} />
      <ValjFrisor kunder={customers} inloggadFrisor={inloggadFrisor} />
    </>
  )
}

export default App
