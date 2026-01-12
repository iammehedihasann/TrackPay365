// const input = ({ label, ...props }) => {
//   return (
//     <div className="mb-10">
//       <label>{label}</label> <br />
//       <label>{props}</label>
//     </div>
//   );
// };
// export default input;

const Input = ({ label, value, onChange, type = "text", ...props }) => {
  return (
    <div style={{ marginBottom: "10px" }}>
      <label>{label}</label>
      <br />
      <input
        type={type}
        value={value}
        onChange={onChange}
        {...props}
        style={{ padding: "5px", width: "200px" }}
      />
    </div>
  );
};

export default Input;
