import { toast } from "react-toastify";
import Modal from "./Modal";
import { useForm } from "@inertiajs/react";

const RegisterComponent = ({ isOpen, setIsOpen, setIsLoginOpen }) => {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        phone: "",
        password: "",
        password_confirmation: "",
    });

    // const submit = (e) => {
    //     e.preventDefault();
    //     post(route("register"), {
    //         onFinish: () => reset("password", "password_confirmation"),
    //         onSuccess:()=>{
    //             setIsOpen(false);
    //             toast.success("Register Successful!");
    //         }

    //     });
    // };

    const submit = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <div>
            {isOpen && (
                <Modal title="Register" onClose={() => setIsOpen(false)}>
                    <form onSubmit={submit} className="flex flex-col gap-4">
                        <div>
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={data.name}
                                onChange={(e) => setData("name", e.target.value)}
                                className="px-4 py-2 border rounded-lg w-full focus:ring focus:ring-blue-200"
                            />
                            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                        </div>

                        <div>
                            <input
                                type="email"
                                placeholder="Email"
                                value={data.email}
                                onChange={(e) => setData("email", e.target.value)}
                                className="px-4 py-2 border rounded-lg w-full focus:ring focus:ring-blue-200"
                            />
                            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                        </div>

                        <div>
                            <input
                                type="number"
                                placeholder="Phone Number"
                                value={data.phone}
                                onChange={(e) => setData("phone", e.target.value)}
                                className="px-4 py-2 border rounded-lg w-full focus:ring focus:ring-blue-200"
                            />
                            {errors.number && <p className="text-red-500 text-sm">{errors.phone}</p>}
                        </div>

                        <div>
                            <input
                                type="password"
                                placeholder="Password"
                                value={data.password}
                                onChange={(e) => setData("password", e.target.value)}
                                className="px-4 py-2 border rounded-lg w-full focus:ring focus:ring-blue-200"
                            />
                            {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                        </div>

                        <div>
                            <input
                                type="password"
                                placeholder="Confirm Password"
                                value={data.password_confirmation}
                                onChange={(e) => setData("password_confirmation", e.target.value)}
                                className="px-4 py-2 border rounded-lg w-full focus:ring focus:ring-blue-200"
                            />
                            {errors.password_confirmation && (
                                <p className="text-red-500 text-sm">{errors.password_confirmation}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg w-full disabled:bg-gray-400"
                        >
                            {processing ? "Registering..." : "Register"}
                        </button>
                    </form>

                    <p className="text-center text-sm mt-2">
                        Already have an account?{" "}
                        <button
                            className="text-blue-600 hover:underline"
                            onClick={() => {
                                setIsOpen(false);
                                setIsLoginOpen(true);
                            }}
                        >
                            Login
                        </button>
                    </p>
                </Modal>
            )}
        </div>
    );
};

export default RegisterComponent;
