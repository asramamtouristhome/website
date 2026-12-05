import { SITE_INFO } from '../config/siteConfig';

/**
 * Returns today's date in YYYY-MM-DD format (local timezone) for date input min bounds.
 */
export function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Validates the overnight stay booking enquiry form fields.
 * Returns an object keyed by field name containing error strings.
 */
export function validateBookingForm(form) {
  const errors = {};
  const today = getTodayIsoDate();

  if (!form.name || form.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digits = (form.phone || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  if (!form.category) {
    errors.category = 'Please select an accommodation category.';
  }

  if (!form.checkIn) {
    errors.checkIn = 'Please select a check-in date.';
  } else if (form.checkIn < today) {
    errors.checkIn = 'Check-in date cannot be in the past.';
  }

  if (!form.checkOut) {
    errors.checkOut = 'Please select a check-out date.';
  } else if (form.checkIn && form.checkOut <= form.checkIn) {
    errors.checkOut = 'Check-out date must be later than check-in date.';
  }

  const guestCount = Number(form.guests);
  if (!form.guests || Number.isNaN(guestCount) || guestCount < 1) {
    errors.guests = 'Please enter at least 1 guest.';
  }

  return errors;
}

/**
 * Validates the Fresh-Up & Breakfast Package group enquiry form.
 */
export function validateGroupServiceForm(form) {
  const errors = {};
  const today = getTodayIsoDate();

  if (!form.name || form.name.trim().length < 2) {
    errors.name = 'Please enter your name or group contact name.';
  }

  const digits = (form.phone || '').replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit contact or WhatsApp number.';
  }

  if (!form.visitDate) {
    errors.visitDate = 'Please select your visit date.';
  } else if (form.visitDate < today) {
    errors.visitDate = 'Visit date cannot be in the past.';
  }

  const guestCount = Number(form.guests);
  if (!form.guests || Number.isNaN(guestCount) || guestCount < 1) {
    errors.guests = 'Please enter the number of guests.';
  } else if (guestCount > 300) {
    errors.guests = 'Maximum simultaneous capacity for this package is 300 guests.';
  }

  return errors;
}

/**
 * Formats the exact WhatsApp booking enquiry message for overnight accommodation.
 */
export function buildBookingMessage(form) {
  const notes = form.notes && form.notes.trim() ? form.notes.trim() : 'None';
  return [
    'Hello Asramam Tourist Home!',
    'I would like to enquire about a booking.',
    `Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    `Accommodation: ${form.category}`,
    `Check-in: ${form.checkIn}`,
    `Check-out: ${form.checkOut}`,
    `Guests: ${form.guests}`,
    `Additional Requirements: ${notes}`,
    'Please share availability and confirm the booking details.',
    'Thank you!',
  ].join('\n');
}

/**
 * Formats the WhatsApp enquiry message for the Fresh-Up & Breakfast Package (₹220/person).
 */
export function buildGroupServiceMessage(form) {
  const notes = form.notes && form.notes.trim() ? form.notes.trim() : 'None';
  return [
    'Hello Asramam Tourist Home!',
    'I would like to enquire about the Fresh-Up & Breakfast Package (₹220 per person).',
    `Customer Name: ${form.name.trim()}`,
    `Contact Number: ${form.phone.trim()}`,
    `Visit Date: ${form.visitDate}`,
    `Number of Guests: ${form.guests}`,
    `Additional Requirements: ${notes}`,
    'Please share availability and confirm the group booking details.',
    'Thank you!',
  ].join('\n');
}

/**
 * Builds the official wa.me URL with URL-encoded prefilled text.
 */
export function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(
    message ||
      'Hello Asramam Tourist Home! I would like to enquire about accommodation availability and booking details.'
  );
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${text}`;
}
