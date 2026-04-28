export default function Button({ children, ...props }) {
  return (
    <button className="primary-btn" {...props}>
      {children}
    </button>
  );
}
