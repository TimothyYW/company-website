const AboutUs = () => {
  return (
    <section id="aboutus" className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center text-3xl font-bold">About Us</h2>

        <div className="grid gap-10 md:grid-cols-3">
          <div className="rounded-xl bg-white p-8 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="mb-3 text-xl font-semibold">Who We Are</h3>
            <p className="text-gray-600 leading-relaxed">
              We are a privately owned hospital operating in Makassar, providing comprehensive
              healthcare and overnight services for inpatients and outpatients alike.
            </p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="mb-3 text-xl font-semibold">Our History</h3>
            <p className="text-gray-600 leading-relaxed">
              Founded in <strong>1998</strong>, Grestelina Hospital began as a small community
              clinic in Makassar. Our commitment to quality healthcare has helped us grow into
              a trusted hospital serving thousands of patients annually.
            </p>
          </div>

          <div className="rounded-xl bg-white p-8 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="mb-3 text-xl font-semibold">Our Culture</h3>
            <p className="text-gray-600 leading-relaxed">
              At Grestelina Hospital, healthcare is more than treatment — it is compassion,
              teamwork, and trust. These values keep us committed to every patient we serve.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
