import './App.css'
import AddCustomer from './modules/AddCustomer'
import ValjFrisor from './modules/valj-frisor'

function App() {
  return (
    <>
      <ValjFrisor />
     <AddCustomer onAdd={(customer) => console.log('New customer added:', customer)} />
    </>
  )
}

export default App
