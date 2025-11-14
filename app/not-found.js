import Link from "next/link";

function NotFound() {
  return (
    <div className="flex items-center justify-center">
      <h1 className="text-5xl">
        THIS PAGE NOT FOUND GO{" "}
        <Link href="/" className="text-8xl text-red-500">
          HOME
        </Link>
      </h1>
    </div>
  );
}

export default NotFound;
