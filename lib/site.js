// Single source of truth for business details.
// Update the address/email placeholders with real values when available.
export const site = {
  name: "CAPS Right Price",
  tagline: "Where Exceptional Meets Affordable",
  brand: "Whirlpool Factory Second Outlet",
  city: "Raipur",
  phoneDisplay: "+91 91111 02285",
  phoneHref: "+919111102285",
  whatsapp: "919111102285",
  email: "hello@capsrightprice.com",
  address: "Main Road, Raipur, Chhattisgarh 492001",
  mapQuery: "CAPS+Right+Price+Raipur",
  hours: "Mon – Sun · 10:00 AM – 8:30 PM",
  instagram: "https://www.instagram.com/capsrightprice/",
  facebook: "https://www.facebook.com/capsrightprice",
};

// Builds a WhatsApp click-to-chat link with a pre-filled message so the
// customer (and the store) instantly know what's being enquired about.
export function waLink(message) {
  const text = message
    ? `?text=${encodeURIComponent(message)}`
    : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}

// Standard enquiry message for a given product/category.
export function enquiry(item) {
  return `Hi CAPS Right Price 👋\n\nI'd like to enquire about: ${item}.\n\nPlease share the available stock, current price and warranty details. Thank you!`;
}
