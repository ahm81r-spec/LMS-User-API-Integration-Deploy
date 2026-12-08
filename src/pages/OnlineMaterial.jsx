import { Link } from "react-router-dom";

const materialTypes = [
  {
    title: "Video lessons",
    description:
      "Follow guided explanations and demonstrations at your own pace.",
  },
  {
    title: "Articles and references",
    description:
      "Review written lessons and reference material whenever you need it.",
  },
  {
    title: "Interactive content",
    description:
      "Reinforce what you learn with activities and practical examples.",
  },
];

export default function OnlineMaterial() {
  return (
    <main className="mx-auto w-full max-w-[65em] px-4">
      <article className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="mb-4 text-3xl font-bold">Online Learning Materials</h1>
        <p className="mb-6 leading-7 text-slate-700">
          Find resources to help you understand course topics, review key
          concepts, and practice new skills.
        </p>
        <ul className="mb-6 grid gap-4 sm:grid-cols-3">
          {materialTypes.map((material) => (
            <li
              key={material.title}
              className="rounded-lg border border-slate-200 p-4"
            >
              <h2 className="mb-2 font-semibold">{material.title}</h2>
              <p className="text-sm leading-6 text-slate-600">
                {material.description}
              </p>
            </li>
          ))}
        </ul>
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
