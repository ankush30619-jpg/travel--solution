
import { Package, Testimonial, Feature } from './types';

export const PACKAGES: Package[] = [
  {
    id: '1',
    title: 'Maldives Paradise',
    duration: '5 Days',
    rating: 4.9,
    description: 'Crystal clear waters, overwater villas, and ultimate relaxation awaits you.',
    price: 105000,
    location: 'Maldives',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiMBVRQQ7FT2d_KqmfNTAr3IVzEQPCrvPRK6aszevpqlUaqAAdyN1XG4nl-QoIeGSzmRZEqcYlK2pfkvHHOO5rCEmpvTu1T6aFndBb4F8Afc1DwBKLV-4fpbkvUkXH92sYyeB_JNgCNGlzwYpNhEbECw-zsYOUh7FQZK0trsLPq3ePppc9MUl6_E_0-w5X70Yq06KxQSppxseMRxz3-QObsQvwoVMQdzH4usN49Qjp29rxKWDl8djg0hF4Vfq2YqAbGyH8rrX4A1s'
  },
  {
    id: '2',
    title: 'European Delight',
    duration: '10 Days',
    rating: 4.8,
    description: 'Experience the history, culture, and cuisine of France, Italy, and Switzerland.',
    price: 285000,
    location: 'Europe',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDVcofqYBT39ytHItxyRJGFSJDyTYvHyfy6qFIOXlMmh8qKR_wMfxi4llAZ-iHpbn1xzSXdqvJ6uSHs5P7AcRfn2EejeAU-X3DfJexSiBsw5OW2LdDvVM0RD5z741z0f0zxZDYznW0BQpo0S7UTTcsTCOGHxakIClADnJseoyayrQkP4dybz7WgODSUUCfYfJMcXGz59wkXt60nkn_nR7mbMJJhYLAnBqJ4NHXYIY13EDVy99hUr4h0vmPc3PJ6RBpmqD9oE2CSRI'
  },
  {
    id: '3',
    title: 'Dubai Luxury',
    duration: '4 Days',
    rating: 4.7,
    description: 'Desert safaris, futuristic architecture, and world-class shopping experiences.',
    price: 75000,
    location: 'Dubai',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVt831XBT33BOsXY2N-hFRvjArMMRDhqwzWvT3md5ZDh51-l5V9-Jx_e5LCUqrbm-zEe4nIz54elZUne4PANZbvhM4CNRUrINbxL-VuKcNO83wGojQZmhpWLUPxHYlaCV8JIk_w6sxMn3XzV3tCHSZNsIxMKRkDJmnycktyiQ87cdWHF_NcJGGRfBJ2Axgowt21kGhTFh_RGR1peTOzOHAw9Ug1f9dJ1__h3DRQKXOUZee-OJnZPNl-5wUCzrHBpWv1oudFzTkNeg'
  },
  {
    id: '4',
    title: 'Bali Escape',
    duration: '7 Days',
    rating: 4.9,
    description: 'Explore ancient temples, lush rice terraces, and vibrant culture in Indonesia.',
    price: 92000,
    location: 'Bali',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEmEYghHA-g6gUAuoiY-SolvRj41EjRte9Tl8SeRF7XXQ-vz7be94x8PrgXjALNvxJ4c47e0OzLUt4abfrDXMPwrdHKVdjqaeQOqCDpHvkuXDgac64MXtpMWfi9dGRGxl6QQDe1sfcF2OFVhkAManJt33jx97wsQMnsmX7mJIi4M8agzI5aLUPJsVXFMUjz1FYcZR8yXtBAHITpvRGZtQTGZ01mIV8yZU7NREPtFgs1OPq1QG7PRSmBYfc7myOM1_nfl60tYshb3c'
  },
  {
    id: '5',
    title: 'Magical Kashmir',
    duration: '6 Days',
    rating: 4.6,
    description: 'Houseboats on Dal Lake, snow-capped peaks, and breathtaking valleys.',
    price: 52000,
    location: 'Kashmir',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCPj9UW_vVoXRRSWBWWI2mxvckBXQ-2KYvqZH7fGko7e9VHj0-ZxN6hYEW_NAuVjxzQsqK_nqAMaSAQSb-8cZsiTWN5DzDQJ9Gm53YlMuujIY7c4QcCfWw7UWjWE-4eqmuHznsHf6yMF0nVkrmuQHzcH7UjqzTPxXKcJEV1MMAMOd250sF20rQ5TrL9sRx6cGmyLxVfjNBVnjswHEQ5X3wWs-nA1KUP-2WU2BmCwpJsy1xEXHEAhRi7Uaizyg8EoN3kvrqIpMKmyJQ'
  },
  {
    id: '6',
    title: 'Tropical Thailand',
    duration: '8 Days',
    rating: 4.8,
    description: 'Street food in Bangkok, cultural heritage in Chiang Mai, and Phuket beaches.',
    price: 68000,
    location: 'Thailand',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD4Vbt2BjCbmTPAIWDUnzKaWSP2kGSN3wNjwoAcD_Y6ULHsTYlOxLThMqBqexVf6wPIRM3eWbyWuWLbZnu9ce-uvjUj1PrS1OHYsAAZ9-5_d901i3vP7gIsPdZJIrVHZ6Vqcv1K7k0d388EBrQkczvFwT6vfYOavsUgoH7D1knAqYYyEt5SPhlh_e2YWkAnYH4iMTeadRueDer7l6IqLbGwqz8fYjp5Gl6pQnKivK6owneF1WpT8RdlImxNws45vJJX4aAnmiWULno'
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    location: 'New York, USA',
    text: 'The Maldives trip was absolutely dreamlike. Every detail was taken care of, from the airport transfer to the surprise candlelight dinner. Highly recommended!',
    rating: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAg5iogGAKpO-VzSAxt-PxEVCEGMz47Ky_QGBSqMHPHVBcThK8VVUYeU6G0ozG3mgUHc4DOztUadkw29aMc3LPORAOyWaJKEzuBuaN13mKWvrEHkLrbPaa12pPcdcW_jl8kOMhX_hOIadOVLYX5xXwL6_ZYbe9Jv6IvZhW08NNiA6eBApyS77gQoK2PlvDvLMwudwunRQr_KdysO-2xR5XGUV_odrkygtjYkrqyb6Gv8sVWfUjpHiKf0XcijwOulyBbrWKu-gMK9Fk'
  },
  {
    id: '2',
    name: 'Michael Chen',
    location: 'Toronto, Canada',
    text: 'Booking our honeymoon through Travel Solutions was the best decision. The support team was incredible when we needed to change our itinerary last minute.',
    rating: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2kJKWMxZAQeKvvup_-AXx-Ys5CJxNT_AtuYgMWdJcLQnYHmaFJ0xI5ArHrvMxUPEhdKCJa-dm0jhJIzZuN_qQXokY32lqxQ0UPAzq5D97DVn4OlhI-EFySQrtgLV7eqSSWSUwSYgNzbTarXkDV4YU8MhviROJtY3gpndZ0MKFGaiTBISqw_ADrjParPEgSsBZ7j30GbTs_oMu9D8QRaIDMjpMNTIsNeu9CLTzKhTTK6qwoO4FRuwiTWjLaJQjAy9MfoMze74XLy4'
  },
  {
    id: '3',
    name: 'Emma Wilson',
    location: 'London, UK',
    text: 'Excellent service and great value for money. The Dubai package exceeded our expectations. Will definitely be booking our next Europe trip with them.',
    rating: 5,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCuED2tU0zwY_3n2NJj1-tGR4r1taxRTYHeVuHSbYqdar6iiseww11HZ3mop4TtPgVcZcUVfKSKlDyEHSVtxuBU_s6dbMhwsINkGX3PbMdmE6mShFRh3EvJLWuyO0lmMBFE18rEzRJfAGSRVMGg-A0tq0R0CZBmSz0Jw_HqovmhVp9O4HkFntGn3_wqwgUZ-NewXmxqjY1QUB3XXe4CAENG1r6TCeD5tqJ5uk-6CkXyegcF2WLQ3PbHCNj_RVQrs9PizYCzAau8Ov8'
  },
];

export const FEATURES: Feature[] = [
  {
    icon: 'savings',
    title: 'Best Price Guaranteed',
    description: 'We offer the most competitive prices without compromising on quality or experience.'
  },
  {
    icon: 'edit_note',
    title: 'Customized Itineraries',
    description: 'Tailor-made trips to suit your personal preferences, timeline, and budget perfectly.'
  },
  {
    icon: 'hotel',
    title: 'Handpicked Hotels',
    description: 'We personally verify every accommodation to ensure maximum comfort and safety.'
  },
  {
    icon: 'support_agent',
    title: '24/7 Support',
    description: 'Our dedicated team is available round the clock to assist you during your journey.'
  }
];
