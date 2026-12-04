import PageHeader from '../components/PageHeader';
import AttractionsSection from '../components/AttractionsSection';
import EnquiryCtaBanner from '../components/EnquiryCtaBanner';
import lakeHeaderImg from '../assets/images/attraction-lake-viewpoint.jpg';

export default function AttractionsPage({ onBookNow, onNavigate }) {
  return (
    <>
      <PageHeader
        eyebrow="Idukki Sightseeing"
        title="Nearby Attractions Around Vazhavara"
        subtitle="Stay near Idukki Dam and Calvary Mount—plus enjoy complimentary entry to Asramam Lake View Point exclusively for staying guests."
        backgroundImage={lakeHeaderImg}
        breadcrumbLabel="Attractions"
        onNavigate={onNavigate}
      />
      <AttractionsSection />
      <EnquiryCtaBanner onBookNow={onBookNow} />
    </>
  );
}
