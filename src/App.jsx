import { useState } from 'react';
import Navbar from './components/Navbar';
import SeoHead from './components/SeoHead';
import HomePage from './pages/HomePage';
import FacilitiesPage from './pages/FacilitiesPage';
import GalleryPage from './pages/GalleryPage';
import AttractionsPage from './pages/AttractionsPage';
import ContactPage from './pages/ContactPage';
import AccommodationModal from './components/AccommodationModal';
import BookingModal from './components/BookingModal';
import GroupServiceModal from './components/GroupServiceModal';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';
import { useRouter } from './utils/router';

export default function App() {
  const { pathname, navigate } = useRouter();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [groupModalOpen, setGroupModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [detailCategory, setDetailCategory] = useState(null);

  const handleOpenBooking = (categoryFormValue = '') => {
    setSelectedCategory(categoryFormValue);
    setBookingOpen(true);
  };

  const renderPage = () => {
    switch (pathname) {
      case '/facilities':
        return <FacilitiesPage onBookNow={handleOpenBooking} onNavigate={navigate} />;
      case '/gallery':
        return <GalleryPage onBookNow={handleOpenBooking} onNavigate={navigate} />;
      case '/attractions':
        return <AttractionsPage onBookNow={handleOpenBooking} onNavigate={navigate} />;
      case '/contact':
        return <ContactPage onBookNow={handleOpenBooking} onNavigate={navigate} />;
      case '/':
      default:
        return (
          <HomePage
            onBookNow={handleOpenBooking}
            onViewDetails={(cat) => setDetailCategory(cat)}
            onNavigate={navigate}
            onEnquireGroup={() => setGroupModalOpen(true)}
          />
        );
    }
  };

  return (
    <>
      <SeoHead pathname={pathname} />
      <Navbar pathname={pathname} onNavigate={navigate} onBookNow={handleOpenBooking} />
      <main>{renderPage()}</main>
      <Footer onNavigate={navigate} onBookNow={handleOpenBooking} />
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

      {groupModalOpen && <GroupServiceModal onClose={() => setGroupModalOpen(false)} />}
    </>
  );
}
