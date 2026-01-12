import { createContext, useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fallback admin list (add your admin emails here)
  const adminEmails = ["mehedi@gmail.com", "riad@gmail.com", "nirob@gmail.com"];

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const ref = doc(db, "users", firebaseUser.uid);
        const snap = await getDoc(ref);

        const fallbackRole = adminEmails.includes(firebaseUser.email)
          ? "admin"
          : "member";

        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          role: snap.exists() ? snap.data().role : fallbackRole,
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);
  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
