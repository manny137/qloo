export interface FashionItem {
  id: string;
  original_id: string;
  image_url: string;
  clothing_type: string;
  dominant_color: string;
  secondary_color?: string;
  pattern_type?: string;
  occasion_suitability: string[];
  gender_suitability: string[];
  sleeve_type?: string;
  neckline?: string;
  closure_type?: string;
  pattern_description?: string;
  remarks?: string;
}

export interface UserProfile {
  style_preference: string;
  color_preference: string[];
  occasion_focus: string[];
  personality: string;
  age_group?: string;
  lifestyle?: string;
}

export interface TwinResponse {
  message: string;
  style_profile: UserProfile;
  twin_items: FashionItem[];
  note: string;
}

export interface ChoiceApprovalResponse {
  item_description: string;
  affinity_score: number;
  approval: string;
  message: string;
  style_analysis?: string;
  user_profile?: UserProfile;
}

export interface FashionPlace {
  id: string;
  name: string;
  location: string;
  description?: string;
  style_focus: string;
  rating?: number;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}
