export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold text-primary">About Master Paints</h1>
      <p>
        Master Paints has been Pakistan’s trusted paint brand for over decades, offering innovative
        and durable solutions for homes, offices, and industries. Our mission is to bring color and
        life to every wall with world-class quality.
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl card-shadow">
          <h3 className="font-semibold text-primary">Our Mission</h3>
          <p className="text-sm text-gray-600 mt-2">
            To deliver durable and beautiful paints that protect and enhance every surface.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl card-shadow">
          <h3 className="font-semibold text-primary">Our Vision</h3>
          <p className="text-sm text-gray-600 mt-2">
            To be the most innovative and reliable paint manufacturer in Pakistan.
          </p>
        </div>
      </div>
    </div>
  );
}
