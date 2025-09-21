import { useState } from "react";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [tweets, setTweets] = useState([]);

  async function fetchData() {
    setLoading(true);
    const res = await fetch("https://<backend-url>/fetch", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: "kullanici", password: "sifre" })
    });
    const json = await res.json();
    setData(json.users);
    setTweets(json.tweets);
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-4">Günlük Beğeni Tablosu</h1>
      <button
        onClick={fetchData}
        className="bg-blue-500 text-white px-4 py-2 rounded-xl shadow"
      >
        {loading ? "Yükleniyor..." : "Listele"}
      </button>
      <div className="overflow-x-auto mt-6 w-full max-w-4xl">
        <table className="min-w-full border border-gray-300 bg-white">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 border">Kullanıcı</th>
              {tweets.map((t, i) => (
                <th key={i} className="p-2 border text-center">{t.time}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.sort((a,b)=>a.user.localeCompare(b.user)).map((row, i) => {
              const allLiked = row.likes.every((l) => l);
              return (
                <tr key={i} className={allLiked ? "bg-green-100" : "bg-red-100"}>
                  <td className="p-2 border font-medium">{row.user}</td>
                  {row.likes.map((like, j) => (
                    <td key={j} className="p-2 border text-center">
                      {like ? "✅" : "❌"}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}