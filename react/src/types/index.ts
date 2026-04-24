export interface StatCardProps {
  title: string;
  value: string;
  color: string;
  colorLabel: string;
}

export interface Vendor {
  name: string;
  category: string;
  status: 'Active' | 'Pending' | 'Inactive';
  action: 'Manage' | 'Details';
}

export interface Product {
  name: string;
  price: string;
  description: string;
  tags: string[];
  emoji: string;
}