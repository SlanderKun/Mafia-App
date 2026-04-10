import type {AxiosResponse} from "axios";
import type {AuthResponse} from "../models/response/AuthResponse.ts";
import apiInstance from "../http";

const BASE_URL = "/auth";

export class AuthService {

  static async checkAuth(): Promise<AxiosResponse<AuthResponse>> {
    return await apiInstance.post<AuthResponse>(`${BASE_URL}/refresh-tokens`,
        {},
        {
          withCredentials: true,
        },
    );
  }

  static async login(
      email: string,
      password: string,
  ): Promise<AxiosResponse<AuthResponse>> {
    return apiInstance.post<AuthResponse>(`${BASE_URL}/login`, {
      email,
      password,
    });
  }
}

