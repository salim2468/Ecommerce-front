const LocalStorage = {
  setItem: (key: string, value: any) => {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.log(`Error while setting ${key}: `, error);
    }
  },
  getItem: (key: string) => {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.log(`Error while getting ${key}: `, error);
      return null;
    }
  },
  removeItem: (key: string) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.log(`Error while removing ${key}: `, error);
    }
  },
  clear: () => {
    try {
      localStorage.clear();
    } catch (error) {
      console.log(`Error while clearing: `, error);
    }
  },
};

export default LocalStorage;