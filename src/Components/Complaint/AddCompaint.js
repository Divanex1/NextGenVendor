import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { postData } from '../Services/api';

const AddCompaint = () => {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        image: null,
    })
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const [preview, setPreview] = useState(null);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevValues => ({
            ...prevValues,
            [name]: value
        }));
    }

    // Handle file upload & preview
    const handleFileChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            setFormData((prevValues) => ({
                ...prevValues,
                image: file,
            }));
            setPreview(URL.createObjectURL(file)); // Create a preview URL
        }
    };
    // Review Add Api
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title || !formData.description || !formData.image) {
            toast.error("All fields are required!");
            setLoading(false)
            return;
        }
        setLoading(true)
        try {
            const brandData = new FormData();
            brandData.append("title", formData.title);
            brandData.append("description", formData.description);
            brandData.append("image", formData.image);
            brandData.append("role", 'vendor');
            const res = await postData('/complaint', brandData);
            if (res.status) {
                toast.success(res.message)
                navigate('/complaints')
            }
        } catch (error) {
            console.log("complaint post error", error)
        } finally {
            setLoading(false)
        }

    }
    return (
        <>
            <section className="main-wrapper">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-6">
                            <h3 className="dash-title">Add Complaints</h3>
                            <div className="custom-bredcump">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link to="/">Dashboard</Link>
                                    </li>
                                    <li className="breadcrumb-item active" aria-current="page">
                                        Add Complaints
                                    </li>
                                </ol>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="cards">
                                <form onSubmit={handleSubmit}>
                                    <div className="cards-body">
                                        <h5 className="small-title">Image </h5>
                                        <div className="profile-upload-img">
                                            <img src={preview} alt="avtar2" />
                                            <input type="file" id="profile"
                                                accept="image/jpeg, image/png, image/jpg"
                                                onChange={handleFileChange}
                                            />
                                            <label htmlFor="profile">
                                                <i className="fas fa-plus" />
                                            </label>
                                        </div>
                                        <div className="custom-frm-bx">
                                            <label htmlFor="">Title</label>
                                            <input type="text" name='title' value={formData.title} onChange={handleChange} className="form-control" />
                                        </div>
                                        <div className="custom-frm-bx">
                                            <label htmlFor="">Description</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                name='description' value={formData.description} onChange={handleChange}
                                            />
                                        </div>
                                        <div className="custom-frm-bx">
                                            <button className="main-btn" disabled={loading} type="submit">
                                                {loading ? 'Submitting...' : 'Submit'}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default AddCompaint