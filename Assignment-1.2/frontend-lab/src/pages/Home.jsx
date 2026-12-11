import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card.jsx';
import { Button } from '../components/ui/Button.jsx';

export default function Home() {
  return (
    <section className="space-y-10">
      <div className="flex flex-col items-start justify-between gap-6 rounded-card bg-surface p-6 md:flex-row md:items-center md:p-10">
        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-fg md:text-4xl">
            Welcome to Frontend Lab
          </h1>
          <p className="text-muted">
            Explore our React application.
          </p>
        </div>

        <Button>
          <Link to="/users">View Users</Link>
        </Button>
      </div>

      <img
        src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=75&fm=webp"
        srcSet="
          https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=480&q=75&fm=webp 480w,
          https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=75&fm=webp 800w,
          https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=75&fm=webp 1200w
        "
        sizes="(min-width: 64rem) 1024px, 100vw"
        width="1200"
        height="800"
        fetchPriority="high"
        alt="Developer workspace with laptop"
        className="w-full rounded-card"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <h2 className="font-semibold text-fg">React</h2>
          <p className="mt-2 text-sm text-muted">
            Build interactive user interfaces.
          </p>
        </Card>

        <Card>
          <h2 className="font-semibold text-fg">Tailwind CSS</h2>
          <p className="mt-2 text-sm text-muted">
            Style the application using utility classes.
          </p>
        </Card>

        <Card>
          <h2 className="font-semibold text-fg">Responsive Design</h2>
          <p className="mt-2 text-sm text-muted">
            Create layouts for mobile and desktop screens.
          </p>
        </Card>
      </div>
    </section>
  );
}
