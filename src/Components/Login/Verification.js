import React, { useEffect, useState } from 'react'
import registration from '../../assets/images/registration-img.png'
import { postData, putData } from '../Services/api';
import { toast } from 'react-toastify';
import { useLocation, useNavigate } from 'react-router-dom';
const Verification = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const mobile = location.state?.mobile || '';
    const [otp, setOtp] = useState(['', '', '', '']);
    const [resendLoading, setResendLoading] = useState(false);
    const [resendDisabled, setResendDisabled] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("vendorToken");
        if (token) {
            navigate("/", { replace: true });
        }
    }, [navigate]);
    // Handle OTP input
    const handleOtpChange = (index, value) => {
        if (isNaN(value) || value.length > 1) return;
        let newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
    };

    // Handle Verify OTP Api
    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        const otpCode = otp.join(''); // Convert OTP array to string

        if (otpCode.length !== 4) {
            toast.error('Please enter a valid 4-digit OTP');
            return;
        }
        setLoading(true);
        try {
            const response = await putData('/auth/vendor-otp-verify', {
                mobile_number: mobile,
                otp: Number(otpCode)
            });

            if (response.message === 'first Active vendor then verify') {
                toast.error('Your Account Not Approved Please Contact To Admin')
                // window.location.href = 'http://vendor.veghdoot.com/become-vendor';
                // return;
                }
                
            if (response.state) {
                toast.success(response.message);
                const token = response.data.token;
                const vendor = response.data.userExist;
                localStorage.setItem("vendorToken", token)
                localStorage.setItem("vendor", JSON.stringify(vendor));
                navigate('/')
            } else {
                toast.error(response.message || 'Failed to Verify OTP');
            }
        } catch (error) {
            toast.error('Otp wrong.');
            // toast.error(error.response?.data?.message || "Request failed.");
        } finally {
            setLoading(false);
        }
    };

    // Handle Resend OTP Api
    const handleResendOtp = async () => {
        setResendLoading(true);
        setResendDisabled(true); // Disable button for 30 seconds

        try {
            const response = await postData('/auth/resend-otp', {
                mobile_number: mobile,
            });
            console.log(response)
            if (response.state) {
                toast.success('New OTP sent successfully!');
            } else {
                toast.error(response.message || 'Failed to resend OTP');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Request failed.");
        } finally {
            setResendLoading(false);

            // Enable the resend button after 30 seconds
            setTimeout(() => setResendDisabled(false), 30000);
        }
    };

    return (
        <>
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
                                <div className="registration-frm verifaction">
                                    <h3>Verification code</h3>
                                    <h6>
                                        A code has been sent to <strong>+91 {mobile}</strong>
                                    </h6>
                                    <form onSubmit={handleVerifyOtp}>
                                        <div className="row justify-content-between">
                                          {otp.map((digit, index) => (
                                            <div className="col-2" key={index}>
                                                <div className="registration-bx">
                                                <input
                                                    type="text"
                                                    className="form-control text-center"
                                                    maxLength="1"
                                                    value={digit}
                                                    onChange={(e) => handleOtpChange(index, e.target.value)}
                                                    onKeyUp={(e) => {
                                                    if (e.target.value && index < otp.length - 1) {
                                                        document.getElementById(`otp-${index + 1}`).focus();
                                                    }
                                                    if (e.key === "Backspace" && index > 0 && !e.target.value) {
                                                        document.getElementById(`otp-${index - 1}`).focus();
                                                    }
                                                    }}
                                                    id={`otp-${index}`}
                                                />
                                                </div>
                                            </div>
                                            ))}
                                            {/* <div className="col-lg-2 col-md-2 col-sm-3 col-3">
                                                <div className="registration-bx">
                                                    <input type="number" className="form-control" />
                                                </div>
                                            </div> */}
                                            {/* <div className="col-lg-2 col-md-2 col-sm-3 col-3">
                                                <div className="registration-bx">
                                                    <input type="number" className="form-control" />
                                                </div>
                                            </div>
                                            <div className="col-lg-2 col-md-2 col-sm-3 col-3">
                                                <div className="registration-bx">
                                                    <input type="number" className="form-control" />
                                                </div>
                                            </div>
                                            <div className="col-lg-2 col-md-2 col-sm-3 col-3">
                                                <div className="registration-bx">
                                                    <input type="number" className="form-control" />
                                                </div>
                                            </div> */}
                                            <div className="registration-bx">
                                                <p className="mt-2 mb-2">
                                                    Don't receive a code?{" "}
                                                    <button type='button'
                                                        onClick={handleResendOtp}
                                                        disabled={resendDisabled}
                                                        className="fw-600 clr">
                                                        {resendLoading ? (
                                                            <span className="spinner-border spinner-border-sm"></span>
                                                        ) : (
                                                            "Resend"
                                                        )}
                                                    </button>
                                                </p>
                                                <button className="thm-btn w-100" type="submit" disabled={loading}>
                                                    {loading ? (
                                                        <span className="spinner-border spinner-border-sm"></span>
                                                    ) : (
                                                        "Verify"
                                                    )}
                                                </button>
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

export default Verification