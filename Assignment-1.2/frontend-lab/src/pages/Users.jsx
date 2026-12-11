import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useUsers, useCreateUser } from '../hooks/useUsers.js';
import UserCard from '../components/UserCard.jsx';
import { useUiStore } from '../store/ui.js';

export default function Users() {
  const {
    data: users,
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useUsers();

  const createUser = useCreateUser();

  const search = useUiStore((state) => state.search);
  const setSearch = useUiStore((state) => state.setSearch);
  const view = useUiStore((state) => state.view);
  const setView = useUiStore((state) => state.setView);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    createUser.mutate(
      { name, email },
      {
        onSuccess: () => {
          setName('');
          setEmail('');
        },
      }
    );
  }

  if (isPending) {
    return (
      <section className="min-h-[500px] space-y-6" aria-busy="true">
        <h1 className="text-3xl font-bold text-fg">Users</h1>
        <p role="status" className="text-muted">Loading users...</p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="h-32 animate-pulse rounded-card border border-line bg-surface"
            />
          ))}
        </div>
      </section>
    );
  }

  if (isError) {
    return (
      <div>
        <p role="alert">Failed to load users: {error.message}</p>
        <button onClick={() => refetch()}>Retry</button>
      </div>
    );
  }

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-fg">Users</h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-3 rounded-card border border-line bg-surface p-4"
      >
        <h2 className="text-xl font-semibold text-fg">Add User</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full rounded-card border border-line bg-surface px-4 py-3 text-fg"
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded-card border border-line bg-surface px-4 py-3 text-fg"
        />

        <button
          type="submit"
          disabled={createUser.isPending}
          className="rounded-card bg-primary px-4 py-2 font-medium text-primary-contrast disabled:opacity-50"
        >
          {createUser.isPending ? 'Adding...' : 'Add User'}
        </button>

        {createUser.isError && (
          <p role="alert" className="text-red-500">
            Failed to add user: {createUser.error.message}
          </p>
        )}
      </form>

      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-card border border-line bg-surface px-4 py-3 text-fg sm:max-w-md"
        />

        <button
          type="button"
          onClick={() => setView('grid')}
          aria-pressed={view === 'grid'}
          className="rounded-card border border-line px-4 py-2 text-fg"
        >
          Grid
        </button>

        <button
          type="button"
          onClick={() => setView('list')}
          aria-pressed={view === 'list'}
          className="rounded-card border border-line px-4 py-2 text-fg"
        >
          List
        </button>
      </div>

      {isFetching && (
        <p className="text-sm text-muted">Refreshing...</p>
      )}

      <div
        className={
          view === 'grid'
            ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'
            : 'flex flex-col gap-4'
        }
      >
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
