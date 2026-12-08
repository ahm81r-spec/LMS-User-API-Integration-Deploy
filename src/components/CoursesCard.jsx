import { useEffect, useState } from "react";
import { courses } from "../data/courses";
import { Card2 } from "./ui/card";
import { ImageMagnifier } from "./ui/magnifier";
import Pagination from "./ui/pagination";

export default function CoursesCard() {
  const coursesPerPage = 3;
  const [postCourses, setPostCourses] = useState([]);
  const [postsLoading, setPostsLoading] = useState(true);
  const [postsError, setPostsError] = useState("");
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [page, setPage] = useState(1);
  const [postCoursesTotal, setPostCoursesTotal] = useState(0);
  const localPageCount = Math.ceil(courses.length / coursesPerPage);
  const pageCount =
    localPageCount + Math.ceil(postCoursesTotal / coursesPerPage);
  const visibleCourses =
    page <= localPageCount
      ? courses.slice((page - 1) * coursesPerPage, page * coursesPerPage)
      : postCourses;

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    const fetchPostCourses = async () => {
      setPostsLoading(true);
      setPostsError("");
      setPostCourses([]);

      try {
        const apiPage = page <= localPageCount ? 1 : page - localPageCount;
        const skip = (apiPage - 1) * coursesPerPage;
        const response = await fetch(
          `https://dummyjson.com/posts?limit=${coursesPerPage}&skip=${skip}`,
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch more courses.");
        }
        if (!Array.isArray(data.posts) || typeof data.total !== "number") {
          throw new Error("The posts response was invalid.");
        }

        if (active) {
          setPostCoursesTotal(data.total);
          setPostCourses(
            data.posts.map((post) => ({
              id: post.id,
              img: `https://dummyjson.com/image/300x200?type=webp&text=${encodeURIComponent(post.title)}&fontSize=8`,
              alt: `${post.title} poster`,
              title: post.title,
              desc: post.body,
            })),
          );
        }
      } catch (requestError) {
        if (active && requestError.name !== "AbortError") {
          setPostsError(requestError.message);
        }
      } finally {
        if (active) setPostsLoading(false);
      }
    };

    fetchPostCourses();
    return () => {
      active = false;
      controller.abort();
    };
  }, [page, localPageCount]);

  return (
    <div className="courses flex flex-col items-stretch gap-5" id="courses">
      <h2 className="mt-2 text-2xl font-black">Featured Courses</h2>
      <div className="course-container grid grid-cols-1 sm:grid-cols-3  gap-5 overflow-hidden">
        {visibleCourses.map((course) => (
          <Card2
            key={course.id}
            img={<ImageMagnifier src={course.img} alt={course.alt} />}
            title={course.title}
            desc={course.desc}
          />
        ))}
      </div>
      {postsLoading && <p>Loading more courses...</p>}
      {postsError && (
        <p role="alert" className="text-rose-700">
          Error: {postsError}
        </p>
      )}
      <Pagination
        page={page}
        pageCount={pageCount}
        onPageChange={setPage}
        isExpanded={showAllCourses}
        onExpandedChange={setShowAllCourses}
        viewAllLabel="View All Courses"
      />
    </div>
  );
}
