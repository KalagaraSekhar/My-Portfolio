import Button from '../components/Button.jsx';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center px-5 sm:px-8">
      <h1 className="text-5xl font-semibold">This page does not exist</h1>
      <p className="mt-4 mb-8 text-lg text-muted">The address may have changed. Everything is linked from the home page.</p>
      <Button to="/">Go to the home page</Button>
    </div>
  );
}
