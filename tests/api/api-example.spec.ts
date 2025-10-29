import { test, expect } from '@playwright/test';

/**
 * API Testing Examples
 * 
 * Playwright can also perform API testing without a browser.
 * This is useful for backend testing and can be faster than UI tests.
 * 
 * Similar to: RestAssured in Java or requests library in Python
 */

test.describe('API Testing Examples', () => {
  
  /**
   * Example 1: GET Request
   */
  test('should perform GET request', async ({ request }) => {
    // Make GET request (like RestAssured.get() in Java)
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    
    // Verify status code
    expect(response.status()).toBe(200);
    
    // Parse JSON response
    const data = await response.json();
    
    // Verify response data
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('title');
    expect(data.id).toBe(1);
  });

  /**
   * Example 2: POST Request
   */
  test('should perform POST request', async ({ request }) => {
    // Prepare request body
    const requestBody = {
      title: 'Test Post',
      body: 'This is a test post',
      userId: 1
    };
    
    // Make POST request
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: requestBody
    });
    
    // Verify status code
    expect(response.status()).toBe(201);
    
    // Verify response
    const data = await response.json();
    expect(data.title).toBe(requestBody.title);
  });

  /**
   * Example 3: PUT Request
   */
  test('should perform PUT request', async ({ request }) => {
    const requestBody = {
      id: 1,
      title: 'Updated Post',
      body: 'This is an updated post',
      userId: 1
    };
    
    const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
      data: requestBody
    });
    
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(data.title).toBe(requestBody.title);
  });

  /**
   * Example 4: DELETE Request
   */
  test('should perform DELETE request', async ({ request }) => {
    const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');
    
    expect(response.status()).toBe(200);
  });

  /**
   * Example 5: Request with Headers
   */
  test('should send request with custom headers', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1', {
      headers: {
        'Authorization': 'Bearer your-token-here',
        'Content-Type': 'application/json'
      }
    });
    
    expect(response.status()).toBe(200);
  });

  /**
   * Example 6: Verify Response Headers
   */
  test('should verify response headers', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    
    // Get headers
    const headers = response.headers();
    
    // Verify content type
    expect(headers['content-type']).toContain('application/json');
  });

  /**
   * Example 7: Handling Query Parameters
   */
  test('should handle query parameters', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts', {
      params: {
        userId: 1,
        _limit: 5
      }
    });
    
    expect(response.status()).toBe(200);
    
    const data = await response.json();
    expect(Array.isArray(data)).toBeTruthy();
    expect(data.length).toBeLessThanOrEqual(5);
  });
});

/**
 * API Testing with Authentication
 */
test.describe('API Authentication Examples', () => {
  
  test('should authenticate and make request', async ({ request }) => {
    // Example: Login to get token
    // const loginResponse = await request.post('https://your-api.com/login', {
    //   data: {
    //     username: 'testuser',
    //     password: 'testpass'
    //   }
    // });
    
    // const { token } = await loginResponse.json();
    
    // Use token in subsequent requests
    // const response = await request.get('https://your-api.com/protected', {
    //   headers: {
    //     'Authorization': `Bearer ${token}`
    //   }
    // });
    
    // expect(response.status()).toBe(200);
  });
});

