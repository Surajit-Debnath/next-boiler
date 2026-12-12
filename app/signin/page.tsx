import axios from "axios";
import { redirect } from "next/navigation";

export default function Signin() {
    async function handleSignin(formData: FormData) {
        "use server";
        const username = formData.get("username");
        const password = formData.get("password");

        if (
            typeof username !== "string" ||
            typeof password !== "string" ||
            !username ||
            !password
        ) {
            throw new Error("Username and password are required");
        }

        try {
            await axios.post(
                "http://localhost:3000/api/v1/user/signin",
                {
                    username,
                    password
                }
            );
        } catch (error) {
            console.error("Sign in request failed",error);
            redirect("/signin?error=invalid");
        }

        redirect("/user");
    }

    return (
        <div className="h-screen flex justify-center items-center bg-gray-100">
            <div className="w-full max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow">

                <div className="text-center text-3xl font-extrabold text-black">
                    Sign in
                </div>

                <form action={handleSignin} className="pt-2">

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

                    <button
                        type="submit"
                        className="mt-8 w-full text-white bg-gray-800 hover:bg-gray-700 font-medium rounded-lg text-sm px-5 py-2.5"
                    >
                        Sign in
                    </button>

                </form>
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
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                placeholder={placeholder}
                required
            />
        </div>
    );
}