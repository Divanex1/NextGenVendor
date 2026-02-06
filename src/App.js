import './App.css';
import Layout from './Components/helper/Layout';
import AddProduct from './Components/Pages/AddProduct';
import Home from './Components/Pages/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProductList from './Components/Pages/ProductList';
import Profile from './Components/Pages/Profile';
import Notification from './Components/Pages/Notification';
import OrderList from './Components/Pages/OrderList';
import OrderDetails from './Components/Pages/OrderDetails';
import Login from './Components/Login/Login';
import Verification from './Components/Login/Verification';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ProtectedRoutes from './Components/Routes/ProtectedRoutes';
import ProductView from './Components/Pages/ProductView';
import ProductEdit from './Components/Pages/ProductEdit';
import AddCompaint from './Components/Complaint/AddCompaint';
import ComplaintList from './Components/Complaint/ComplaintList';
import ComplaintView from './Components/Complaint/ComplaintView';
function App() {
  return (
    <>
      {/* <h1>!! Jai Shree Ram !!</h1> */}
      <BrowserRouter>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/verification' element={<Verification />} />
          <Route path='/' element={<ProtectedRoutes component={Layout} />}>
            <Route index element={<ProtectedRoutes component={Home} />} />
            <Route path='/product-list' element={<ProtectedRoutes component={ProductList} />} />
            <Route path='/add-product' element={<ProtectedRoutes component={AddProduct} />} />
            <Route path='/product-details/:id' element={<ProtectedRoutes component={ProductView} />} />
            <Route path='/product-update/:id' element={<ProtectedRoutes component={ProductEdit} />} />

            <Route path='/profile' element={<ProtectedRoutes component={Profile} />} />
            <Route path='/notification' element={<ProtectedRoutes component={Notification} />} />
            <Route path='/order-list' element={<ProtectedRoutes component={OrderList} />} />
            <Route path='/order-details/:id' element={<ProtectedRoutes component={OrderDetails} />} />
            <Route path='/add-complaint' element={<ProtectedRoutes component={AddCompaint} />} />
            <Route path='/complaints' element={<ProtectedRoutes component={ComplaintList} />} />
            <Route path='/complaintdetails/:id' element={<ProtectedRoutes component={ComplaintView} />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  );
}

export default App;
