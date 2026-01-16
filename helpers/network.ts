import { Page, Response, expect } from '@playwright/test';

export interface NetworkRequest {
  url: string;
  status: number;
}

export const monitorNetworkRequests = (page: Page): {
  allRequests: NetworkRequest[];
  failedRequests: string[];
} => {
  const allRequests: NetworkRequest[] = [];
  const failedRequests: string[] = [];

  page.on('response', (response: Response) => {
    const url = response.url();
    const status = response.status();
    allRequests.push({ url, status });

    if (status < 200 || status >= 400) {
      failedRequests.push(`${url} - Status: ${status}`);
    }
  });

  return { allRequests, failedRequests };
};
