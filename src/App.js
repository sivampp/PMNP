import logo from './nalla_2.svg';
import './App.css';
import Customer from './cus/customer';
import Product from './prd/product';
import Sidebar from './components/sidebar';
import ViewCustomer from './cus/viewCustomer';
import AddCustomer from './cus/addCustomer';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import {store } from './store/store';
import Login from './components/login/login';
import Authrize from './components/login/authrize';
import ShowVideo from './components/add/showVideo';
import Profile from './components/userProfile/profile';
import ScoreBoard from './score/scoreBoard';
import Home from './home';

function App() {


  return (
    <div>
    <Provider store={store}>
    <div className="container">
      <div className='left-menu'>
        <Sidebar/>
      </div>
      <div className='center-menu'>
        Welcome to Parama.com 
      <Router>
        <Routes>
          {/* <Route path='home' element={<Home/>}/> */}
          <Route path='login' element={<Authrize/>}/>
          <Route path='customer' element={<Customer/>}/>
          <Route path='product' element={<Product/>}/>
          <Route path='scoreboard' element={<ScoreBoard/>}/>
        </Routes>
      </Router>
      <ShowVideo/>
      </div>
      <div className='right-menu'>
       <Profile/>
      </div>
    </div>
    </Provider>
    </div>
  );
}

export default App;
