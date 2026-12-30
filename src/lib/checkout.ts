export interface AddressFields {
  fullName: string;
  phone: string;
  pincode: string;
  city: string;
  state: string;
  addressLine: string;
}

export type AddressField = keyof AddressFields;

export type AddressErrors = Partial<Record<AddressField, string>>;

export const EMPTY_ADDRESS: AddressFields = {
  fullName: "",
  phone: "",
  pincode: "",
  city: "",
  state: "",
  addressLine: "",
};

function normalizePhone(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return digits;
}

/**
 * Trim the fields, reduce phone and PIN code to digits, and return one message
 * per invalid field. An empty `errors` object means the address is valid.
 */
export function parseAddress(fields: AddressFields): {
  address: AddressFields;
  errors: AddressErrors;
} {
  const address: AddressFields = {
    fullName: fields.fullName.trim(),
    phone: normalizePhone(fields.phone),
    pincode: fields.pincode.replace(/\D/g, ""),
    city: fields.city.trim(),
    state: fields.state.trim(),
    addressLine: fields.addressLine.trim(),
  };

  const errors: AddressErrors = {};
  if (address.fullName.length < 2) errors.fullName = "Enter your full name.";
  if (!/^[6-9]\d{9}$/.test(address.phone)) errors.phone = "Enter a 10-digit mobile number.";
  if (address.addressLine.length < 8) errors.addressLine = "Enter your house number and street.";
  if (!/^[1-9]\d{5}$/.test(address.pincode)) errors.pincode = "Enter a 6-digit PIN code.";
  if (address.city.length < 2) errors.city = "Enter your city.";
  if (address.state.length < 2) errors.state = "Enter your state.";

  return { address, errors };
}

export function createOrderId(): string {
  const part = Math.random().toString(36).slice(2, 7).toUpperCase().padEnd(5, "0");
  return `BZ-${part}`;
}
