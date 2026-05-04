const API_BASE_URL = 'https://api.freeapi.app/api/v1/public/randomusers';

export const userService = {
  async getRandomUsers() {
    try {
      const response = await fetch(API_BASE_URL);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (!data.success) {
        throw new Error(data.message || 'Failed to fetch users');
      }
      
      return data.data.data;
    } catch (error) {
      console.error('Error fetching random users:', error);
      throw error;
    }
  }
};
