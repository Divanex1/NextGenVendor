import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import registration from '../../assets/images/registration-img.png'
import { toast } from 'react-toastify';
import { postData } from '../Services/api';

const Login = () => {
    const [mobile, setMobile] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    useEffect(() => {
        const token = localStorage.getItem("vendorToken");
        if (token) {
            navigate("/", { replace: true }); // 🚀 Redirect authenticated users away from login
        }
    }, [navigate]);
    // Handle Login Api
    const handleSendOTP = async (e) => {
        e.preventDefault();
        if (!mobile) {
            toast.dismiss();
            toast.error('Please Enter Mobile Number');
            return;
        }
        if (mobile.length !== 10) {
            toast.dismiss();
            toast.error('Please Enter Valid Mobile Number');
            return;
        }
        setLoading(true);
        try {
            const response = await postData('/auth/register', { mobile_number: mobile,role:"vendor",user_type:"vendor" });
            if (response?.state) {
                toast.success('OTP sent successfully');
                navigate('/verification', { state: { mobile } })
            } else {
                toast.error(response.message || "Login Faild")
            }
        } catch (error) {
            console.log("API Error:", error);
            toast.error(error.response?.data?.message || "Request failed.");
        } finally {
            setLoading(false);
        }
    };
    return (
        <section className="registration-sec">
            <div className="container">
                <div className="registration-innr">
                    <div className="row">
                        <div className="col-lg-6 d-none d-lg-block d-xl-block">
                            <div className="registration-content">
                                <h2>Best motorcycle spare parts marketplace in India</h2>
                                <img src={registration} alt="registration" />
                            </div>
                        </div>
                        <div className="col-lg-6 col-md-12">
                            <div className="registration-frm">
                                <h3>Sign In</h3>
                                <h6>Use your mobile number to sign in</h6>
                                <form onSubmit={handleSendOTP}>
                                    <div className="registration-bx">
                                        <label htmlFor="">Mobile Number</label>
                                        <input
                                            type="number"
                                            id="phone"
                                            className="form-control"
                                            placeholder="Enter mobile number"
                                            name='mobile_number'
                                            value={mobile}
                                            onChange={(e) => setMobile(e.target.value)}
                                        />
                                    </div>
                                    <div className="registration-bx">
                                        <button className="thm-btn w-100" type="submit" disabled={loading}>
                                            {loading ? (
                                                <span className="spinner-border spinner-border-sm"></span>
                                            ) : (
                                                "Get OTP"
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default Login