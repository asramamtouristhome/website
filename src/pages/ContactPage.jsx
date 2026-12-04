import PageHeader from '../components/PageHeader';
import ContactSection from '../components/ContactSection';
import FaqSection from '../components/FaqSection';
import balconyHeaderImg from '../assets/images/balcony-hill-view.jpg';

export default function ContactPage({ onBookNow, onNavigate }) {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact &amp; Directions"
        subtitle="Reach Asramam Tourist Home in Vazhavara, Near Calvary Mount, Idukki via WhatsApp, phone, or email for availability and direct booking confirmation."
        backgroundImage={balconyHeaderImg}
        breadcrumbLabel="Contact"
        onNavigate={onNavigate}
      />
      <ContactSection onBookNow={onBookNow} />
      <FaqSection />
    </>
  );
}
