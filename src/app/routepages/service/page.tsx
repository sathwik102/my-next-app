export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4 text-gray-800">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <section className="text-center">
          <h1 className="text-4xl font-bold text-blue-600 mb-4">Our Services</h1>
          <p className="text-lg text-gray-600">
            Explore the wide range of services we offer to help you grow and succeed.
          </p>
        </section>

        {/* Service Cards */}
        <section className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              title: "Web Development",
              description: "Custom websites and web apps using modern frameworks like React, Next.js, and Tailwind CSS.",
              icon: "🌐",
            },
            {
              title: "UI/UX Design",
              description: "Intuitive and engaging design systems to enhance user experience and engagement.",
              icon: "🎨",
            },
            {
              title: "Data Analytics",
              description: "Turn raw data into actionable insights with dashboards, reports, and predictions.",
              icon: "📊",
            },
            {
              title: "SEO & Marketing",
              description: "Boost your visibility with SEO strategies, ads, and content marketing.",
              icon: "🚀",
            },
            {
              title: "Mobile App Development",
              description: "Cross-platform apps built with performance and user experience in mind.",
              icon: "📱",
            },
            {
              title: "Cloud Integration",
              description: "Deploy, manage, and scale applications in the cloud with ease.",
              icon: "☁️",
            },
          ].map((service, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-sm text-gray-600">{service.description}</p>
            </div>
          ))}
        </section>

        {/* CTA */}
        <section className="text-center pt-10">
          <h2 className="text-2xl font-bold mb-4">Need a custom solution?</h2>
          <p className="text-gray-600 mb-6">
            Let’s discuss your ideas and bring them to life.
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition"
          >
            Contact Us
          </a>
        </section>
      </div>
    </div>
  );
}
