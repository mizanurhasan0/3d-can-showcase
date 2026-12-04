import { describe, expect, it } from "vitest";
import { emptyDelivery, isPhone, validateDelivery } from "@/lib/checkout";

const valid = {
  name: "Test Buyer",
  phone: "+880 1700-000000",
  email: "buyer@example.com",
  address: "12 Test Road",
  city: "Dhaka",
};

describe("checkout validation", () => {
  it("accepts complete details", () => {
    expect(validateDelivery(valid)).toEqual({});
  });

  it("flags every empty field, in form order", () => {
    expect(Object.keys(validateDelivery(emptyDelivery))).toEqual([
      "name",
      "phone",
      "email",
      "address",
      "city",
    ]);
  });

  it("does not count spaces as input", () => {
    expect(validateDelivery({ ...valid, name: "     ", city: "  " })).toHaveProperty("name");
    expect(validateDelivery({ ...valid, name: "     ", city: "  " })).toHaveProperty("city");
  });

  it("checks phone numbers", () => {
    expect(isPhone("01700000000")).toBe(true);
    expect(isPhone("(555) 123-4567")).toBe(true);
    expect(isPhone("12345")).toBe(false);
    expect(isPhone("call 01700000000")).toBe(false);
    expect(isPhone("1234567890123456")).toBe(false);
  });
});
