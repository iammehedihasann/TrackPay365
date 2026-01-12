import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const AdminOnly = ({ children }) => {
  const { user } = useContext(AuthContext);
  if (user?.role !== "admin") {
    return null;
  }
  return children;
};

export default AdminOnly;
