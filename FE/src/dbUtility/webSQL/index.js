import { organisations } from "../constants";

// Open (or create) the WebSQL database
const db = window.openDatabase('RiskTrackerDB', '1.0', 'Local database for Risk Tracker DB', 5 * 1024 * 1024);  // 5MB

// Create the items table if it doesn't exist
const initDB = () => {
  db.transaction((tx) => {
    tx.executeSql(
      'CREATE TABLE IF NOT EXISTS organisation (id INTEGER PRIMARY KEY, name TEXT, listed_name TEXT, about Text, news_id INTEGER, overall_sentiment REAL, created_dt TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_dt TIMESTAMP DEFAULT CURRENT_TIMESTAMP)',
      [],
      () => {
        console.log('organisation table is created or already exists');
        getItems().then((result)=>{if(!result.length){bulkInsertOrganisation()}}).catch(()=>{})
    },
      (tx, error) => console.log('Error creating Organisation table:', error)
    );
    tx.executeSql(
        'CREATE TABLE IF NOT EXISTS news (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, news_id INTEGER, sentiment REAL, is_sentiment_analysed INTEGER DEFAULT 0, created_dt TIMESTAMP DEFAULT CURRENT_TIMESTAMP, updated_dt TIMESTAMP DEFAULT CURRENT_TIMESTAMP)',
        [],
        () => console.log('news table is created or already exists'),
        (tx, error) => console.log('Error creating news table:', error)
      );
  });
};

// Bulk insert organisation
export const bulkInsertOrganisation = () => {
    return new Promise((resolve, reject) => {
      db.transaction((tx) => {
        // Loop through the categories and insert each one
        organisations.forEach(org => {
          tx.executeSql(
            'INSERT INTO organisation (id, name, listed_name) VALUES (?, ?, ?)',
            [org.id, org.name, org.listed_name],
            (tx, result) => {
              console.log('organisation added:', result);
            },
            (tx, error) => {
              console.error('Error adding organisation:', error);
              reject(error);
            }
          );
        });
        resolve('Bulk insert for categories successful');
      });
    });
  };

// Create an item
export const createItem = (name) => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'INSERT INTO items (name) VALUES (?)',
        [name],
        (tx, result) => {
          console.log('Item added:', result);
          resolve(result);
        },
        (tx, error) => {
          console.error('Error adding item:', error);
          reject(error);
        }
      );
    });
  });
};

// Get all items
export const getItems = () => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'SELECT * FROM organisation',
        [],
        (tx, result) => {
          const items = [];
          for (let i = 0; i < result.rows.length; i++) {
            items.push(result.rows.item(i));
          }
          resolve(items);
        },
        (tx, error) => {
          console.error('Error fetching organisation:', error);
          reject(error);
        }
      );
    });
  });
};

// Update an item
export const updateItem = (id, name) => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'UPDATE organisation SET name = ? WHERE id = ?',
        [name, id],
        (tx, result) => {
          console.log('Item updated:', result);
          resolve(result);
        },
        (tx, error) => {
          console.error('Error updating item:', error);
          reject(error);
        }
      );
    });
  });
};

// Delete an item
export const deleteItem = (id) => {
  return new Promise((resolve, reject) => {
    db.transaction((tx) => {
      tx.executeSql(
        'DELETE FROM organisation WHERE id = ?',
        [id],
        (tx, result) => {
          console.log('organisation deleted:', result);
          resolve(result);
        },
        (tx, error) => {
          console.error('Error deleting organisation:', error);
          reject(error);
        }
      );
    });
  });
};

// Initialize the database (create tables)
initDB();
