const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const getAllBlogs = async (page, limit, searchQuery = "", language = "english") => {
  try {
    const response = await fetch(`${BASE_URL}/api/blogs/blogs?page=${page}&limit=${limit}`);
    if (!response.ok) {
        throw new Error(`Failed to fetch blogs: ${response.statusText}`);
      }
      const result = await response.json();
      return result; 

    } catch (error) {
    //   console.error("Error fetching blogs:", error);
      throw error;
    }
};


export const getFeatureBlogs = async (page = 1, limit = 3, searchQuery = "", language = "english") => {
    try {
      const response = await fetch(
        `${BASE_URL}/api/blogs/blogs?page=${page}&limit=${limit}`
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch blogs: ${response.statusText}`);
      }
      const result = await response.json();
      return result; 
    } catch (error) {
    //   console.error("Error fetching blogs:", error);
      throw error;
    }
  };

  export const getSingleBlogs = async (id) => {
    try {
      const response = await fetch(
        `${BASE_URL}/api/blogs/blogs/${id}`
      );
      if (!response.ok) {
        throw new Error(`Failed to fetch blogs: ${response.statusText}`);
      }
      const result = await response.json();
      return result; 
    } catch (error) {
    //   console.error("Error fetching blogs:", error);
      throw error;
    }
  };

