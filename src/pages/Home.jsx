import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Activity,
  Calendar,
  Building2,
  Headphones,
  ArrowRight,
  HeartPulse,
  Brain,
  Bone,
  Baby,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

function Home() {
  const navigate = useNavigate();
  const token = useSelector((state) => state.auth.token);

  // 🔹 Appointment Click Logic
  const handleAppointmentClick = () => {
    if (!token) {
      navigate("/login");
    } else {
      navigate("/dashboard"); // ya future me /appointment page
    }
  };

  // 🔹 Dummy Doctors Data
  const doctors = [
    {
      name: "Dr. Rahul Sharma",
      specialty: "Cardiologist",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400",
    },
    {
      name: "Dr. Priya Mehta",
      specialty: "Neurologist",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400",
    },
    {
      name: "Dr. Amit Verma",
      specialty: "Orthopedic",
      image:
        "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <nav className="max-w-7xl mx-auto flex justify-between items-center px-8 py-4">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 shadow-md">
              <Activity className="h-5 w-5 text-white" />
            </div>
            <h1 className="text-xl font-extrabold tracking-tight">
              Medi<span className="text-blue-600">Care</span>
            </h1>
          </div>

          <div className="space-x-4">
            <Link to="/login" className="px-5 py-2 rounded-xl border border-slate-300 text-sm font-semibold hover:bg-slate-100 transition">
              Login
            </Link>

            <Link to="/signup" className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold shadow-md hover:-translate-y-0.5 transition">
              Signup
            </Link>
          </div>
        </nav>
      </header>

      {/* ================= HERO ================= */}
      <section className="max-w-7xl mx-auto px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl lg:text-5xl font-extrabold leading-tight">
            Book Appointments{" "}
            <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
              Easily
            </span>
          </h2>

          <p className="mt-6 text-lg text-slate-500 max-w-lg">
            Consult top doctors, book hospital appointments, and manage your health online.
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={handleAppointmentClick}
              className="flex items-center gap-2 px-7 py-3 rounded-2xl bg-blue-600 text-white font-semibold shadow-lg hover:-translate-y-0.5 transition"
            >
              Book Appointment
              <ArrowRight className="h-4 w-4" />
            </button>

            <a href="#doctors" className="px-7 py-3 rounded-2xl border-2 border-slate-300 font-semibold hover:bg-slate-100 transition">
              View Doctors
            </a>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800"
            alt="Hospital"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="max-w-7xl mx-auto px-8 pb-24 grid md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
          <Calendar className="h-10 w-10 text-blue-600 mb-5" />
          <h3 className="text-xl font-bold mb-2">Online Appointment</h3>
          <p className="text-slate-500">Book doctor appointments instantly.</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
          <Building2 className="h-10 w-10 text-teal-600 mb-5" />
          <h3 className="text-xl font-bold mb-2">Top Hospitals</h3>
          <p className="text-slate-500">Find best hospitals near you.</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
          <Headphones className="h-10 w-10 text-emerald-600 mb-5" />
          <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
          <p className="text-slate-500">Emergency healthcare anytime.</p>
        </div>
      </section>

      {/* ================= DOCTORS SECTION ================= */}
      <section id="doctors" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Expert Doctors
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {doctors.map((doc, index) => (
              <div key={index} className="bg-slate-50 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="h-64 w-full object-cover"
                />
                <div className="p-6 text-center">
                  <h3 className="text-lg font-bold">{doc.name}</h3>
                  <p className="text-blue-600 text-sm mt-1">
                    {doc.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <p className="text-sm text-slate-400">
            © 2025 MediCare Hospital. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Home;