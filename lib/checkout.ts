export type Delivery = {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
};

export type DeliveryErrors = Partial<Record<keyof Delivery, string>>;

export const emptyDelivery: Delivery = { name: "", phone: "", email: "", address: "", city: "" };

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export function isPhone(value: string) {
  const text = value.trim();
  const digits = text.replace(/\D/g, "").length;
  return /^\+?[\d\s()-]+$/.test(text) && digits >= 7 && digits <= 15;
}

export function validateDelivery({ name, phone, email, address, city }: Delivery): DeliveryErrors {
  const errors: DeliveryErrors = {};
  if (name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!isPhone(phone)) errors.phone = "Please enter a valid phone number.";
  if (!isEmail(email)) errors.email = "Please enter a valid email.";
  if (address.trim().length < 5) errors.address = "Please enter your street address.";
  if (city.trim().length < 2) errors.city = "Please enter your city.";
  return errors;
}
