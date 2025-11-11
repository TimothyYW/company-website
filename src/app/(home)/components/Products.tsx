const Products = () => {
  const services = [
    {
      title: "General Check-Up",
      description:
        "Comprehensive health examinations that include vital sign assessment, blood tests, and consultations with our medical professionals.",
      price: "Starting from Rp350.000",
      testimonial:
        "“The check-up was thorough and efficient. The doctors took the time to explain everything clearly!” – Sarah L.",
      image: "/check-up.jpg",
    },
    {
      title: "Emergency Care",
      description:
        "24/7 emergency department equipped with advanced life-support facilities and trained specialists ready to respond at any time.",
      price: "Covered by most major insurance providers",
      testimonial:
        "“I was treated immediately upon arrival. The staff were calm, professional, and truly lifesaving.” – Agus W.",
      image: "/emergency.jpg",
    },
    {
      title: "Maternity & Pediatric Services",
      description:
        "Comprehensive prenatal, delivery, and postnatal care for mothers and infants. Our pediatric department ensures your child’s health from birth through adolescence.",
      price: "Custom packages available upon consultation",
      testimonial:
        "“The maternity ward felt like home. I felt supported every step of the way.” – Rina M.",
      image: "/maternity.webp",
    },
  ];

  return (
    <div className="container mx-auto my-20 p-4 space-y-16">
      
      <h1 className="text-4xl font-bold text-center mb-12">
        Our Products & Services
      </h1>

      
      <section className="space-y-12">
        {services.map((service, index) => (
          <div
            key={index}
            className="grid md:grid-cols-2 gap-8 items-center border rounded-xl p-8 shadow hover:shadow-lg transition"
          >
            
            <div>
              <img
                src={service.image}
                alt={service.title}
                className="rounded-lg w-full h-[250px] object-cover"
              />
            </div>

          
            <div className="space-y-4 text-center md:text-left">
              <h2 className="text-2xl font-semibold">{service.title}</h2>
              <p>{service.description}</p>
              <p className="text-blue-600 font-semibold">{service.price}</p>
              <blockquote className="italic text-gray-600 border-l-4 border-blue-300 pl-4">
                {service.testimonial}
              </blockquote>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Products;
