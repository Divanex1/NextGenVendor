import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import thumb1 from '../../assets/images/product-thumb-01.png'
import { deleteData, getData, imgUrl, patchData, postData } from '../Services/api';
import { toast } from 'react-toastify';
import BulkUpload from './BulkUpload';
import Pagination from '../Services/Pagination';

const ProductList = () => {
    const [productData, setProductData] = useState([]);
    const vendor = JSON.parse(localStorage.getItem("vendor"))
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const [totalData, setTotalData] = useState(0);
    useEffect(() => {
        fetchProducts();
    }, [currentPage]);

    // Get Products Api
    const fetchProducts = async () => {
        try {
            const res = await postData(`/vendor/vendor-products?page=${currentPage}`, { vendor_id: vendor?._id })
            console.log(res)
            setProductData(res.data.productListData)
            setTotalData(res?.data?.totalproduct)
        } catch (error) {
            console.log("error fetch products", error)
        }
    }
    // pagination
    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    // Toggle Product Active/Inactive Status
    const toggleProductStatus = async (productId) => {
        try {
            const response = await patchData(`/vendor/products/${productId}`);
            if (response.status) {
                toast.dismiss();
                toast.success(`Product Status Changed Successfully`);
                fetchProducts();
            } else {
                toast.error(response.message || "Failed to update status");
            }
        } catch (error) {
            toast.error("Error updating Product status");
            console.error("Error:", error);
        }
    };


    // Product Delete Api
    const handleDelete = async (id) => {
        try {
            const response = await deleteData(`/vendor/products/${id}`);
            if (response.status) {
                toast.success("Product Deleted Successfully")
                fetchProducts();
            } else {
                toast.error("Error Product Delete")
            }
        } catch (error) {
            console.log("delete api error", error)
        }
    }

    return (
        <>
            <section className="main-wrapper">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-6">
                            <h3 className="dash-title">Products List</h3>
                            <div className="custom-bredcump">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link to="/">Dashboard</Link>
                                    </li>
                                    <li className="breadcrumb-item active" aria-current="page">
                                        Products List
                                    </li>
                                </ol>
                            </div>
                        </div>
                        <div className="col-lg-6">

                            <div className='d-flex gap-2 justify-content-end'>
                                <Link to="/add-product" className="main-btn">
                                    Add product
                                </Link>
                                <div>
                                    {/* <input type='file' id='upload' className='d-none' onChange={handleImport}
                                        accept=".xlsx" />
                                    <label htmlFor='upload' className="main-btn info"><i className="fa-solid fa-file me-2"></i>Import</label> */}

                                    <BulkUpload />

                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="cards">
                                <div className="cards-body">
                                    <div className="custom-table table table-responsive">
                                        <table className="table table-bordered">
                                            <thead>
                                                <tr>
                                                    <th>S.No.</th>
                                                    <th>Product Image</th>
                                                    <th>Product Name</th>
                                                    <th>Price</th>
                                                    <th>Discount Price</th>
                                                    <th>Available QTY</th>
                                                    <th>Date</th>
                                                    <th>Status</th>
                                                    <th>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {
                                                    productData.map((product, index) => {
                                                        return (
                                                            <tr key={product._id}>
                                                                <td>
                                                                    {++index + 10 * (currentPage - 1)}
                                                                </td>
                                                                <td>
                                                                    <img
                                                                        src={`${imgUrl}/${product.product_image[0]}`}
                                                                        className="img-30"
                                                                        alt="thumb1"
                                                                    />
                                                                </td>
                                                                <td>
                                                                    <p className="text-truncate">
                                                                        {product.name}
                                                                    </p>
                                                                </td>
                                                                <td>₹ {product.price}</td>
                                                                <td>₹ {product.discount_price}</td>
                                                                <td>{product.quanity}</td>
                                                                <td>{new Date(product.createdAt).toLocaleDateString()}{" "}{new Date(product.createdAt).toLocaleTimeString()}</td>
                                                                <td>
                                                                    <div className="orderDatatable-status">
                                                                        <div className="form-check form-switch">
                                                                            <input className="form-check-input"
                                                                                type="checkbox"
                                                                                id={`status-${product._id}`}
                                                                                checked={product.status}
                                                                                onChange={() => toggleProductStatus(product._id)}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    <Link to={`/product-details/${product._id}`} className="action-btn info">
                                                                        <i className="far fa-eye" />
                                                                    </Link>
                                                                    <Link
                                                                        to={`/product-update/${product._id}`}
                                                                        className="action-btn success ms-2 me-2"
                                                                    >
                                                                        <i className="far fa-edit" />
                                                                    </Link>
                                                                    <a
                                                                        className="action-btn danger"
                                                                        onClick={() => handleDelete(product._id)}
                                                                    >
                                                                        <i className="far fa-trash-alt ms-2 me-2" />
                                                                    </a>

                                                                </td>
                                                            </tr>
                                                        )
                                                    })
                                                }

                                            </tbody>
                                        </table>
                                    </div>
                                    <Pagination
                                        currentPage={currentPage}
                                        onPageChange={handlePageChange}
                                        totalItems={totalData}
                                        itemPerPage={itemsPerPage}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default ProductList