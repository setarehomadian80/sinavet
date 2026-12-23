export interface NavigationItem {
  id: number;
  title: string;
  href: string;
  parent_id: number | null;
  sort_order: number;
  children: NavigationItem[];
}