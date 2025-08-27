export type Output = {
    response: boolean,
    basket: basketOutput[],
    basketCount: number,
    basketPrice: number,
  }

export type basketOutput = {
    id: number,
    name: string,
    price: number,
    count: number,
    poster: string,
    discount: number
  }

export const emptyBasketResponse: Output = {
    "response": true, 
    "basket": [], 
    "basketCount": 0, 
    "basketPrice": 0 
};

export const inactiveProduct: Output = {
      "response": true,
      "basket": [
        {
          "id": 2,
          "name": "Блокнот в точку",
          "price": 400,
          "count": 1,
          "poster": "/img/products/bloknot-v-tochku.jpg",
          "discount": 0
        },
      ],
      "basketCount": 1,
      "basketPrice": 400
    };

export const promotionalProduct: Output = {
    "response": true,
    "basket": [
        {
            "id": 1,
            "name": "Творческий беспорядок",
            "price": 1200,
            "count": 1,
            "poster": "/img/products/tvorcheskij-besporyadok.jpg",
            "discount": 300
        }
    ],
    "basketCount": 1,
    "basketPrice": 1200
};

export const otherProducts: Output = {
    "response": true,
    "basket": [
        {
            "id": 2,
            "name": "Творческий беспорядок",
            "price": 700,
            "discount": 300,
            "count": 20,
            "poster": "/img/products/tvorcheskij-besporyadok.jpg"
        },
        {
            "id": 3,
            "name": "Блокнот в точку",
            "price": 400,
            "discount": 0,
            "count": 35,
            "poster": "/img/products/bloknot-v-tochku.jpg"
        },
        {
            "id": 4,
            "name": "Игра престолов",
            "price": 385,
            "discount": 100,
            "count": 4,
            "poster": "/img/products/igra-prestolov.jpg"
        },
        {
            "id": 5,
            "name": "Кошечка Мари",
            "price": 442,
            "discount": 0,
            "count": 19,
            "poster": "/img/products/koshechka-mari.jpg"
        },
        {
            "id": 6,
            "name": "Нотная тетрадь",
            "price": 499,
            "discount": 0,
            "count": 2,
            "poster": "/img/products/notnaya-tetrad.jpg"
        },
        {
            "id": 7,
            "name": "Black&Red",
            "price": 365,
            "discount": 50,
            "count": 21,
            "poster": "/img/products/no_image.png"
        },
        {
            "id": 8,
            "name": "Гусь. Дедлайн",
            "price": 750,
            "discount": 0,
            "count": 12,
            "poster": "/img/products/gus-dedlajn.jpg"
        },
        {
            "id": 9,
            "name": "Художник",
            "price": 420,
            "discount": 0,
            "count": 15,
            "poster": "/img/products/hudozhnik.jpg"
        }
    ],
    "basketCount": 9,
    "basketPrice": 3600
  };

export const promotionalNineProducts: Output = {
    "response": true,
    "basket": [
        {
            "id": 1,
            "name": "Творческий беспорядок",
            "price": 3600,
            "count": 9,
            "poster": "/img/products/tvorcheskij-besporyadok.jpg",
            "discount": 300
        }
    ],
    "basketCount": 9,
    "basketPrice": 3600
};