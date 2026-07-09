import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
    <div className="max-w-xl text-center">
      <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">404</p>
      <h1 className="mt-4 text-5xl font-semibold">
        This page is not available.
      </h1>
      <p className="mt-4 text-lg text-slate-300">
        The route you requested could not be found, but the main portfolio
        experience is still waiting for you.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-medium text-slate-950"
      >
        Return home
      </Link>
    </div>
  </div>
);

export default NotFound;
