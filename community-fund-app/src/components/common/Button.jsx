const Button = ({ text, ...props }) => {
  return (
    <button
      {...props}
      style={{
        padding: "7px 15px",
        backgroundColor: "#4CAF50",
        color: "#fff",
        border: "none",
        cursor: "pointer",
      }}
    >
      {text}
    </button>
  );
};

export default Button;
