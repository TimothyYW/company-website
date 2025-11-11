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
        setError("Failed to load team.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchTeam();
  }, []);

  return (
    <section className="container mx-auto my-12 p-4">
      <h1 className="text-3xl font-bold text-center mb-8">Our Team</h1>

      {isLoading && (
        <div className="text-center py-12">
          <p className="text-lg">Loading team...</p>
        </div>
      )}

      {error && (
        <div className="text-center text-red-600 py-6">{error}</div>
      )}

      {!isLoading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((user, idx) => {
            const role = roles[idx % roles.length];
            const name = `${user.name.first} ${user.name.last}`;
            const bio = `${name} is a ${role} based in ${user.location.city}, ${user.location.country}. ${name} focuses on patient-centered care and collaboration.`;

            return (
              <article key={user.login.uuid} className="p-6 bg-white rounded-lg shadow">
                <img
                  src={user.picture.large}
                  alt={name}
                  className="mx-auto mb-4 rounded-full w-28 h-28 object-cover"
                />
                <h3 className="font-semibold text-lg text-center">{name}</h3>
                <p className="text-sm text-gray-600 text-center mb-3">{role}</p>
                <p className="text-sm text-gray-700">{bio}</p>
                <p className="mt-3 text-xs text-gray-500">Contact: {user.email}</p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default TeamPage