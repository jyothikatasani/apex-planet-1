const categories = [
    { id: 1, name: "Pizza", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&q=80" },
    { id: 2, name: "Burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80" },
    { id: 3, name: "Sushi", image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=300&q=80" },
    { id: 4, name: "Desserts", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&q=80" },
    { id: 5, name: "Healthy", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&q=80" },
    { id: 6, name: "Biryani", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80" }
];

const restaurants = [
    {
        id: 1,
        name: "Spice Symphony",
        image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&q=80",
        rating: 4.5,
        deliveryTime: "30-40 min",
        cuisine: "Indian, Mughlai",
        priceForTwo: "$30",
        discount: "50% OFF up to $5",
        isVeg: false,
        featured: true
    },
    {
        id: 2,
        name: "Green Leaf Cafe",
        image: "https://images.unsplash.com/photo-1493770348161-369560ae357d?w=500&q=80",
        rating: 4.8,
        deliveryTime: "20-30 min",
        cuisine: "Healthy, Salads",
        priceForTwo: "$20",
        discount: "Flat 20% OFF",
        isVeg: true,
        featured: true
    },
    {
        id: 3,
        name: "Tokyo Drifters",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80",
        rating: 4.6,
        deliveryTime: "40-50 min",
        cuisine: "Japanese, Sushi",
        priceForTwo: "$50",
        discount: "10% OFF",
        isVeg: false,
        featured: true
    },
    {
        id: 4,
        name: "The Pizza Box",
        image: "https://images.unsplash.com/photo-1590947132387-155cc02f3212?w=500&q=80",
        rating: 4.2,
        deliveryTime: "25-35 min",
        cuisine: "Italian, Fast Food",
        priceForTwo: "$25",
        discount: "Buy 1 Get 1",
        isVeg: false,
        featured: false
    },
    {
        id: 5,
        name: "Burger Haven",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80",
        rating: 4.1,
        deliveryTime: "15-25 min",
        cuisine: "American, Fast Food",
        priceForTwo: "$15",
        discount: "Free Delivery",
        isVeg: false,
        featured: false
    },
    {
        id: 6,
        name: "Sweet Tooth",
        image: "https://images.unsplash.com/photo-1559620192-032c4bc4674e?w=500&q=80",
        rating: 4.7,
        deliveryTime: "20-35 min",
        cuisine: "Desserts, Bakery",
        priceForTwo: "$20",
        discount: "20% OFF on $10",
        isVeg: true,
        featured: false
    }
];

const dishes = [
    { id: 1, name: "Margherita Pizza", price: 12.00, restaurantId: 4, image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=300&q=80", isVeg: true },
    { id: 2, name: "Chicken Biryani", price: 15.50, restaurantId: 1, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300&q=80", isVeg: false },
    { id: 3, name: "Dragon Roll", price: 18.00, restaurantId: 3, image: "https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=300&q=80", isVeg: false },
    { id: 4, name: "Quinoa Salad", price: 10.00, restaurantId: 2, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&q=80", isVeg: true },
    { id: 5, name: "Classic Cheeseburger", price: 8.50, restaurantId: 5, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&q=80", isVeg: false },
    { id: 6, name: "Chocolate Lava Cake", price: 7.00, restaurantId: 6, image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&q=80", isVeg: true }
];

const reviews = [
    { id: 1, author: "Alice Smith", rating: 5, text: "Absolutely loved the Biryani from Spice Symphony! Quick delivery.", date: "2 days ago" },
    { id: 2, author: "Bob Johnson", rating: 4, text: "Great salads from Green Leaf Cafe. Fresh and healthy.", date: "1 week ago" },
    { id: 3, author: "Charlie Brown", rating: 5, text: "The Dragon Roll is a must-try. Authentic taste.", date: "2 weeks ago" }
];
