import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full fixed top-0 left-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Title */}
        <h1 className="text-2xl font-bold text-gray-800">
          <Link href="/" className="hover:text-blue-600 transition">
            Väestötilastot
          </Link>
        </h1>

        {/* Navigation */}
        <nav>
          <ul className="flex space-x-6">
            <li>
              <Link
                href="/population-change"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Taulukko 1
              </Link>
            </li>
            <li>
              <Link
                href="/age-structure"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Taulukko 2
              </Link>
            </li>
            <li>
              <Link
                href="/language-structure"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Taulukko 3
              </Link>
            </li>
            <li>
              <Link
                href="/religion-structure"
                className="text-gray-700 hover:text-blue-600 transition"
              >
                Taulukko 4
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
