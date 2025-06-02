import { Link } from "react-router-dom";

const Home = () => (
  <div>
    <nav>
      <Link to="/contact-us">Contact Us</Link> | <Link to="/about">About</Link>
    </nav>
    <h1>Home Page</h1>
    <p>This is the Home Page.</p>
  </div>
);

export default Home;
