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

        // Priority: 1. Check adminEmails list first, 2. Then Firestore role, 3. Default to member
        let userRole = "member";
        
        // First priority: Check if email is in admin list
        if (adminEmails.includes(firebaseUser.email)) {
          userRole = "admin";
          console.log("✅ Admin role assigned from email list:", firebaseUser.email);
        } 
        // Second priority: Check Firestore document
        else if (snap.exists() && snap.data().role) {
          userRole = snap.data().role;
          console.log("📄 Role from Firestore:", userRole, "for", firebaseUser.email);
        }
        // Default: member (already set above)

        console.log("👤 User role set:", { email: firebaseUser.email, role: userRole });

        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email,
          role: userRole,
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
