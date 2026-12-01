import { useQuery } from "@tanstack/react-query";
import { getNavigation } from "../api/navigationApi";

export const useNavigation = () => {
  return useQuery({
    // TanStack Query با این کلید آن را می‌شناسد.
    queryKey: ["navigation"],
    queryFn: getNavigation,
  });
};

