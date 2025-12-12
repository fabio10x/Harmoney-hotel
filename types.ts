export interface RoomImage {
  url: string;
  alt: string;
}

export interface Room {
  id: string;
  title: string;
  description: string;
  price: string;
  images: string[];
  features: string[];
}

export interface Amenity {
  icon: React.ReactNode;
  label: string;
}
