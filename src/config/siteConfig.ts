export const siteConfig = {
  pages: {
    home: {
      visible: true,
      active: true,
    },
    about: {
      visible: true,
      active: true,
    },
    reviews: {
      visible: true,
      active: true, // Shows on navbar as "Coming soon", but route is locked
    },
    partners: {
      visible: true,
      active: true,
    },
    collectors: {
      visible: true,
      active: true,
    },
    contact: {
      visible: false, // Completely hidden from navbar, route locked
      active: false,
    },
  },
};