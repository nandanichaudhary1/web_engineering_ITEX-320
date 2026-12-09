
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section>
      <h1>Welcome to Frontend Lab</h1>
      <p>Explore our React application.</p>
      <Link to="/users">View Users</Link>
    </section>
  );
}
