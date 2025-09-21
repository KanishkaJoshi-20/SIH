import React, { useState } from "react";

export default function Alert({ userRole = "teacher" }) {
  const [activeTab, setActiveTab] = useState("compose");
  const [alerts, setAlerts] = useState([
    { id: 1, title: "Weather Alert", message: "Severe weather warning issued", severity: "High", audience: "All Campus" },
    { id: 2, title: "Security Lockdown", message: "Campus security alert - lockdown in place", severity: "Critical", audience: "North Block" },
    { id: 3, title: "Safety Drill", message: "Scheduled fire safety drill at 3 PM", severity: "Low", audience: "All Campus" },
  ]);

  const [form, setForm] = useState({
    title: "",
    message: "",
    severity: "Medium",
    audience: "All Campus",
  });

  const [showDrillGuide, setShowDrillGuide] = useState(false);

  // 🚨 New states for alert popup
  const [showAlertPopup, setShowAlertPopup] = useState(false);
  const [lastAlert, setLastAlert] = useState(null);

  const tabs = [
    { key: "compose", label: "Compose Alert" },
    { key: "active", label: "Active Alerts" },
    { key: "delivery", label: "Delivery Tracking" },
    { key: "channels", label: "Channels" },
    { key: "templates", label: "Templates" },
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSend = () => {
    if (!form.title || !form.message) return;
    const newAlert = {
      id: alerts.length + 1,
      title: form.title,
      message: form.message,
      severity: form.severity,
      audience: form.audience,
    };

    setAlerts([...alerts, newAlert]);
    setLastAlert(newAlert);
    setShowAlertPopup(true);
    setForm({ title: "", message: "", severity: "Medium", audience: "All Campus" });
    setActiveTab("active");

    setTimeout(() => setShowAlertPopup(false), 5000); // auto close
  };

  // 🎨 Severity color styles
  const severityColors = {
    Low: "border-green-500 bg-green-50",
    Medium: "border-yellow-500 bg-yellow-50",
    High: "border-orange-500 bg-orange-50",
    Critical: "border-red-600 bg-red-50",
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="hidden md:flex w-64 bg-white shadow-md p-4 flex-col justify-between">
        <div>
          <h2 className="text-sm font-semibold mb-6">Emergency Numbers</h2>
          <ul className="mb-6 text-sm text-gray-700 space-y-1">
            <li>🚓 Campus Security: <span className="font-medium">+91 12345 67890</span></li>
            <li>🚑 Medical: <span className="font-medium">+91 98765 43210</span></li>
            <li>🔥 Fire Brigade: <span className="font-medium">101</span></li>
            <li>👮 Police: <span className="font-medium">100</span></li>
          </ul>
          <nav className="space-y-3">
            <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100">Alert Central</button>
            <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100">Emergency Response</button>
            <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100">Community Hub</button>
            <button className="w-full text-left px-3 py-2 rounded-md hover:bg-gray-100">Reports & Analytics</button>
          </nav>
        </div>
        <div>
          <h2 className="text-sm font-semibold mt-6">Quick Actions</h2>
          <div className="space-y-2 mt-2">
            <button 
              onClick={() => setShowDrillGuide(true)}
              className="w-full bg-green-600 text-white py-2 rounded-lg"
            >
              Start Drill
            </button>
            <button className="w-full bg-yellow-500 text-white py-2 rounded-lg">Send Alert</button>
            <button className="w-full bg-red-600 text-white py-2 rounded-lg">Emergency</button>
          </div>
          <div className="mt-4 text-xs text-gray-500">
            <p>Status: <span className="text-green-600 font-medium">Online</span></p>
            <p>Active Alerts: {alerts.length}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Alert Central</h2>
          <div className="space-x-2">
            <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">All Systems Operational</span>
            <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-sm">Emergency Alert</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="hidden sm:flex border-b space-x-6">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`pb-2 ${
                  activeTab === tab.key
                    ? "border-b-2 border-blue-600 text-blue-600 font-medium"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="sm:hidden">
            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
              className="w-full border rounded-lg p-2"
            >
              {tabs.map((tab) => (
                <option key={tab.key} value={tab.key}>
                  {tab.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Compose tab only visible for teachers/institutions */}
        {activeTab === "compose" && userRole !== "student" && (
          <div className="bg-white p-6 rounded-xl shadow-md mb-8">
            <h3 className="text-lg font-semibold mb-4">Compose Alert</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter Alert Title"
                className="border rounded-lg p-2 w-full"
              />
              <select
                name="severity"
                value={form.severity}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Enter alert message..."
                className="border rounded-lg p-2 sm:col-span-2"
              />
              <select
                name="audience"
                value={form.audience}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              >
                <option>All Campus</option>
                <option>North Block</option>
                <option>South Block</option>
                <option>Staff Only</option>
              </select>
            </div>
            <div className="flex justify-end space-x-3">
              <button className="px-4 py-2 rounded-lg bg-gray-200">Save Draft</button>
              <button
                onClick={handleSend}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white"
              >
                Send Alert
              </button>
            </div>
          </div>
        )}

        {/* Rescue Information */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-4">Rescue Information</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>📍 Nearest Shelter: Main Auditorium</li>
            <li>🚑 Emergency Contact: +91 98765 43210</li>
            <li>🧯 Fire Equipment Location: Block A - Ground Floor</li>
            <li>🛑 Assembly Point: Football Ground</li>
          </ul>
        </div>
      </div>

      {/* Drill Popup Modal */}
      {showDrillGuide && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-lg w-full">
            <h3 className="text-xl font-bold mb-4">Mock Drill Guide</h3>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700 mb-4">
              <li>📢 Announce the drill clearly to all students and staff.</li>
              <li>🚪 Guide everyone to evacuate through nearest safe exits.</li>
              <li>🛑 Ensure no one uses elevators during evacuation.</li>
              <li>👥 Assemble at the designated Assembly Point.</li>
              <li>✅ Take attendance and confirm all participants are safe.</li>
              <li>🔁 Debrief after the drill to identify improvements.</li>
            </ol>
            <div className="flex justify-end space-x-3">
              <button 
                onClick={() => setShowDrillGuide(false)}
                className="px-4 py-2 rounded-lg bg-gray-200"
              >
                Close
              </button>
              <button 
                onClick={() => setShowDrillGuide(false)}
                className="px-4 py-2 rounded-lg bg-green-600 text-white"
              >
                Got It
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Alert Popup */}
     {showAlertPopup && lastAlert && (
  <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 animate-slide-in">
    <div
      className={`shadow-xl rounded-lg p-4 border-l-4 ${
        severityColors[lastAlert.severity] || "border-blue-600 bg-blue-50"
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-bold text-gray-800">{lastAlert.title}</h4>
          <p className="text-sm text-gray-600">{lastAlert.message}</p>
          <p className="text-xs mt-1 text-gray-500">
            Severity: <span className="font-medium">{lastAlert.severity}</span> | Audience:{" "}
            <span className="font-medium">{lastAlert.audience}</span>
          </p>
        </div>
        <button
          onClick={() => setShowAlertPopup(false)}
          className="ml-3 text-gray-400 hover:text-gray-600"
        >
          ✖
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}
