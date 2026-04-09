export type MerchSize = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export type MerchItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  sizes: MerchSize[];
  image: any;
};

export const MERCH: MerchItem[] = [
  {
    id: "hoodie-1",
    name: "Pookah Yoga Hoodie",
    description:
      "Our signature oversized hoodie featuring the Pookah Yoga meditating goose on the back. Ultra-soft heavyweight fleece — perfect for before and after class. Limited run, so grab yours while they last.",
    price: 45,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    image: require("@/assets/images/hoodie.png"),
  },
];
