import { Link } from "react-router-dom";

export default function Certificate() {
  return (
    <main className="mx-auto w-full max-w-[65em] px-4">
      <article className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="mb-4 text-3xl font-bold">Course Certificates</h1>
        <p className="mb-4 leading-7 text-slate-700">
          Complete a course to earn recognition for the skills and knowledge you
          have gained. Certificate availability and requirements may vary by
          course.
        </p>
        <p className="mb-6 leading-7 text-slate-700">
          Check the requirements for your course, and contact your instructor or
          course administrator if you have questions about receiving your
          certificate.
        </p>
        <Link
          to="/#courses"
          className="inline-block text-[#125ced] hover:underline"
        >
          Explore Featured Courses
        </Link>
      </article>
    </main>
  );
}
