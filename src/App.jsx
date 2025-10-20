import { useState } from 'react'
import './App.css'
import Body from './Components/Body/Body'
import Header from './Components/Header/Header'
import Navbar from './Components/Navbar/Navbar'
import { ToastContainer, toast } from 'react-toastify';
import { topCenterSuccess } from './Utils/toast'
import Footer from './Components/Footer/Footer'

function App() {
  let [coin, setCoin] = useState(0);

  let handleAddCoin =(amount)=>{
    setCoin(coin+amount);
    topCenterSuccess("Money was Addes to your account");

  }
  let handleDedCoin=(amount)=>{
    setCoin(coin-amount);
  }
  

  return (
    <>
      <Navbar coin={coin}></Navbar>
      <div className='max-w-7xl mx-auto'>
        <Header handleAddCoin={handleAddCoin}></Header>
        <Body coin={coin} handleDedCoin={handleDedCoin} handleAddCoin={handleAddCoin}></Body>
      </div>
      <Footer></Footer>
      <ToastContainer></ToastContainer>
    </>
  )
}

export default App
