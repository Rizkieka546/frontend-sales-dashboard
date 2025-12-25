import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-slate-900">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold text-slate-900 dark:text-slate-100">
          404
        </h1>

        <p className="mb-6 text-lg text-slate-600 dark:text-slate-400">
          Oops! Page not found
        </p>

        <Link
          href="/"
          className="text-emerald-600 underline hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
