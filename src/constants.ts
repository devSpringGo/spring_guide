import { Category } from './types';
import { Car, Utensils, Home, MapPin, Briefcase, FileText, Users } from 'lucide-react';

export const CATEGORIES: { id: Category; label: string; icon: any; color: string }[] = [
  { id: 'transport', label: 'Di chuyển', icon: Car, color: 'bg-blue-500' },
  { id: 'dining', label: 'Ăn uống', icon: Utensils, color: 'bg-orange-500' },
  { id: 'housing', label: 'Nhà ở', icon: Home, color: 'bg-green-500' },
  { id: 'tourism', label: 'Du lịch', icon: MapPin, color: 'bg-purple-500' },
  { id: 'jobs', label: 'Việc làm', icon: Briefcase, color: 'bg-indigo-500' },
  { id: 'admin', label: 'Hành chính', icon: FileText, color: 'bg-red-500' },
  { id: 'community', label: 'Cộng đồng', icon: Users, color: 'bg-teal-500' },
];

export const PILOT_CITY = "Quảng Trị";
