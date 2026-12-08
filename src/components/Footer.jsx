import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mb-4 mt-24 flex flex-col gap-2.5 px-4">
      <div className="flex w-full justify-around [&_a]:text-black [&_a]:no-underline  [&_a]:hover:text-[#125ced]">
        <Link to="/privacy-policy">Privacy Policy</Link>
        <Link to="/terms-of-service">Terms of Service</Link>
        <Link to="/contact-us">Contact Us</Link>
      </div>
      <div className="mt-4 flex justify-center">
        <p>© 2026 DibiEdu. All rights reserved.</p>
      </div>
    </footer>
  );
}
