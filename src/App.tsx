import SearchPage from './pages/SearchPage';

export default function App() {
  return (
    <div>
      <header className="shadow-md">
        <div className="mx-auto max-w-4xl p-4">
          <h1 className="text-lg font-semibold">GitHub Repo Explorer</h1>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8">
        <SearchPage />
      </main>
    </div>
  );
}
