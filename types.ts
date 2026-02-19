
export interface Package {
  id: string;
  title: string;
  duration: string;
  rating: number;
  description: string;
  price: number;
  image: string;
  location: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
  image: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  links?: { title: string; uri: string }[];
}
