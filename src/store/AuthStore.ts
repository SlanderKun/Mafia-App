import { makeAutoObservable } from "mobx";
import {AuthService} from "../services/AuthService.ts";


export default class AuthStore {
  isAuth = false;
  isLoading = false;

  setLoading(value: boolean) {
    this.isLoading = value;
  }


  constructor() {
    makeAutoObservable(this);
  }

  async login(login: string, password: string) {
    this.isLoading = true;
    try {
      const response = await AuthService.login(login: string, password: string);
      localStorage.setItem("token", response.token);
      this.isAuth = true;

    } catch (error: any) {
      console.log(error.response?.data?.message);
    } finally {
      this.isLoading = false;
    }
  }

  async logout() {
    this.isLoading = true;
    try {
      localStorage.removeItem("token");
      this.isAuth = false;
    } catch (error: any) {
      console.log(error.response?.data?.message);
    } finally {
      this.isLoading = false;
    }
  }

  async checkAuth() {
    this.setLoading(true);
    try {
      const response = await AuthService.checkAuth()
      if (response){
        localStorage.setItem("token", response.data.token);
      } else {
        localStorage.removeItem("token");
      }
    } catch (e: any) {
      console.log(e);
    } finally {
      this.setLoading(false);
    }
  }
}

