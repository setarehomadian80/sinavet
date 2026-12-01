"use client";

import { useNavigation } from "../hooks/useNavigation";

export default function Navigation() {
  const { data, isLoading, error } = useNavigation();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Failed to load navigation</p>;
  }

  return (
    <nav>
      {data?.map((item) => (
        <div key={item.id}>
          {item.title}
        </div>
      ))}
    </nav>
  );
}