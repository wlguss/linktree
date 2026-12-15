import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {image ? (
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={144}
          height={144}
          priority
          className="h-36 w-36 rounded-full object-cover ring-4 ring-white shadow-md"
        />
      ) : (
        <div
          aria-label={`${name} 프로필 사진`}
          role="img"
          className="flex h-36 w-36 items-center justify-center rounded-full bg-emerald-600 text-5xl font-bold text-white ring-4 ring-white shadow-md"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-6 text-3xl font-bold text-gray-900">{name}</h1>
      <p className="mt-3 text-base text-gray-600">{bio}</p>
    </header>
  );
}
