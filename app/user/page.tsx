import axios from "axios";

interface User {
  username: string;
  email: string;
}

async function getUser(): Promise<User | null> {
  try {
    const response = await axios.get<User>(
      "http://localhost:3000/api/v1/user/details"
    );
    await new Promise(r=>setTimeout(r,5000));
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    return null;
  }
}

export default async function User() {
  const data = await getUser();

  if (!data) {
    return <div>Failed to fetch data</div>;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-md">
        <h1 className="mb-4 text-2xl font-bold text-gray-900">
          User Page
        </h1>

        <h2 className="mb-3 text-xl font-semibold text-gray-800">
          {data.username}
        </h2>

        <p className="text-gray-600">
          {data.email}
        </p>
      </div>
    </div>
  );
}