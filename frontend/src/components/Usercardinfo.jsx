// src/components/UserInfoCard.jsx
export default function UserInfoCard({ name }) {
  return (
    <div className="bg-blue-600 text-white rounded-b-3xl py-6 px-5">
      <div className="flex justify-between items-center mb-4">
        <button className="text-white text-2xl font-bold">+</button>
        <div className="flex gap-4">
          <button>🔔</button>
          <button>⚙️</button>
        </div>
      </div>
      <h2 className="text-lg font-semibold">{name}</h2>
      <p className="text-sm opacity-90">You’re on track for January, Mori!</p>
    </div>
  );
}
