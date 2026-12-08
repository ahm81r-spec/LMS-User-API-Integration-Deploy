import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <main className="mx-auto w-full max-w-[65em] px-4">
      <article className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="mb-2 text-3xl font-bold">Privacy Policy</h1>
        <p className="mb-6 text-sm text-slate-600">
          Last updated: December 7, 2026
        </p>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">Information we store</h2>
          <p className="leading-7 text-slate-700">
            When you sign in, your account name, role, user ID, and access token
            are stored in your browser&apos;s local storage so the app can keep
            you signed in.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">How to remove it</h2>
          <p className="leading-7 text-slate-700">
            You can sign out to remove the saved session from this app. Clearing
            this site&apos;s browser storage also removes the locally saved
            information.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">External services</h2>
          <p className="leading-7 text-slate-700">
            The app may request course-related content from external services.
            Those services handle requests according to their own privacy
            policies.
          </p>
        </section>

        <p className="leading-7 text-slate-700">
          For questions about privacy or your account, contact your bootcamp
          instructor or course administrator.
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
