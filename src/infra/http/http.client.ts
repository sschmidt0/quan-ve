import { isTest } from "@/core/environment";
import { ErrorAPI } from "@/core/error";

const client = async <Response>(
  url: string,
  customConfig: RequestInit
): Promise<Response> => {
  // TODO: We need to review the console test in order to detect no mocked calls and fix them.
  if (isTest) {
    console.log("Running test: ", url);
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  const config = {
    ...customConfig,
    headers: {
      ...headers,
      ...customConfig.headers,
    },
  };

  const request = new Request(url, config);

  const response = await fetch(request);

  if (!response.ok) {
    const errorMessage = await response.text();
    const parsedError = JSON.parse(errorMessage);

    if (response.status === 400) {
      return Promise.reject(new ErrorAPI(parsedError));
    }

    return Promise.reject(parsedError);
  }

  if (config.method === "DELETE") {
    return Promise.resolve(undefined);
  }

  return response.json();
};

const get = <Response>(path: string, config?: RequestInit) => {
  const requestConfig: RequestInit = { method: "GET", ...config };
  return client<Response>(path, requestConfig);
};

const post = <Body, Response>(
  path: string,
  body: Body,
  config?: RequestInit
): Promise<Response> => {
  const requestConfig: RequestInit = {
    method: "POST",
    body: JSON.stringify(body),
    ...config,
  };

  return client<Response>(path, requestConfig);
};

const put = <Body, Response>(
  path: string,
  body: Body,
  config?: RequestInit
): Promise<Response> => {
  const requestConfig: RequestInit = {
    method: "PUT",
    body: JSON.stringify(body),
    ...config,
  };

  return client(path, requestConfig);
};

// Prefixed with underscored because delete is a reserved word in Javascript.
const _delete = <Body>(
  path: string,
  body?: Body,
  config?: RequestInit
): Promise<void> => {
  const requestConfig: RequestInit = {
    method: "DELETE",
    ...(body && { body: JSON.stringify(body) }),
    ...config,
  };

  return client(path, requestConfig);
};

export const http = {
  get,
  post,
  put,
  delete: _delete,
};
