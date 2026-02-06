import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getData, imgUrl } from '../Services/api';
import moment from 'moment';
import { DatePicker } from 'antd';
const { RangePicker } = DatePicker;

const ProductView = () => {
    const { id } = useParams();
    const vendor = JSON.parse(localStorage.getItem("vendor"))
    const [formData, setFormData] = useState({
        vendor_id: vendor?._id,
        name: '',
        category: '',
        brand: '',
        price: '',
        discount_price: '',
        part_number: '',
        quanity: '',
        status: false,
        short_description: '',
        description: '',
        features: '',
        additional_details: '',
        product_image: [],
        compatibility: [{ make: '', model: '', year: null, chassis_number: '' }],
    });
    const [imagePreviews, setImagePreviews] = useState([]);


    // product Details Api
    const fetchProductDetails = async () => {
        try {
            const res = await getData(`/vendor/products/${id}`);
            // Process compatibility data to handle date format
            const processedData = {
                ...res.data,
                compatibility: res.data.compatibility.map(comp => {
                    // Check if year is a string in the format "YYYY-MM-DD to YYYY-MM-DD"
                    if (comp.year && typeof comp.year === 'string' && comp.year.includes('to')) {
                        const [startDate, endDate] = comp.year.split(' to ');
                        return {
                            ...comp,
                            year: [moment(startDate), moment(endDate)]
                        };
                    }
                    // Handle case where year might be an object with startYear/endYear
                    else if (comp.year && comp.year.startYear && comp.year.endYear) {
                        return {
                            ...comp,
                            year: [moment(comp.year.startYear), moment(comp.year.endYear)]
                        };
                    }
                    // If no valid year data
                    return {
                        ...comp,
                        year: null
                    };
                })
            };

            setFormData(processedData)
            setImagePreviews(res.data.product_image)
        } catch (error) {
            console.log("error fetch Products details", error)
        }
    }

    useEffect(() => {
        fetchProductDetails();
    }, [id])

    return (
        <>
            <section className="main-wrapper">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-6">
                            <h3 className="dash-title">Product Details</h3>
                            <div className="custom-bredcump">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link to="/">Dashboard</Link>
                                    </li>
                                    <li className="breadcrumb-item">
                                        <Link to="/product-list">Products List</Link>
                                    </li>
                                    <li className="breadcrumb-item active" aria-current="page">
                                        Product Details
                                    </li>
                                </ol>
                            </div>
                        </div>
                        <div className="col-lg-6" />
                    </div>
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="cards">
                                <div className="cards-body">
                                    <form>
                                        <div className="row">
                                            <div className="col-lg-12 col-md-12 col-sm-12">
                                                <div className="custom-frm-bx">
                                                    <label htmlFor="">Product name</label>
                                                    <input type="text"
                                                        className="form-control"
                                                        name="name"
                                                        value={formData.name}                                      
                                                        disabled
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-6">
                                                <div className="custom-frm-bx">
                                                    <label htmlFor="">category</label>
                                                    <select
                                                        name="category"
                                                        className="form-select"
                                                        value={formData.category}
                                                    
                                                        disabled
                                                    >
                                                        <option value="">Select Category</option>
                                                        <option value="category">Category</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-6">
                                                <div className="custom-frm-bx">
                                                    <label htmlFor="">Brand</label>
                                                    <select
                                                        name="brand"
                                                        className="form-select"
                                                        value={formData.brand}
                                                    
                                                        disabled
                                                    >
                                                        <option value="">Select brand</option>
                                                        <option value="brand">Brand</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-6">
                                                <div className="custom-frm-bx">
                                                    <label htmlFor="">Price(₹)</label>
                                                    <input type="number"
                                                        className="form-control"
                                                        name="price"
                                                        value={formData.price}
                                                    
                                                        disabled
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-6">
                                                <div className="custom-frm-bx">
                                                    <label htmlFor="">Discount Price(₹)</label>
                                                    <input type="number"
                                                        className="form-control"
                                                        name="discount_price"
                                                        value={formData.discount_price}
                                                    
                                                        disabled
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-6">
                                                <div className="custom-frm-bx">
                                                    <label htmlFor="">Part number</label>
                                                    <input type="number"
                                                        className="form-control"
                                                        name="part_number"
                                                        value={formData.part_number}
                                                    
                                                        disabled
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-lg-6 col-md-6 col-sm-6">
                                                <div className="custom-frm-bx">
                                                    <label htmlFor="">Qty</label>
                                                    <input type="number"
                                                        className="form-control"
                                                        name="quanity"
                                                        value={formData.quanity}
                                                    
                                                        disabled
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-lg-12 col-md-12 col-sm-12">
                                                <div className="custom-frm-bx">
                                                    <label htmlFor="">Short Description</label>
                                                    <textarea className='form-control' name='short_description' value={formData.short_description} disabled></textarea>
                                                </div>
                                            </div>
                                            <div className="col-lg-12 col-md-12 col-sm-12">
                                                <div className="custom-frm-bx">
                                                    <label htmlFor="">Description</label>
                                                    <textarea className='form-control' name='description' value={formData.description} disabled></textarea>
                                                </div>
                                            </div>
                                            <div className="col-lg-12 col-md-12 col-sm-12">
                                                <div className="custom-frm-bx">
                                                    <label htmlFor="">Features</label>
                                                    <textarea className='form-control' name='features' value={formData.features} disabled></textarea>
                                                </div>
                                            </div>
                                            <div className="col-lg-12 col-md-12 col-sm-12">
                                                <div className="custom-frm-bx">
                                                    <label htmlFor="">Additional details</label>
                                                    <textarea className='form-control' name='additional_details' value={formData.additional_details} disabled></textarea>
                                                </div>
                                            </div>
                                            <div className="col-lg-12">
                                                <hr />

                                                <h4 className="f-20 f-w-600">Image Product</h4>
                                                <p>
                                                    <span className="text-primary">Note</span> : Format photos
                                                    SVG, PNG, or JPG (Max size 4mb)
                                                </p>
                                                <div className="row mb-3">
                                                    {imagePreviews.map((preview, index) => (
                                                        <div className="col-md-3 mb-2" key={index}>
                                                            <div className="position-relative">
                                                                <img
                                                                    src={`${imgUrl}/${preview}`}
                                                                    alt={`Preview ${index + 1}`}
                                                                    className="img-fluid"
                                                                    style={{ height: '150px', width: '100%', objectFit: 'cover', borderRadius: '8px' }}
                                                                />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                                <hr />
                                                <div className="row">
                                                    <div className="col-lg-12">
                                                        <h4 className="f-20 f-w-600">Compatibility Details</h4>
                                                        <div className="table-responsive compatibility-table">
                                                            <table className="table table-borderless">
                                                                <thead>
                                                                    <tr>
                                                                        <th>Make</th>
                                                                        <th>Model</th>
                                                                        <th>Chassis Number</th>
                                                                        <th>Start Year to End Year</th>
                                                                        <th>Action</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {formData.compatibility.map((comp, index) => (
                                                                        <tr >
                                                                            <td>
                                                                                <div className="custom-frm-bx">
                                                                                    <select className="form-select w-100" name="make"
                                                                                        value={comp.make} disabled
                                                                                    >
                                                                                        <option value="">Select bike</option>
                                                                                        <option value="biike">bike</option>
                                                                                    </select>
                                                                                </div>
                                                                            </td>
                                                                            <td>
                                                                                <div className="custom-frm-bx">
                                                                                    <select className="form-select w-100" name="model"
                                                                                        value={comp.model} disabled
                                                                                    >
                                                                                        <option value="">Select model</option>
                                                                                        <option value="model">model</option>
                                                                                    </select>
                                                                                </div>
                                                                            </td>
                                                                            <td>
                                                                                <div className="custom-frm-bx">
                                                                                    <input type="number" className="form-control" name='chassis_number'
                                                                                        value={comp.chassis_number} disabled
                                                                                    />
                                                                                </div>
                                                                            </td>
                                                                            <td>
                                                                                <div className="custom-frm-bx">
                                                                                    <RangePicker
                                                                                        value={comp.year}
                                                                                    />
                                                                                </div>
                                                                            </td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default ProductView