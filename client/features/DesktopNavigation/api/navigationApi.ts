import api from "@/Services/axios";
import { NavigationItem } from "../types";

export const getNavigation = async (): Promise<NavigationItem[]> => {
  const response = await api.get("/api/navigation");

  return response.data;
};


// {
//  data: [...],
//  status:200,
//  headers:{}
// }