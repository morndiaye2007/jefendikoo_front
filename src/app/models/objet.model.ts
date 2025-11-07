export interface Objet {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  location: string;
  owner?: string;
  rating?: number;
}