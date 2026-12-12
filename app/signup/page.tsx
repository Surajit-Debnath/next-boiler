import axios from "axios";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function Signup({
    searchParams
}: {
    searchParams: Promise<{ error?: string }>
}) {
    const { error } = await searchParams;

    async function handleSignup(formData: FormData) {
        "use server";

        const username = formData.get("username");
        const password = formData.get("password");

        if (
            typeof username !== "string" ||
            typeof password !== "string" ||
            !username.trim() ||
            !password
        ) {
            redirect("/signup?error=invalid");
        }

        try {
            await axios.post(
                "http://localhost:3000/api/v1/user/signup",
                {
                    username,
                    password
                }
            );
        } catch (error) {
            console.error("Signup request failed",error);
            redirect("/signup?error=failed");
        }

        redirect("/signin");
    }

    return (
        <div className="min-h-screen flex justify-center items-center bg-gray-100">
            <div className="w-full max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow">

                <div className="text-center text-3xl font-extrabold text-black">
                    Sign up
                </div>

                <p className="text-center text-sm text-gray-500 mt-2">
                    Create your Todo Application account
                </p>

                <form action={handleSignup} className="pt-2">

                    <LabelledInput
                        label="Username"
                        name="username"
                        placeholder="example@gmail.com"
                    />

                    <LabelledInput
                        label="Password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                    />

                    {error && (
                        <p className="mt-4 text-sm text-red-500">
                            {error === "invalid"
                                ? "Please enter valid credentials."
                                : "Registration failed. Please try again."}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="mt-8 w-full text-white bg-gray-800 hover:bg-gray-700 font-medium rounded-lg text-sm px-5 py-2.5 transition-colors"
                    >
                        Sign up
                    </button>

                </form>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Already have an account?{" "}
                    <Link
                        href="/signin"
                        className="text-blue-600 font-semibold hover:underline"
                    >
                        Sign in
                    </Link>
                </p>

            </div>
        </div>
    );
}

interface LabelledInputType {
    label: string;
    name: string;
    placeholder: string;
    type?: string;
}

function LabelledInput({
    label,
    name,
    placeholder,
    type = "text"
}: LabelledInputType) {
    return (
        <div>
            <label
                htmlFor={name}
                className="block mb-2 text-sm text-black font-semibold pt-4"
            >
                {label}
            </label>

            <input
                type={type}
                id={name}
                name={name}
                placeholder={placeholder}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                autoComplete={
                    type === "password" ? "new-password" : "username"
                }
                required
            />
        </div>
    );
}