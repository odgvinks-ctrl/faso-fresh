export interface Producer {
  id: string;
  user_id: string;
  nom_exploitation: string;
  description: string;
  localisation: string;
  latitude?: number;
  longitude?: number;
  certifications: string[];
  photo_url?: string;
  est_verifie: boolean;
  note_moyenne: number;
  created_at: Date;
}
