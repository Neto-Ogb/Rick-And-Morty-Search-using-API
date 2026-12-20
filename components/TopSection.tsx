
import Image from "next/image";

type Props = {
  search: string;
  setSearch: (value: string) => void;
  status: string;
  setStatus: (value: string) => void;
  gender: string;
  setGender: (value: string) => void;
};


export default function TopSection({ search, setSearch, status, setStatus, gender, setGender }: Props) {

  return (
    <section className="w-full flex flex-col items-center gap-6 py-10 px-4">

      {/* Logo */}
      <Image
        src="/Rick-and-Morty.png"
        alt="Rick and Morty"
        width={500}
        height={200}
        priority
        className="w-full max-w-[400px] h-auto object-contain"
      />

      {/* Heading */}
      <div className="text-center">
        <h1 className="text-white text-3xl font-bold">
          Character Explorer
        </h1>
        <p className="text-gray-500 mt-2">
          Find and explore characters from Rick and Morty.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="w-full max-w-3xl flex flex-col md:flex-row gap-3">

        {/* Search */}
        <input
          type="text"
          placeholder="Search a character..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="text-white flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
        />

        {/* Status Filter */}
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border rounded-lg px-4 py-3 bg-white"
        >
          <option value="All">All Status</option>
          <option value="Alive">Alive</option>
          <option value="Dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>

        {/* Gender Filter */}
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="border rounded-lg px-4 py-3 bg-white"
        >
          <option value="All">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Genderless">Genderless</option>
          <option value="unknown">Unknown</option>
        </select>

      </div>
    </section>
  );
}
