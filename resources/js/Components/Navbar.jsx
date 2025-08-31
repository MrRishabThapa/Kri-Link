import React, { useState } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import WebsiteLogo from "./WebsiteLogo";
import Modal from "./Modal";
import LoginComponent from "./LoginComponent";
import RegisterComponent from "./RegisterConponent";
// import LoginComponent from './LoginComponent'
// import RegisterComponent from './RegisterComponent'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isRegisterOpen, setIsRegisterOpen] = useState(false);
    const user = usePage().props.auth.user;
    const currentPath = usePage().url; // Get current path

    // Helper function to check active route
    const isActive = (href) => {
        return href === "/"
            ? currentPath === href
            : currentPath.startsWith(href);
    };

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const openLoginModal = () => setIsLoginOpen(true);
    const openRegisterModal = () => setIsRegisterOpen(true);
    function handleLogout() {
        router.post("/logout");
    }

    return (
        <>
            <LoginComponent
                isOpen={isLoginOpen}
                onClose={() => setIsLoginOpen(false)}
                setIsOpen={setIsLoginOpen}
                setRegisterOpen={setIsRegisterOpen}
            />
            <RegisterComponent
                isOpen={isRegisterOpen}
                onClose={() => setIsRegisterOpen(false)}
                setIsOpen={setIsRegisterOpen}
                setIsLoginOpen={setIsLoginOpen}
            />
            <header className="flex shadow-md py-4 px-4 sm:px-10 bg-white font-[sans-serif] min-h-[70px] tracking-wide relative z-50">
                <div className="flex flex-wrap items-center justify-between gap-5 w-full">
                    <Link href="/" className="max-sm:hidden">
                        <WebsiteLogo />
                    </Link>
                    <Link href="/" className="hidden max-sm:block">
                        <WebsiteLogo />
                    </Link>

                    <div
                        id="collapseMenu"
                        className={`
              lg:!block 
              max-lg:fixed 
              max-lg:inset-y-0 
              max-lg:left-0 
              max-lg:w-64 
              max-lg:bg-white 
              max-lg:shadow-lg 
              max-lg:z-50 
              max-lg:transition-transform 
              max-lg:duration-300 
              ${
                  isMenuOpen
                      ? "max-lg:translate-x-0"
                      : "max-lg:-translate-x-full"
              }
            `}
                    >
                        <button
                            onClick={toggleMenu}
                            id="toggleClose"
                            className="lg:hidden fixed top-2 right-4 z-[100] rounded-full bg-white w-9 h-9 flex items-center justify-center border"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-3.5 h-3.5 fill-black"
                                viewBox="0 0 320.591 320.591"
                            >
                                <path d="M30.391 318.583a30.37 30.37 0 0 1-21.56-7.288c-11.774-11.844-11.774-30.973 0-42.817L266.643 10.665c12.246-11.459 31.462-10.822 42.921 1.424 10.362 11.074 10.966 28.095 1.414 39.875L51.647 311.295a30.366 30.366 0 0 1-21.256 7.288z" />
                                <path d="M287.9 318.583a30.37 30.37 0 0 1-21.257-8.806L8.83 51.963C-2.078 39.225-.595 20.055 12.143 9.146c11.369-9.736 28.136-9.736 39.504 0l259.331 257.813c12.243 11.462 12.876 30.679 1.414 42.922-.456.487-.927.958-1.414 1.414a30.368 30.368 0 0 1-23.078 7.288z" />
                            </svg>
                        </button>

                        <ul
                            className="
              lg:flex 
              gap-x-5 
              max-lg:space-y-3 
              max-lg:pt-10 
              max-lg:px-6 
              max-lg:h-full 
              max-lg:overflow-auto
            "
                        >
                            <li className="mb-6 hidden max-lg:block">
                                <Link href="/">
                                    <WebsiteLogo />
                                </Link>
                            </li>
                            <li className="max-lg:border-b border-gray-300 max-lg:py-3 px-3">
                                <Link
                                    href="/"
                                    className={`block font-semibold text-[15px] ${
                                        isActive("/")
                                            ? "text-[#007bff]"
                                            : "text-gray-500 hover:text-[#007bff]"
                                    }`}
                                >
                                    Home
                                </Link>
                            </li>
                            <li className="max-lg:border-b border-gray-300 max-lg:py-3 px-3">
                                <Link
                                    href="/products"
                                    className={`block font-semibold text-[15px] ${
                                        isActive("/products")
                                            ? "text-[#007bff]"
                                            : "text-gray-500 hover:text-[#007bff]"
                                    }`}
                                >
                                    Products
                                </Link>
                            </li>

                            <li className="max-lg:border-b border-gray-300 max-lg:py-3 px-3">
                                <Link
                                    href="/about"
                                    className={`block font-semibold text-[15px] ${
                                        isActive("/about")
                                            ? "text-[#007bff]"
                                            : "text-gray-500 hover:text-[#007bff]"
                                    }`}
                                >
                                    About
                                </Link>
                            </li>
                            <li className="max-lg:border-b border-gray-300 max-lg:py-3 px-3">
                                <Link
                                    href="/contact"
                                    className={`block font-semibold text-[15px] ${
                                        isActive("/contact")
                                            ? "text-[#007bff]"
                                            : "text-gray-500 hover:text-[#007bff]"
                                    }`}
                                >
                                    Contact
                                </Link>
                            </li>
                            <li className="max-lg:border-b border-gray-300 max-lg:py-3 px-3">
                                <Link
                                    href="/join-cooperative"
                                    className={`block font-semibold text-[15px] ${
                                        isActive("/join-cooperative")
                                            ? "text-[#007bff]"
                                            : "text-gray-500 hover:text-[#007bff]"
                                    }`}
                                >
                                    Join Cooperative
                                </Link>
                            </li>
                            <li className="max-lg:border-b border-gray-300 max-lg:py-3 px-3">
                                <Link
                                    href="/farmer-product"
                                    className={`block font-semibold text-[15px] ${
                                        isActive("/farmer-product")
                                            ? "text-[#007bff]"
                                            : "text-gray-500 hover:text-[#007bff]"
                                    }`}
                                >
                                    Farmer Product
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="flex max-lg:ml-auto space-x-4">
                        {user === null ? (
                            <>
                                <button
                                    onClick={openLoginModal}
                                    className="px-4 py-2 text-sm rounded-full font-bold text-gray-500 border-2 bg-transparent hover:bg-gray-50 transition-all ease-in-out duration-300"
                                >
                                    Login
                                </button>
                                <button
                                    onClick={openRegisterModal}
                                    className="px-4 py-2 text-sm rounded-full font-bold text-white border-2 border-[#007bff] bg-[#007bff] transition-all ease-in-out duration-300 hover:bg-transparent hover:text-[#007bff]"
                                >
                                    Sign up
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={handleLogout}
                                    className="px-4 py-2 text-sm rounded-full font-bold text-white border-2  bg-red-500 transition-all ease-in-out duration-300 outline-none border-none hover:bg-red-600"
                                >
                                    Logout
                                </button>
                                <Link
                                    href="/dashboard"
                                    className="flex items-center justify-center"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="currentColor"
                                        className="w-9 h-9 mr-8"
                                        viewBox="0 0 512 512"
                                    >
                                        <path
                                            d="M437.02 74.98C388.668 26.63 324.379 0 256 0S123.332 26.629 74.98 74.98C26.63 123.332 0 187.621 0 256s26.629 132.668 74.98 181.02C123.332 485.37 187.621 512 256 512s132.668-26.629 181.02-74.98C485.37 388.668 512 324.379 512 256s-26.629-132.668-74.98-181.02zM111.105 429.297c8.454-72.735 70.989-128.89 144.895-128.89 38.96 0 75.598 15.179 103.156 42.734 23.281 23.285 37.965 53.687 41.742 86.152C361.641 462.172 311.094 482 256 482s-105.637-19.824-144.895-52.703zM256 269.507c-42.871 0-77.754-34.882-77.754-77.753C178.246 148.879 213.13 114 256 114s77.754 34.879 77.754 77.754c0 42.871-34.883 77.754-77.754 77.754zm170.719 134.427a175.9 175.9 0 0 0-46.352-82.004c-18.437-18.438-40.25-32.27-64.039-40.938 28.598-19.394 47.426-52.16 47.426-89.238C363.754 132.34 315.414 84 256 84s-107.754 48.34-107.754 107.754c0 37.098 18.844 69.875 47.465 89.266-21.887 7.976-42.14 20.308-59.566 36.542-25.235 23.5-42.758 53.465-50.883 86.348C50.852 364.242 30 312.512 30 256 30 131.383 131.383 30 256 30s226 101.383 226 226c0 56.523-20.86 108.266-55.281 147.934zm0 0"
                                            data-original="#000000"
                                        />
                                    </svg>
                                </Link>
                            </>
                        )}

                        <button
                            id="toggleOpen"
                            onClick={toggleMenu}
                            className="lg:hidden"
                        >
                            <svg
                                className="w-7 h-7"
                                fill="#000"
                                viewBox="0 0 20 20"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    fillRule="evenodd"
                                    d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                                    clipRule="evenodd"
                                ></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Navbar;
