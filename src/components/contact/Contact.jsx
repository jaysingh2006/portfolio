import SectionHeading from "./SectionHeading";
import ContactCard from "./ContactCard";
import SocialLinks from "./SocialLinks";
import ContactCTA from "./ContactCTA";
import contactData from "./contactData";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#030712] px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <SectionHeading />

        {/* Contact Cards */}

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {contactData.contacts.map((item, index) => (

            <ContactCard
              key={item.title}
              item={item}
              index={index}
            />

          ))}

        </div>

        {/* Social Profiles */}

        <SocialLinks />

        {/* Call To Action */}

        <ContactCTA />

      </div>
    </section>
  );
}