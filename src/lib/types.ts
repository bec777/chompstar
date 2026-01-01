export interface Business {
  id: string;
  name: string;
  category: string;
  address: string;
  imageUrl: string;
  imageHint: string;
  services: Service[];
  location: {
    lat: number;
    lng: number;
  };
  rating?: number;
  user_ratings_total?: number;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

export interface Rating {
  id:string;
  userId: string;
  businessId: string;
  serviceId: string;
  rating: number;
  review: string;
  photos: string[];
  photoHints: string[];
  createdAt: string;
}
