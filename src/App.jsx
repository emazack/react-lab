import './App.css'
import PropButton from './labs/01-props/Button'
import ChildrenButton from './labs/02-children/Button'

function App() {

  return (
    <main>
      {/* 01-props */}
      <PropButton text="click here"/>
      {/* 02-props */}
      <ChildrenButton>Children is here</ChildrenButton>
    </main>
  )
}

export default App
