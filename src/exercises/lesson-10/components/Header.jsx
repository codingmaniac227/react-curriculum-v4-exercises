import { NavLink } from 'react-router-dom';

export default function Header({ user }) {
  // Active link styling helper
  const navLinkStyles = ({ isActive }) => ({
    fontWeight: isActive ? 700 : 400,
    textDecoration: isActive ? 'underline' : 'none',
    padding: '2px 6px',
    borderRadius: 6,
    backgroundColor: isActive ? '#eee' : 'transparent',
  });

  return (
    <header style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
      <h1 style={{ margin: 0 }}>Lesson 10 Routing Demo</h1>

      <nav style={{ display: 'flex', gap: 12, marginTop: 8 }}>
        <a
          href="https://developer.mozilla.org/en-US/docs/Web/API/History_API"
          target="_blank"
          rel="noreferrer"
        >
          History API (MDN)
        </a>
        <NavLink to="/lessons/lesson-10" end style={navLinkStyles}>
          Home
        </NavLink>
        <NavLink to="/lessons/lesson-10/checkout" style={navLinkStyles}>
          Checkout
        </NavLink>
        {user.isLoggedIn && (
          <NavLink to="/lessons/lesson-10/account" style={navLinkStyles}>
            Account
          </NavLink>
        )}
      </nav>

      <div style={{ marginTop: 8 }}>
        {user.isLoggedIn ? (
          <span>
            Logged in as <strong>{user.firstName}</strong>
          </span>
        ) : (
          <span>Not logged in</span>
        )}
      </div>
    </header>
  );
}
