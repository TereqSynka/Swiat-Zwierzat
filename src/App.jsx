import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Animals from './components/Animals'
import Trivia from './components/Trivia'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Animals />
        <Trivia />
      </main>
      <Footer />
    </>
  )
}

export default App