import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md text-center">
        <h1 className="text-xl font-semibold text-gray-900 mb-2">
          SESI Internal Portal
        </h1>
        <p className="text-gray-500 text-sm mb-8">
          Choose an option
        </p>
        <div className="flex flex-col gap-4">
          <Link
            href="/submit"
            className="block w-full py-4 px-6 bg-[var(--solar-yellow)] text-gray-900 font-medium rounded-lg hover:bg-[var(--solar-dark)] hover:text-white transition-colors"
          >
            Give Feedback
          </Link>
          <Link
            href="/feedbacks"
            className="block w-full py-4 px-6 border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            View Feedback
          </Link>
        </div>
      </div>
    </main>
  );
}
