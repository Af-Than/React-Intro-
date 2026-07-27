import { Link } from 'react-router-dom'
import './Header.css'
function Header(Name) {
  return (
    <div className="header">
    <nav>
      <h1>My {Name.name}</h1>
      <h2><Link to="/">Home</Link></h2>
      <h2><Link to="/food">Food</Link></h2>
      <h2><Link to="/functions">Functions</Link></h2>
      <h2><Link to="/Clock">Clock</Link></h2>
    </nav>
    </div>
  );
}
export default Header