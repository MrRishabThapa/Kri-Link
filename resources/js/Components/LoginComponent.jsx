import { useState } from "react";
import Modal from "./Modal";
import { useForm } from "@inertiajs/react";
import Checkbox from "./Checkbox";
import { toast } from "react-toastify";

const LoginComponent = ({ isOpen, onClose, setIsOpen, setRegisterOpen }) => {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
            onSuccess: () => {
                toast.success("Register Successful!");
                setIsOpen(false);
            }
        });
    };

    return (
        <div>
            {isOpen && (
                <Modal title="Login" onClose={() => setIsOpen(false)}>
                    <form className="flex flex-col gap-4" onSubmit={submit}>
                        <input
                            type="email"
                            placeholder="Email"
                            onChange={(e) => setData('email', e.target.value)}
                            className="px-4 py-2 border rounded-lg w-full focus:ring focus:ring-blue-200"
                        />
                        {/* <input
                            type="number"
                            placeholder="Phone Number"
                            onChange={(e) => setData('number', e.target.value)}
                            className="px-4 py-2 border rounded-lg w-full focus:ring focus:ring-blue-200"
                        /> */}
                        <input
                            type="password"
                            placeholder="Password"
                            onChange={(e) => setData('password', e.target.value)}
                            className="px-4 py-2 border rounded-lg w-full focus:ring focus:ring-blue-200"
                        />
                        <div className="mt-4 block">
                            <label className="flex items-center">
                                <Checkbox
                                    name="remember"
                                    checked={data.remember}
                                    onChange={(e) =>
                                        setData('remember', e.target.checked)
                                    }
                                />
                                <span className="ms-2 text-sm text-gray-600">
                                    Remember me
                                </span>
                            </label>
                        </div>
                        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
                        {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg w-full"
                            disabled={processing}
                        >
                            {processing ? "Logging in..." : "Login"}
                        </button>
                        <p className="text-sm text-gray-600 text-center">
                            Not signed in?
                            <button
                                type="button"
                                className="text-blue-600 hover:underline ml-1"
                                onClick={() => {
                                    setIsOpen(false);
                                    setRegisterOpen(true);
                                }}
                            >
                                Register here
                            </button>
                        </p>
                    </form>
                </Modal>
            )}
        </div>
    );
};

export default LoginComponent;
