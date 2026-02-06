import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import thumb1 from '../../assets/images/product-thumb-01.png';
import { getData } from '../Services/api';

const OrderList = () => {
  const [pendingList, setPendingList] = useState([]);
  const [status, setStatus] = useState('Pending');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10; // items per page
  const fetchOrderPending = async (statusParam = status, pageParam = page) => {
    try {
      const res = await getData(`/vendor-order/order-list?status=${encodeURIComponent(statusParam)}&page=${pageParam}&limit=${limit}`);
      console.log("Orders response:", res);
      setPendingList(res?.data || []);
      // Assuming API returns total count or total pages info:
      if (res?.totalPages?.totalPages) {
        setTotalPages(res.totalPages);
      } else if (res?.totalOrders) {
        setTotalPages(Math.ceil(res.totalOrders / limit));
      } else {
        setTotalPages(1); // fallback if no pagination info
      }
    } catch (error) {
      console.error("Error fetching orders", error);
      setPendingList([]);
      setTotalPages(1);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Pending': return 'warning';
      case 'Processing': return 'info';
      case 'Shipped': return 'primary';
      case 'Delivered': return 'success';
      case 'Cancelled': return 'danger';
      default: return 'secondary';
    }
  };

  // Handle tab click: change status, reset to page 1
  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    setPage(1);
    fetchOrderPending(newStatus, 1);
  };

  // Handle pagination click
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
    fetchOrderPending(status, newPage);
  };


const formatDate = (dateString) => {
  const date = new Date(dateString);

  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-indexed
  const day = String(date.getDate()).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2);

  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12; // Convert to 12-hour format

  return `${month}-${day}-${year} at ${hours}:${minutes} ${ampm}`;
};


  useEffect(() => {
    fetchOrderPending();
  }, []);

  return (
    <>
      <section className="main-wrapper">
        {/* ... Breadcrumb and other UI unchanged ... */}
        <div className="cards-header d-block product-tabs">
          <ul className="nav" id="myTab" role="tablist">
            {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((stat) => (
              <li className="tab-item" key={stat}>
                <button
                  className={`tab-link ${status === stat ? 'active' : ''}`}
                  type="button"
                  onClick={() => handleStatusChange(stat)}
                >
                  {stat}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="cards-body">
          <div className="custom-table table-responsive">
            <table className="table table-bordered order-list">
              <thead>
                <tr>
                  {/* <th>
                    <div className="form-check check-box">
                      <input className="form-check-input" type="checkbox" />
                    </div>
                  </th> */}
                  <th>Order ID</th>
                  <th>Payment Method</th>
                  <th>Amount</th>
                  <th>Order Date</th>
                  <th>Customer</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(pendingList) && pendingList.length > 0 ? (
                  pendingList.map((order) => (
                    <tr key={order._id || order.id}>
                      {/* <td>
                        <div className="form-check check-box">
                          <input className="form-check-input" type="checkbox" />
                        </div>
                      </td> */}
                      <td>{order._id || '#04060445'}</td>
                      <td>
                        <p className="text-truncate">{order.paymentMethod || 'Product Name'}</p>
                      </td>
                      <td>₹{order.totalAmount || '0.00'}</td>
                      <td>{order.createdAt ? formatDate(order.createdAt) : 'N/A'}</td>
                      <td>{order.userId.first_name || ''} {order.userId.last_name || 'Customer Name'}</td>
                      <td>
                        <span className={`badges ${getStatusBadgeClass(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <Link to={`/order-details/${order._id}`} className="action-btn info">
                          <i className="far fa-eye" />
                        </Link>
                        {/* <a href="#" className="action-btn success ms-1">
                          <i className="fas fa-receipt" />
                        </a> */}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="9" className="text-center">No orders found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <nav aria-label="Page navigation" className="mt-3">
            <ul className="pagination justify-content-center">
              <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                <button className="page-link" onClick={() => handlePageChange(page - 1)}>
                  Previous
                </button>
              </li>
              {/* Simple page numbers */}
              {[...Array(totalPages)].map((_, i) => (
                <li key={i + 1} className={`page-item ${page === i + 1 ? 'active' : ''}`}>
                  <button className="page-link" onClick={() => handlePageChange(i + 1)}>
                    {i + 1}
                  </button>
                </li>
              ))}
              <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                <button className="page-link" onClick={() => handlePageChange(page + 1)}>
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
};

export default OrderList;
