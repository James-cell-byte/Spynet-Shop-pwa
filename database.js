
const SPYNET_DB_NAME = "spynet_shop_database";
const SPYNET_DB_VERSION = 1;

window.SpynetDB = {

  open: function () {
    return new Promise(function (resolve, reject) {
      const request = indexedDB.open(
        SPYNET_DB_NAME,
        SPYNET_DB_VERSION
      );

      request.onupgradeneeded = function (event) {
        const db = event.target.result;

        if (!db.objectStoreNames.contains("products")) {
          db.createObjectStore("products", {
            keyPath: "id",
            autoIncrement: true
          });
        }

        if (!db.objectStoreNames.contains("sales")) {
          db.createObjectStore("sales", {
            keyPath: "id",
            autoIncrement: true
          });
        }

        if (!db.objectStoreNames.contains("expenses")) {
          db.createObjectStore("expenses", {
            keyPath: "id",
            autoIncrement: true
          });
        }

        if (!db.objectStoreNames.contains("stockMovements")) {
          db.createObjectStore("stockMovements", {
            keyPath: "id",
            autoIncrement: true
          });
        }
      };

      request.onsuccess = function () {
        resolve(request.result);
      };

      request.onerror = function () {
        reject(request.error);
      };
    });
  },

  addProduct: async function (product) {
    const db = await this.open();

    return new Promise(function (resolve, reject) {
      const transaction = db.transaction(
        "products",
        "readwrite"
      );

      const request = transaction.objectStore("products").add({
        name: product.name.trim(),
        buyingPrice: Number(product.buyingPrice),
        sellingPrice: Number(product.sellingPrice),
        quantity: Number(product.quantity),
        createdAt: new Date().toISOString()
      });

      request.onsuccess = function () {
        resolve(request.result);
      };

      request.onerror = function () {
        reject(request.error);
      };

      transaction.oncomplete = function () {
        db.close();
      };

      transaction.onerror = function () {
        db.close();
      };
    });
  },

  getProducts: async function () {
    const db = await this.open();

    return new Promise(function (resolve, reject) {
      const transaction = db.transaction(
        "products",
        "readonly"
      );

      const request = transaction.objectStore("products").getAll();

      request.onsuccess = function () {
        resolve(request.result);
      };

      request.onerror = function () {
        reject(request.error);
      };

      transaction.oncomplete = function () {
        db.close();
      };
    });
  }

};
