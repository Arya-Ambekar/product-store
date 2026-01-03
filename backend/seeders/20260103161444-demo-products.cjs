"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Logic for inserting data
    await queryInterface.bulkInsert(
      "products",
      [
        {
          name: "Wireless Headphones",
          image: "https://images.unsplash.com/photo-1518441902110-68b5cb9d6d88",
          price: 99.99,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Smart Watch",
          image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
          price: 149.99,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Bluetooth Speaker",
          image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad",
          price: 79.99,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Gaming Mouse",
          image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
          price: 39.99,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Laptop Backpack",
          image: "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3",
          price: 59.99,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: "Mechanical Keyboard",
          image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
          price: 89.99,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    // Logic for reverting the changes (deleting the data)
    await queryInterface.bulkDelete("products", null, {});
  },
};
