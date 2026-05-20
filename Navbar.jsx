export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:justify-between md:items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold mb-4 md:mb-0">
          MyApp
        </h1>

        {/* Navigation Links */}
        <ul className="flex flex-col md:flex-row gap-4">
          <li>
            <a href="#" className="hover:text-yellow-300">
              Home
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-yellow-300">
              About
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-yellow-300">
              Services
            </a>
          </li>

          <li>
            <a href="#" className="hover:text-yellow-300">
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}