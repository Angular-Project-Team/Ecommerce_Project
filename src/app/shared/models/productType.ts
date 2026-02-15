export type ProductType = {
      catId: string,
      id: string,
      name: string,
      image: string;
      price: number,
      description: string,
      productCode: string,
      isFavorite: boolean,
      material: string,
      category: string,
      status: 'In Stock' | 'Out of Stock' | 'Inactive' | 'Low Stock',
      stock: number
}
