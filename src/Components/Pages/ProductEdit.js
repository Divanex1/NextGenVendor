import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from "react-router-dom";
import { getData, imgUrl, putData } from '../Services/api';
import moment from 'moment';
import { DatePicker } from 'antd';
import { toast } from 'react-toastify';
const { RangePicker } = DatePicker;

function ProductEdit() {
    const { id } = useParams();
    const [formData, setFormData] = useState({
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
        compatibility: [{ make: '', model: '', year: null, chassis_number: '' }],
    });

    const [loading, setLoading] = useState(false);
    const [imgFile, setImgFiles] = useState([])
    const [catList, setCatList] = useState([]);
    const [brandList, setBrandList] = useState([]);
    const navigate = useNavigate();
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // handle file change
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        setImgFiles(prevFiles => [...prevFiles, ...files]);
    };

    // Remove existing image Api
    const handleRemoveExistingImage = async (img) => {
        try {
            const res = await putData(`/vendor/products-img/${id}`, { imgName: img });
            if (res.status) {
                toast.success(res.message)
                fetchProductDetails();
            } else {
                toast.error(res.message)
            }
        } catch (error) {
            console.log("error image delete", error)
        }
    };

    const handleAddCompatibility = () => {
        setFormData((prevData) => ({
            ...prevData,
            compatibility: [...prevData.compatibility, { make: '', model: '', year: '', chassis_number: '' }],
        }));
    };

    // remove compatibility
    const handleRemoveCompatibility = (index) => {
        setFormData((prevData) => {
            const updatedCompatibility = prevData.compatibility.filter((_, i) => i !== index);
            return { ...prevData, compatibility: updatedCompatibility };
        });
    };

    // compatibility change
    const handleCompatibilityChange = (index, e) => {
        const { name, value } = e.target;
        const updatedCompatibility = [...formData.compatibility];
        updatedCompatibility[index][name] = value;
        setFormData((prevData) => ({ ...prevData, compatibility: updatedCompatibility }));
    };
    // Create a separate handler for date range changes
    const handleDateRangeChange = (index, dates, dateStrings) => {
        const updatedCompatibility = [...formData.compatibility];
        updatedCompatibility[index].year = dates; // Store the actual date objects
        setFormData((prevData) => ({ ...prevData, compatibility: updatedCompatibility }));
    };



    // product Details Api
    const fetchProductDetails = async () => {
        try {
            const res = await getData(`/vendor/products/${id}`);
            setImgFiles(res.data.product_image)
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
        } catch (error) {
            console.log("error fetch Products details", error)
        }
    }

    useEffect(() => {
        fetchProductDetails();
        fetchCategories();
        fetchBrands();
    }, [id])

    // Update Product Api
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true)
        try {
            const productData = new FormData();
            productData.append('name', formData.name);
            productData.append('category', formData.category);
            productData.append('brand', formData.brand);
            productData.append('price', formData.price);
            productData.append('discount_price', formData.discount_price);
            productData.append('part_number', formData.part_number);
            productData.append('quanity', formData.quanity);
            productData.append('status', formData.status);
            productData.append('short_description', formData.short_description);
            productData.append('description', formData.description);
            productData.append('features', formData.features);
            productData.append('additional_details', formData.additional_details);
            // Append images
            if (imgFile && imgFile.length > 0) {
                imgFile.forEach((file, index) => {
                    if (file instanceof File) {
                        productData.append(`product_image`, file);
                    }
                });
            }
            //  Prepare compatibility data
            const compatibilityData = formData.compatibility.map(comp => {
                // Create a new object without Mongoose-specific fields
                const { _id, createdAt, updatedAt, ...compData } = comp;
                return {
                    ...compData,
                    year: comp.year
                        ? `${comp.year[0]?.format('YYYY-MM-DD')} to ${comp.year[1]?.format('YYYY-MM-DD')}`
                        : comp.year
                };
            });;

            productData.append('compatibility', JSON.stringify(compatibilityData));
            const res = await putData(`/vendor/products/${id}`, productData);
            if (res.status) {
                toast.success("Product Updated Successfully")
                navigate('/product-list')
            } else {
                toast.error(res.message)
            }
        } catch (error) {
            console.log("error add product", error)
        } finally {
            setLoading(false)
        }
    };
    useEffect(() => {
        return () => {
            imgFile.forEach(url => URL.revokeObjectURL(url));
        };
    }, [imgFile]);


    function stripHtmlTags(html) {
        const tmp = document.createElement("DIV");
        tmp.innerHTML = html;
        return tmp.textContent || tmp.innerText || "";
    }


      // Fetch Category Api
      const fetchCategories = async () => {
        try {
          const res = await getData('/admin/categories');
          setCatList(res.data.categoryListData)
        } catch (error) {
          console.log("error Fetch Brands", error)
        }
      }


      // Fetch Brands Api
        const fetchBrands = async () => {
          try {
            const res = await getData('/admin/brands');
            setBrandList(res.data.brandListData)
          } catch (error) {
            console.log("error Fetch Brands", error)
          }
        }


    return (
        <>
            <section className="main-wrapper">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="shop-breadcrumb">
                                <div className="breadcrumb-main">
                                    <h4 className="text-capitalize breadcrumb-title">
                                        Edit Product
                                    </h4>
                                    <div className="breadcrumb-action justify-content-center flex-wrap">
                                        <nav aria-label="breadcrumb">
                                            <ol className="breadcrumb">
                                                <li className="breadcrumb-item">
                                                    <Link to="/">
                                                        <i className="uil uil-estate" />
                                                        Home
                                                    </Link>
                                                </li>
                                                <li
                                                    className="breadcrumb-item active"
                                                    aria-current="page"
                                                >
                                                    Edit Product
                                                </li>
                                            </ol>
                                        </nav>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="card">
                                <div className="card-body add-product__body">
                                    <form className='row' onSubmit={handleSubmit}>
                                        <div className="col-lg-12 col-md-12 col-sm-12">
                                            <div className="custom-frm-bx">
                                                <label>Product Name</label>
                                                <input type='text' name='name' value={formData.name} onChange={handleChange} className='form-control' />
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-6">
                                            <div className="custom-frm-bx">
                                                <label>Category</label>
                                                 <select
                                                name="category"
                                                className="form-select"
                                                value={formData.category}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select Category</option>
                                                {
                                                catList?.map((cat, index) => {
                                                    return (
                                                    <option key={cat._id} value={cat._id}>{cat.name}</option>
                                                    )
                                                })
                                                }
                                            </select>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-6">
                                            <div className="custom-frm-bx">
                                                <label>Brand</label>
                                                <select
                                                name="brand"
                                                className="form-select"
                                                value={formData.brand}
                                                onChange={handleChange}
                                                required
                                            >
                                                <option value="">Select brand</option>
                                                {
                                                brandList.map((brand, index) => {
                                                    return (
                                                    <option key={brand._id} value={brand._id}>{brand.name}</option>
                                                    )
                                                })
                                                }
                                            </select>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-6">
                                            <div className="custom-frm-bx">
                                                <label>Status </label>
                                                <select className="form-select" name='status' value={formData.status} onChange={handleChange}>
                                                    <option value="">Select Status</option>
                                                    <option value={true}>Active</option>
                                                    <option value={false}>Inactive</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-6">
                                            <div className="custom-frm-bx">
                                                <label>Quantity</label>
                                                <input type='number' className='form-control' name='quanity' value={formData.quanity} onChange={handleChange} />
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-6">
                                            <div className="custom-frm-bx">
                                                <label>Part Number</label>
                                                <input type='number' className='form-control' name='part_number' value={formData.part_number} onChange={handleChange} />
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-6">
                                            <div className="custom-frm-bx">
                                                <label>Price (₹)</label>
                                                <input type='number' className='form-control' name='price' value={formData.price} onChange={handleChange} />
                                            </div>
                                        </div>
                                        <div className="col-lg-6 col-md-6 col-sm-6">
                                            <div className="custom-frm-bx">
                                                <label>Discount Price (₹)</label>
                                                <input type='number' className='form-control' name='discount_price' value={formData.discount_price} onChange={handleChange} />
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 mb-3">
                                            <div className="custom-frm-bx">
                                                <label htmlFor="name2">Short Description <span className="text-danger">*</span></label>
                                                <textarea className='form-control' name='short_description' value={stripHtmlTags(formData.short_description)} onChange={handleChange} required></textarea>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 mb-3">
                                            <div className="custom-frm-bx">
                                                <label htmlFor="name2">Description <span className="text-danger">*</span></label>
                                                <textarea className='form-control' name='description' value={stripHtmlTags(formData.description)} onChange={handleChange} required></textarea>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 mb-3">
                                            <div className="custom-frm-bx">
                                                <label htmlFor="name2">Features <span className="text-danger">*</span></label>
                                                <textarea className='form-control' name='features' value={stripHtmlTags(formData.features)} onChange={handleChange} required></textarea>
                                            </div>
                                        </div>
                                        <div className="col-lg-12 col-md-12 mb-3">
                                            <div className="custom-frm-bx">
                                                <label htmlFor="name2">Additional Details <span className="text-danger">*</span></label>
                                                <textarea className='form-control' name='additional_details' value={stripHtmlTags(formData.additional_details)} onChange={handleChange} required></textarea>
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <hr />
                                            <h4 className="f-20 f-w-600">Image Product</h4>
                                            <p>
                                                <span className="text-primary">Note</span> : Format photos
                                                SVG, PNG, or JPG (Max size 4mb)
                                            </p>
                                            <div className="upload-img-box">
                                                <div className="upload-img-box-innr">
                                                    <input type="file" id="img-01" multiple
                                                        onChange={handleImageChange}
                                                    />
                                                    <label htmlFor="img-01">
                                                        {" "}
                                                        <span className="far fa-image" />
                                                        Photo 1{" "}
                                                    </label>
                                                </div>
                                            </div>

                                            <div className="row mb-3">
                                                {imgFile.map((preview, index) => {
                                                    return (
                                                        <div key={index} className="col-md-3 mb-2">
                                                            <div className="position-relative">
                                                                <img
                                                                    src={typeof preview === 'string' ? `${imgUrl}/${preview}` : URL.createObjectURL(preview)}
                                                                    alt={`Preview ${index + 1}`}
                                                                    className="img-fluid"
                                                                    style={{ height: '150px', width: '100%', objectFit: 'cover', borderRadius: '8px' }}
                                                                />
                                                                <button
                                                                    type="button"
                                                                    className="btn btn-danger btn-sm position-absolute"
                                                                    style={{ top: '5px', right: '5px', borderRadius: '50%', padding: '0.25rem 0.5rem' }}
                                                                    onClick={() => handleRemoveExistingImage(preview)}
                                                                >
                                                                    <i className="far fa-trash-alt"></i>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    )
                                                })}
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
                                                                    <tr key={index}>
                                                                        <td>
                                                                            <div className="custom-frm-bx">
                                                                                <select className="form-select w-100" name="make"
                                                                                    value={comp.make} onChange={(e) => handleCompatibilityChange(index, e)}
                                                                                >
                                                                                    <option value="">Select bike</option>
                                                                                    <option value="bike">Bike</option>
                                                                                    {/* {
                                                                                    bikeList.map((bike, index) => {
                                                                                        return (
                                                                                            <option key={bike._id} value={bike._id}>{bike.make}</option>
                                                                                        )
                                                                                    })
                                                                                } */}


                                                                                </select>
                                                                            </div>
                                                                        </td>
                                                                        <td>
                                                                            <div className="custom-frm-bx">
                                                                                <select className="form-select w-100" name="model"
                                                                                    value={comp.model} onChange={(e) => handleCompatibilityChange(index, e)}
                                                                                >
                                                                                    <option value="">Select model</option>
                                                                                    <option value="model">model</option>
                                                                                    {/* {
                                                                                    bikeList.map((bike,index) => {
                                                                                        return (
                                                                                            <option key={bike._id} value={bike._id}>{bike.make}</option>
                                                                                        )
                                                                                    })
                                                                                } */}
                                                                                </select>
                                                                            </div>
                                                                        </td>
                                                                        <td>
                                                                            <div className="custom-frm-bx">
                                                                                <input type="number" className="form-control" name='chassis_number'
                                                                                    value={comp.chassis_number} onChange={(e) => handleCompatibilityChange(index, e)}
                                                                                />
                                                                            </div>
                                                                        </td>
                                                                        <td>
                                                                            <div className="custom-frm-bx">
                                                                                <RangePicker
                                                                                    value={comp.year}
                                                                                    onChange={(dates, dateStrings) => handleDateRangeChange(index, dates, dateStrings)}
                                                                                />
                                                                            </div>
                                                                        </td>

                                                                        <td>
                                                                            <a className="action-btn success me-2"
                                                                                onClick={handleAddCompatibility}
                                                                            >
                                                                                <i className="fas fa-plus" />
                                                                            </a>
                                                                            {index > 0 && (
                                                                                <a className="action-btn danger" onClick={() => handleRemoveCompatibility(index)}><i className="fas fa-trash-alt" /></a>
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                        <div className="col-lg-12 d-flex justify-content-end p-3">
                                            <button className='btn btn-primary' type='submit' disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</button>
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

export default ProductEdit