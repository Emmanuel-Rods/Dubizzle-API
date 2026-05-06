// tokenService.js

/**
 * Fetches a new access token from dubizzle
 * @returns {Promise<Object>} The response data from the API
 */
async function accessToken() {
  const url = "https://dubai.dubizzle.com/en/auth/refresh_token/";

  const headers = {
    "user-agent": "Android",
    "x-refresh-token":
      "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImM4ZjVkNGZiLTM0NjYtNDg0Mi04MjA4LTM0MzA2OTFlYzc0ZiIsImlzcyI6ImR1Yml6emxlLmNvbSIsImF1ZCI6WyJkdWJpenpsZS5jb20iXSwic3ViIjoiYzhmNWQ0ZmItMzQ2Ni00ODQyLTgyMDgtMzQzMDY5MWVjNzRmIiwiaWRuIjoiYmUwNmE2Y2ZjNWQyYWVkMCIsInNpZCI6ImN6cGtkdXFpcWk1aWwwMHk0enU2OThyMGZwbWlsejJyIiwiZXhwIjoxODA4NTUzNTQ3LCJpYXQiOjE3Nzc0NDk1NDcsImp0aSI6IjAzMzEyNjk5LWJjYWYtNDE4OC1iYTRhLTVlZTNlZGE3ZWVmMyIsInR5cCI6IlJlZnJlc2ggSldUIFRva2VuIiwidWFoIjoiQVBQOiBHZW5lcmljIFNtYXJ0cGhvbmUgLyBBbmRyb2lkIC8gT3RoZXIiLCJmbGFncyI6eyJsb2dnZWRfaW4iOnRydWV9LCJ1c2VyX2RhdGEiOnsidXNlcl9pZCI6MjQ5ODQ5Njd9LCJidXNpbmVzc19kYXRhIjp7fSwiZGV2aWNlX2luZm8iOnsiZGV2aWNlX2lkIjoiYmUwNmE2Y2ZjNWQyYWVkMCJ9fQ.tu_ZOUfDlINGGTlJZqocmB9TO3jC1Rj6CkxrnYSQJ5v4cy_yRx2OgO2d0mp0zDnIbz7HO9gyETSmEAV_Yn4KYSyuXwvh9-3A9lmHD3giil5_V_zInleUffA1comXi9FyCDcIFXhAxHcUij6l4wJetaA-t3kOS8jbXNTfXlb52z49MTPXJdPRzLPiLICCIASzg-5LTeVDFwVVUZ9GIBab5oMnETSbIU0FgVP5utFDf63FpKxpGhCVrafn6ISDzomObbVC28f1qJps6c7kU_Z4UYNQF7uGyeQ2-YKypI191g6V08OMBEVS5Zy3buulzoK1AFdZzC0xtglz2_uihbcfFJ7ktSGiSRw4E8EDVj9c2SmO2qFwdeVE5YSxInZsUKuRz4Vaa9LfMtDyA3tI8HsOeM06p0P8MdahUywiujPWhZIB69bboQSXAuAGsFo6GicIVBBLW6vOqHnMYmqHhT4KD9SueNvN64kEgHnsiUKNA7ZEUkjRqKqDmnKeJlpzWMa1eBQdtY2krwRmlN9p7JCuV_9h-R6AMX5LwD0rl0XCwaVyGP7I_JoeDzzGlhfYzgDjY_v3Nsj9ef_xGkuOkdXqID27Z5CulxAe75oituXpBzaUFYEsjdZop4s7dboa1psWTN4OPt8HKN0EJ1CpLRH59dUYiibbIb1-6ang81GOhMs",
    "content-type": "application/json",
    Cookie:
      "ias=1; incap_ses_936_2413658=PJlmK1ztcQzkUlW4PVf9DPzz+mkAAAAAfvgM2o6G9P4bldcbl7VR4A==; nlbi_2413658=eLwpWYiKmEJ++eALeguELgAAAABWQKFDsXycxJxQNLovfIgW; sid=lc9cvhnvbz487sdqtfvqknwnzyen8v8k",
  };

  const payload = {
    dbz_di: "be06a6cfc5d2aed0",
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    // Parse and return the response data
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching access token:", error.message);
    throw error;
  }
}

// Export the named function in CommonJS format
module.exports = { accessToken };
