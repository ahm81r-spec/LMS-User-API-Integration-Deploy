import { Link } from "react-router-dom";

export default function About() {
  return (
    <main className="mx-auto w-full max-w-[65em] px-4">
      <article className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="mb-4 text-3xl font-bold">About DibiEdu</h1>
        <p className="mb-4 leading-7 text-slate-700">
          DibiEdu is an online learning platform designed to support learners as
          they build new skills. Find course materials, explore lessons, and
          practice what you learn with assignments.
        </p>
        <p className="leading-7 text-slate-700">
          Learn at your own pace and check each course for its completion
          requirements and certificate availability.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block text-[#125ced] hover:underline"
        >
          Back to Home
        </Link>
      </article>
    </main>
  );
}
