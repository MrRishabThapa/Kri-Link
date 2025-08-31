import { usePage } from "@inertiajs/react";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";

export default function UserDashboard({ header, children }) {
    const user = usePage().props.auth.user;
    return (
        <div className="relative font-[sans-serif] pt-[70px] h-screen">
            <Header />
            <div>
                <div className="flex items-start">
                    <Sidebar/>
                    <section className="main-content w-full overflow-auto p-6">
                        {header && (
                            <header className="bg-white shadow">
                                <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                                    {header}
                                </div>
                            </header>
                        )}

                        <main>{children}</main>
                    </section>
                </div>
            </div>
        </div>
    );
}
