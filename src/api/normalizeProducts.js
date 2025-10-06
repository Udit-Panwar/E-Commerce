export const normalizeProducts = (products) => {
    return products.map(product => ({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      description: product.description,
      category: product.category,
      rating: product.rating?.rate || 4
    }));
  };
  
