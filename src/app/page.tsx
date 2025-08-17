import ChatBox from "@/app/[components]/ChatBox";
import Header from "@/app/[components]/Header";

export const metadata = {
  title: "Väestötilastot",
  description:
    "Tämä sivusto tarjoaa väestötilastoja eri kaupungeista. ChatGPT voi vastata kysymyksiin väestön muutoksesta, ikärakenteesta, kielijakaumasta, uskonnosta ja ulkomaalaistaustaisista tiedoista vuosilta 2020, 2021, 2023 ja 2024."
};

export default function Home() {
  return (
    <main className="bg-gray-50 p-8">
      <Header />

      {/* Sivuston ohjeet */}
      <section className="my-8 max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Ohjeet</h2>
        <p className="mb-2">
          Tältä sivulta voit kysyä väestötilastoihin liittyviä kysymyksiä. Esimerkiksi:
        </p>
        <ul className="list-disc list-inside mb-2">
          <li>&quot;Mikä oli väestön muutos Helsingissä vuonna 2023?&quot;</li>
          <li>&quot;Kuinka suuri oli alle 15-vuotiaiden osuus Kiuruvedellä 2021?&quot;</li>
          <li>&quot;Montako prosenttia väestöstä kuuluu ev.lut kirkkoon Suomessa?&quot;</li>
        </ul>
        <p className="text-sm text-gray-600 mb-2">
          Tilasto kattaa seuraavat kaupungit: Helsinki, Tampere, Oulu, Jyväskylä, ja Kiuruvesi.
        </p>
        <p className="text-sm text-gray-600 mb-2">
          Saatavilla olevat tiedot koskevat vuosia: 2020, 2021, 2023 ja 2024.
        </p>
        <p className="text-sm text-gray-500">
          Lähde: <a href="https://stat.fi/tilasto/vaerak" target="_blank" className="text-blue-600 hover:underline">Tilastokeskus – Väestötilastot</a>
        </p>
      </section>

      {/* ChatGPT API */}
      <section className="my-8 max-w-3xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Kysy ChatGPT:ltä</h2>
        <ChatBox />
      </section>
    </main>
  );
}
