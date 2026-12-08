import { Link } from "react-router-dom";

export default function TermsOfService() {
  return (
    <main className="mx-auto w-full max-w-[65em] px-4">
      <article className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="mb-2 text-3xl font-bold">Terms of Service</h1>
        <p className="mb-6 text-sm text-slate-600">
          Last updated: December 7, 2026
        </p>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">Using DibiEdu</h2>
          <p className="leading-7 text-slate-700">
            Use this platform for learning and keep your sign-in details
            private. You are responsible for activity made through your account.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">Learning materials</h2>
          <p className="leading-7 text-slate-700">
            Course materials are provided to support your studies. Do not misuse
            the platform.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">
            Courses and certificates
          </h2>
          <p className="leading-7 text-slate-700">
            Course completion and certificate availability depend on the
            requirements of each course. Check with your bootcamp instructor or
            course administrator if you have questions.
          </p>
        </section>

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
