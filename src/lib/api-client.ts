import type {
  AxiosInstance,
  AxiosRequestConfig,
  RawAxiosRequestHeaders,
} from "axios";
import axios from "axios";

import { env } from "@/lib/env";
import { supabaseClient } from "@/lib/supabase-client";

class ApiClient {
  private static instance: ApiClient;
  private client: AxiosInstance;
  private accessToken: string | null = null;

  private constructor() {
    this.client = axios.create({
      baseURL: env.NEXT_PUBLIC_BACKEND_URL,
      timeout: 10000,
      headers: { "Content-Type": "application/json" },
    });
  }

  public static getInstance(): ApiClient {
    if (!ApiClient.instance) {
      ApiClient.instance = new ApiClient();
    }

    return ApiClient.instance;
  }

  private async getHeaders(): Promise<RawAxiosRequestHeaders> {
    const {
      data: { session },
    } = await supabaseClient.auth.getSession();

    this.accessToken = session?.access_token ?? null;

    return this.getAuthorizationHeader();
  }

  private getAuthorizationHeader(): RawAxiosRequestHeaders {
    return this.accessToken
      ? { Authorization: `Bearer ${this.accessToken}` }
      : {};
  }

  // Survives page unload, so it cannot await a fresh session: it reuses the token of the last request.
  public postOnUnload(url: string, data: unknown) {
    void fetch(`${env.NEXT_PUBLIC_BACKEND_URL}${url}`, {
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
        ...(this.getAuthorizationHeader() as Record<string, string>),
      },
      body: JSON.stringify(data),
    });
  }

  public async get<T = any>(url: string, config?: AxiosRequestConfig) {
    return this.client.get<T>(url, {
      ...config,
      headers: { ...config?.headers, ...(await this.getHeaders()) },
    });
  }

  public async post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ) {
    return this.client.post<T>(url, data, {
      ...config,
      headers: { ...config?.headers, ...(await this.getHeaders()) },
    });
  }

  public async put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig,
  ) {
    return this.client.put<T>(url, data, {
      ...config,
      headers: { ...config?.headers, ...(await this.getHeaders()) },
    });
  }

  public async delete<T = any>(url: string, config?: AxiosRequestConfig) {
    return this.client.delete<T>(url, {
      ...config,
      headers: { ...config?.headers, ...(await this.getHeaders()) },
    });
  }
}

export const apiClient = ApiClient.getInstance();
