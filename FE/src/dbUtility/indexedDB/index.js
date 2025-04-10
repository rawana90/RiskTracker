const dbName = 'RiskTrackerDB';
const organisationStoreName = 'organisations';
const newsStoreName = 'news';

// Open (or create) the database
const initDB = () => {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(dbName, 1);
      
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(organisationStoreName)) {
          const orgStore = db.createObjectStore(organisationStoreName, { keyPath: 'id', autoIncrement: true });
          orgStore.createIndex('newsId', 'newsId', { unique: false }); // Index for newsId for easy lookup
        }
        if (!db.objectStoreNames.contains(newsStoreName)) {
          db.createObjectStore(newsStoreName, { keyPath: 'id', autoIncrement: true });
        }
      };
  
      request.onerror = () => reject('Database failed to open');
      request.onsuccess = () => resolve(request.result);
    });
  };
  
  // Create an organisation
  export const addOrganisation = async (item) => {
    const db = await initDB();
    const transaction = db.transaction([organisationStoreName], 'readwrite');
    const store = transaction.objectStore(organisationStoreName);
    return new Promise((resolve, reject) => {
      const request = store.add(item);
      request.oncomplete = () => resolve(`${organisationStoreName} added`);
      request.onerror = (e) => reject('Failed to add organisation', e.target.errorCode);
    });
  };

  // Add news to news
export const addNews = async (category) => {
  const db = await initDB();
  const transaction = db.transaction([newsStoreName], 'readwrite');
  const store = transaction.objectStore(newsStoreName);
  return new Promise((resolve, reject) => {
    const request = store.add(category);
    request.onsuccess = () => resolve('news added');
    request.onerror = (e) => reject('Error adding news: ' + e.target.errorCode);
  });
};
  
  // Read all organisation
  export const getItems = async () => {
    const db = await initDB();
    const transaction = db.transaction([organisationStoreName], 'readonly');
    const store = transaction.objectStore(organisationStoreName);
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = (e) => resolve(e.target.result);
      request.onerror = (e) => reject('Error fetching items: ' + e.target.errorCode);
    });
  };

// Read all news 
export const getNews = async () => {
  const db = await initDB();
  const transaction = db.transaction([newsStoreName], 'readonly');
  const store = transaction.objectStore(newsStoreName);
  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = (e) => resolve(e.target.result);
    request.onerror = (e) => reject('Error fetching news: ' + e.target.errorCode);
  });
};
  
  // Update an item
  export const updateItem = async (id, updatedItem) => {
    const db = await initDB();
    const transaction = db.transaction('items', 'readwrite');
    const store = transaction.objectStore('items');
    const request = store.put({ ...updatedItem, id });
  
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve('Item updated');
      request.onerror = () => reject('Failed to update item');
    });
  };
  
  // Delete an item
  export const deleteItem = async (id) => {
    const db = await initDB();
    const transaction = db.transaction('items', 'readwrite');
    const store = transaction.objectStore('items');
    const request = store.delete(id);
  
    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve('Item deleted');
      request.onerror = () => reject('Failed to delete item');
    });
  };
  