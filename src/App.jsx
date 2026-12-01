import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import AccommodationSection from './components/AccommodationSection';
import AccommodationModal from './components/AccommodationModal';
import FacilitiesSection from './components/FacilitiesSection';
import WhyChooseSection from './components/WhyChooseSection';
import GallerySection from './components/GallerySection';
import AttractionsSection from './components/AttractionsSection';
import EnquiryCtaBanner from './components/EnquiryCtaBanner';
import ContactSection from './components/ContactSection';
import BookingModal from './components/BookingModal';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [detailCategory, setDetailCategory] = useState(null);

  const handleOpenBooking = (categoryFormValue = '') => {
    setSelectedCategory(categoryFormValue);
    setBookingOpen(true);
  };

  return (
    <>
      <Navbar onBookNow={handleOpenBooking} />
      <main>
        <Hero onBookNow={handleOpenBooking} />
        <AboutSection onBookNow={handleOpenBooking} />
        <AccommodationSection
          onBookNow={handleOpenBooking}
          onViewDetails={(cat) => setDetailCategory(cat)}
        />
        <FacilitiesSection />
        <WhyChooseSection />
        <GallerySection />
        <AttractionsSection />
        <EnquiryCtaBanner onBookNow={handleOpenBooking} />
        <ContactSection onBookNow={handleOpenBooking} />
      </main>
      <Footer onBookNow={handleOpenBooking} />
      <MobileStickyBar onBookNow={handleOpenBooking} />

      <AccommodationModal
        category={detailCategory}
        onClose={() => setDetailCategory(null)}
        onBookNow={handleOpenBooking}
      />

      {bookingOpen && (
        <BookingModal
          key={selectedCategory || 'default'}
          initialCategory={selectedCategory}
          onClose={() => setBookingOpen(false)}
        />
      )}
    </>
  );
}
