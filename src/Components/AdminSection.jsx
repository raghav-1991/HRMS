import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  MdChevronRight,
  MdExpandMore,
  MdDashboard,
  MdPeople,
  MdOutlineEvent,
  MdOutlineWork,
  MdOutlineApartment,
  MdOutlineBusinessCenter,
  MdOutlineAssignment,
  MdOutlineCalendarToday,
  MdSettings,
  MdLogout,
} from "react-icons/md";

import AdminDashboard from "./AdminDashboard";
import CompanyProfile from "./CompanyProfile";
import PerformanceManagement from "./PerformanceManagement";
import LeaveManagement from "./LeaveManagement";
import Department from "./Department";
import Calender from "./Calender";
import AttendanceDashboard from "./AttendanceDashboard";
import AssetManagement from "./AssetManagement";
import AdminTrip from "./AdminTrip";
import ResignationList from "./ResignationList";
import UpdateProfile from "./UpdateProfile";
import AdminMeetings from "./AdminMeetings";

const AdminSection = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [performanceExpanded, setPerformanceExpanded] = useState(false);
  const [leaveExpanded, setLeaveExpanded] = useState(false);
  const [departmentExpanded, setDepartmentExpanded] = useState(false);
  const [hrExpanded, setHrExpanded] = useState(false);
  const [AssetExpanded, setAssetExpanded] = useState(false);
  const [meetingExpanded, setMeetingExpanded] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [notifications, setNotifications] = useState([]);

  // Fetch notifications (no change)
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get("https://hrms-project-1-eca3.onrender.com/notifications");
        setNotifications(res.data);
      } catch (err) {
        console.error("Error fetching notifications", err);
      }
    };
    fetchNotifications();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // Submenu items
  const PerformanceSubItems = [
    { label: "Overview", key: "overview" },
    { label: "Set Target", key: "target-setup" },
    { label: "View Target", key: "targets" },
    { label: "View Appraisal", key: "appraisal" },
    { label: "Create Payslip", key: "createpayslips" },
  ];
  const LeaveSubItems = [
    { label: "Leave Settings", key: "leave-setting" },
    { label: "Leave History", key: "leave-history" },
    { label: "Leave Recall", key: "leave-recall" },
  ];
  const DepartmentSubItems = [
    { label: "View Departments", key: "view-department" },
    { label: "Add Department", key: "add-department" },
  ];
  const HRManagementSubItems = [
    { label: "Trips", key: "trips" },
    { label: "Resignation", key: "Resignation" },
  ];
  const AssetManagementSubItems = [
    { label: "Asset", key: "Asset" },
    { label: "Asset Type", key: "Asset Type" },
  ];
  const MeetingSubItems = [
    { label: "Meetings", key: "Meeting" },
    { label: "New Meeting", key: "New Meeting" },
  ];
  const otherSections = [
    { label: "Dashboard", key: "dashboard" },
    { label: "Attendance", key: "Attendance" },
    { label: "Admin Profile", key: "admin-profile" },
    { label: "Company Profile", key: "company" },
    { label: "Calender", key: "calender" },
  ];

  // Render main content (unchanged)
  const renderSection = () => {
    if (PerformanceSubItems.some((i) => i.key === activeSection))
      return <PerformanceManagement initialTab={activeSection} hideTabs={true} />;
    if (activeSection === "Asset" || activeSection === "Asset Type")
      return <AssetManagement activeTab={activeSection.toLowerCase()} />;
    if (LeaveSubItems.some((i) => i.key === activeSection))
      return <LeaveManagement activeSubmenu={activeSection} hideTabs={true} setActiveSection={setActiveSection} />;
    if (MeetingSubItems.some((i) => i.key === activeSection))
      return <AdminMeetings activeSubmenu={activeSection} hideTabs={true} setActiveSection={setActiveSection} />;
    if (DepartmentSubItems.some((i) => i.key === activeSection)) {
      const tab = activeSection === "view-department" ? "view" : "add";
      return <Department initialTab={tab} hideTabs={true} />;
    }
    if (HRManagementSubItems.some((i) => i.key === activeSection)) {
      if (activeSection === "assetmanagement") return <AssetManagement />;
      if (activeSection === "trips") return <AdminTrip />;
    }
    switch (activeSection) {
      case "dashboard":
        return <AdminDashboard />;
      case "Resignation":
        return <ResignationList />;
      case "Meeting":
        return <AdminMeetings />;
      case "admin-profile":
        return <UpdateProfile />;
      case "company":
        return <CompanyProfile isAdmin={true} />;
      case "calender":
        return <Calender isAdmin={true} />;
      case "Attendance":
        return <AttendanceDashboard isAdmin={true} />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-[#f4f6fa]">
      {/* Sidebar */}
      <div
        className={`fixed top-3 left-3 text-black h-[96vh] w-72 bg-white border border-gray-200 shadow-xl rounded-2xl transition-transform duration-300 z-20 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100">
          <div className="bg-gradient-to-r from-blue-500 to-blue-700 p-3 rounded-xl text-white">
            <MdOutlineWork className="text-2xl" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-800">HR Management</h1>
            <p className="text-xs text-gray-500">Human Capital. Smartly Managed</p>
          </div>
        </div>

        {/* Menu */}
        <div className="px-5 py-4 overflow-y-auto h-[75vh]" style={{ scrollbarWidth: "none" }}>
          <h2 className="text-xs font-semibold text-gray-400 mb-3 tracking-wide">MAIN TOOLS</h2>

          {/* Dashboard */}
          <button
            onClick={() => setActiveSection("dashboard")}
            className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm transition ${
              activeSection === "dashboard"
                ? "bg-blue-50 text-blue-600 font-semibold"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <MdDashboard className="text-lg" />
            Dashboard
          </button>

          {/* Performance */}
          <button
            onClick={() => setPerformanceExpanded(!performanceExpanded)}
            className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-black hover:bg-gray-100 text-sm"
          >
            <span className="flex items-center gap-3">
              <MdOutlineAssignment className="text-lg" /> Performance
            </span>
            {performanceExpanded ? <MdExpandMore /> : <MdChevronRight />}
          </button>
          {performanceExpanded && (
            <div className="ml-8 mt-1 space-y-1">
              {PerformanceSubItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveSection(item.key)}
                  className={`block text-left w-full text-sm px-2 py-1 rounded-md ${
                    activeSection === item.key ? "text-blue-600 font-medium" : "text-black hover:text-blue-600"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* Meetings */}
          <button
            onClick={() => setMeetingExpanded(!meetingExpanded)}
            className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-black hover:bg-gray-100 text-sm"
          >
            <span className="flex items-center gap-3">
              <MdOutlineEvent className="text-lg" /> Meetings
            </span>
            {meetingExpanded ? <MdExpandMore /> : <MdChevronRight />}
          </button>
          {meetingExpanded && (
            <div className="ml-8 mt-1 space-y-1">
              {MeetingSubItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveSection(item.key)}
                  className={`block text-left w-full text-sm px-2 py-1 rounded-md ${
                    activeSection === item.key ? "text-blue-600 font-medium" : "text-black hover:text-blue-600"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* Leave Management */}
          <button
            onClick={() => setLeaveExpanded(!leaveExpanded)}
            className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-black hover:bg-gray-100 text-sm"
          >
            <span className="flex items-center gap-3">
              <MdOutlineWork className="text-lg" /> Leave Management
            </span>
            {leaveExpanded ? <MdExpandMore /> : <MdChevronRight />}
          </button>
          {leaveExpanded && (
            <div className="ml-8 mt-1 space-y-1">
              {LeaveSubItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveSection(item.key)}
                  className={`block text-left w-full text-sm px-2 py-1 rounded-md ${
                    activeSection === item.key ? "text-blue-600 font-medium" : "text-black hover:text-blue-600"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* Asset Management */}
          <button
            onClick={() => setAssetExpanded(!AssetExpanded)}
            className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-black hover:bg-gray-100 text-sm"
          >
            <span className="flex items-center gap-3">
              <MdOutlineBusinessCenter className="text-lg" /> Asset Management
            </span>
            {AssetExpanded ? <MdExpandMore /> : <MdChevronRight />}
          </button>
          {AssetExpanded && (
            <div className="ml-8 mt-1 space-y-1">
              {AssetManagementSubItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveSection(item.key)}
                  className={`block text-left w-full text-sm px-2 py-1 rounded-md ${
                    activeSection === item.key ? "text-blue-600 font-medium" : "text-black hover:text-blue-600"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* Department */}
          <button
            onClick={() => setDepartmentExpanded(!departmentExpanded)}
            className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-black hover:bg-gray-100 text-sm"
          >
            <span className="flex items-center gap-3">
              <MdOutlineApartment className="text-lg" /> Department
            </span>
            {departmentExpanded ? <MdExpandMore /> : <MdChevronRight />}
          </button>
          {departmentExpanded && (
            <div className="ml-8 mt-1 space-y-1">
              {DepartmentSubItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveSection(item.key)}
                  className={`block text-left w-full text-sm px-2 py-1 rounded-md ${
                    activeSection === item.key ? "text-blue-600 font-medium" : "text-black hover:text-blue-600"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* HR Management */}
          <button
            onClick={() => setHrExpanded(!hrExpanded)}
            className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-black hover:bg-gray-100 text-sm"
          >
            <span className="flex items-center gap-3">
              <MdPeople className="text-lg" /> HR Management
            </span>
            {hrExpanded ? <MdExpandMore /> : <MdChevronRight />}
          </button>
          {hrExpanded && (
            <div className="ml-8 mt-1 space-y-1">
              {HRManagementSubItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setActiveSection(item.key)}
                  className={`block text-left w-full text-sm px-2 py-1 rounded-md ${
                    activeSection === item.key ? "text-blue-600 font-medium" : "text-black hover:text-blue-600"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* Others */}
         {/* Others */}
<div className="mt- space-y-1">
  {otherSections
    .filter((s) => s.key !== "dashboard")
    .map((section) => (
      <button
        key={section.key}
        onClick={() => setActiveSection(section.key)}
        className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm transition ${
          activeSection === section.key
            ? "bg-blue-50 text-blue-600 font-semibold"
            : "text-black hover:bg-gray-100"
        }`}
      >
        {/* ✅ Show icons for each section */}
        {section.key === "Attendance" && <MdOutlineEvent className="text-xl" />}
        {section.key === "admin-profile" && <MdSettings className="text-xl" />}
        {section.key === "company" && <MdOutlineApartment className="text-xl" />}
        {section.key === "calender" && <MdOutlineCalendarToday className="text-xl" />}

        {section.label}
      </button>
    ))}
</div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white py-2 rounded-lg text-sm hover:opacity-90"
          >
            <MdLogout className="text-lg" /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 ml-0 md:ml-80 p-6">{renderSection()}</div>
    </div>
  );
};

export default AdminSection;
