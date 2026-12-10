
import { Card } from './ui/Card.jsx';

export default function UserCard({ user }) {
  return (
    <Card>
      <h3 className="text-lg font-semibold text-fg">{user.name}</h3>
      <p className="text-sm text-muted">{user.email}</p>
      <p className="mt-2 text-sm text-primary">{user.role}</p>
    </Card>
  );
}
