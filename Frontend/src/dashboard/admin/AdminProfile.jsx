import React, { useState, useRef } from "react";
import { FaCamera } from "react-icons/fa";

const CollegeAdminProfile = () => {
  const [adminInfo, setAdminInfo] = useState({
    firstName: "Shruti",
    lastName: "Deshmukh",
    email: "admin@college.edu",
    phone: "+91 9876543210",
    college: "Modern College of Engineering",
    role: "College Administrator",
  });

  const [editMode, setEditMode] = useState(false);
  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" });
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [profilePic, setProfilePic] = useState(null);
  const fileInputRef = useRef(null);

  const handleInput = (e) => {
    setAdminInfo({ ...adminInfo, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePic(URL.createObjectURL(file));
    }
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
    width: "100%",
    backgroundColor: "#f9f9f9",
  };

  const buttonStyle = {
    background: "linear-gradient(315deg, #6a11cb 0%, #2575fc 74%)",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    fontWeight: "bold",
    cursor: "pointer",
  };

  const cardStyle = {
    background: "rgba(255, 255, 255, 0.5)",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
    marginBottom: "30px",
    color: "#333",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "linear-gradient(to right, #6a11cb, #2575fc)",
        padding: "40px 20px",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {/* Header with Profile Pic */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: "30px" }}>
          <div style={{ position: "relative", width: 100, height: 100, marginRight: 20 }}>
            <img
              src={
                profilePic || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              }
              alt="Profile"
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                objectFit: "cover",
                border: "4px solid white",
                boxShadow: "0 0 12px rgba(0, 0, 0, 0.3)",
              }}
            />
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleProfilePicChange}
              style={{ display: "none" }}
            />
            <div
              onClick={() => fileInputRef.current.click()}
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                backgroundColor: "#6a11cb",
                borderRadius: "50%",
                padding: 8,
                cursor: "pointer",
                boxShadow: "0 2px 6px rgba(0,0,0,0.3)",
                border: "2px solid white",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 32,
                height: 32,
              }}
            >
              <FaCamera size={16} />
            </div>
          </div>
          <h1 style={{ color: "#fff", margin: 0 }}>🎓 College Admin Profile</h1>
        </div>

        {/* Admin Details */}
        <div style={cardStyle}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h2 style={{ color: "#6a11cb" }}>Admin Details</h2>
            <button onClick={() => setEditMode(!editMode)} style={buttonStyle}>
              {editMode ? "Save" : "Edit"}
            </button>
          </div>

          {editMode ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "20px" }}>
              {Object.entries(adminInfo).map(([key, val]) => (
                <div key={key}>
                  <label style={{ fontSize: "14px", fontWeight: "500" }}>
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </label>
                  <input
                    type="text"
                    name={key}
                    value={val}
                    onChange={handleInput}
                    style={inputStyle}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div style={{ lineHeight: 2, marginTop: "20px" }}>
              <p><strong>Name:</strong> {adminInfo.firstName} {adminInfo.lastName}</p>
              <p><strong>Email:</strong> {adminInfo.email}</p>
              <p><strong>Phone:</strong> {adminInfo.phone}</p>
              <p><strong>College:</strong> {adminInfo.college}</p>
              <p><strong>Role:</strong> {adminInfo.role}</p>
            </div>
          )}

          {/* Settings - Change Password */}
          <div
            style={{
              marginTop: "30px",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              color: "#6a11cb",
              fontWeight: "600",
            }}
            onClick={() => setShowPasswordForm(!showPasswordForm)}
            title="Change Password"
          ><svg
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="20"
  viewBox="0 0 24 24"
  fill="none"
  stroke="#fff"      // changed from #6a11cb to white
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
  style={{ marginRight: "8px" }}
>
  <circle cx="12" cy="12" r="3" />
  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.09a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
</svg>

            Settings
          </div>

          {showPasswordForm && (
            <form
              style={{ marginTop: "20px", display: "flex", flexDirection: "column", maxWidth: "320px" }}
              onSubmit={(e) => {
                e.preventDefault();
                alert("Password updated!");
                setPasswords({ current: "", new: "", confirm: "" });
                setShowPasswordForm(false);
              }}
            >
              <input
                type="password"
                name="current"
                placeholder="Current Password"
                value={passwords.current}
                onChange={handlePasswordChange}
                style={{ ...inputStyle, marginBottom: "10px" }}
                required
              />
              <input
                type="password"
                name="new"
                placeholder="New Password"
                value={passwords.new}
                onChange={handlePasswordChange}
                style={{ ...inputStyle, marginBottom: "10px" }}
                required
              />
              <input
                type="password"
                name="confirm"
                placeholder="Confirm New Password"
                value={passwords.confirm}
                onChange={handlePasswordChange}
                style={{ ...inputStyle, marginBottom: "15px" }}
                required
              />
              <button type="submit" style={buttonStyle}>
                Update Password
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CollegeAdminProfile;