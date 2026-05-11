import MeuComponente1 from './components/MeuComponente1'
import MeuComponente2 from './components/MeuComponente2'
import MeuComponente3 from './components/MeuComponente3'
import MeuComponente4 from './components/MeuComponente4'
import MeuComponente5 from './components/MeuComponente5'
import './index.css'

function App() {
  return (
    <div>
      <MeuComponente1 nome="Pedro" />
      <MeuComponente2 nome="Pedro" disciplina="Programação Web" />
      <MeuComponente3 nome="Pedro Alex" disciplina="Programação Web" />      
      <MeuComponente4 />
      <MeuComponente5 />
    </div>
  )
}

export default App
