export default async function UserProfile({ params }: any) {
    // Await params to access its properties in Next.js 15
    const { id } = await params;

    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 px-4">
        <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-8 text-center animate-fadeIn">
          {/* Header */}
          <h1 className="text-3xl font-bold text-gray-800 mb-2">User Profile</h1>
          <p className="text-gray-600 mb-6">
            Welcome to the profile details page.
          </p>

          {/* User ID Display */}
          <div className="bg-gray-100 border border-gray-300 rounded-lg py-4 px-6">
            <p className="text-lg font-semibold text-gray-700">
              User ID:
              <span className="ml-2 px-3 py-1 bg-orange-500 text-black rounded-md text-base font-mono">
                {id}
              </span>
            </p>
          </div>

          {/* Footer */}
          <p className="mt-6 text-sm text-gray-500">
            You can fetch more details about this user from your database or API.
          </p>
        </div>
      </div>
    );
}