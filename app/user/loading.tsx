export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 gap-4">

      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600" />

      <h2 className="text-xl font-semibold text-gray-800">
        Loading...
      </h2>

      <p className="text-sm text-gray-500">
        Please wait while we fetch your data.
      </p>

    </div>
  );
}