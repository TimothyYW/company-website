"use client";

import { useEffect, useState } from "react";

type RemoteUser = {
  login: { uuid: string };
  name: { first: string; last: string };
  email: string;
  location: { city: string; country: string };
  picture: { large: string; medium: string };
};

const roles = [
  "Chief Medical Officer",
  "General Surgeon",
  "Head Nurse",
  "Physician",
  "Pharmacist",
  "Therapist",
  "Radiologist",
  "Lab Technician",
  "Administrative Manager",
  "Nurse Practitioner",
  "Clinical Coordinator",
  "Resident Doctor",
];

const TeamPage = () => {
  const [team, setTeam] = useState<RemoteUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await fetch("https://randomuser.me/api/?results=9&nat=us,gb,au");
        if (!res.ok) throw new Error("Network response was not ok");
        const json = await res.json();
        setTeam(json.results as RemoteUser[]);
      } catch (err) {
        console.error(err);
        setError("Failed to load team members.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTeam();
  }, []);

  return (
    <section id="team" className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="mb-3 text-center text-3xl font-bold">Our Team</h2>
        <p className="mb-12 text-center text-gray-500">
          Meet the dedicated professionals behind Grestelina Hospital.
        </p>

        {isLoading && (
          <div className="flex justify-center py-16">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
          </div>
        )}

        {error && (
          <p className="py-8 text-center text-red-500">{error}</p>
        )}

        {!isLoading && !error && (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((user, idx) => {
              const role = roles[idx % roles.length];
              const name = `${user.name.first} ${user.name.last}`;

              return (
                <article
                  key={user.login.uuid}
                  className="group rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md"
                >
                  <img
                    src={user.picture.large}
                    alt={name}
                    className="mx-auto mb-4 h-28 w-28 rounded-full object-cover ring-4 ring-blue-100"
                  />
                  <h3 className="text-center text-lg font-semibold">{name}</h3>
                  <p className="mb-3 text-center text-sm font-medium text-blue-600">{role}</p>
                  <p className="text-center text-xs text-gray-400">
                    {user.location.city}, {user.location.country}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default TeamPage;
