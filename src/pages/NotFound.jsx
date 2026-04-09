import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <main
      data-theme="light"
      className="min-h-[calc(100dvh-131px)] flex items-center justify-center"
    >
      <section className="text-center">
        <img className="mb-10" src="/assets/images/404.png" alt="404 image" />
        <h1 className="text-3xl font-bold mb-5">
          Oops!!! Something Went Wrong Here
        </h1>
        <p className="mb-10">
          There may be a misspelling in the URL entered, or the page you are
          looking for may no longer exist
        </p>

        <Link to="/">
          <button className="btn btn-warning">
            GO BACK HOME <FaArrowRight />
          </button>
        </Link>
      </section>
    </main>
  );
}
