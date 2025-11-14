"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navbarItems = [
  { path: "/", title: "Home" },
  { path: "/about", title: "About" },
  { path: "/contact", title: "Contact" },
  { path: "/products", title: "Products" },
  { path: "/login", title: "Login" },
  { path: "/csr", title: "CSR" },
  { path: "/ssr", title: "SSR" },
  { path: "/ssg", title: "SSG" },
  { path: "/isr", title: "ISR" },
  { path: "/todos", title: "Todos" },
  { path: "/todos/add", title: "Add Todos" },
];

function Navbar() {
  const pathName = usePathname();
  return (
    <div className="flex justify-center items-center gap-20 p-5 bg-neutral-200">
      {navbarItems.map((link) => (
        <li key={link.title} className="list-none">
          <Link
            href={link.path}
            className={link.path === pathName ? "text-red-500" : ""}
          >
            {link.title}
          </Link>
        </li>
      ))}
    </div>
  );
}

export default Navbar;
