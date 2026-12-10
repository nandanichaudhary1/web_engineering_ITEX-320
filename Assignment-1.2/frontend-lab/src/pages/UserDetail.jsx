
import { useParams, Link } from 'react-router-dom';
import { useUser } from '../hooks/useUsers.js';
import NotFound from './NotFound.jsx';

export default function UserDetail() {
  const { id } = useParams();
  const { data: user, isPending, isError, error, refetch } = useUser(id);

  if (isPending) {
    return <p role="status">Loading user...</p>;
  }

  if (isError) {
    return (
      <div>
        <p role="alert">Failed to load user: {error.message}</p>
        <button onClick={() => refetch()}>Retry</button>
      </div>
    );
  }

  if (!user || !user.id) {
    return <NotFound />;
  }

  return (
    <section className="space-y-3">
      <h1 className="text-3xl font-bold text-fg">User Details</h1>
      <h2 className="text-xl font-semibold">{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Company: {user.company?.name}</p>
      <p>User ID: {user.id}</p>
      <Link to="/users" className="text-primary hover:underline">
        Back to Users
      </Link>
    </section>
  );
}
