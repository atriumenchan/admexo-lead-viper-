export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          first_name: string | null
          last_name: string | null
          email: string
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          first_name?: string | null
          last_name?: string | null
          email: string
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          first_name?: string | null
          last_name?: string | null
          email?: string
          avatar_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          id: string
          first_name: string
          last_name: string
          email: string
          mobile: string
          country_code: string
          profession: string
          utm_source: string | null
          utm_medium: string | null
          utm_campaign: string | null
          converted: boolean
          created_at: string
        }
        Insert: {
          id?: string
          first_name: string
          last_name: string
          email: string
          mobile: string
          country_code?: string
          profession: string
          utm_source?: string | null
          utm_medium?: string | null
          utm_campaign?: string | null
          converted?: boolean
          created_at?: string
        }
        Update: {
          converted?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          price_cents: number
          stripe_price_id: string | null
          tier: string | null
          is_bump: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description?: string | null
          price_cents: number
          stripe_price_id?: string | null
          tier?: string | null
          is_bump?: boolean
          created_at?: string
        }
        Update: {
          stripe_price_id?: string | null
        }
        Relationships: []
      }
      orders: {
        Row: {
          id: string
          lead_id: string
          user_id: string | null
          stripe_session_id: string
          stripe_payment_intent_id: string | null
          tier: string
          amount_cents: number
          status: string
          bump_funnel_copy: boolean
          bump_ai_prompts: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          lead_id: string
          user_id?: string | null
          stripe_session_id: string
          stripe_payment_intent_id?: string | null
          tier: string
          amount_cents: number
          status?: string
          bump_funnel_copy?: boolean
          bump_ai_prompts?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          status?: string
          stripe_payment_intent_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      memberships: {
        Row: {
          id: string
          user_id: string
          order_id: string
          tier: string
          is_active: boolean
          bump_funnel_copy: boolean
          bump_ai_prompts: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          order_id: string
          tier: string
          is_active?: boolean
          bump_funnel_copy?: boolean
          bump_ai_prompts?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          is_active?: boolean
          bump_funnel_copy?: boolean
          bump_ai_prompts?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      course_blocks: {
        Row: {
          id: string
          title: string
          description: string
          section: string
          slug: string
          thumbnail_url: string | null
          resource_count: number
          required_tier: string
          requires_bump: string | null
          sort_order: number
          created_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          section: string
          slug: string
          thumbnail_url?: string | null
          resource_count?: number
          required_tier: string
          requires_bump?: string | null
          sort_order?: number
          created_at?: string
        }
        Update: {
          title?: string
          description?: string
          thumbnail_url?: string | null
          resource_count?: number
        }
        Relationships: []
      }
      webhook_events: {
        Row: {
          id: string
          stripe_event_id: string
          event_type: string
          payload: Json
          processed: boolean
          created_at: string
        }
        Insert: {
          id?: string
          stripe_event_id: string
          event_type: string
          payload: Json
          processed?: boolean
          created_at?: string
        }
        Update: {
          processed?: boolean
        }
        Relationships: []
      }
    }
    Views: Record<string, never>
    Functions: Record<string, never>
    Enums: Record<string, never>
    CompositeTypes: Record<string, never>
  }
}

export type Profile = Database['public']['Tables']['profiles']['Row']
export type Lead = Database['public']['Tables']['leads']['Row']
export type Product = Database['public']['Tables']['products']['Row']
export type Order = Database['public']['Tables']['orders']['Row']
export type Membership = Database['public']['Tables']['memberships']['Row']
export type CourseBlock = Database['public']['Tables']['course_blocks']['Row']
