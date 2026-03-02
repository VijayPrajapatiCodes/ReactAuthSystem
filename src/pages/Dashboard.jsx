import { useDispatch } from "react-redux";
import { logout } from "../features/authSlice";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  Users,
  FileText,
  Activity,
  LogOut,
  Clock,
  Stethoscope,
} from "lucide-react";

function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ================= HEADER ================= */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-6">
          <div>
            <h2 className="text-2xl font-bold">Patient Dashboard</h2>
            <p className="text-blue-100 text-sm">
              Welcome back! Manage your health easily.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white text-blue-700 px-4 py-2 rounded-xl font-semibold hover:bg-blue-50 transition"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-10">

        {/* ================= STATS CARDS ================= */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <Calendar className="h-10 w-10 text-blue-600 mb-4" />
            <h3 className="text-lg font-bold">Upcoming Appointments</h3>
            <p className="text-slate-500 mt-2">2 Scheduled</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <Users className="h-10 w-10 text-emerald-600 mb-4" />
            <h3 className="text-lg font-bold">Consulted Doctors</h3>
            <p className="text-slate-500 mt-2">5 Specialists</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
            <FileText className="h-10 w-10 text-purple-600 mb-4" />
            <h3 className="text-lg font-bold">Medical Reports</h3>
            <p className="text-slate-500 mt-2">8 Reports Available</p>
          </div>

        </div>

        {/* ================= APPOINTMENT LIST ================= */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Activity className="text-blue-600" />
            Recent Appointments
          </h3>

          <div className="space-y-6">

            <div className="flex justify-between items-center border-b pb-4">
              <div>
                <h4 className="font-semibold">Dr. Rahul Sharma</h4>
                <p className="text-sm text-slate-500 flex items-center gap-2">
                  <Stethoscope size={14} /> Cardiologist
                </p>
              </div>
              <div className="text-right text-sm text-slate-500 flex items-center gap-2">
                <Clock size={14} />
                20 March 2026 – 10:30 AM
              </div>
            </div>

            <div className="flex justify-between items-center border-b pb-4">
              <div>
                <h4 className="font-semibold">Dr. Priya Mehta</h4>
                <p className="text-sm text-slate-500 flex items-center gap-2">
                  <Stethoscope size={14} /> Neurologist
                </p>
              </div>
              <div className="text-right text-sm text-slate-500 flex items-center gap-2">
                <Clock size={14} />
                25 March 2026 – 03:00 PM
              </div>
            </div>

          </div>
        </div>

        {/* ================= QUICK ACTIONS ================= */}
        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8 rounded-2xl shadow-lg hover:-translate-y-1 transition">
            <h3 className="text-lg font-bold">Book New Appointment</h3>
            <p className="text-blue-100 mt-2">
              Schedule a consultation with a specialist.
            </p>
          </div>

          <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 text-white p-8 rounded-2xl shadow-lg hover:-translate-y-1 transition">
            <h3 className="text-lg font-bold">View Reports</h3>
            <p className="text-emerald-100 mt-2">
              Access your latest medical records.
            </p>
          </div>

          <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-8 rounded-2xl shadow-lg hover:-translate-y-1 transition">
            <h3 className="text-lg font-bold">Consult Doctor</h3>
            <p className="text-purple-100 mt-2">
              Chat or video call with your doctor.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;