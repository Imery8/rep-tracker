const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Required for static export with dynamic routes
export async function generateStaticParams() {
  return daysOfWeek.map((day) => ({
    day: day.toLowerCase(),
  }));
}

export default function SessionLayout({ children }) {
  return children;
} 