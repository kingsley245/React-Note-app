import type { Route } from './+types/home';
import Header from './Header';
import HeroSection from './Hero';

export function meta({}: Route.MetaArgs) {
  return [
    { title: 'Note | App' },
    { name: 'this is a note app for notes', content: 'Welcome to my note App' },
  ];
}

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-8 py-9">
      <Header />;
      <HeroSection />
    </main>
  );
}
