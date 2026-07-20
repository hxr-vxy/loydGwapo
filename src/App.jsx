import Product from './Product.jsx'

function App() {
  return(
    <div>
      {/* <Header />
      <Course />
      <Skills /> */}

      <Product prodName='Shabu' price={300} category='makabuang' stock={500}/>
    </div>
  )
}

export default App