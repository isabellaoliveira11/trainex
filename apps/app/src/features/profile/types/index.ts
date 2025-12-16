
export interface UserProfile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  height: number | null;
  created_at: string;
  birth_date?: string;
  gender?: string;
  level?: string;
  goal?: string;
  frequency?: string;
  location?: string;
}

export interface BodyMeasurement {
  id?: string; 
  user_id: string;
  date: string; 
  
  weight_kg: number;
  height_cm?: number;
  bodyfat?: number;

  photo_front?: string | null;
  photo_side?: string | null;
  photo_back?: string | null;

  neck?: number;
  shoulders?: number;
  chest?: number;
  waist?: number;
  abdomen?: number;
  hips?: number;
  arm_right?: number;
  arm_left?: number;
  forearm_right?: number;
  forearm_left?: number;
  thigh_right?: number;
  thigh_left?: number;
  calf_right?: number;
  calf_left?: number;
}

