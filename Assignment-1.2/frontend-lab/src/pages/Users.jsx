
import { Link } from 'react-router-dom';
import { users } from '../data/users.js';
import UserCard from '../components/UserCard.jsx';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

export default function Users() {
  const [search, setSearch] = useLocalStorage('userSearch', '');

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-fg">Users</h1>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-card border border-line bg-surface px-4 py-3 text-fg outline-none focus:ring-2 focus:ring-primary sm:max-w-md"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredUsers.map((user) => (
          <div key={user.id} className="space-y-3">
            <UserCard user={user} />
            <Link
              to={`/users/${user.id}`}
              className="text-primary hover:underline"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <p className="text-muted">No users found.</p>
      )}
    </section>
  );
}
