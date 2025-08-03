export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-gray-800 px-4 py-20">
      <div className="max-w-5xl mx-auto space-y-12">
        
        {/* Page Header */}
        <section className="text-center">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">About Us</h1>
          <p className="text-lg text-gray-600">
            Learn more about who we are, our mission, and what we aim to achieve.
          </p>
        </section>

        {/* Mission Section */}
        <section className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-gray-700">
              At MyCompany, our mission is to deliver impactful digital solutions that empower businesses 
              and individuals to thrive in the digital age. We believe in innovation, simplicity, and 
              long-term value creation.
            </p>
          </div>
          <img
            src="https://source.unsplash.com/600x400/?technology,team"
            alt="Team"
            className="rounded-lg shadow-md"
          />
        </section>

        {/* Our Team */}
        <section>
          <h2 className="text-2xl font-semibold text-center mb-6">Meet the Team</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {["Alice", "Bob", "Charlie"].map((name, index) => (
              <div key={index} className="bg-gray-100 rounded-lg p-4 text-center shadow-sm">
                <img
                  src={`https://randomuser.me/api/portraits/${index % 2 === 0 ? "women" : "men"}/${index + 10}.jpg`}
                  alt={name}
                  className="w-24 h-24 mx-auto rounded-full mb-3"
                />
                <h3 className="text-lg font-medium">{name}</h3>
                <p className="text-sm text-gray-500">Frontend Developer</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
