import "./App.css";

function App() {
  return (
    <main className="flex flex-col w-full min-h-screen justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-36">
        <h1 className="text-6xl font-bold font-heading">A Christmas Quiz!</h1>
        <button
          type="button"
          className="border border-black rounded-2xl px-6 py-4 motion-safe:animate-float"
        >
          Start
        </button>
      </div>
    </main>
  );
}

export default App;
