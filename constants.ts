import { Room } from './types';

export const HOTEL_INFO = {
  name: "Harmony Hotel",
  localName: "ሃርመኒ ሆቴል",
  address: "104 Namibia St, Addis Ababa, Ethiopia",
  neighborhood: "Bole",
  phone: "011 618 3100",
  email: "info@harmonyhotelethiopia.com",
  rating: 3.9,
  reviews: 779,
  description: "Located in the bustling, well-to-do area of Bole, Harmony Hotel offers a perfect blend of Ethiopian hospitality and modern luxury. Just minutes from Bole International Airport and Medhane Alem Cathedral.",
  checkIn: "2:00 PM",
  checkOut: "12:00 PM"
};

export const ROOMS: Room[] = [
  {
    id: 'queen',
    title: "Queen Room",
    description: "Experience comfort in our spacious Queen rooms, designed for relaxation after a busy day in the city.",
    price: "ETB 7,163",
    features: ["Queen Size Bed", "City View", "Free Wi-Fi", "Work Desk"],
    images: [
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/39178721.jpg?k=c5e4387daba8a77f83e459c045ced6f669620c3c8c9f6928f4af99c524a770ed&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/39178714.jpg?k=8cae809de9147163f83231b2a37dab11276f9e735f99f1b770ae475b348213c4&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/39178693.jpg?k=373d0cf75e7a457b932e5bd2a136b4dadcf23c62393e4066d12146c8252bc50d&o="
    ]
  },
  {
    id: 'standard-twin',
    title: "Standard Twin Room",
    description: "Perfect for friends or colleagues, featuring two comfortable beds and all modern amenities.",
    price: "ETB 8,372",
    features: ["Two Single Beds", "En-suite Bathroom", "Flat-screen TV", "Mini Bar"],
    images: [
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/239909626.jpg?k=7c971416caf3d5b3fdc5edc161f0ea6baf915e42aace7c825c9bfab3124ff4fc&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/39178701.jpg?k=d287b55f7b2dbb675d022b589c9f1eb7602e73391bea607c7b414552ae2ba2b8&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/39178697.jpg?k=8b90e78d8afe1754137e9b3aef74ef5d177212b962a6dabade2e23f0e16f207a&o="
    ]
  },
  {
    id: 'king',
    title: "King Room",
    description: "Indulge in extra space and luxury with our King rooms, offering premium furnishings.",
    price: "ETB 9,500",
    features: ["King Size Bed", "Seating Area", "Luxury Toiletries", "Room Service"],
    images: [
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/239909681.jpg?k=32c48f4e8b3adcc52c7c549467a336705f04aefcdb3a6320ea85b86a2140ffc6&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/39178692.jpg?k=a3fb51ce2b7a6bbf3289c5fc43f144463ca595eecccf906141aac47f1aaf776f&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/271107098.jpg?k=c65debafdf5e70665d0c2c659a0d8ecb2b9f6632a8366d8d86e6e368764a6708&o="
    ]
  },
  {
    id: 'king-superior',
    title: "King Superior Room",
    description: "Our finest offering for the discerning traveler, featuring superior views and enhanced amenities.",
    price: "ETB 12,675",
    features: ["Superior King Bed", "Panoramic View", "Executive Lounge Access", "Welcome Fruit Basket"],
    images: [
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/39178702.jpg?k=03de46d46a559f372dba1fae790caded0eedd4777237bf8a2a2b13f3f2c79754&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/39178703.jpg?k=66a13e7748b2b39202fca2654660a26525b4ab02cebc0863c04d5f280d816b35&o="
    ]
  },
  {
    id: 'suite',
    title: "Executive Two Room Suite",
    description: "A spacious suite with separate living and sleeping areas, perfect for families or business meetings.",
    price: "ETB 15,200",
    features: ["Separate Living Room", "Two Bathrooms", "Dining Area", "Premium Decor"],
    images: [
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/138023421.jpg?k=7d89b9f89165d5c59196609879f2535c6cf16a2f847e48a4571c479ce0893baf&o=",
      "https://cf.bstatic.com/xdata/images/hotel/max1024x768/210187011.jpg?k=aec0ff80f982b673e55c3b356e9040af750818a17c9bddb3c18d0f9062a767eb&o="
    ]
  }
];

export const MAIN_IMAGE = "https://cf.bstatic.com/xdata/images/hotel/max1024x768/360773656.jpg?k=af6be94de338bec9e36e89bba184b55e3b9a4005c08f9d0d048d543f1608cb79&o=";
