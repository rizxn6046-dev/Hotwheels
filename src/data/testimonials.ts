export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
  product: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Marcus Chen",
    location: "Los Angeles, CA",
    avatar: "MC",
    rating: 5,
    text: "The Twin Mill Midnight Chrome is absolutely breathtaking. The detail level is museum-quality. This isn't a toy — it's art you can hold in your hand.",
    product: "Twin Mill™ Midnight Chrome",
    date: "2 weeks ago",
  },
  {
    id: "t2",
    name: "Sarah Williams",
    location: "London, UK",
    avatar: "SW",
    rating: 5,
    text: "Ordered the Bone Shaker Gold Edition and the packaging alone was worth the price. The 24K gold accents catch light like nothing else in my collection.",
    product: "Bone Shaker™ Gold Edition",
    date: "1 month ago",
  },
  {
    id: "t3",
    name: "James Rodriguez",
    location: "Miami, FL",
    avatar: "JR",
    rating: 5,
    text: "VELOCITY transformed my collecting experience. Fast shipping, premium packaging, and each car feels like unwrapping a luxury watch. 10/10.",
    product: "Custom '67 Camaro™",
    date: "3 weeks ago",
  },
  {
    id: "t4",
    name: "Akiko Tanaka",
    location: "Tokyo, Japan",
    avatar: "AT",
    rating: 4,
    text: "The RLC Exclusive Datsun 510 arrived in perfect condition internationally. The spectraflame paint is even more stunning in person.",
    product: "RLC Exclusive Datsun 510",
    date: "1 month ago",
  },
  {
    id: "t5",
    name: "David Park",
    location: "Seoul, Korea",
    avatar: "DP",
    rating: 5,
    text: "Bought the track set for my son and honestly I play with it more than he does. The build quality is incredible and the loops are smooth.",
    product: "Track Builder Mega Loop Set",
    date: "2 months ago",
  },
  {
    id: "t6",
    name: "Elena Petrova",
    location: "Berlin, Germany",
    avatar: "EP",
    rating: 5,
    text: "The Super Treasure Hunt '55 Gasser is the crown jewel of my collection. Worth every penny. The acrylic case is gorgeous.",
    product: "Super Treasure Hunt '55 Gasser",
    date: "3 weeks ago",
  },
  {
    id: "t7",
    name: "Carlos Mendez",
    location: "Mexico City, MX",
    avatar: "CM",
    rating: 5,
    text: "Incredible attention to detail. The Porsche 911 GT3 RS has functional parts at 1:64 scale — that's engineering art.",
    product: "Porsche 911 GT3 RS",
    date: "1 week ago",
  },
  {
    id: "t8",
    name: "Alex Thompson",
    location: "Sydney, AU",
    avatar: "AT",
    rating: 4,
    text: "My kids love the Shark Attack set and the color-changing car blew their minds. Premium quality compared to regular retail.",
    product: "Shark Attack™ Track Set",
    date: "1 month ago",
  },
];
