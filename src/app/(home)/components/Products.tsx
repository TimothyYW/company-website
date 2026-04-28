import { Stethoscope, Siren, Baby } from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    color: "bg-blue-100 text-blue-700",
    title: "General Check-Up",
    description:
      "Comprehensive health examinations including vital sign assessment, blood tests, and consultations with our medical professionals.",
    price: "Starting from Rp 350.000",
    testimonial:
      "The check-up was thorough and efficient. The doctors took the time to explain everything clearly!",
    author: "Sarah L.",
  },
  {
    icon: Siren,
    color: "bg-red-100 text-red-700",
    title: "Emergency Care",
    description:
      "24/7 emergency department equipped with advanced life-support facilities and trained specialists ready to respond at any time.",
    price: "Covered by most major insurance providers",
    testimonial:
      "I was treated immediately upon arrival. The staff were calm, professional, and truly lifesaving.",
    author: "Agus W.",
  },
  {
    icon: Baby,
    color: "bg-pink-100 text-pink-700",
    title: "Maternity & Pediatric Services",
    description:
      "Comprehensive prenatal, delivery, and postnatal care for mothers and infants, plus pediatric support from birth through adolescence.",
    price: "Custom packages available upon consultation",
    testimonial:
      "The maternity ward felt like home. I felt supported every step of the way.",
    author: "Rina M.",
  },
];

const Products = () => {
  return (
    <section id="services" className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <h2 className="mb-3 text-center text-3xl font-bold">Our Services</h2>
        <p className="mb-12 text-center text-gray-500">
          Quality care for every stage of life.
        </p>

        <div className="space-y-10">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="grid items-center gap-8 rounded-2xl border bg-white p-8 shadow-sm transition hover:shadow-md md:grid-cols-2"
              >
                <div className="flex flex-col items-center gap-5 md:flex-row md:items-start">
                  <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${service.color}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="font-semibold text-blue-600">{service.price}</p>
                  <blockquote className="border-l-4 border-blue-200 pl-4 italic text-gray-500">
                    &ldquo;{service.testimonial}&rdquo;
                    <footer className="mt-1 text-sm font-medium not-italic text-gray-400">
                      — {service.author}
                    </footer>
                  </blockquote>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
