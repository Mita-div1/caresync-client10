
"use client";

import { useEffect, useState } from "react";

export default function Earnings() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/analytics/operator`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    })
      .then((res) => (res.ok ? res.json() : null))
      .then(setData)
      .catch(() => {});
  }, []);

  if (!data) return null;

  const cards = [
    ["Total Appointments", data.total.appointments],
    ["Revenue", `৳${data.total.revenue}`],
    ["Average Rating", data.total.averageRating?.toFixed(1) ?? "No ratings yet"],
  ];

  return (
    <div className="mt-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-teal-700 p-5 text-white">
            <p className="text-sm">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      {data.monthly.map((m) => (
        <p key={m.month} className="mt-2 text-sm">
          {m.month}: {m.appointments} appointments · ৳{m.revenue}
        </p>
      ))}
    </div>
  );
}