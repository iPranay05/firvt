export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string;
    description: string;
}
export declare class ProductsService {
    private products;
    findAll(): Product[];
    findOne(id: string): Product | undefined;
}
