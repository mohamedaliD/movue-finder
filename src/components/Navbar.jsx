import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <Link to="/" style={{ marginRight: '1rem' }}>Page D'Accueil</Link>
      <Link to="/watchlist">Ma Watchlist</Link>
    </nav>
  );
};

export default Navbar;