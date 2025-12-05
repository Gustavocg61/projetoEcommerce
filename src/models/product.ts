export interface Product {
    id: 1,
    title: string,
    price: number,
    description: string,
    category: string,
    image: string,
    rating: Rating
}

export interface Rating {
    rate: number,
    count: number
}