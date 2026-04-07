import Link from 'next/link';
import Image from 'next/image';

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <Image
                src="/not-found.png"
                alt="Not Found"
                width={300}
                height={300}
                className="mb-8"
            />
            <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
            <p className="text-lg mb-8">Sorry, the page you are looking for does not exist.</p>
            <Link href="/home" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
                Go Back Home
            </Link>
        </div>
    );
}