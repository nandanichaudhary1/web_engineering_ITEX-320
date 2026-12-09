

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
    <section>
      <h1>Users</h1>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="user-list">
        {filteredUsers.map((user) => (
          <div key={user.id}>
            <UserCard user={user} />
            <Link to={`/users/${user.id}`}>View Details</Link>
          </div>
        ))}
      </div>

      {filteredUsers.length === 0 && <p>No users found.</p>}
    </section>
  );
}
