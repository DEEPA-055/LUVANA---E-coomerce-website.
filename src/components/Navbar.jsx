import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

const UserMenu = ({ name, onLogout }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-purple-700"
      >
        {name}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-44 bg-white border rounded-md shadow-lg">
          <button
            onClick={() => { onLogout(); setOpen(false); }}
            className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive ? "text-purple-700" : "text-gray-700 hover:text-purple-700"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <nav className="container-px container-max flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-block h-8 w-8 rounded-full bg-purple-600 text-white grid place-items-center font-bold">L</span>
          <span className="font-semibold text-lg">luvana</span>
        </Link>

        <button className="sm:hidden p-2" aria-label="Toggle menu" onClick={() => setOpen((v) => !v)}>
          <span className="i-ph-list-bold text-2xl">≡</span>
        </button>

        <div className="hidden sm:flex items-center gap-1">
          <NavLink to="/shop" className={linkClass}>Shop</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          {user ? (
            <UserMenu name={user.name} onLogout={logout} />
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>Login</NavLink>
              <NavLink to="/signup" className="px-3 py-2 rounded-md text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 transition-colors">Signup</NavLink>
            </>
          )}
        </div>

        {open && (
          <div className="absolute top-16 left-0 right-0 bg-white border-b sm:hidden">
            <div className="container-px container-max py-3 space-y-2">
              <NavLink to="/shop" onClick={() => setOpen(false)} className={linkClass}>Shop</NavLink>
              <NavLink to="/about" onClick={() => setOpen(false)} className={linkClass}>About</NavLink>
              <NavLink to="/contact" onClick={() => setOpen(false)} className={linkClass}>Contact</NavLink>
              {user ? (
                <button onClick={() => { logout(); setOpen(false); }} className="block px-3 py-2 rounded-md text-sm font-medium text-red-600">Logout</button>
              ) : (
                <div className="flex gap-2">
                  <NavLink to="/login" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 border">Login</NavLink>
                  <NavLink to="/signup" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-sm font-medium text-white bg-purple-600">Signup</NavLink>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;


