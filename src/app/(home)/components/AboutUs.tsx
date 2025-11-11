const AboutUs = () => {
  return (
    <div id="aboutus" className="container mx-auto my-20 p-4">
      <div className="grid grid-cols-2 mb-10">
        <div className="justify-center text-center">
            <h1 className="text-2xl font-bold text-center">About Us</h1>
            <p>
                We are private own hospital who are operating in Makassar,<br></br>
                we provide health care and overnight service for out patient
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-center">Our History</h2>
              <p>
                Founded in <strong>1998</strong>, Grestelina Hospital began as a small
                community clinic in Makassar. Over the years, our commitment to
                quality healthcare has helped us grow into a trusted hospital serving
                thousands of patients annually.
              </p>
            </div>
        </div>
            <div className="text-center">
              <h2 className="text-2xl font-semibold">Our Culture</h2>
              <p>
                At Grestelina Hospital, we believe healthcare is more than treatment —
                it’s compassion, teamwork, and trust.<br></br>
                We believe this is the recipe to help us stay commited to help out patient
              </p>
            </div>
    </div>
  );
}

export default AboutUs