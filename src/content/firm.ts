export const firm = {
  name: "Sierra Apex Wealth Advisors",
  url: "https://www.sierraapexwealth.com",
  description:
    "Sierra Apex Wealth Advisors provides personalized financial planning and wealth management for high-achieving professionals in the Sierra Foothills and beyond.",
  shortDescription:
    "Sierra Apex Wealth Advisors — personalized financial planning in Rocklin, CA.",
};

export const office = {
  label: "Rocklin Office",
  street: "4465 Granite Drive",
  suite: "Suite 1016",
  city: "Rocklin",
  state: "CA",
  zip: "95677",
  country: "US",
  get addressLines() {
    return [this.street, this.suite, `${this.city}, ${this.state} ${this.zip}`];
  },
  get streetFull() {
    return `${this.street}, ${this.suite}`;
  },
  hours: [
    { label: "Mon-Fri", value: "8:00 AM - 5:00 PM" },
    { label: "Sat-Sun", value: "By Appointment" },
  ],
};

export const advisor = {
  name: "Jeff Sinclair",
  title: "Founder & Wealth Advisor",
  phone: "530-770-7710",
  phoneHref: "tel:+15307707710",
  email: "jeff@sierraapexwealth.com",
  emailHref: "mailto:jeff@sierraapexwealth.com",
  insuranceLicense: "CA Insurance Lic. #4061526",
};

export const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3110.5!2d-121.2362!3d38.8073!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x809b1f2db7e8b3a1%3A0x4e8f7e4c8b8b8b8b!2s4465+Granite+Dr%2C+Rocklin%2C+CA+95677!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus";
