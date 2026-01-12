import { createContext, useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

export const FundContext = createContext();

const FundProvider = ({ children }) => {
  const [members, setMembers] = useState([]);
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubMembers = onSnapshot(collection(db, "members"), (snap) => {
      setMembers(
        snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

    const unsubContributions = onSnapshot(
      collection(db, "contributions"),
      (snap) => {
        setContributions(
          snap.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }))
        );
        setLoading(false);
      }
    );

    return () => {
      unsubMembers();
      unsubContributions();
    };
  }, []);

  return (
    <FundContext.Provider
      value={{ members, setMembers, contributions, setContributions, loading }}
    >
      {children}
    </FundContext.Provider>
  );
};

export default FundProvider;
