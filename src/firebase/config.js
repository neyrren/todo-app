// Temporary local storage config
export const auth = {
  currentUser: null
};

export const db = {
  // Mock firestore methods for now
  collection: () => ({
    add: async (data) => {
      console.log('Mock add:', data);
      return { id: Date.now().toString() };
    }
  })
};