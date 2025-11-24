import { Injectable } from '@nestjs/common';

export interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    image: string;
    description: string;
}

@Injectable()
export class ProductsService {
    private products: Product[] = [
        {
            id: '1',
            name: 'Essential Oversized Polo',
            price: 1499,
            category: 'Polos',
            image: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?q=80&w=800&auto=format&fit=crop',
            description: 'Premium cotton oversized polo for the modern minimalist.',
        },
        {
            id: '2',
            name: 'Urban Cargo Pants',
            price: 2499,
            category: 'Bottoms',
            image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop',
            description: 'Functional cargo pants with multiple pockets and adjustable fit.',
        },
        {
            id: '3',
            name: 'Graphic Print Tee - Chaos',
            price: 999,
            category: 'T-shirts',
            image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop',
            description: 'Heavyweight cotton tee with high-density puff print.',
        },
        {
            id: '4',
            name: 'Monochrome Co-ord Set',
            price: 3999,
            category: 'Co-ords',
            image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop',
            description: 'Matching shirt and shorts set for effortless style.',
        },
        {
            id: '5',
            name: 'Varsity Jacket',
            price: 4999,
            category: 'Outerwear',
            image: 'https://images.unsplash.com/photo-1551028919-383718bccf3b?q=80&w=800&auto=format&fit=crop',
            description: 'Classic varsity jacket with chenille patches.',
        },
        {
            id: '6',
            name: 'Distressed Denim Jeans',
            price: 2999,
            category: 'Bottoms',
            image: 'https://images.unsplash.com/photo-1542272617-08f08630329e?q=80&w=800&auto=format&fit=crop',
            description: 'Vintage wash denim with hand-distressed details.',
        },
        {
            id: '7',
            name: 'Oversized Hoodie - Void',
            price: 2499,
            category: 'Hoodies',
            image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop',
            description: 'Ultra-soft fleece hoodie in deep black.',
        },
        {
            id: '8',
            name: 'Utility Vest',
            price: 1999,
            category: 'Outerwear',
            image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop',
            description: 'Tech-wear inspired utility vest.',
        },
    ];

    findAll(): Product[] {
        return this.products;
    }

    findOne(id: string): Product | undefined {
        return this.products.find(product => product.id === id);
    }
}
