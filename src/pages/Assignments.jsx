import { useEffect, useState } from "react";
import Pagination from "../components/ui/pagination";

export default function Assignments({ role, userId }) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [completionFilters, setCompletionFilters] = useState({
    completed: true,
    incomplete: true,
  });
  const [quotes, setQuotes] = useState([]);
  const [quotesLoading, setQuotesLoading] = useState(true);
  const [quotesError, setQuotesError] = useState("");
  const [quoteTotal, setQuoteTotal] = useState(0);
  const [showAllQuestions, setShowAllQuestions] = useState(false);
  const [questionPage, setQuestionPage] = useState(1);
  const questionsPerPage = 3;
  const questionPageCount = Math.ceil(quoteTotal / questionsPerPage);
  const visibleQuestions = quotes;
  const filteredTodos = todos.filter((todo) =>
    todo.completed ? completionFilters.completed : completionFilters.incomplete,
  );

  useEffect(() => {
    let active = true;

    const fetchTodos = async () => {
      try {
        const url =
          role === "user"
            ? `https://dummyjson.com/todos?userId=${encodeURIComponent(userId)}`
            : "https://dummyjson.com/todos";
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch assignments.");
        }
        if (!Array.isArray(data.todos)) {
          throw new Error("The assignments response was invalid.");
        }

        if (active) {
          const mappedTodos = data.todos.map((todo) => ({
            ...todo,
            userId: 16 + ((((todo.userId - 1) % 15) + 15) % 15),
          }));
          setTodos(
            role === "user"
              ? mappedTodos.filter((todo) => todo.userId === userId)
              : mappedTodos,
          );
        }
      } catch (requestError) {
        if (active) setError(requestError.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchTodos();
    return () => {
      active = false;
    };
  }, [role, userId]);

  useEffect(() => {
    let active = true;

    const fetchQuotes = async () => {
      setQuotesLoading(true);
      setQuotesError("");

      try {
        const skip = (questionPage - 1) * questionsPerPage;
        const response = await fetch(
          `https://dummyjson.com/quotes?limit=${questionsPerPage}&skip=${skip}`,
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch quiz questions.");
        }
        if (!Array.isArray(data.quotes) || typeof data.total !== "number") {
          throw new Error("The quiz questions response was invalid.");
        }

        if (active) {
          setQuotes(data.quotes);
          setQuoteTotal(data.total);
        }
      } catch (requestError) {
        if (active) setQuotesError(requestError.message);
      } finally {
        if (active) setQuotesLoading(false);
      }
    };

    fetchQuotes();
    return () => {
      active = false;
    };
  }, [questionPage, questionsPerPage]);

  return (
    <main className="mx-auto max-w-4xl px-4 pb-12">
      <h1 className="mb-6 text-3xl font-bold">Assignments</h1>
      {loading ? (
        <p>Loading assignments...</p>
      ) : error ? (
        <p role="alert" className="text-rose-700">
          Error: {error}
        </p>
      ) : todos.length === 0 ? (
        <p>No assignments found.</p>
      ) : (
        <div>
          <div className="mb-4 flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={completionFilters.completed}
                onChange={(event) =>
                  setCompletionFilters((filters) => ({
                    ...filters,
                    completed: event.target.checked,
                  }))
                }
                className="accent-indigo-700"
              />
              Completed
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={completionFilters.incomplete}
                onChange={(event) =>
                  setCompletionFilters((filters) => ({
                    ...filters,
                    incomplete: event.target.checked,
                  }))
                }
                className="accent-indigo-700"
              />
              Incomplete
            </label>
          </div>
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="w-full border-collapse text-left">
              <thead className="bg-slate-50">
                <tr className="border-b-2 border-slate-200">
                  <th scope="col" className="p-3 sm:p-4">
                    Todo
                  </th>
                  <th scope="col" className="p-3 sm:p-4">
                    User ID
                  </th>
                  <th scope="col" className="p-3 sm:p-4">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredTodos.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="p-4 text-slate-600">
                      No assignments match the selected filters.
                    </td>
                  </tr>
                ) : (
                  filteredTodos.map((todo) => (
                    <tr key={todo.id} className="border-b border-slate-100">
                      <td className="p-3 sm:p-4">{todo.todo}</td>
                      <td className="p-3 sm:p-4">{todo.userId}</td>
                      <td className="p-3 sm:p-4">
                        <span
                          className={
                            todo.completed
                              ? "rounded-full bg-emerald-100 px-2.5 py-1 text-sm text-emerald-800"
                              : "rounded-full bg-amber-100 px-2.5 py-1 text-sm text-amber-800"
                          }
                        >
                          {todo.completed ? "Completed" : "Incomplete"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <section className="mt-12" aria-labelledby="quote-question-bank">
        <h2 id="quote-question-bank" className="mb-2 text-2xl font-bold">
          Quote Quiz Question Bank
        </h2>
        <p className="mb-5 text-slate-600">
          Read each quote and reveal the author to check your answer.
        </p>
        {quotesLoading ? (
          <p>Loading quiz questions...</p>
        ) : quotesError ? (
          <p role="alert" className="text-rose-700">
            Error: {quotesError}
          </p>
        ) : quotes.length === 0 ? (
          <p>No quiz questions found.</p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              {visibleQuestions.map((quote, index) => (
                <article
                  key={quote.id}
                  className="rounded-lg border border-slate-200 bg-white p-4"
                >
                  <p className="mb-2 text-sm font-medium text-indigo-700">
                    Question {(questionPage - 1) * questionsPerPage + index + 1}
                    : Who said this?
                  </p>
                  <blockquote className="mb-4 text-slate-800">
                    "{quote.quote}"
                  </blockquote>
                  <details>
                    <summary className="cursor-pointer font-medium text-indigo-700">
                      Reveal answer
                    </summary>
                    <p className="mt-2 text-sm text-slate-600">
                      {quote.author}
                    </p>
                  </details>
                </article>
              ))}
            </div>
            <Pagination
              page={questionPage}
              pageCount={questionPageCount}
              onPageChange={setQuestionPage}
              isExpanded={showAllQuestions}
              onExpandedChange={setShowAllQuestions}
              viewAllLabel="View All Questions"
              className="mt-5"
            />
          </>
        )}
      </section>
    </main>
  );
}
