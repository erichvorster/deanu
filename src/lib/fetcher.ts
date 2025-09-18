export class FetchError extends Error {
  constructor(
    message: string,
    public status: number,
    public response?: Response
  ) {
    super(message);
    this.name = "FetchError";
  }
}

export async function postJSON<T = unknown>(
  url: string,
  data: unknown,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    body: JSON.stringify(data),
    ...options,
  });

  if (!response.ok) {
    let errorMessage = `HTTP ${response.status}: ${response.statusText}`;

    try {
      const errorData = await response.json();
      if (errorData.error) {
        errorMessage = errorData.error;
      }
    } catch {
      // If we can't parse the error response, use the default message
    }

    throw new FetchError(errorMessage, response.status, response);
  }

  // For 204 No Content responses, return null
  if (response.status === 204) {
    return null as T;
  }

  try {
    return await response.json();
  } catch {
    throw new FetchError("Invalid JSON response", response.status, response);
  }
}
