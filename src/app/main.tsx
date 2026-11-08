import { render } from 'preact';
import '../styles/global.css';

export function App() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Belajar CPNS Mandiri (Jalur IT)</h1>
      <p>Aplikasi fondasi aktif. Mempersiapkan materi dan mesin belajar.</p>
    </div>
  );
}

const appEl = document.getElementById('app');
if (appEl) {
  render(<App />, appEl);
}
