import { items } from './data';
import Hero from './components/Hero';
import CardGrid from './components/CardGrid';

export default function Home() {
  return (
    <main>
      <Hero 
        title="My Creatively Active Life"
        tagline="Finding time for both physical energy and creative calm in daily life."
      />
      <CardGrid items={items} />
    </main>
  );
}
