import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import avtar2 from '../../assets/images/avtar2.png'
import { useProfile } from '../Context/ProfileContext';
import { toast } from 'react-toastify';
import { imgUrl, putData } from '../Services/api';

const Profile = () => {
  const [profileFile, setProfileFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { profile, setProfile, fetchProfile } = useProfile();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };
  // Handle profile image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setProfileFile(file);
  };


  // Profile Update Api
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true)
    const formDataToSend = new FormData();
    formDataToSend.append("first_name", profile.first_name)
    formDataToSend.append("last_name", profile.last_name)
    formDataToSend.append("email", profile.email)
    formDataToSend.append("mobile_number", profile.mobile_number)
    formDataToSend.append("gender", profile.gender)
    formDataToSend.append("city", profile.city)
    formDataToSend.append("state", profile.state)
    formDataToSend.append("pinCode", profile.pinCode)
    if (profileFile) {
      formDataToSend.append("profile_img", profileFile);
    }


    if (profile.vender_details) {
      formDataToSend.append("vender_details", JSON.stringify(profile.vender_details));
    }

    try {
      const res = await putData('/auth/vendor-profile-update', formDataToSend);
      console.log(res.message)
      if (res.state) {
        toast.success(res.message)
        fetchProfile()
      }
    } catch (error) {
      console.log("profile updatoing error", error)
    } finally {
      setIsSubmitting(false)
    }
  }


  const handleBusinessChange = (e) => {
  const { name, value } = e.target;
  setProfile({
    ...profile,
    vender_details: {
      ...profile.vender_details,
      [name]: value,
    },
  });
};

  useEffect(() => {
      if (!profile.vender_details) {
    setProfile((prev) => ({
      ...prev,
      vender_details: {
        business_name: "",
        business_email: "",
        business_mobile_number: "",
        address: "",
        GST_number: "",
        brand: "",
        dealer_code: "",
        country: "",
        state: "",
        city: "",
        pinCode: "",
      },
    }));
  }
    fetchProfile();
  }, [])
  return (
    <>
      <section className="main-wrapper">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-6">
              <h3 className="dash-title">Profile</h3>
              <div className="custom-bredcump">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="/">Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item active" aria-current="page">
                    Profile
                  </li>
                </ol>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-9">
              <div className="cards">
                <div className="cards-body">
                  <h5 className="small-title">Business Details</h5>
                  <form action="">
                    <div className="custom-frm-bx">
                      <label htmlFor="">Enter name of your business</label>
                      <input
                        type="text"
                        name="business_name"
                        className="form-control"
                        value={profile.vender_details?.business_name || ""}
                        onChange={handleBusinessChange}
                      />
                    </div>
                    <div className="custom-frm-bx">
                      <label htmlFor="">Enter your email id</label>
                      <input
                        type="email"
                        name="business_email"
                        className="form-control"
                        value={profile.vender_details?.business_email || ""}
                        onChange={handleBusinessChange}
                      />
                    </div>
                    <div className="custom-frm-bx">
                      <label htmlFor="">Enter your Mobile number</label>
                         <input
                        type="number"
                        name="business_mobile_number"
                        className="form-control"
                        value={profile.vender_details?.business_mobile_number || ""}
                        onChange={handleBusinessChange}
                      />
                    </div>
                    <div className="custom-frm-bx">
                      <label htmlFor="">Enter Address</label>
                      <input
                        type="text"
                        name="address"
                        className="form-control"
                        value={profile.vender_details?.address || ""}
                        onChange={handleBusinessChange}
                      />
                    </div>
                    <div className="custom-frm-bx">
                      <label htmlFor="">GST Number</label>
                       <input
                        type="text"
                        name="GST_number"
                        className="form-control"
                        value={profile.vender_details?.GST_number || ""}
                        onChange={handleBusinessChange}
                      />
                    </div>
                    <div className="row">
                      <div className="col-lg-6">
                        <div className="custom-frm-bx">
                          <label htmlFor="">Country</label>
                           <input
                              type="text"
                              name="country"
                              className="form-control"
                              value={profile.vender_details?.country || ""}
                              onChange={handleBusinessChange}
                            />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="custom-frm-bx">
                          <label htmlFor="">State</label>
                           <input
                              type="text"
                              name="state"
                              className="form-control"
                              value={profile.vender_details?.state || ""}
                              onChange={handleBusinessChange}
                            />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="custom-frm-bx">
                          <label htmlFor="">City</label>
                          <input
                              type="text"
                              name="city"
                              className="form-control"
                              value={profile.vender_details?.city || ""}
                              onChange={handleBusinessChange}
                            />
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <div className="custom-frm-bx">
                          <label htmlFor="">Pin Code</label>
                          <input
                              type="number"
                              name="pinCode"
                              className="form-control"
                              value={profile.vender_details?.pinCode || ""}
                              onChange={handleBusinessChange}
                            />
                        </div>
                      </div>
                      {/* <div className="col-lg-12">
                        <button className="main-btn" type="submit" disabled={isSubmitting}>
                          {isSubmitting ? 'Updating...' : 'Update'}
                        </button>
                      </div> */}
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="vendor-profile-verified">
                <div>
                  <h6>Verified Mobile Number </h6>
                  <h6 className="text-success">+91-{profile.mobile_number}</h6>
                </div>
                <span className="fa fa-check" />
              </div>
              <div className="cards">
                <form onSubmit={handleSubmit}>
                  <div className="cards-body">
                    <h5 className="small-title">Personal Details </h5>
                    <div className="profile-upload-img">
                      <img src={profileFile ? URL.createObjectURL(profileFile) : profile.profile_img ? `${imgUrl}/${profile.profile_img}` : avtar2} alt="avtar2" />
                      <input type="file" id="profile"
                        accept="image/jpeg, image/png, image/jpg"
                        onChange={handleImageUpload}
                      />
                      <label htmlFor="profile">
                        <i className="fas fa-pencil" />
                      </label>
                    </div>
                    <div className="custom-frm-bx">
                      <label htmlFor="">First Name</label>
                      <input type="text" name='first_name' value={profile.first_name} onChange={handleChange} className="form-control" />
                    </div>
                    <div className="custom-frm-bx">
                      <label htmlFor="">Last Name</label>
                      <input
                        type="text"
                        className="form-control"
                        name='last_name' value={profile.last_name} onChange={handleChange}
                      />
                    </div>
                    <div className="custom-frm-bx">
                      <label htmlFor="">Enter Address</label>
                      <input
                        type="email"
                        className="form-control"
                        name='email' value={profile.email} onChange={handleChange}
                      />
                    </div>
                    <div className="custom-frm-bx">
                      <label htmlFor="">Gender</label>
                      <select name='gender' value={profile.gender} onChange={handleChange} className="form-select">
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="custom-frm-bx">
                      <button className="main-btn" disabled={isSubmitting} type="submit">
                        {isSubmitting ? 'Updating...' : 'Update'}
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

export default Profile