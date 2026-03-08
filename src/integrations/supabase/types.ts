export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      admin_access_logs: {
        Row: {
          action_type: string
          admin_user_id: string
          created_at: string | null
          details: Json | null
          error_message: string | null
          id: string
          ip_address: string | null
          success: boolean | null
          target_user_id: string | null
          user_agent: string | null
        }
        Insert: {
          action_type: string
          admin_user_id: string
          created_at?: string | null
          details?: Json | null
          error_message?: string | null
          id?: string
          ip_address?: string | null
          success?: boolean | null
          target_user_id?: string | null
          user_agent?: string | null
        }
        Update: {
          action_type?: string
          admin_user_id?: string
          created_at?: string | null
          details?: Json | null
          error_message?: string | null
          id?: string
          ip_address?: string | null
          success?: boolean | null
          target_user_id?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      admin_notifications: {
        Row: {
          admin_id: string
          created_at: string
          description: string | null
          id: string
          is_read: boolean
          metadata: Json | null
          title: string
          type: string
        }
        Insert: {
          admin_id: string
          created_at?: string
          description?: string | null
          id?: string
          is_read?: boolean
          metadata?: Json | null
          title: string
          type: string
        }
        Update: {
          admin_id?: string
          created_at?: string
          description?: string | null
          id?: string
          is_read?: boolean
          metadata?: Json | null
          title?: string
          type?: string
        }
        Relationships: []
      }
      ai_feedback: {
        Row: {
          comment: string | null
          created_at: string | null
          flag_reason: string | null
          flagged_as_harmful: boolean | null
          guide_id: string | null
          helpful: boolean
          id: string
          journal_entry_id: string | null
          reading_type: string
          reviewed: boolean | null
          reviewed_at: string | null
          reviewed_by: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          comment?: string | null
          created_at?: string | null
          flag_reason?: string | null
          flagged_as_harmful?: boolean | null
          guide_id?: string | null
          helpful: boolean
          id?: string
          journal_entry_id?: string | null
          reading_type: string
          reviewed?: boolean | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          comment?: string | null
          created_at?: string | null
          flag_reason?: string | null
          flagged_as_harmful?: boolean | null
          guide_id?: string | null
          helpful?: boolean
          id?: string
          journal_entry_id?: string | null
          reading_type?: string
          reviewed?: boolean | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_feedback_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_message_feedback: {
        Row: {
          created_at: string
          id: string
          message_id: string
          rating: number
          reason: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          message_id: string
          rating: number
          reason?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message_id?: string
          rating?: number
          reason?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_message_feedback_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "ai_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_messages: {
        Row: {
          actor: string
          content: string
          content_redacted: string | null
          created_at: string
          id: string
          sender: string
          session_id: string
          target_id: string | null
        }
        Insert: {
          actor: string
          content: string
          content_redacted?: string | null
          created_at?: string
          id?: string
          sender: string
          session_id: string
          target_id?: string | null
        }
        Update: {
          actor?: string
          content?: string
          content_redacted?: string | null
          created_at?: string
          id?: string
          sender?: string
          session_id?: string
          target_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ai_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_run_steps: {
        Row: {
          created_at: string
          data: Json
          id: string
          latency_ms: number | null
          run_id: string
          status: string
          step: string
        }
        Insert: {
          created_at?: string
          data?: Json
          id?: string
          latency_ms?: number | null
          run_id: string
          status: string
          step: string
        }
        Update: {
          created_at?: string
          data?: Json
          id?: string
          latency_ms?: number | null
          run_id?: string
          status?: string
          step?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_run_steps_run_id_fkey"
            columns: ["run_id"]
            isOneToOne: false
            referencedRelation: "ai_runs"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_runs: {
        Row: {
          created_at: string
          error_code: string | null
          id: string
          latency_ms: number | null
          model: string | null
          pipeline_version: string
          request_message_id: string
          response_message_id: string | null
          session_id: string
          status: string
          tokens_in: number | null
          tokens_out: number | null
        }
        Insert: {
          created_at?: string
          error_code?: string | null
          id?: string
          latency_ms?: number | null
          model?: string | null
          pipeline_version?: string
          request_message_id: string
          response_message_id?: string | null
          session_id: string
          status: string
          tokens_in?: number | null
          tokens_out?: number | null
        }
        Update: {
          created_at?: string
          error_code?: string | null
          id?: string
          latency_ms?: number | null
          model?: string | null
          pipeline_version?: string
          request_message_id?: string
          response_message_id?: string | null
          session_id?: string
          status?: string
          tokens_in?: number | null
          tokens_out?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_runs_request_message_id_fkey"
            columns: ["request_message_id"]
            isOneToOne: false
            referencedRelation: "ai_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_runs_response_message_id_fkey"
            columns: ["response_message_id"]
            isOneToOne: false
            referencedRelation: "ai_messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_runs_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ai_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_sessions: {
        Row: {
          client_meta: Json
          created_at: string
          ended_at: string | null
          id: string
          started_at: string
          type: string
          user_id: string
        }
        Insert: {
          client_meta?: Json
          created_at?: string
          ended_at?: string | null
          id?: string
          started_at?: string
          type: string
          user_id: string
        }
        Update: {
          client_meta?: Json
          created_at?: string
          ended_at?: string | null
          id?: string
          started_at?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          created_at: string | null
          description: string | null
          id: string
          key: string
          updated_at: string | null
          value: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: string
          key: string
          updated_at?: string | null
          value: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: string
          key?: string
          updated_at?: string | null
          value?: string
        }
        Relationships: []
      }
      auth_email_logs: {
        Row: {
          email: string
          email_type: string
          error_message: string | null
          id: string
          ip_address: string | null
          sent_at: string
          success: boolean | null
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          email: string
          email_type: string
          error_message?: string | null
          id?: string
          ip_address?: string | null
          sent_at?: string
          success?: boolean | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          email?: string
          email_type?: string
          error_message?: string | null
          id?: string
          ip_address?: string | null
          sent_at?: string
          success?: boolean | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      author_follows: {
        Row: {
          author_id: string
          created_at: string
          id: string
          user_id: string
        }
        Insert: {
          author_id: string
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          author_id?: string
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      author_notifications: {
        Row: {
          author_id: string
          content_id: string
          created_at: string
          id: string
          is_read: boolean
          user_id: string
        }
        Insert: {
          author_id: string
          content_id: string
          created_at?: string
          id?: string
          is_read?: boolean
          user_id: string
        }
        Update: {
          author_id?: string
          content_id?: string
          created_at?: string
          id?: string
          is_read?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "author_notifications_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "cms_content"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "author_notifications_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "cms_content_public"
            referencedColumns: ["id"]
          },
        ]
      }
      blocked_users: {
        Row: {
          block_type: string | null
          blocked_by: string | null
          blocked_user_id: string
          created_at: string | null
          expires_at: string | null
          id: string
          is_admin_block: boolean | null
          reason: string | null
          user_id: string
        }
        Insert: {
          block_type?: string | null
          blocked_by?: string | null
          blocked_user_id: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          is_admin_block?: boolean | null
          reason?: string | null
          user_id: string
        }
        Update: {
          block_type?: string | null
          blocked_by?: string | null
          blocked_user_id?: string
          created_at?: string | null
          expires_at?: string | null
          id?: string
          is_admin_block?: boolean | null
          reason?: string | null
          user_id?: string
        }
        Relationships: []
      }
      bug_reports: {
        Row: {
          admin_notes: string | null
          browser_info: string | null
          category: string
          created_at: string
          current_route: string | null
          description: string
          id: string
          resolved_at: string | null
          resolved_by: string | null
          screenshot_url: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          admin_notes?: string | null
          browser_info?: string | null
          category: string
          created_at?: string
          current_route?: string | null
          description: string
          id?: string
          resolved_at?: string | null
          resolved_by?: string | null
          screenshot_url?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          browser_info?: string | null
          category?: string
          created_at?: string
          current_route?: string | null
          description?: string
          id?: string
          resolved_at?: string | null
          resolved_by?: string | null
          screenshot_url?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      card_of_day_history: {
        Row: {
          ai_message: string | null
          card_id: string
          created_at: string | null
          drawn_at: string
          feedback_helpful: boolean | null
          id: string
          is_reversed: boolean
          journal_entry_id: string | null
          saved_to_journal: boolean | null
          user_id: string
        }
        Insert: {
          ai_message?: string | null
          card_id: string
          created_at?: string | null
          drawn_at?: string
          feedback_helpful?: boolean | null
          id?: string
          is_reversed?: boolean
          journal_entry_id?: string | null
          saved_to_journal?: boolean | null
          user_id: string
        }
        Update: {
          ai_message?: string | null
          card_id?: string
          created_at?: string | null
          drawn_at?: string
          feedback_helpful?: boolean | null
          id?: string
          is_reversed?: boolean
          journal_entry_id?: string | null
          saved_to_journal?: boolean | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "card_of_day_history_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
        ]
      }
      card_of_day_message_cache: {
        Row: {
          advice: string
          cache_date: string
          card_id: string
          created_at: string
          id: string
          is_reversed: boolean
          keyword: string
          language: string
          message: string
        }
        Insert: {
          advice: string
          cache_date?: string
          card_id: string
          created_at?: string
          id?: string
          is_reversed?: boolean
          keyword: string
          language?: string
          message: string
        }
        Update: {
          advice?: string
          cache_date?: string
          card_id?: string
          created_at?: string
          id?: string
          is_reversed?: boolean
          keyword?: string
          language?: string
          message?: string
        }
        Relationships: []
      }
      cms_categories: {
        Row: {
          created_at: string | null
          description: Json | null
          display_order: number | null
          icon: string | null
          id: string
          is_active: boolean | null
          name: Json
          parent_id: string | null
          slug: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: Json | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name?: Json
          parent_id?: string | null
          slug: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: Json | null
          display_order?: number | null
          icon?: string | null
          id?: string
          is_active?: boolean | null
          name?: Json
          parent_id?: string | null
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cms_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "cms_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      cms_content: {
        Row: {
          author_id: string | null
          category_id: string | null
          content: Json | null
          content_type: string
          created_at: string | null
          created_by: string
          excerpt: Json | null
          featured_image: string | null
          id: string
          published_at: string | null
          related_guide_id: string | null
          related_spread_id: string | null
          scheduled_for: string | null
          seo_description: Json | null
          seo_title: Json | null
          slug: string
          status: string | null
          title: Json
          updated_at: string | null
          view_count: number | null
        }
        Insert: {
          author_id?: string | null
          category_id?: string | null
          content?: Json | null
          content_type: string
          created_at?: string | null
          created_by: string
          excerpt?: Json | null
          featured_image?: string | null
          id?: string
          published_at?: string | null
          related_guide_id?: string | null
          related_spread_id?: string | null
          scheduled_for?: string | null
          seo_description?: Json | null
          seo_title?: Json | null
          slug: string
          status?: string | null
          title?: Json
          updated_at?: string | null
          view_count?: number | null
        }
        Update: {
          author_id?: string | null
          category_id?: string | null
          content?: Json | null
          content_type?: string
          created_at?: string | null
          created_by?: string
          excerpt?: Json | null
          featured_image?: string | null
          id?: string
          published_at?: string | null
          related_guide_id?: string | null
          related_spread_id?: string | null
          scheduled_for?: string | null
          seo_description?: Json | null
          seo_title?: Json | null
          slug?: string
          status?: string | null
          title?: Json
          updated_at?: string | null
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cms_content_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "cms_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cms_content_related_spread_id_fkey"
            columns: ["related_spread_id"]
            isOneToOne: false
            referencedRelation: "custom_spreads"
            referencedColumns: ["id"]
          },
        ]
      }
      cms_content_tags: {
        Row: {
          content_id: string
          tag_id: string
        }
        Insert: {
          content_id: string
          tag_id: string
        }
        Update: {
          content_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cms_content_tags_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "cms_content"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cms_content_tags_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "cms_content_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cms_content_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "cms_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      cms_content_versions: {
        Row: {
          change_summary: string | null
          content: Json | null
          content_id: string | null
          created_at: string | null
          created_by: string
          excerpt: Json | null
          id: string
          title: Json
          version_number: number
        }
        Insert: {
          change_summary?: string | null
          content?: Json | null
          content_id?: string | null
          created_at?: string | null
          created_by: string
          excerpt?: Json | null
          id?: string
          title: Json
          version_number: number
        }
        Update: {
          change_summary?: string | null
          content?: Json | null
          content_id?: string | null
          created_at?: string | null
          created_by?: string
          excerpt?: Json | null
          id?: string
          title?: Json
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "cms_content_versions_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "cms_content"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cms_content_versions_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "cms_content_public"
            referencedColumns: ["id"]
          },
        ]
      }
      cms_tags: {
        Row: {
          color: string | null
          created_at: string | null
          id: string
          name: Json
          slug: string
        }
        Insert: {
          color?: string | null
          created_at?: string | null
          id?: string
          name?: Json
          slug: string
        }
        Update: {
          color?: string | null
          created_at?: string | null
          id?: string
          name?: Json
          slug?: string
        }
        Relationships: []
      }
      community_spread_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          is_approved: boolean | null
          is_flagged: boolean | null
          parent_id: string | null
          spread_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          is_approved?: boolean | null
          is_flagged?: boolean | null
          parent_id?: string | null
          spread_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          is_approved?: boolean | null
          is_flagged?: boolean | null
          parent_id?: string | null
          spread_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_spread_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "community_spread_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_spread_comments_spread_id_fkey"
            columns: ["spread_id"]
            isOneToOne: false
            referencedRelation: "community_spreads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_spread_comments_spread_id_fkey"
            columns: ["spread_id"]
            isOneToOne: false
            referencedRelation: "community_spreads_public"
            referencedColumns: ["id"]
          },
        ]
      }
      community_spread_favorites: {
        Row: {
          created_at: string | null
          id: string
          spread_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          spread_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          spread_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_spread_favorites_spread_id_fkey"
            columns: ["spread_id"]
            isOneToOne: false
            referencedRelation: "community_spreads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_spread_favorites_spread_id_fkey"
            columns: ["spread_id"]
            isOneToOne: false
            referencedRelation: "community_spreads_public"
            referencedColumns: ["id"]
          },
        ]
      }
      community_spread_ratings: {
        Row: {
          created_at: string | null
          id: string
          rating: number
          spread_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          rating: number
          spread_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          rating?: number
          spread_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_spread_ratings_spread_id_fkey"
            columns: ["spread_id"]
            isOneToOne: false
            referencedRelation: "community_spreads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_spread_ratings_spread_id_fkey"
            columns: ["spread_id"]
            isOneToOne: false
            referencedRelation: "community_spreads_public"
            referencedColumns: ["id"]
          },
        ]
      }
      community_spreads: {
        Row: {
          card_count: number
          category: string
          created_at: string | null
          description: string | null
          description_de: string | null
          description_en: string | null
          description_es: string | null
          description_fr: string | null
          description_it: string | null
          description_nl: string | null
          description_no: string | null
          description_pt: string | null
          description_ru: string | null
          description_sv: string | null
          description_uk: string | null
          id: string
          is_active: boolean | null
          name: string
          name_de: string | null
          name_en: string | null
          name_es: string | null
          name_fr: string | null
          name_it: string | null
          name_nl: string | null
          name_no: string | null
          name_pt: string | null
          name_ru: string | null
          name_sv: string | null
          name_uk: string | null
          original_language: string
          positions: Json
          positions_translations: Json | null
          rating_avg: number | null
          rating_count: number | null
          rejection_reason: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          card_count: number
          category?: string
          created_at?: string | null
          description?: string | null
          description_de?: string | null
          description_en?: string | null
          description_es?: string | null
          description_fr?: string | null
          description_it?: string | null
          description_nl?: string | null
          description_no?: string | null
          description_pt?: string | null
          description_ru?: string | null
          description_sv?: string | null
          description_uk?: string | null
          id?: string
          is_active?: boolean | null
          name: string
          name_de?: string | null
          name_en?: string | null
          name_es?: string | null
          name_fr?: string | null
          name_it?: string | null
          name_nl?: string | null
          name_no?: string | null
          name_pt?: string | null
          name_ru?: string | null
          name_sv?: string | null
          name_uk?: string | null
          original_language?: string
          positions?: Json
          positions_translations?: Json | null
          rating_avg?: number | null
          rating_count?: number | null
          rejection_reason?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          card_count?: number
          category?: string
          created_at?: string | null
          description?: string | null
          description_de?: string | null
          description_en?: string | null
          description_es?: string | null
          description_fr?: string | null
          description_it?: string | null
          description_nl?: string | null
          description_no?: string | null
          description_pt?: string | null
          description_ru?: string | null
          description_sv?: string | null
          description_uk?: string | null
          id?: string
          is_active?: boolean | null
          name?: string
          name_de?: string | null
          name_en?: string | null
          name_es?: string | null
          name_fr?: string | null
          name_it?: string | null
          name_nl?: string | null
          name_no?: string | null
          name_pt?: string | null
          name_ru?: string | null
          name_sv?: string | null
          name_uk?: string | null
          original_language?: string
          positions?: Json
          positions_translations?: Json | null
          rating_avg?: number | null
          rating_count?: number | null
          rejection_reason?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      content_bookmarks: {
        Row: {
          content_id: string
          created_at: string | null
          id: string
          user_id: string
        }
        Insert: {
          content_id: string
          created_at?: string | null
          id?: string
          user_id: string
        }
        Update: {
          content_id?: string
          created_at?: string | null
          id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_bookmarks_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "cms_content"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_bookmarks_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "cms_content_public"
            referencedColumns: ["id"]
          },
        ]
      }
      custom_guides: {
        Row: {
          avatar_emoji: string | null
          avatar_image_url: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          full_name: string | null
          greeting: string | null
          guide_id: string
          id: string
          is_active: boolean | null
          is_premium: boolean
          is_system: boolean | null
          name: string
          style: string | null
          system_prompt: string
          tarot_deck: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_emoji?: string | null
          avatar_image_url?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          full_name?: string | null
          greeting?: string | null
          guide_id: string
          id?: string
          is_active?: boolean | null
          is_premium?: boolean
          is_system?: boolean | null
          name: string
          style?: string | null
          system_prompt: string
          tarot_deck?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_emoji?: string | null
          avatar_image_url?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          full_name?: string | null
          greeting?: string | null
          guide_id?: string
          id?: string
          is_active?: boolean | null
          is_premium?: boolean
          is_system?: boolean | null
          name?: string
          style?: string | null
          system_prompt?: string
          tarot_deck?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      custom_spreads: {
        Row: {
          card_count: number
          category_id: string
          created_at: string | null
          created_by: string | null
          custom_fields: Json | null
          description: string | null
          description_de: string | null
          description_en: string | null
          description_es: string | null
          description_fr: string | null
          description_it: string | null
          description_nl: string | null
          description_no: string | null
          description_pt: string | null
          description_ru: string | null
          description_sv: string | null
          description_uk: string | null
          display_order: number | null
          id: string
          is_active: boolean | null
          is_system: boolean | null
          is_template: boolean | null
          name: string
          name_de: string | null
          name_en: string | null
          name_es: string | null
          name_fr: string | null
          name_it: string | null
          name_nl: string | null
          name_no: string | null
          name_pt: string | null
          name_ru: string | null
          name_sv: string | null
          name_uk: string | null
          positions: Json
          spread_id: string
          template_metadata: Json | null
          updated_at: string | null
        }
        Insert: {
          card_count?: number
          category_id: string
          created_at?: string | null
          created_by?: string | null
          custom_fields?: Json | null
          description?: string | null
          description_de?: string | null
          description_en?: string | null
          description_es?: string | null
          description_fr?: string | null
          description_it?: string | null
          description_nl?: string | null
          description_no?: string | null
          description_pt?: string | null
          description_ru?: string | null
          description_sv?: string | null
          description_uk?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          is_system?: boolean | null
          is_template?: boolean | null
          name: string
          name_de?: string | null
          name_en?: string | null
          name_es?: string | null
          name_fr?: string | null
          name_it?: string | null
          name_nl?: string | null
          name_no?: string | null
          name_pt?: string | null
          name_ru?: string | null
          name_sv?: string | null
          name_uk?: string | null
          positions?: Json
          spread_id: string
          template_metadata?: Json | null
          updated_at?: string | null
        }
        Update: {
          card_count?: number
          category_id?: string
          created_at?: string | null
          created_by?: string | null
          custom_fields?: Json | null
          description?: string | null
          description_de?: string | null
          description_en?: string | null
          description_es?: string | null
          description_fr?: string | null
          description_it?: string | null
          description_nl?: string | null
          description_no?: string | null
          description_pt?: string | null
          description_ru?: string | null
          description_sv?: string | null
          description_uk?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean | null
          is_system?: boolean | null
          is_template?: boolean | null
          name?: string
          name_de?: string | null
          name_en?: string | null
          name_es?: string | null
          name_fr?: string | null
          name_it?: string | null
          name_nl?: string | null
          name_no?: string | null
          name_pt?: string | null
          name_ru?: string | null
          name_sv?: string | null
          name_uk?: string | null
          positions?: Json
          spread_id?: string
          template_metadata?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      daily_affirmation_cache: {
        Row: {
          affirmation: string
          cache_date: string
          created_at: string | null
          id: string
          language: string
          theme: string | null
        }
        Insert: {
          affirmation: string
          cache_date?: string
          created_at?: string | null
          id?: string
          language?: string
          theme?: string | null
        }
        Update: {
          affirmation?: string
          cache_date?: string
          created_at?: string | null
          id?: string
          language?: string
          theme?: string | null
        }
        Relationships: []
      }
      energy_costs: {
        Row: {
          cost: number
          created_at: string | null
          description: string | null
          feature_key: string
          id: string
          is_active: boolean
          name_en: string
          name_pl: string
          updated_at: string | null
        }
        Insert: {
          cost?: number
          created_at?: string | null
          description?: string | null
          feature_key: string
          id?: string
          is_active?: boolean
          name_en: string
          name_pl: string
          updated_at?: string | null
        }
        Update: {
          cost?: number
          created_at?: string | null
          description?: string | null
          feature_key?: string
          id?: string
          is_active?: boolean
          name_en?: string
          name_pl?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      energy_packs: {
        Row: {
          created_at: string | null
          display_order: number | null
          id: string
          is_active: boolean
          name_en: string
          name_pl: string
          points: number
          price_pln: number
          stripe_price_id: string | null
        }
        Insert: {
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean
          name_en: string
          name_pl: string
          points: number
          price_pln: number
          stripe_price_id?: string | null
        }
        Update: {
          created_at?: string | null
          display_order?: number | null
          id?: string
          is_active?: boolean
          name_en?: string
          name_pl?: string
          points?: number
          price_pln?: number
          stripe_price_id?: string | null
        }
        Relationships: []
      }
      energy_transactions: {
        Row: {
          balance_after: number
          created_at: string | null
          feature_key: string | null
          id: string
          metadata: Json | null
          points_change: number
          type: string
          user_id: string
        }
        Insert: {
          balance_after: number
          created_at?: string | null
          feature_key?: string | null
          id?: string
          metadata?: Json | null
          points_change: number
          type: string
          user_id: string
        }
        Update: {
          balance_after?: number
          created_at?: string | null
          feature_key?: string | null
          id?: string
          metadata?: Json | null
          points_change?: number
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      generated_card_images: {
        Row: {
          card_id: string
          created_at: string | null
          deck_style_id: string
          generation_prompt: string | null
          id: string
          image_url: string
          updated_at: string | null
        }
        Insert: {
          card_id: string
          created_at?: string | null
          deck_style_id: string
          generation_prompt?: string | null
          id?: string
          image_url: string
          updated_at?: string | null
        }
        Update: {
          card_id?: string
          created_at?: string | null
          deck_style_id?: string
          generation_prompt?: string | null
          id?: string
          image_url?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      guide_reviews: {
        Row: {
          accuracy: number | null
          communication: number | null
          created_at: string | null
          flag_reason: string | null
          guide_id: string
          helpfulness: number | null
          id: string
          is_approved: boolean | null
          is_flagged: boolean | null
          journal_entry_id: string | null
          moderated_at: string | null
          moderated_by: string | null
          rating: number
          review_text: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          accuracy?: number | null
          communication?: number | null
          created_at?: string | null
          flag_reason?: string | null
          guide_id: string
          helpfulness?: number | null
          id?: string
          is_approved?: boolean | null
          is_flagged?: boolean | null
          journal_entry_id?: string | null
          moderated_at?: string | null
          moderated_by?: string | null
          rating: number
          review_text?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          accuracy?: number | null
          communication?: number | null
          created_at?: string | null
          flag_reason?: string | null
          guide_id?: string
          helpfulness?: number | null
          id?: string
          is_approved?: boolean | null
          is_flagged?: boolean | null
          journal_entry_id?: string | null
          moderated_at?: string | null
          moderated_by?: string | null
          rating?: number
          review_text?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mentor_reviews_journal_entry_id_fkey"
            columns: ["journal_entry_id"]
            isOneToOne: false
            referencedRelation: "journal_entries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mentor_reviews_mentor_id_fkey"
            columns: ["guide_id"]
            isOneToOne: false
            referencedRelation: "custom_guides"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mentor_reviews_mentor_id_fkey"
            columns: ["guide_id"]
            isOneToOne: false
            referencedRelation: "custom_guides_public"
            referencedColumns: ["id"]
          },
        ]
      }
      guide_spread_assignments: {
        Row: {
          created_at: string | null
          guide_id: string
          id: string
          priority: number | null
          reason: string | null
          spread_id: string
        }
        Insert: {
          created_at?: string | null
          guide_id: string
          id?: string
          priority?: number | null
          reason?: string | null
          spread_id: string
        }
        Update: {
          created_at?: string | null
          guide_id?: string
          id?: string
          priority?: number | null
          reason?: string | null
          spread_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mentor_spread_assignments_mentor_id_fkey"
            columns: ["guide_id"]
            isOneToOne: false
            referencedRelation: "custom_guides"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mentor_spread_assignments_mentor_id_fkey"
            columns: ["guide_id"]
            isOneToOne: false
            referencedRelation: "custom_guides_public"
            referencedColumns: ["id"]
          },
        ]
      }
      horoscope_cache: {
        Row: {
          action: string | null
          best_action_days: string | null
          cache_date: string
          closing_theme: string | null
          compatibility: string | null
          created_at: string | null
          energy_points: Json | null
          focus_area: string | null
          horoscope_text: string
          id: string
          key_areas: Json | null
          language: string
          lucky_color: string | null
          lucky_number: number | null
          mode: string
          month_theme: string | null
          mood: string | null
          opening_theme: string | null
          reading_guidance: string | null
          reflection_days: string | null
          tarot_questions: string | null
          tarot_suggestion: string | null
          thematic_focus: string
          theme: string | null
          watch: string | null
          week_theme: string | null
          year_challenges: string | null
          year_key_months: string | null
          year_opportunities: string | null
          year_theme: string | null
          zodiac_sign: string
        }
        Insert: {
          action?: string | null
          best_action_days?: string | null
          cache_date?: string
          closing_theme?: string | null
          compatibility?: string | null
          created_at?: string | null
          energy_points?: Json | null
          focus_area?: string | null
          horoscope_text: string
          id?: string
          key_areas?: Json | null
          language?: string
          lucky_color?: string | null
          lucky_number?: number | null
          mode?: string
          month_theme?: string | null
          mood?: string | null
          opening_theme?: string | null
          reading_guidance?: string | null
          reflection_days?: string | null
          tarot_questions?: string | null
          tarot_suggestion?: string | null
          thematic_focus?: string
          theme?: string | null
          watch?: string | null
          week_theme?: string | null
          year_challenges?: string | null
          year_key_months?: string | null
          year_opportunities?: string | null
          year_theme?: string | null
          zodiac_sign: string
        }
        Update: {
          action?: string | null
          best_action_days?: string | null
          cache_date?: string
          closing_theme?: string | null
          compatibility?: string | null
          created_at?: string | null
          energy_points?: Json | null
          focus_area?: string | null
          horoscope_text?: string
          id?: string
          key_areas?: Json | null
          language?: string
          lucky_color?: string | null
          lucky_number?: number | null
          mode?: string
          month_theme?: string | null
          mood?: string | null
          opening_theme?: string | null
          reading_guidance?: string | null
          reflection_days?: string | null
          tarot_questions?: string | null
          tarot_suggestion?: string | null
          thematic_focus?: string
          theme?: string | null
          watch?: string | null
          week_theme?: string | null
          year_challenges?: string | null
          year_key_months?: string | null
          year_opportunities?: string | null
          year_theme?: string | null
          zodiac_sign?: string
        }
        Relationships: []
      }
      journal_entries: {
        Row: {
          ai_analysis: string | null
          astro_context: Json | null
          cards: string[]
          conversation_data: Json | null
          created_at: string
          deck_style_id: string | null
          entry_type: string
          guide_id: string | null
          id: string
          is_favorite: boolean | null
          moon_phase_id: string | null
          notes: string | null
          question: string | null
          spread_name: string
          spread_session_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          ai_analysis?: string | null
          astro_context?: Json | null
          cards?: string[]
          conversation_data?: Json | null
          created_at?: string
          deck_style_id?: string | null
          entry_type?: string
          guide_id?: string | null
          id?: string
          is_favorite?: boolean | null
          moon_phase_id?: string | null
          notes?: string | null
          question?: string | null
          spread_name: string
          spread_session_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_analysis?: string | null
          astro_context?: Json | null
          cards?: string[]
          conversation_data?: Json | null
          created_at?: string
          deck_style_id?: string | null
          entry_type?: string
          guide_id?: string | null
          id?: string
          is_favorite?: boolean | null
          moon_phase_id?: string | null
          notes?: string | null
          question?: string | null
          spread_name?: string
          spread_session_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      lesson_progress: {
        Row: {
          completed_at: string
          created_at: string
          exercises_completed: Json | null
          id: string
          lesson_id: string
          quiz_score: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          completed_at?: string
          created_at?: string
          exercises_completed?: Json | null
          id?: string
          lesson_id: string
          quiz_score?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string
          created_at?: string
          exercises_completed?: Json | null
          id?: string
          lesson_id?: string
          quiz_score?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mentor_availability: {
        Row: {
          created_at: string | null
          day_of_week: number | null
          end_time: string
          id: string
          is_available: boolean | null
          is_recurring: boolean | null
          mentor_id: string
          specific_date: string | null
          start_time: string
        }
        Insert: {
          created_at?: string | null
          day_of_week?: number | null
          end_time: string
          id?: string
          is_available?: boolean | null
          is_recurring?: boolean | null
          mentor_id: string
          specific_date?: string | null
          start_time: string
        }
        Update: {
          created_at?: string | null
          day_of_week?: number | null
          end_time?: string
          id?: string
          is_available?: boolean | null
          is_recurring?: boolean | null
          mentor_id?: string
          specific_date?: string | null
          start_time?: string
        }
        Relationships: [
          {
            foreignKeyName: "mentor_availability_mentor_id_fkey"
            columns: ["mentor_id"]
            isOneToOne: false
            referencedRelation: "mentor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      mentor_bookings: {
        Row: {
          cancellation_reason: string | null
          created_at: string | null
          duration_minutes: number
          id: string
          mentor_id: string
          notes: string | null
          price_pln: number | null
          scheduled_at: string
          service_id: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          cancellation_reason?: string | null
          created_at?: string | null
          duration_minutes: number
          id?: string
          mentor_id: string
          notes?: string | null
          price_pln?: number | null
          scheduled_at: string
          service_id?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancellation_reason?: string | null
          created_at?: string | null
          duration_minutes?: number
          id?: string
          mentor_id?: string
          notes?: string | null
          price_pln?: number | null
          scheduled_at?: string
          service_id?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mentor_bookings_mentor_id_fkey"
            columns: ["mentor_id"]
            isOneToOne: false
            referencedRelation: "mentor_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mentor_bookings_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "mentor_services"
            referencedColumns: ["id"]
          },
        ]
      }
      mentor_conversations: {
        Row: {
          created_at: string
          id: string
          mentor_id: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          mentor_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          mentor_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      mentor_messages: {
        Row: {
          cards: Json | null
          content: string
          conversation_id: string
          created_at: string
          id: string
          is_read: boolean
          sender_id: string
        }
        Insert: {
          cards?: Json | null
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          is_read?: boolean
          sender_id: string
        }
        Update: {
          cards?: Json | null
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          is_read?: boolean
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mentor_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "mentor_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      mentor_profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          created_at: string | null
          id: string
          is_active: boolean | null
          is_verified: boolean | null
          languages: string[] | null
          rating_avg: number | null
          rating_count: number | null
          sessions_count: number | null
          short_description: string | null
          specializations: string[] | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          is_verified?: boolean | null
          languages?: string[] | null
          rating_avg?: number | null
          rating_count?: number | null
          sessions_count?: number | null
          short_description?: string | null
          specializations?: string[] | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          is_verified?: boolean | null
          languages?: string[] | null
          rating_avg?: number | null
          rating_count?: number | null
          sessions_count?: number | null
          short_description?: string | null
          specializations?: string[] | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mentor_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "mentor_profiles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "user_public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      mentor_services: {
        Row: {
          created_at: string | null
          description: string | null
          display_order: number | null
          duration_minutes: number
          id: string
          is_active: boolean | null
          mentor_id: string
          name: string
          price_pln: number
          service_type: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          duration_minutes: number
          id?: string
          is_active?: boolean | null
          mentor_id: string
          name: string
          price_pln: number
          service_type: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          description?: string | null
          display_order?: number | null
          duration_minutes?: number
          id?: string
          is_active?: boolean | null
          mentor_id?: string
          name?: string
          price_pln?: number
          service_type?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mentor_services_mentor_id_fkey"
            columns: ["mentor_id"]
            isOneToOne: false
            referencedRelation: "mentor_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      message_reports: {
        Row: {
          admin_notes: string | null
          conversation_partner_id: string
          created_at: string
          description: string | null
          id: string
          message_id: string | null
          reason: string
          reported_user_id: string
          reporter_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
        }
        Insert: {
          admin_notes?: string | null
          conversation_partner_id: string
          created_at?: string
          description?: string | null
          id?: string
          message_id?: string | null
          reason: string
          reported_user_id: string
          reporter_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Update: {
          admin_notes?: string | null
          conversation_partner_id?: string
          created_at?: string
          description?: string | null
          id?: string
          message_id?: string | null
          reason?: string
          reported_user_id?: string
          reporter_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_reports_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "user_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      moon_cycle_logs: {
        Row: {
          created_at: string
          energy_level: number | null
          id: string
          log_date: string
          mood: string | null
          notes: string | null
          phase_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          energy_level?: number | null
          id?: string
          log_date?: string
          mood?: string | null
          notes?: string | null
          phase_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          energy_level?: number | null
          id?: string
          log_date?: string
          mood?: string | null
          notes?: string | null
          phase_id?: string
          user_id?: string
        }
        Relationships: []
      }
      natal_chart_cache: {
        Row: {
          birth_date: string
          birth_latitude: number | null
          birth_longitude: number | null
          birth_place: string | null
          birth_time: string | null
          chart_data: Json
          created_at: string
          id: string
          language: string
          updated_at: string
          user_id: string
        }
        Insert: {
          birth_date: string
          birth_latitude?: number | null
          birth_longitude?: number | null
          birth_place?: string | null
          birth_time?: string | null
          chart_data: Json
          created_at?: string
          id?: string
          language?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          birth_date?: string
          birth_latitude?: number | null
          birth_longitude?: number | null
          birth_place?: string | null
          birth_time?: string | null
          chart_data?: Json
          created_at?: string
          id?: string
          language?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      personal_forecast_cache: {
        Row: {
          cache_date: string
          created_at: string
          forecast_data: Json
          id: string
          language: string
          mode: string
          user_id: string
          zodiac_sign: string
        }
        Insert: {
          cache_date?: string
          created_at?: string
          forecast_data: Json
          id?: string
          language?: string
          mode?: string
          user_id: string
          zodiac_sign: string
        }
        Update: {
          cache_date?: string
          created_at?: string
          forecast_data?: Json
          id?: string
          language?: string
          mode?: string
          user_id?: string
          zodiac_sign?: string
        }
        Relationships: []
      }
      premium_feature_settings: {
        Row: {
          description: string | null
          feature_key: string
          free_limit: number | null
          id: string
          is_premium: boolean
          premium_limit: number | null
          updated_at: string
        }
        Insert: {
          description?: string | null
          feature_key: string
          free_limit?: number | null
          id?: string
          is_premium?: boolean
          premium_limit?: number | null
          updated_at?: string
        }
        Update: {
          description?: string | null
          feature_key?: string
          free_limit?: number | null
          id?: string
          is_premium?: boolean
          premium_limit?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          accent_color: string | null
          avatar_type: string | null
          avatar_url: string | null
          bio: string | null
          birth_date: string | null
          birth_date_changed: boolean
          birth_latitude: number | null
          birth_longitude: number | null
          birth_place: string | null
          birth_time: string | null
          created_at: string
          custom_theme: Json | null
          display_name: string | null
          favorite_guide_id: string | null
          font_size: string | null
          gender: string | null
          id: string
          moon_display_mode: string
          notification_astro_alerts: boolean | null
          notification_bookings: boolean | null
          notification_content: boolean | null
          notification_mentor_messages: boolean | null
          notification_moon_phases: boolean
          notification_system: boolean | null
          notification_user_messages: boolean | null
          notifications_enabled: boolean | null
          onboarding_completed: boolean | null
          preferred_language: string | null
          privacy_show_bio: boolean
          privacy_show_birth_date: boolean | null
          privacy_show_birth_place: boolean
          privacy_show_email: boolean | null
          privacy_show_gender: boolean | null
          privacy_show_join_date: boolean | null
          privacy_show_zodiac: boolean
          sound_enabled: boolean | null
          theme_id: string | null
          updated_at: string
          user_id: string
          username_changed: boolean | null
        }
        Insert: {
          accent_color?: string | null
          avatar_type?: string | null
          avatar_url?: string | null
          bio?: string | null
          birth_date?: string | null
          birth_date_changed?: boolean
          birth_latitude?: number | null
          birth_longitude?: number | null
          birth_place?: string | null
          birth_time?: string | null
          created_at?: string
          custom_theme?: Json | null
          display_name?: string | null
          favorite_guide_id?: string | null
          font_size?: string | null
          gender?: string | null
          id?: string
          moon_display_mode?: string
          notification_astro_alerts?: boolean | null
          notification_bookings?: boolean | null
          notification_content?: boolean | null
          notification_mentor_messages?: boolean | null
          notification_moon_phases?: boolean
          notification_system?: boolean | null
          notification_user_messages?: boolean | null
          notifications_enabled?: boolean | null
          onboarding_completed?: boolean | null
          preferred_language?: string | null
          privacy_show_bio?: boolean
          privacy_show_birth_date?: boolean | null
          privacy_show_birth_place?: boolean
          privacy_show_email?: boolean | null
          privacy_show_gender?: boolean | null
          privacy_show_join_date?: boolean | null
          privacy_show_zodiac?: boolean
          sound_enabled?: boolean | null
          theme_id?: string | null
          updated_at?: string
          user_id: string
          username_changed?: boolean | null
        }
        Update: {
          accent_color?: string | null
          avatar_type?: string | null
          avatar_url?: string | null
          bio?: string | null
          birth_date?: string | null
          birth_date_changed?: boolean
          birth_latitude?: number | null
          birth_longitude?: number | null
          birth_place?: string | null
          birth_time?: string | null
          created_at?: string
          custom_theme?: Json | null
          display_name?: string | null
          favorite_guide_id?: string | null
          font_size?: string | null
          gender?: string | null
          id?: string
          moon_display_mode?: string
          notification_astro_alerts?: boolean | null
          notification_bookings?: boolean | null
          notification_content?: boolean | null
          notification_mentor_messages?: boolean | null
          notification_moon_phases?: boolean
          notification_system?: boolean | null
          notification_user_messages?: boolean | null
          notifications_enabled?: boolean | null
          onboarding_completed?: boolean | null
          preferred_language?: string | null
          privacy_show_bio?: boolean
          privacy_show_birth_date?: boolean | null
          privacy_show_birth_place?: boolean
          privacy_show_email?: boolean | null
          privacy_show_gender?: boolean | null
          privacy_show_join_date?: boolean | null
          privacy_show_zodiac?: boolean
          sound_enabled?: boolean | null
          theme_id?: string | null
          updated_at?: string
          user_id?: string
          username_changed?: boolean | null
        }
        Relationships: []
      }
      prompt_versions: {
        Row: {
          content: string
          created_at: string
          created_by: string | null
          id: string
          is_active: boolean
          name: string
          version: number
        }
        Insert: {
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name: string
          version: number
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          is_active?: boolean
          name?: string
          version?: number
        }
        Relationships: []
      }
      push_tokens: {
        Row: {
          created_at: string
          device_info: Json | null
          id: string
          is_active: boolean | null
          platform: string
          token: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          device_info?: Json | null
          id?: string
          is_active?: boolean | null
          platform: string
          token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          device_info?: Json | null
          id?: string
          is_active?: boolean | null
          platform?: string
          token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "push_tokens_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "push_tokens_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_public_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      shared_themes: {
        Row: {
          colors: Json
          created_at: string | null
          description: string | null
          id: string
          is_light: boolean | null
          is_public: boolean | null
          likes_count: number | null
          name: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          colors: Json
          created_at?: string | null
          description?: string | null
          id?: string
          is_light?: boolean | null
          is_public?: boolean | null
          likes_count?: number | null
          name: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          colors?: Json
          created_at?: string | null
          description?: string | null
          id?: string
          is_light?: boolean | null
          is_public?: boolean | null
          likes_count?: number | null
          name?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      spread_sessions: {
        Row: {
          ai_suggested_guide_id: string | null
          ai_suggestion_accepted: boolean | null
          category_id: string
          created_at: string | null
          custom_field_values: Json | null
          deck_style_id: string | null
          drawn_cards: Json
          follow_up_cards: Json | null
          follow_up_count: number | null
          guide_id: string
          id: string
          is_completed: boolean | null
          journal_entry_id: string | null
          max_follow_ups: number | null
          messages: Json | null
          spread_id: string
          spread_name: string
          updated_at: string | null
          user_id: string
          user_intention: string | null
        }
        Insert: {
          ai_suggested_guide_id?: string | null
          ai_suggestion_accepted?: boolean | null
          category_id: string
          created_at?: string | null
          custom_field_values?: Json | null
          deck_style_id?: string | null
          drawn_cards?: Json
          follow_up_cards?: Json | null
          follow_up_count?: number | null
          guide_id: string
          id?: string
          is_completed?: boolean | null
          journal_entry_id?: string | null
          max_follow_ups?: number | null
          messages?: Json | null
          spread_id: string
          spread_name: string
          updated_at?: string | null
          user_id: string
          user_intention?: string | null
        }
        Update: {
          ai_suggested_guide_id?: string | null
          ai_suggestion_accepted?: boolean | null
          category_id?: string
          created_at?: string | null
          custom_field_values?: Json | null
          deck_style_id?: string | null
          drawn_cards?: Json
          follow_up_cards?: Json | null
          follow_up_count?: number | null
          guide_id?: string
          id?: string
          is_completed?: boolean | null
          journal_entry_id?: string | null
          max_follow_ups?: number | null
          messages?: Json | null
          spread_id?: string
          spread_name?: string
          updated_at?: string | null
          user_id?: string
          user_intention?: string | null
        }
        Relationships: []
      }
      system_config: {
        Row: {
          config: Json
          id: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          config?: Json
          id: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          config?: Json
          id?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      theme_likes: {
        Row: {
          created_at: string | null
          id: string
          theme_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          theme_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          theme_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "theme_likes_theme_id_fkey"
            columns: ["theme_id"]
            isOneToOne: false
            referencedRelation: "shared_themes"
            referencedColumns: ["id"]
          },
        ]
      }
      usage_limits: {
        Row: {
          ai_requests_used: number | null
          created_at: string | null
          follow_ups_used: number | null
          id: string
          limit_date: string
          spreads_used: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          ai_requests_used?: number | null
          created_at?: string | null
          follow_ups_used?: number | null
          id?: string
          limit_date?: string
          spreads_used?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          ai_requests_used?: number | null
          created_at?: string | null
          follow_ups_used?: number | null
          id?: string
          limit_date?: string
          spreads_used?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_consents: {
        Row: {
          analytics_opt_in: boolean
          consent_version: string
          memory_opt_in: boolean
          updated_at: string
          user_id: string
        }
        Insert: {
          analytics_opt_in?: boolean
          consent_version?: string
          memory_opt_in?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          analytics_opt_in?: boolean
          consent_version?: string
          memory_opt_in?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_energy: {
        Row: {
          bonus_points: number
          created_at: string | null
          daily_points: number
          id: string
          last_reset_date: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          bonus_points?: number
          created_at?: string | null
          daily_points?: number
          id?: string
          last_reset_date?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          bonus_points?: number
          created_at?: string | null
          daily_points?: number
          id?: string
          last_reset_date?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_memory_items: {
        Row: {
          confidence: number
          created_at: string
          expires_at: string | null
          id: string
          key: string
          source: string
          type: string
          user_id: string
          value: string
        }
        Insert: {
          confidence?: number
          created_at?: string
          expires_at?: string | null
          id?: string
          key: string
          source?: string
          type: string
          user_id: string
          value: string
        }
        Update: {
          confidence?: number
          created_at?: string
          expires_at?: string | null
          id?: string
          key?: string
          source?: string
          type?: string
          user_id?: string
          value?: string
        }
        Relationships: []
      }
      user_memory_summary: {
        Row: {
          summary: string
          updated_at: string
          user_id: string
        }
        Insert: {
          summary?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          summary?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_messages: {
        Row: {
          content: string
          created_at: string | null
          id: string
          is_deleted_by_recipient: boolean | null
          is_deleted_by_sender: boolean | null
          is_read: boolean | null
          parent_message_id: string | null
          recipient_id: string
          recipient_type: string
          sender_id: string
          subject: string
          updated_at: string | null
        }
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          is_deleted_by_recipient?: boolean | null
          is_deleted_by_sender?: boolean | null
          is_read?: boolean | null
          parent_message_id?: string | null
          recipient_id: string
          recipient_type?: string
          sender_id: string
          subject: string
          updated_at?: string | null
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          is_deleted_by_recipient?: boolean | null
          is_deleted_by_sender?: boolean | null
          is_read?: boolean | null
          parent_message_id?: string | null
          recipient_id?: string
          recipient_type?: string
          sender_id?: string
          subject?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "user_messages_parent_message_id_fkey"
            columns: ["parent_message_id"]
            isOneToOne: false
            referencedRelation: "user_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      user_notifications: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_read: boolean
          metadata: Json | null
          title: string
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_read?: boolean
          metadata?: Json | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_read?: boolean
          metadata?: Json | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          answer_length: string
          language: string
          preferred_guide: string | null
          tone: string
          updated_at: string
          user_id: string
        }
        Insert: {
          answer_length?: string
          language?: string
          preferred_guide?: string | null
          tone?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          answer_length?: string
          language?: string
          preferred_guide?: string | null
          tone?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_subscriptions: {
        Row: {
          cancelled_at: string | null
          created_at: string | null
          expires_at: string | null
          id: string
          plan_type: string
          started_at: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          cancelled_at?: string | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          plan_type?: string
          started_at?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancelled_at?: string | null
          created_at?: string | null
          expires_at?: string | null
          id?: string
          plan_type?: string
          started_at?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      cms_content_public: {
        Row: {
          author_display_name: string | null
          category_id: string | null
          content: Json | null
          content_type: string | null
          created_at: string | null
          excerpt: Json | null
          featured_image: string | null
          id: string | null
          published_at: string | null
          related_guide_id: string | null
          related_spread_id: string | null
          scheduled_for: string | null
          seo_description: Json | null
          seo_title: Json | null
          slug: string | null
          status: string | null
          title: Json | null
          updated_at: string | null
          view_count: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cms_content_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "cms_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cms_content_related_spread_id_fkey"
            columns: ["related_spread_id"]
            isOneToOne: false
            referencedRelation: "custom_spreads"
            referencedColumns: ["id"]
          },
        ]
      }
      community_spreads_public: {
        Row: {
          author_display_name: string | null
          card_count: number | null
          category: string | null
          created_at: string | null
          description: string | null
          description_de: string | null
          description_en: string | null
          description_es: string | null
          description_fr: string | null
          description_it: string | null
          description_nl: string | null
          description_no: string | null
          description_pt: string | null
          description_ru: string | null
          description_sv: string | null
          description_uk: string | null
          id: string | null
          is_active: boolean | null
          name: string | null
          name_de: string | null
          name_en: string | null
          name_es: string | null
          name_fr: string | null
          name_it: string | null
          name_nl: string | null
          name_no: string | null
          name_pt: string | null
          name_ru: string | null
          name_sv: string | null
          name_uk: string | null
          original_language: string | null
          positions: Json | null
          positions_translations: Json | null
          rating_avg: number | null
          rating_count: number | null
          rejection_reason: string | null
          status: string | null
          updated_at: string | null
          user_id: string | null
        }
        Relationships: []
      }
      custom_guides_public: {
        Row: {
          avatar_emoji: string | null
          avatar_image_url: string | null
          created_at: string | null
          description: string | null
          full_name: string | null
          greeting: string | null
          guide_id: string | null
          id: string | null
          is_active: boolean | null
          is_system: boolean | null
          name: string | null
          style: string | null
          tarot_deck: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_emoji?: string | null
          avatar_image_url?: string | null
          created_at?: string | null
          description?: string | null
          full_name?: string | null
          greeting?: string | null
          guide_id?: string | null
          id?: string | null
          is_active?: boolean | null
          is_system?: boolean | null
          name?: string | null
          style?: string | null
          tarot_deck?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_emoji?: string | null
          avatar_image_url?: string | null
          created_at?: string | null
          description?: string | null
          full_name?: string | null
          greeting?: string | null
          guide_id?: string | null
          id?: string | null
          is_active?: boolean | null
          is_system?: boolean | null
          name?: string | null
          style?: string | null
          tarot_deck?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      generated_card_images_public: {
        Row: {
          card_id: string | null
          created_at: string | null
          deck_style_id: string | null
          id: string | null
          image_url: string | null
          updated_at: string | null
        }
        Insert: {
          card_id?: string | null
          created_at?: string | null
          deck_style_id?: string | null
          id?: string | null
          image_url?: string | null
          updated_at?: string | null
        }
        Update: {
          card_id?: string | null
          created_at?: string | null
          deck_style_id?: string | null
          id?: string | null
          image_url?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      user_public_profiles: {
        Row: {
          avatar_type: string | null
          avatar_url: string | null
          birth_date: string | null
          display_name: string | null
          gender: string | null
          member_since: string | null
          user_id: string | null
        }
        Insert: {
          avatar_type?: string | null
          avatar_url?: string | null
          birth_date?: never
          display_name?: string | null
          gender?: never
          member_since?: never
          user_id?: string | null
        }
        Update: {
          avatar_type?: string | null
          avatar_url?: string | null
          birth_date?: never
          display_name?: string | null
          gender?: never
          member_since?: never
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      check_username_available: {
        Args: { current_user_id: string; target_username: string }
        Returns: boolean
      }
      cleanup_expired_blocks: { Args: never; Returns: undefined }
      generate_unique_username: { Args: never; Returns: string }
      get_public_profile: { Args: { target_user_id: string }; Returns: Json }
      get_roles_for_users: {
        Args: { _user_ids: string[] }
        Returns: {
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }[]
      }
      get_user_ids_by_role: {
        Args: { _role: Database["public"]["Enums"]["app_role"] }
        Returns: {
          user_id: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user" | "mentor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user", "mentor"],
    },
  },
} as const
