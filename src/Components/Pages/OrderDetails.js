import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom'
import thumb1 from '../../assets/images/product-thumb-01.png'
import avtar2 from '../../assets/images/avtar2.png'
import { useParams } from 'react-router-dom';
import { putData, getData } from '../Services/api';

const OrderDetails = () => {

   const { id } = useParams();
   const [orderDetail, setOrderDetail] = useState([]);
   const [expectedDeliveryDate, setExpectedDeliveryDate] = useState('');

   const fetchOrderPending = async () => {
    try {
       const res = await getData(`/vendor-order/order-detail/${id}`);
       const data = res?.data;
      // ✅ Calculate expected delivery date (+3 days from createdAt)
      const createdDate = new Date(data.createdAt);
      createdDate.setDate(createdDate.getDate() + 3);
      const formattedDate = createdDate.toLocaleDateString('en-GB'); // Format: dd/mm/yyyy
      setExpectedDeliveryDate(formattedDate);
      setOrderDetail(data || []);
    } catch (error) {
      console.error("Error fetching orders", error);
      setOrderDetail([]);
    }
  };

useEffect(() => {
  fetchOrderPending();
}, []);

const handleStatusChange = async (newStatus) => {
  try {
    console.log(newStatus);
    const res = await putData(`/vendor-order/update-status/${orderDetail._id}`, {
      status: newStatus,
    });
    fetchOrderPending()
  } catch (err) {
    console.error('Status update failed', err);
  }
};


  return (
    <>
      <section className="main-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-6">
              <h3 className="dash-title">Order Details</h3>
              <div className="custom-bredcump">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="/">Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <Link to="/order-list">Orders</Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Order Details
                  </li>
                </ol>
              </div>
            </div>
            <div className="col-lg-6 text-end">
              <button href="#" className="main-btn outline" onClick={() => window.print()}>
                Priint
                <i className="fal fa-download ms-2" />
              </button >
            </div>
          </div>
          <div className="row" id="printable-area">
            <div className="col-lg-9">
              <div className="cards" key="developer">
                <div className="cards-body">
                  <div className="d-flex justify-content-between">
                    <h6 className="small-title">Product</h6>
                    {/* <span className="badges warning">Pending</span> */}
                  </div>
                  {orderDetail.items?.map((item) => (
                      <div className="cart-list-product">
                        <div className="cart-list-product-img">
                          <img
                              src={item.productId.product_image?.[0] || thumb1}
                              alt={item.productId.name}
                            />
                        </div>
                        <div className="cart-list-product-content">
                          <h6>
                            {item.productId?.name}
                          </h6>
                          <p className="price">
                            ₹{item.productId?.price} <span className="badges secondary">QTY: {item.quantity}</span>
                          </p>
                        </div>
                      </div>
                  ))}
                </div>
              </div>
              <div className="cards">
                <div className="cards-body">
                  <h6 className="small-title">Product</h6>
                  <ul className="summary-list">
                    <li>
                      <span>Price</span>
                      <span>₹{orderDetail.totalAmount}</span>
                    </li>
                    <li>
                      <span>Discount</span>
                      <span className="text-success">-₹{orderDetail.discount}</span>
                    </li>
                    <li>
                      <span>Delivery Fee</span>
                      <span>₹{orderDetail.deliveryFee}</span>
                    </li>
                    <li>
                      <span>Total</span>
                      <span>₹{orderDetail.totalAmount}</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <label>Status</label>
                    <select
                      className="form-control mt-1"
                      value={orderDetail.status}
                      onChange={(e) => handleStatusChange(e.target.value)}
                    >
                      {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                </div>
              </div>
              <div className="cards">
                <div className="cards-body">
                  <h6 className="small-title">Customer Details</h6>
                  <div className="order-usr">
                    <img 
                        src={orderDetail.userId?.profile_img || avtar2} 
                        alt={`${orderDetail.userId?.first_name || 'User'} avatar`} 
                      />
                    <h4>{orderDetail.userId?.first_name} {orderDetail.userId?.last_name}</h4>
                    <p>{orderDetail.userId?.email}</p>
                  </div>
                  <ul className="summary-list">
                    <li>
                      <span className="text-danger text-uppercase">
                        PERSONAL INFORMATION
                      </span>
                    </li>
                    <li>
                      <span>Mobile Number</span>
                      <span>+91-{orderDetail.userId?.mobile_number}</span>
                    </li>
                    {/* <li>
                      <span>Country</span>
                      <span>India</span>
                    </li> */}
                    <li>
                      <span>State</span>
                      <span>{orderDetail.userId?.state}</span>
                    </li>
                    <li>
                      <span>City</span>
                      <span>{orderDetail.userId?.city}</span>
                    </li>
                    <li>
                      <span>Pincode</span>
                      <span>{orderDetail.userId?.pinCode}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="cards">
                <div className="cards-body">
                  <h6 className="small-title">Summary</h6>
                  <ul className="summary-list">
                    <li>
                      <span>Order ID</span>
                      <span className="text-primary">#{orderDetail._id}</span>
                    </li>
                    <li>
                      <span>Date</span>
                      <span>{new Date(orderDetail.createdAt).toLocaleString('en-US', { month: '2-digit', day: '2-digit', year: '2-digit', hour: 'numeric', minute: '2-digit', hour12: true })}</span>
                    </li>
                    <li>
                      <span>Total</span>
                      <span>₹{orderDetail.totalAmount}</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="cards">
                <div className="cards-body">
                  <h6 className="small-title">Delivery Address</h6>
                  <h5 className="text-secondary f-w-600 f-18">{orderDetail.addressId?.first_name} {orderDetail.addressId?.last_name}</h5>
                  <p>{orderDetail.addressId?.full_address}, {orderDetail.addressId?.city}, {orderDetail.addressId?.state} - {orderDetail.addressId?.pinCode}</p>
                  <p className="text-success">Contact : +91-{orderDetail.addressId?.mobile_number} </p>
                </div>
              </div>
              <div className="cards">
                <div className="cards-body">
                  <h6 className="small-title">Expected Date Of Delivery</h6>
                  <p className="text-success f-w-600">{expectedDeliveryDate}</p>
                </div>
              </div>
              <div className="cards">
                <div className="cards-body">
                  <h6 className="small-title">Tracking History</h6>
                   <table className='table'>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                      {orderDetail.tracking?.map((tracki) => (
                      <tr key={tracki._id || tracki.updatedAt}>
                        <td>{new Date(tracki.updatedAt).toLocaleString()}</td>
                        <td>{tracki.status}</td>
                      </tr>
                      ))}
                    </thead>
                   </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}

export default OrderDetails