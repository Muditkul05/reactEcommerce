import Login from './Login.jsx';
import Home from './home.jsx';
import Register from './Register.jsx';
import Shoes from './shoes.jsx'
import Electronics from './electronics.jsx'
import Clothes from './clothes.jsx'
import Groceries from './groceries.jsx'
import Topbar from './Top_bar.jsx';
import Admin from './admin.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Orders from './orders.jsx';
function App() {
  return (
    <BrowserRouter>
    <Topbar/>
      <Routes>
        
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home/>}/>        
        <Route path="/register" element={<Register/>} />
        <Route path="/shoes" element={<Shoes/>}/>
        <Route path='/electronics' element={<Electronics/>}/>
        <Route path='/groceries' element={<Groceries/>}/>
        <Route path='/clothes' element={<Clothes/>}/>
        <Route path='/admin' element={<Admin/>}/>
        <Route path='/orders' element={<Orders/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;