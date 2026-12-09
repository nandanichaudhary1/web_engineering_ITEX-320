
import { useLoaderData, useParams, Link } from 'react-router-dom';
import NotFound from './NotFound.jsx';

export default function UserDetail() {
  const user = useLoaderData();
  const { id } = useParams();

  if (!user) {
    return <NotFound />;
  }

  return (
    <section>
      <h1>User Details</h1>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
      <p>User ID: {id}</p>
      <Link to="/users">Back to Users</Link>
    </section>
  );
}
