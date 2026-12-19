//In modern React (Vite), you generally don't need to import React manually in every component
import Navbar from './components/navbar'
import Card from './components/card'


const App = () => {
  return (
    <div>
      <Navbar />
      <Navbar />
      <Card />
      <Card />
    </div>
  )
}

export default App