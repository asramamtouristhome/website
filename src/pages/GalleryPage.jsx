import PageHeader from '../components/PageHeader';
import GallerySection from '../components/GallerySection';
import EnquiryCtaBanner from '../components/EnquiryCtaBanner';
import aerialHeaderImg from '../assets/images/exterior-aerial-cottages.jpg';

export default function GalleryPage({ onBookNow, onNavigate }) {
  return (
    <>
      <PageHeader
        eyebrow="Property Photographs"
        title="Asramam Tourist Home Photo Gallery"
        subtitle="Explore genuine photographs of our main building, swimming pool, premium rooms, private pool villa, dormitories, and guest facilities in Vazhavara, Idukki."
        backgroundImage={aerialHeaderImg}
        breadcrumbLabel="Gallery"
        onNavigate={onNavigate}
      />
      <GallerySection />
      <EnquiryCtaBanner onBookNow={onBookNow} />
    </>
  );
}
