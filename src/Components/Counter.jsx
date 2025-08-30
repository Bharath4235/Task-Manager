import "./Counter.css";

function Counter({ total, completed }) {
  return (
    <p className="counter">
      Total: {total} | Completed: {completed}
    </p>
  );
}

export default Counter;
