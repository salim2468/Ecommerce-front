const SessionStorage = {
  setItem: (key: string, value: any) => {
    try {
      sessionStorage.setItem(key, value);
    } catch (error) {
      console.log(`Error while setting ${key}: `, error);
    }
  },
  getItem: (key: string) => {
    try {
      return sessionStorage.getItem(key);
    } catch (error) {
      console.log(`Error while getting ${key}: `, error);
      return null;
    }
  },
  removeItem: (key: string) => {
    try {
      sessionStorage.removeItem(key);
    } catch (error) {
      console.log(`Error while removing ${key}: `, error);
    }
  },
  clear: () => {
    try {
      sessionStorage.clear();
    } catch (error) {
      console.log(`Error while clearing: `, error);
    }
  },
};
export default SessionStorage;
