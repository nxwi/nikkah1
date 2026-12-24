export interface FamilyMember {
  name: string;
  relation: string;
  note?: string;
}

export interface ParentInfo {
  name: string;
  note?: string;
  designation?: string;
}

export interface FamilyData {
  id: string;
  badge: string;
  title: string;
  accent: "sage" | "brass";
  parents: {
    father: ParentInfo;
    mother: ParentInfo;
  };
  address: string;
  phone?: string;
  siblingsTitle: string;
  siblings: FamilyMember[];
}

export const familyData: FamilyData[] = [
  {
    id: "brides",
    badge: "Family of the Brides",
    title: "Parents of Hanna & Manna",
    accent: "sage",
    parents: {
      father: {
        name: "Mr. Moideen Kutty PK",
      },
      mother: {
        name: "Mrs. Najeema N",
      },
    },
    address: "Puttarkadavan (H), Medulad, Valiyora, Malappuram Dt",
    phone: "+91 94464 60015",
    siblingsTitle: "Siblings of Hanna & Manna",
    siblings: [
      {
        name: "Dilfa & Nabeel",
        relation: "Sister & Brother-in-law",
      },
      {
        name: "Ramza",
        relation: "Sister",
      },
    ],
  },
  {
    id: "groom-hadi",
    badge: "Family of Abdul Hadi",
    title: "Parents of Abdul Hadi",
    accent: "brass",
    parents: {
      father: {
        name: "Mr. Mohammed Basheer",
      },
      mother: {
        name: "Mrs. Sakeena",
      },
    },
    address: "Mathiliankayi (H), Vazhakkad",
    siblingsTitle: "Siblings of Hadi",
    siblings: [
      {
        name: "Basil & Minna",
        relation: "Brother & Sister-in-law",
      },
      {
        name: "Saneen",
        relation: "Younger Brother",
      },
    ],
  },
  {
    id: "groom-faseeh",
    badge: "Family of Faseeh Abdullah",
    title: "Parents of Faseeh Abdullah",
    accent: "brass",
    parents: {
      father: {
        name: "Mr. Abdul Azeez",
        note: "(Late)",
      },
      mother: {
        name: "Mrs. Naseeba Thappi",
        designation:
          "Former President, Valavannur Grama Panchayath & Chairperson of Health & Education, Malappuram Dist Panchayath",
      },
    },
    address: "Kadungathukundu, Valavannur",
    siblingsTitle: "Siblings of Faseeh",
    siblings: [
      {
        name: "Naseef , Asif & Afzal",
        relation: "Brothers",
      },
      {
        name: "Jibsiya",
        relation: "Sister",
      },
    ],
  },
];
