import { Link } from "@inertiajs/react";

export default function SidebarLink({
    active = false,
    className = "",
    children,
    ...props
}) {
    return (
        <li>
            <Link
                href={props.href}
                className="text-gray-800 text-sm flex items-center hover:bg-gray-100 rounded-md px-4 py-2 transition-all"
            >
                {children}
            </Link>
        </li>
    );
}
