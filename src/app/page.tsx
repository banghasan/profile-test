import Image from "next/image";
import Social from "@/components/icons/Social";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900 px-4 sm:px-6 lg:px-8">
      <main className="w-full max-w-md space-y-8 rounded-xl bg-gray-800 p-10 shadow-lg">
        <div className="flex flex-col items-center text-center">
          <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-gray-600">
            <Image
              src="https://avatars.githubusercontent.com/u/5436959?v=4"
              alt="Foto Profil Bang Hasan"
              fill
              sizes="128px"
              className="object-cover"
              priority
            />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-white">Bang Hasan</h1>
          <p className="mt-2 text-lg text-gray-400">
            Software Engineer & Open Source Enthusiast
          </p>

          <div className="mt-6 flex justify-center space-x-5">
            <Social
              platform="github"
              url="https://github.com/banghasan"
              size={28}
            />
            <Social
              platform="telegram"
              url="https://t.me/hasanudinhs"
              size={28}
            />
            <Social
              platform="youtube"
              url="https://youtube.com/@banghasans"
              size={28}
            />
            <Social platform="website" url="https://banghasan.com" size={28} />
          </div>

          <div className="mt-8 border-t border-gray-700 pt-6 text-left">
            <h2 className="text-xl font-semibold text-white">Tentang Saya</h2>
            <p className="mt-2 text-gray-400">
              Saya adalah seorang software engineer dengan hasrat untuk
              membangun aplikasi web yang modern dan bermanfaat. Saya percaya
              pada kekuatan teknologi untuk memecahkan masalah dan selalu
              antusias untuk mempelajari hal-hal baru di dunia open source.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
