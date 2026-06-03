const BirthdayList = ({ birthdays }) => {
  if (!birthdays || birthdays.length === 0) {
    return <p className="text-gray-600">No birthdays this month.</p>;
  }

  return (
    <ul className="space-y-2">
      {birthdays.map((b) => (
        <li
          key={b._id}
          className="flex justify-between items-center bg-pink-100 p-3 rounded shadow"
        >
          <span>{b.name}</span>
          <span>{new Date(b.birthDate).toLocaleDateString()}</span>
        </li>
      ))}
    </ul>
  );
};

export default BirthdayList;













import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaUserCircle,
  FaBell,
  FaSync,
} from "react-icons/fa";
import image from '../assets/Group 1261155452.png'
import image1 from '../assets/Ellipse 2 (1).png'
import image2 from '../assets/Ellipse 2.png'
import image3 from '../assets/Group 3 (2).png'

const AdminDashboard = () => {
  const userId = localStorage.getItem("userId");

  // --- States ---
  const [user, setUser] = useState({ name: "" });
  const [profileImage, setProfileImage] = useState("");
  const [file, setFile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [attendanceStats, setAttendanceStats] = useState({
    totalEmployees: 0,
    checkedIn: 0,
    onLeave: 0,
  });
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [pendingLeaves, setPendingLeaves] = useState(0);
  const [recentLeaves, setRecentLeaves] = useState([]);
  const [recentCandidates, setRecentCandidates] = useState([]);
  const [recentMeetings, setRecentMeetings] = useState([]);
  const [pendingAppraisals, setPendingAppraisals] = useState(0);
  const [employeeStats, setEmployeeStats] = useState({
    total: 0,
    active: 0,
    onLeave: 0,
  });
  const [notifications, setNotifications] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]); // ✅ Added safely
  const [showDropdown, setShowDropdown] = useState(false);

  // --- Load saved profile ---
  useEffect(() => {
    const savedUser = localStorage.getItem("adminDashboardUser");
    const savedImage = localStorage.getItem("adminDashboardProfileImage");
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedImage) setProfileImage(savedImage);
  }, []);

  // --- Fetch Employees ---
  const fetchEmployees = async () => {
    try {
      const res = await axios.get(
        "https://hrms-project-1-eca3.onrender.com/employees"
      );
      setEmployees(res.data || []);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  };

  // --- Load logged-in user ---
  useEffect(() => {
    const savedUser = localStorage.getItem("adminDashboardUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // --- Fetch Attendance ---
  const fetchAttendance = async () => {
    try {
      const res = await axios.get(
        "https://hrms-project-1-eca3.onrender.com/attendance/stats"
      );
      setAttendanceStats(res.data);
    } catch (err) {
      console.error("Error fetching attendance stats:", err);
    }
  };

  // --- Fetch Departments ---
  const fetchDepartments = async () => {
    try {
      const res = await axios.get(
        "https://hrms-project-1-eca3.onrender.com/api/departments"
      );
      setDepartments(res.data || []);
    } catch (err) {
      console.error("Error fetching departments:", err);
    }
  };

  // --- Fetch Notifications ---
  const fetchNotifications = async () => {
    try {
      const res = await axios.get(
        "https://hrms-project-1-eca3.onrender.com/notifications"
      );
      setNotifications(res.data || []);
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  // --- Fetch Recent Data ---
  const fetchRecentData = async () => {
    try {
      const [leavesRes, candidatesRes, meetingsRes, activityRes] =
        await Promise.all([
          axios.get(
            "https://hrms-project-1-eca3.onrender.com/api/leave/recent"
          ),
          axios.get(
            "https://hrms-project-1-eca3.onrender.com/api/employees/recent"
          ),
          axios.get(
            "https://hrms-project-1-eca3.onrender.com/api/meetings/recent"
          ),
          axios.get(
            "https://hrms-project-1-eca3.onrender.com/api/admin/recentActivities"
          ).catch(() => ({ data: [] })), // prevent crash if missing
        ]);

      setRecentLeaves(
        Array.isArray(leavesRes.data)
          ? leavesRes.data.map((l) => ({
              ...l,
              employeeName: l.employee?.name || "Unknown",
            }))
          : []
      );

      setRecentCandidates(
        Array.isArray(candidatesRes.data)
          ? candidatesRes.data.map((c) => ({
              ...c,
              name: c.name || "Unknown",
              role: c.role || "Employee",
              date: c.date
                ? new Date(c.date).toLocaleDateString()
                : "N/A",
            }))
          : []
      );

      setRecentMeetings(Array.isArray(meetingsRes.data) ? meetingsRes.data : []);
      setRecentActivities(
        Array.isArray(activityRes.data)
          ? activityRes.data
          : activityRes.data?.recentActivities || []
      );
    } catch (err) {
      console.error("Error fetching recent data:", err);
    }
  };

  // --- Fetch Dashboard Data ---
  const fetchDashboardData = async () => {
    try {
      const leavesRes = await axios.get(
        "https://hrms-project-1-eca3.onrender.com/leave/all"
      );
      const appraisalsRes = await axios.get(
        "https://hrms-project-1-eca3.onrender.com/appraisals"
      );

      const today = new Date();
      const onLeaveIds = leavesRes.data
        .filter(
          (l) =>
            l.status.toLowerCase() === "approved" &&
            new Date(l.startDate) <= today &&
            new Date(l.endDate) >= today
        )
        .map((l) => l.employeeId.toString());

      const total = employees.length;
      const onLeave = employees.filter((e) =>
        onLeaveIds.includes(e._id?.toString())
      ).length;
      const active = total - onLeave;

      setEmployeeStats({ total, active, onLeave });
      setPendingLeaves(
        leavesRes.data.filter(
          (l) => l.status.toLowerCase() === "pending"
        ).length
      );
      setPendingAppraisals(
        appraisalsRes.data.filter(
          (a) => a.status.toLowerCase() === "submitted"
        ).length
      );
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
    }
  };

  // --- Initial Fetch ---
  useEffect(() => {
    const init = async () => {
      await fetchEmployees();
      await fetchAttendance();
      await fetchDepartments();
      await fetchRecentData();
      await fetchNotifications();
    };
    init();
  }, []);

  useEffect(() => {
    if (employees.length) fetchDashboardData();
  }, [employees]);

  // --- Profile Upload ---
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    if (selectedFile) {
      const imageUrl = URL.createObjectURL(selectedFile);
      setProfileImage(imageUrl);
      localStorage.setItem("adminDashboardProfileImage", imageUrl);
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("Select an image first!");
    const formData = new FormData();
    formData.append("profileImage", file);
    try {
      await axios.put(
        `https://hrms-project-1-eca3.onrender.com/profile/upload/${userId}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      alert("Profile updated!");
      setFile(null);
      setEditMode(false);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  const handleSaveProfile = () => {
    localStorage.setItem("adminDashboardUser", JSON.stringify(user));
    localStorage.setItem("adminDashboardProfileImage", profileImage);
    alert("Profile saved!");
    setEditMode(false);
  };

  const handleRefresh = async () => {
    await fetchEmployees();
    await fetchAttendance();
    await fetchDepartments();
    await fetchRecentData();
    await fetchDashboardData();
    await fetchNotifications();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="min-h-screen p-8 relative shadow-lg">
        {/* Top Section */}
        <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm">
          <h1 className="text-xl font-semibold">Admin Dashboard</h1>
          <div className="flex items-center gap-4 text-gray-600">
            <button onClick={() => setShowDropdown(!showDropdown)}>
              <FaBell className="text-lg hover:text-blue-600" />
            </button>
            <button onClick={handleRefresh}>
              <FaSync className="text-lg hover:text-green-600" />
            </button>
            <img
              src={
                profileImage ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              alt="profile"
              className="w-8 h-8 rounded-full cursor-pointer"
              onClick={() => setEditMode(!editMode)}
            />
          </div>
          {showDropdown && (
            <div className="absolute right-10 top-16 bg-white border shadow-lg rounded-lg w-72 p-3">
              {notifications.length === 0 ? (
                <p className="text-gray-500 text-sm text-center">
                  No notifications
                </p>
              ) : (
                notifications.map((n, i) => (
                  <div key={i} className="p-2 border-b last:border-none">
                    <p className="text-sm text-gray-700">{n.message}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Edit Profile */}
        {editMode && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-200 mt-4">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">
              Edit Profile
            </h3>
            <div className="flex items-center gap-6">
              <div className="flex flex-col">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="rounded border px-3 py-2"
                />
                {file && (
                  <button
                    onClick={handleUpload}
                    className="bg-blue-600 text-white px-4 py-1 rounded mt-2 hover:bg-blue-700"
                  >
                    Upload
                  </button>
                )}
              </div>
              <div className="flex gap-3 items-center">
                <input
                  type="text"
                  value={user.name}
                  onChange={(e) =>
                    setUser({ ...user, name: e.target.value })
                  }
                  className="rounded px-3 py-2 w-60 border"
                />
                <button
                  onClick={handleSaveProfile}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">

       <div className="relative bg-blue-600 text-white rounded-xl p-5 shadow-md hover:shadow-lg transition">
              <div className="absolute top-3 right-3">
                <img
                  src={image}   // ✅ replace with your image path
                  alt="icon"
                  className="h-12 w-12 object-contain"  // 🔹 increased size
                />
             </div>
              <p className="text-3xl font-bold mt-4">0</p>
              <p className="text-sm mt-1">Pending Leaves</p>
        </div>



        <div className="relative bg-green-200 text-black rounded-xl p-5 shadow-md hover:shadow-lg transition">
              <div className="absolute top-3 right-3">
                <img
                  src={image1}   // ✅ replace with your image path
                  alt="icon"
                  className="h-12 w-12 object-contain"  // 🔹 increased size
                />
             </div>
              <p className="text-3xl font-bold mt-4">0</p>
              <p className="text-sm mt-1">Active Employees</p>
        </div>
        
          <div className="relative bg-green-200 text-black rounded-xl p-5 shadow-md hover:shadow-lg transition">
              <div className="absolute top-5 right-3 bg-white rounded-2xl">
                <img
                  src={image3}   // ✅ replace with your image path
                  alt="icon"
                  className="h-6 w-6 object-contain"  // 🔹 increased size
                />
             </div>
              <p className="text-3xl font-bold mt-4">0</p>
              <p className="text-sm mt-1">Present</p>
        </div>

         <div className="relative bg-orange-50 text-black rounded-xl p-5 shadow-md hover:shadow-lg transition">
              <div className="absolute top-3 right-3">
                <img
                  src={image2}   // ✅ replace with your image path
                  alt="icon"
                  className="h-12 w-12 object-contain"  // 🔹 increased size
                />
             </div>
              <p className="text-3xl font-bold mt-4">0</p>
              <p className="text-sm mt-1">Total Departments</p>
        </div>
        </div>

        {/* Recent Data Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-10">
          {/* Recent Leaves */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                <FaCheckCircle className="text-green-500" /> Recent Leave
                Applications
              </h3>
            </div>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {!Array.isArray(recentLeaves) || recentLeaves.length === 0 ? (
                <p className="text-gray-500 text-sm">No recent leaves</p>
              ) : (
                recentLeaves.map((leave, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50 transition"
                  >
                    <div>
                      <p className="font-medium text-gray-800">
                        {leave.employeeName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {leave.leaveType} •{" "}
                        {new Date(leave.startDate).toLocaleDateString()} -{" "}
                        {new Date(leave.endDate).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded ${
                        leave.status === "approved"
                          ? "bg-green-100 text-green-700"
                          : leave.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {leave.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Employees */}
          <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                <FaUserCircle className="text-purple-500" /> Recent Employees
              </h3>
            </div>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {!Array.isArray(recentCandidates) ||
              recentCandidates.length === 0 ? (
                <p className="text-gray-500 text-sm">No recent employees</p>
              ) : (
                recentCandidates.map((cand, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50 transition"
                  >
                    <div>
                      <p className="font-medium text-gray-800">
                        {cand.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {cand.role} • {cand.date}
                      </p>
                    </div>
                    <span className="text-xs font-semibold px-2 py-1 rounded bg-blue-100 text-blue-700">
                      {cand.status || "New"}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Meetings */}
         
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 mt-10">
          <h3 className="font-semibold text-gray-800 flex items-center gap-2 mb-4">
            <FaExclamationTriangle className="text-orange-500" /> Recent
            Admin Activities
          </h3>
          {!Array.isArray(recentActivities) ||
          recentActivities.length === 0 ? (
            <p className="text-sm text-gray-500 mt-2">
              No recent activities.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {recentActivities.map((activity, index) => (
                <li key={index} className="border-b last:border-none pb-2">
                  <p className="text-gray-700 text-sm">
                    {activity.description}
                  </p>
                  <p className="text-gray-400 text-xs">{activity.date}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
