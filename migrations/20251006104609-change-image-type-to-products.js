'use strict';

import { DataTypes } from 'sequelize';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * (npx sequelize-cli init) for running this
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    // Modify the "image_url" column in the "products" table
    return queryInterface.changeColumn('products', 'image_url', {
      //change the datatype from string(limited length) to text(for longer image url or base64 data)
      type:DataTypes.TEXT,

      //allow null values in this column
      allowNull: true,
    });
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

    //reverts the column type back to string if th migrates is undone
    return queryInterface.changeColumn('products', 'image_url', {
      type: DataTypes.STRING,
      allowNull:true,
    })

  },
};
