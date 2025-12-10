export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      videos: {
        Row: {
          id: string
          title: string
          description: string
          youtube_url: string
          thumbnail_url: string
          view_count: string
          created_at: string
          is_published: boolean
          order_index: number
        }
        Insert: {
          id?: string
          title: string
          description: string
          youtube_url: string
          thumbnail_url: string
          view_count: string
          created_at?: string
          is_published?: boolean
          order_index: number
        }
        Update: {
          id?: string
          title?: string
          description?: string
          youtube_url?: string
          thumbnail_url?: string
          view_count?: string
          created_at?: string
          is_published?: boolean
          order_index?: number
        }
      }
      rig_listings: {
        Row: {
          id: string
          status: 'pending' | 'approved' | 'rejected'
          owner_name: string
          owner_location: string
          rig_type: string
          year_make_model: string
          mileage: number
          length_ft: number
          asking_price: number
          build_description: string
          owner_story: string
          video_url: string | null
          instagram_url: string | null
          external_listing_url: string
          cover_image_url: string
          images: string[]
          created_at: string
          approved_at: string | null
        }
        Insert: {
          id?: string
          status?: 'pending' | 'approved' | 'rejected'
          owner_name: string
          owner_location: string
          rig_type: string
          year_make_model: string
          mileage: number
          length_ft: number
          asking_price: number
          build_description: string
          owner_story: string
          video_url?: string | null
          instagram_url?: string | null
          external_listing_url: string
          cover_image_url: string
          images: string[]
          created_at?: string
          approved_at?: string | null
        }
        Update: {
          id?: string
          status?: 'pending' | 'approved' | 'rejected'
          owner_name?: string
          owner_location?: string
          rig_type?: string
          year_make_model?: string
          mileage?: number
          length_ft?: number
          asking_price?: number
          build_description?: string
          owner_story?: string
          video_url?: string | null
          instagram_url?: string | null
          external_listing_url?: string
          cover_image_url?: string
          images?: string[]
          created_at?: string
          approved_at?: string | null
        }
      }
      featured_submissions: {
        Row: {
          id: string
          status: 'pending' | 'approved' | 'rejected'
          name: string
          email: string
          location: string
          dwelling_type: string
          story: string
          socials_url: string | null
          exterior_photo_url: string
          interior_photo_url: string
          created_at: string
          reviewed_at: string | null
        }
        Insert: {
          id?: string
          status?: 'pending' | 'approved' | 'rejected'
          name: string
          email: string
          location: string
          dwelling_type: string
          story: string
          socials_url?: string | null
          exterior_photo_url: string
          interior_photo_url: string
          created_at?: string
          reviewed_at?: string | null
        }
        Update: {
          id?: string
          status?: 'pending' | 'approved' | 'rejected'
          name?: string
          email?: string
          location?: string
          dwelling_type?: string
          story?: string
          socials_url?: string | null
          exterior_photo_url?: string
          interior_photo_url?: string
          created_at?: string
          reviewed_at?: string | null
        }
      }
    }
  }
}

// Helper types
export type Video = Database['public']['Tables']['videos']['Row'];
export type RigListing = Database['public']['Tables']['rig_listings']['Row'];
export type FeaturedSubmission = Database['public']['Tables']['featured_submissions']['Row'];
