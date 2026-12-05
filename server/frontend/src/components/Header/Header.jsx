import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const username = sessionStorage.getItem("username");

  const logout = async () => {
    await fetch("/djangoapp/logout");
    sessionStorage.removeItem("username");
    navigate("/login");
    window.location.reload();
  };

  return (
    <nav className="navbar navbar-expand navbar-dark bg-primary px-3">
      <a className="navbar-brand" href="/">Best Cars</a>
      <div className="navbar-nav me-auto">
        <a className="nav-link" href="/">Home</a>
        <Link className="nav-link" to="/dealers">Dealers</Link>
        <a className="nav-link" href="/about/">About Us</a>
        <a className="nav-link" href="/contact/">Contact Us</a>
      </div>
      <div className="navbar-nav">
        {username ? (
          <>
            <span className="navbar-text text-white me-3">{username}</span>
            <button className="btn btn-light btn-sm" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link className="nav-link" to="/login">Login</Link>
            <Link className="nav-link" to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Header;
