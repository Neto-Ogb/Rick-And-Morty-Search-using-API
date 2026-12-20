
"use client";

import { useState } from "react";
import TopSection from "@/components/TopSection";
import Results from "@/components/Result";

export default function Home() {

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("All");
    const [gender, setGender] = useState("All");

    return (
        <main className="min-h-screen bg-black">

            <TopSection
                search={search}
                setSearch={setSearch}
                status={status}
                setStatus={setStatus}
                gender={gender}
                setGender={setGender}
            />

            <Results
                search={search}
                status={status}
                gender={gender}
            />

        </main>
    );
}
