import { test, expect } from '../../fixtures/apiFixtures';
import { env } from '../../utils/env';
import postSchema from '../../test-data/schemas/post.schema.json';
import { validateSchema } from '../../utils/api/SchemaValidator';

test.describe('JSONPlaceholder - Posts API', () => {

  test('GET - Retrieve a single post', async ({ api }) => {
    
    const response = await api.get(`${env.apiBaseURL}/posts/1`);

    expect(response.status()).toBe(200);

    const responseData = await response.json();

    expect(validateSchema(postSchema, responseData)).toBe(true);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.userId).toBe(1);
    expect(responseBody.title).toBeTruthy();
    expect(responseBody.body).toBeTruthy();
  });

  test('POST - Create a new post', async ({ api }) => {
    const newPost = {
      title: 'Playwright API Automation',
      body: 'Learning REST API testing with TypeScript',
      userId: 1,
    };

    const response = await api.post(`${env.apiBaseURL}/posts`, newPost);

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody.title).toBe(newPost.title);
    expect(responseBody.body).toBe(newPost.body);
    expect(responseBody.userId).toBe(newPost.userId);
    expect(responseBody.id).toBeTruthy();
  });


  test('PUT - Update an entire post', async ({ api }) => {

    const updatedPost = {
      id: 1,
      title: 'Updated Playwright Post',
      body: 'Testing PUT request with TypeScript',
      userId: 1,
    };

    const response = await api.put(
      `${env.apiBaseURL}/posts/1`,
      updatedPost
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe(updatedPost.title);
    expect(responseBody.body).toBe(updatedPost.body);
  });

  test('PATCH - Update selected post fields', async ({ api }) => {

    const updatedData = {
      title: 'Partially Updated Post',
    };

    const response = await api.patch(
      `${env.apiBaseURL}/posts/1`,
      updatedData
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe(updatedData.title);
  });

  test('DELETE - Delete a post', async ({ api }) => {

    const response = await api.delete(
      `${env.apiBaseURL}/posts/1`
    );

    expect(response.status()).toBe(200);
  });


test('GET - Retrieve a non-existing post', async ({ api }) => {
  const response = await api.get(`${env.apiBaseURL}/posts/999999`);

  expect(response.status()).toBe(404);
});

test('POST - Submit an empty request body', async ({ api }) => {
  const response = await api.post(
    `${env.apiBaseURL}/posts`,
    {}
  );

  // JSONPlaceholder simulates creation even with an empty body.
  expect(response.status()).toBe(201);

  const responseBody = await response.json();
  expect(responseBody.id).toBeTruthy();
});

test('GET - Retrieve a post with invalid ID format', async ({ api }) => {
  const response = await api.get(`${env.apiBaseURL}/posts/invalid`);

  expect(response.status()).toBe(404);
});


test('GET - Validate API response time', async ({ api }) => {
  const startTime = Date.now();

  const response = await api.get(`${env.apiBaseURL}/posts/1`);

  const responseTime = Date.now() - startTime;

  expect(response.status()).toBe(200);
  expect(responseTime).toBeLessThan(3000);

  console.log(`API response time: ${responseTime} ms`);
});


test('Schema - Reject an invalid post response', async () => {
  const invalidPost = {
    userId: 'one',
    id: 1,
    title: 'Test post',
    body: 'Test body'
  };

  expect(validateSchema(postSchema, invalidPost)).toBe(false);
});



});
