

import Link from 'next/link';
// CSS module import
import styles from './PagesDropdown.module.css';

// Icon component using CSS module for animation
function HoverAsterisk() {
  return (
    <span
      className={`text-white font-bold text-2xl absolute left-0 top-1/2 -translate-y-1/2 ${styles.asterisk}`}
      aria-hidden="true"
    >
      *
    </span>
  );
}

// Dropdown menu component
export default function DropdownMenu({ sublinks }) {
  return (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-52 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 delay-75 group-hover:delay-0 z-50"
    >
      <div className="bg-black rounded-lg shadow-2xl p-4">
        <ul className="space-y-2">
          {sublinks.map((sublink) => (
            <li key={sublink.href}>
              {/* Each link acts as a group for hover */}
              <Link
                href={sublink.href}
                className="relative group flex items-center pl-8 pr-2 py-1 text-white/70 hover:text-white transition-colors duration-200"
              >
                <HoverAsterisk />
                <span>{sublink.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
