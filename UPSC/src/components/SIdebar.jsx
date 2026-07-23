import { Link } from "react-router-dom";

function Sidebar() {
  return (

    <div className="sidebar">

      <h3>Quick Links</h3>

      <ul>

        <li><Link to="/constitution">Constitution</Link></li>

        <li><Link to="/articles">Articles</Link></li>

        <li><Link to="/wars">Wars</Link></li>

        <li><Link to="/timeline">Timeline</Link></li>

        <li><Link to="/history">History</Link></li>

        <li><Link to="/geography">Geography</Link></li>

        <li><Link to="/economy">Economy</Link></li>

        <li><Link to="/environment">Environment</Link></li>

      </ul>

    </div>

  );
}

export default Sidebar;