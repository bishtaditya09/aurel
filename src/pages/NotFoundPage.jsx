import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { EditorialReveal } from '../components/MotionPrimitives';

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[75vh] items-center bg-[#F4F0E8] px-6 pt-32 pb-24 md:px-12 lg:px-16">
      <div className="mx-auto w-full max-w-[1440px]">
        <EditorialReveal className="max-w-xl">
          <p className="text-[0.6875rem] tracking-[0.22em] text-[#282820]/75 uppercase">
            404 &mdash; Space Not Found
          </p>
          <h1 className="font-editorial mt-4 text-4xl font-light text-[#282820] sm:text-6xl">
            This threshold does not exist.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#282820]/75">
            The page you are looking for may have moved or is no longer available. Return to the
            studio homepage to continue exploring.
          </p>
          <Link
            to="/"
            className="group mt-9 inline-flex items-center gap-3 border border-[#282820] px-7 py-3.5 text-xs tracking-[0.18em] text-[#282820] uppercase transition-colors duration-300 hover:bg-[#282820] hover:text-[#F4F0E8]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>Return Home</span>
          </Link>
        </EditorialReveal>
      </div>
    </main>
  );
}
