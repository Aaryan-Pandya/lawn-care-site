export interface ServicedProperty {
  id: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  lat: number;
  lng: number;
  beforeImage: string;
  afterImage: string;
  serviceDate: string;
  description: string;
}

const properties: ServicedProperty[] = [
  {
    id: "10429-wynbrooke-lane",
    address: "10429 Wynbrooke Ln",
    city: "Collierville",
    state: "TN",
    zip: "38017",
    lat: 35.042,
    lng: -89.694,
    beforeImage: "/images/properties/10429-wynbrooke-lane/before.jpg",
    afterImage: "/images/properties/10429-wynbrooke-lane/after.jpg",
    serviceDate: "Coming soon",
    description:
      "Full lawn mowing and yard cleanup. Front and backyard serviced.",
  },
];

export default properties;
