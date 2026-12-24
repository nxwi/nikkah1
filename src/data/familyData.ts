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
    id: "bride",
    badge: "Family of the Bride",
    title: "Parents of Ashiqa N",
    accent: "sage",
    parents: {
      father: {
        name: "Muhammed Kutty N",
      },
      mother: {
        name: "Rukhiya Beevi T",
      },
    },
    address: "Naduvilakandy House, Kuttikattoor, Calicut",
    siblingsTitle: "",
    siblings: [],
  },
  {
    id: "groom",
    badge: "Family of the Groom",
    title: "Parents of Nihal Ahammed AT",
    accent: "brass",
    parents: {
      father: {
        name: "Muhammed Nizar AT",
      },
      mother: {
        name: "Nisara AA",
      },
    },
    address: "Noonchiyil House, Kodal Padam, Panteerankave",
    siblingsTitle: "",
    siblings: [],
  },
];
