import PageHeader from '../components/PageHeader';
import FacilitiesSection from '../components/FacilitiesSection';
import EnquiryCtaBanner from '../components/EnquiryCtaBanner';
import poolHeaderImg from '../assets/images/facility-swimming-pool.jpg';

export default function FacilitiesPage({ onBookNow, onNavigate }) {
  return (
    <>
      <PageHeader
        eyebrow="Property Amenities"
        title="Facilities at Asramam Tourist Home"
        subtitle="Enjoy a clean swimming pool, traditional Ayurvedic spa, open restaurant pavilion, campfire evenings, fresh-up washrooms, and breakfast enquiries in Vazhavara, Idukki."
        backgroundImage={poolHeaderImg}
        breadcrumbLabel="Facilities"
        onNavigate={onNavigate}
      />
      <FacilitiesSection />
      <EnquiryCtaBanner onBookNow={onBookNow} />
    </>
  );
}
