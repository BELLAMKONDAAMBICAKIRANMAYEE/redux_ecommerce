import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  function handleLogin() {

    localStorage.setItem("login", true);

    navigate("/");
  }

  return (
    <div>

      <h1>Login Page</h1>

      <button onClick={handleLogin}>
        Login
      </button>

    </div>
  );
}

export default Login;