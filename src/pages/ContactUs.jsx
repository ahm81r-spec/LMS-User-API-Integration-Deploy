import { Link } from "react-router-dom";

export default function ContactUs() {
  return (
    <main className="mx-auto w-full max-w-[65em] px-4">
      <article className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="mb-4 text-3xl font-bold">Contact Us</h1>
        <p className="mb-6 leading-7 text-slate-700">
          Need help with your account, a course, or a certificate? Contact your
          bootcamp instructor or course administrator for support.
        </p>

        <section className="mb-6">
          <h2 className="mb-2 text-xl font-semibold">How we can help</h2>
          <ul className="list-disc space-y-2 pl-6 leading-7 text-slate-700">
            <li>Sign-in and account access</li>
            <li>Course materials and assignments</li>
            <li>Course completion and certificates</li>
          </ul>
        </section>

        <p className="leading-7 text-slate-700">
          When asking for help, include the course name and a short description
          of the issue.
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
