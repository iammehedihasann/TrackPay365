import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { serverTimestamp, setDoc, doc } from "firebase/firestore";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    const res = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, "users", res.user.uid), {
      email,
      role: "member",
      createdAt: serverTimestamp(),
    });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-blue-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        {/* Header */}
        <div className="bg-linear-to-r from-indigo-600 to-blue-600 px-8 py-10 text-center">
          <h2 className="text-3xl font-bold text-white">
            নতুন অ্যাকাউন্ট তৈরি করুন
          </h2>
          <p className="mt-3 text-indigo-100 text-sm">
            কমিউনিটি ফান্ডিং-এ যোগ দিন এবং স্বপ্নকে বাস্তবে রূপ দিন
          </p>
        </div>
        {/* Form */}
        <form onSubmit={handleRegister} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              ইমেইল
            </label>
            <input
              type="email"
              value={email}
              placeholder="আপনার ইমেইল লিখুন"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-gray-50"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              পাসওয়ার্ড
            </label>
            <input
              type="password"
              value={password}
              placeholder="কমপক্ষে ৬ অক্ষর"
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all duration-200 bg-gray-50"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3.5 rounded-lg font-medium hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-300 transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.98]"
          >
            রেজিস্টার করুন
          </button>

          <div className="text-center text-sm text-gray-600 mt-4">
            ইতিমধ্যে অ্যাকাউন্ট আছে?{" "}
            <a
              href="/login"
              className="text-indigo-600 font-medium hover:underline"
            >
              লগইন করুন
            </a>
          </div>

          <p className="text-center text-xs text-gray-500 mt-6">
            আমাদের কমিউনিটি নীতিমালা মেনে চলার অঙ্গীকার করছেন
          </p>
        </form>
      </div>
    </div>
  );
};
export default Register;
