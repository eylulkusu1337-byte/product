import { Link, Outlet } from "react-router";

export default function Layout() {
  const navItems = ["home", "about", "Product"];
  return (
    <main>
      <nav className="bg-slate-400 p-4 flex gap-6">
        <ul className="flex items-center justify-center gap-6">
          {navItems.map((item) => (
            <li key={item}>
              <Link to={`/${item}`}>{item}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <Outlet />

      <footer className="bg-slate-600 p-4 text-white text-center fixed bottom-0 w-full">
        &copy; 2022 All rights reserved.
      </footer>
    </main>
  );
}