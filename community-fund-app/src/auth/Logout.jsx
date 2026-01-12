import { signOut } from "firebase/auth";
import { auth } from "../firebase"; // your firebase config import
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      // Optional: Show a nice message
      // toast.success("আপনি সফলভাবে লগআউট করেছেন!");
      navigate("/login"); // or "/" for home page
    } catch (error) {
      console.error("Logout error:", error);
      alert("লগআউট করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2"
    >
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
        />
      </svg>
      লগআউট
    </button>
  );
};

export default Logout;
