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
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      audit_logs: {
        Row: {
          action_type: string
          created_at: string | null
          id: string
          ip_address: unknown
          new_values: Json | null
          old_values: Json | null
          record_id: string | null
          table_name: string
          timestamp: string | null
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          action_type: string
          created_at?: string | null
          id?: string
          ip_address?: unknown
          new_values?: Json | null
          old_values?: Json | null
          record_id?: string | null
          table_name: string
          timestamp?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action_type?: string
          created_at?: string | null
          id?: string
          ip_address?: unknown
          new_values?: Json | null
          old_values?: Json | null
          record_id?: string | null
          table_name?: string
          timestamp?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      auth_rate_limit: {
        Row: {
          attempt_type: string
          attempts_count: number | null
          blocked_until: string | null
          created_at: string | null
          id: string
          ip_address: unknown
          updated_at: string | null
          window_start: string | null
        }
        Insert: {
          attempt_type: string
          attempts_count?: number | null
          blocked_until?: string | null
          created_at?: string | null
          id?: string
          ip_address: unknown
          updated_at?: string | null
          window_start?: string | null
        }
        Update: {
          attempt_type?: string
          attempts_count?: number | null
          blocked_until?: string | null
          created_at?: string | null
          id?: string
          ip_address?: unknown
          updated_at?: string | null
          window_start?: string | null
        }
        Relationships: []
      }
      brand_categories: {
        Row: {
          auto_generated: boolean | null
          brand_name: string
          created_at: string | null
          custom_image_url: string | null
          description: string | null
          display_name: string
          id: string
          is_featured: boolean | null
          is_visible: boolean | null
          sort_order: number | null
          updated_at: string | null
        }
        Insert: {
          auto_generated?: boolean | null
          brand_name: string
          created_at?: string | null
          custom_image_url?: string | null
          description?: string | null
          display_name: string
          id?: string
          is_featured?: boolean | null
          is_visible?: boolean | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Update: {
          auto_generated?: boolean | null
          brand_name?: string
          created_at?: string | null
          custom_image_url?: string | null
          description?: string | null
          display_name?: string
          id?: string
          is_featured?: boolean | null
          is_visible?: boolean | null
          sort_order?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      cart_items: {
        Row: {
          created_at: string
          id: string
          product_id: string
          quantity: number
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          quantity?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          quantity?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cart_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      content_blocks: {
        Row: {
          body: string | null
          content_key: string
          created_at: string
          extra: Json | null
          id: string
          image_url: string | null
          subtitle: string | null
          title: string | null
          updated_at: string
        }
        Insert: {
          body?: string | null
          content_key: string
          created_at?: string
          extra?: Json | null
          id?: string
          image_url?: string | null
          subtitle?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          body?: string | null
          content_key?: string
          created_at?: string
          extra?: Json | null
          id?: string
          image_url?: string | null
          subtitle?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      product_specifications: {
        Row: {
          created_at: string
          group_name: string
          id: string
          key: string
          product_id: string
          sort_order: number
          updated_at: string
          value: string
        }
        Insert: {
          created_at?: string
          group_name: string
          id?: string
          key: string
          product_id: string
          sort_order?: number
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          group_name?: string
          id?: string
          key?: string
          product_id?: string
          sort_order?: number
          updated_at?: string
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_specifications_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          altitude_resistance: string | null
          amplitude: string | null
          amplitude_degrees: string | null
          anti_magnetic: string | null
          anti_magnetic_resistance: string | null
          availability_status: string | null
          badges: string[] | null
          beat_error: string | null
          beat_error_ms: string | null
          bezel_color: string | null
          bezel_material: string | null
          bezel_type: string | null
          box_type: string | null
          bracelet_length: string | null
          bracelet_material: string | null
          bracelet_type: string | null
          bracelet_width: string | null
          brand: string
          buckle_type: string | null
          calendar_type: string | null
          caliber: string | null
          case_back: string | null
          case_color: string | null
          case_diameter: string | null
          case_height: string | null
          case_material: string | null
          case_size: string | null
          case_thickness: string | null
          caseback_material: string | null
          certification: string | null
          chronograph_type: string | null
          clasp_material: string | null
          clasp_type: string | null
          clasp_width: string | null
          collection: string | null
          complications: string[] | null
          country_origin: string | null
          created_at: string
          crown_diameter: string | null
          crown_material: string | null
          crown_type: string | null
          crystal: string | null
          crystal_diameter: string | null
          custom_tags: string[] | null
          date_display: string | null
          description: string | null
          dial_color: string | null
          dial_colors: string[] | null
          dial_finish: string | null
          dial_material: string | null
          dial_pattern: string | null
          discontinued_date: string | null
          documentation: string | null
          features: string[] | null
          frequency: string | null
          frequency_hz: string | null
          glass_type: string | null
          hands_color: string | null
          hands_material: string | null
          hands_type: string | null
          id: string
          image_url: string | null
          images: string[] | null
          included_accessories: string[] | null
          indices_material: string | null
          indices_type: string | null
          is_featured: boolean | null
          is_visible: boolean | null
          jewels: string | null
          jewels_count: string | null
          limited_edition: string | null
          logo_position: string | null
          lug_to_lug: string | null
          lug_width: string | null
          lug_width_mm: string | null
          lume_type: string | null
          luminosity: string | null
          markers_color: string | null
          markers_type: string | null
          material: string | null
          model: string | null
          movement: string | null
          msrp: string | null
          name: string
          numerals_type: string | null
          operating_temperature: string | null
          original_price: number | null
          power_reserve: string | null
          pressure_resistance: string | null
          price: number
          production_year: string | null
          pushers: string | null
          reference_number: string | null
          replacement_model: string | null
          shock_resistance: string | null
          shock_resistant: boolean | null
          sort_order: number | null
          special_features: string[] | null
          specs: Json | null
          status: Database["public"]["Enums"]["product_status"] | null
          stock_quantity: number | null
          stock_status: string | null
          strap_color: string | null
          strap_material: string | null
          subdials: string | null
          temperature_resistance: string | null
          thickness: string | null
          timezone_display: string | null
          updated_at: string
          vibration_resistance: string | null
          warranty: string | null
          watch_type: string | null
          water_resistance: string | null
          water_resistance_atm: string | null
          water_resistance_meters: string | null
          weight: string | null
        }
        Insert: {
          altitude_resistance?: string | null
          amplitude?: string | null
          amplitude_degrees?: string | null
          anti_magnetic?: string | null
          anti_magnetic_resistance?: string | null
          availability_status?: string | null
          badges?: string[] | null
          beat_error?: string | null
          beat_error_ms?: string | null
          bezel_color?: string | null
          bezel_material?: string | null
          bezel_type?: string | null
          box_type?: string | null
          bracelet_length?: string | null
          bracelet_material?: string | null
          bracelet_type?: string | null
          bracelet_width?: string | null
          brand: string
          buckle_type?: string | null
          calendar_type?: string | null
          caliber?: string | null
          case_back?: string | null
          case_color?: string | null
          case_diameter?: string | null
          case_height?: string | null
          case_material?: string | null
          case_size?: string | null
          case_thickness?: string | null
          caseback_material?: string | null
          certification?: string | null
          chronograph_type?: string | null
          clasp_material?: string | null
          clasp_type?: string | null
          clasp_width?: string | null
          collection?: string | null
          complications?: string[] | null
          country_origin?: string | null
          created_at?: string
          crown_diameter?: string | null
          crown_material?: string | null
          crown_type?: string | null
          crystal?: string | null
          crystal_diameter?: string | null
          custom_tags?: string[] | null
          date_display?: string | null
          description?: string | null
          dial_color?: string | null
          dial_colors?: string[] | null
          dial_finish?: string | null
          dial_material?: string | null
          dial_pattern?: string | null
          discontinued_date?: string | null
          documentation?: string | null
          features?: string[] | null
          frequency?: string | null
          frequency_hz?: string | null
          glass_type?: string | null
          hands_color?: string | null
          hands_material?: string | null
          hands_type?: string | null
          id?: string
          image_url?: string | null
          images?: string[] | null
          included_accessories?: string[] | null
          indices_material?: string | null
          indices_type?: string | null
          is_featured?: boolean | null
          is_visible?: boolean | null
          jewels?: string | null
          jewels_count?: string | null
          limited_edition?: string | null
          logo_position?: string | null
          lug_to_lug?: string | null
          lug_width?: string | null
          lug_width_mm?: string | null
          lume_type?: string | null
          luminosity?: string | null
          markers_color?: string | null
          markers_type?: string | null
          material?: string | null
          model?: string | null
          movement?: string | null
          msrp?: string | null
          name: string
          numerals_type?: string | null
          operating_temperature?: string | null
          original_price?: number | null
          power_reserve?: string | null
          pressure_resistance?: string | null
          price: number
          production_year?: string | null
          pushers?: string | null
          reference_number?: string | null
          replacement_model?: string | null
          shock_resistance?: string | null
          shock_resistant?: boolean | null
          sort_order?: number | null
          special_features?: string[] | null
          specs?: Json | null
          status?: Database["public"]["Enums"]["product_status"] | null
          stock_quantity?: number | null
          stock_status?: string | null
          strap_color?: string | null
          strap_material?: string | null
          subdials?: string | null
          temperature_resistance?: string | null
          thickness?: string | null
          timezone_display?: string | null
          updated_at?: string
          vibration_resistance?: string | null
          warranty?: string | null
          watch_type?: string | null
          water_resistance?: string | null
          water_resistance_atm?: string | null
          water_resistance_meters?: string | null
          weight?: string | null
        }
        Update: {
          altitude_resistance?: string | null
          amplitude?: string | null
          amplitude_degrees?: string | null
          anti_magnetic?: string | null
          anti_magnetic_resistance?: string | null
          availability_status?: string | null
          badges?: string[] | null
          beat_error?: string | null
          beat_error_ms?: string | null
          bezel_color?: string | null
          bezel_material?: string | null
          bezel_type?: string | null
          box_type?: string | null
          bracelet_length?: string | null
          bracelet_material?: string | null
          bracelet_type?: string | null
          bracelet_width?: string | null
          brand?: string
          buckle_type?: string | null
          calendar_type?: string | null
          caliber?: string | null
          case_back?: string | null
          case_color?: string | null
          case_diameter?: string | null
          case_height?: string | null
          case_material?: string | null
          case_size?: string | null
          case_thickness?: string | null
          caseback_material?: string | null
          certification?: string | null
          chronograph_type?: string | null
          clasp_material?: string | null
          clasp_type?: string | null
          clasp_width?: string | null
          collection?: string | null
          complications?: string[] | null
          country_origin?: string | null
          created_at?: string
          crown_diameter?: string | null
          crown_material?: string | null
          crown_type?: string | null
          crystal?: string | null
          crystal_diameter?: string | null
          custom_tags?: string[] | null
          date_display?: string | null
          description?: string | null
          dial_color?: string | null
          dial_colors?: string[] | null
          dial_finish?: string | null
          dial_material?: string | null
          dial_pattern?: string | null
          discontinued_date?: string | null
          documentation?: string | null
          features?: string[] | null
          frequency?: string | null
          frequency_hz?: string | null
          glass_type?: string | null
          hands_color?: string | null
          hands_material?: string | null
          hands_type?: string | null
          id?: string
          image_url?: string | null
          images?: string[] | null
          included_accessories?: string[] | null
          indices_material?: string | null
          indices_type?: string | null
          is_featured?: boolean | null
          is_visible?: boolean | null
          jewels?: string | null
          jewels_count?: string | null
          limited_edition?: string | null
          logo_position?: string | null
          lug_to_lug?: string | null
          lug_width?: string | null
          lug_width_mm?: string | null
          lume_type?: string | null
          luminosity?: string | null
          markers_color?: string | null
          markers_type?: string | null
          material?: string | null
          model?: string | null
          movement?: string | null
          msrp?: string | null
          name?: string
          numerals_type?: string | null
          operating_temperature?: string | null
          original_price?: number | null
          power_reserve?: string | null
          pressure_resistance?: string | null
          price?: number
          production_year?: string | null
          pushers?: string | null
          reference_number?: string | null
          replacement_model?: string | null
          shock_resistance?: string | null
          shock_resistant?: boolean | null
          sort_order?: number | null
          special_features?: string[] | null
          specs?: Json | null
          status?: Database["public"]["Enums"]["product_status"] | null
          stock_quantity?: number | null
          stock_status?: string | null
          strap_color?: string | null
          strap_material?: string | null
          subdials?: string | null
          temperature_resistance?: string | null
          thickness?: string | null
          timezone_display?: string | null
          updated_at?: string
          vibration_resistance?: string | null
          warranty?: string | null
          watch_type?: string | null
          water_resistance?: string | null
          water_resistance_atm?: string | null
          water_resistance_meters?: string | null
          weight?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          id: string
          name: string | null
          role: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          name?: string | null
          role?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          name?: string | null
          role?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      security_audit_logs: {
        Row: {
          created_at: string
          details: Json | null
          event_type: string
          id: string
          ip_address: unknown
          severity: string | null
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string
          details?: Json | null
          event_type: string
          id?: string
          ip_address?: unknown
          severity?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          details?: Json | null
          event_type?: string
          id?: string
          ip_address?: unknown
          severity?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          about_text: string | null
          additional_info: string | null
          contact_info: string | null
          created_at: string
          editable_sections: Json | null
          enable_hero_background_blur: boolean | null
          footer_contact_info: Json | null
          footer_custom_links: Json | null
          footer_links: Json
          footer_text: string | null
          hero_background_image_url: string | null
          hero_gallery: Json
          hero_image_url: string | null
          hero_subtitle: string | null
          hero_title: string | null
          hero_watch_image_url: string | null
          homepage_blocks: Json
          id: string
          layout_options: Json | null
          mid_banners: Json
          show_category_carousel: boolean
          show_mid_banners: boolean
          site_title: string | null
          social_links: Json | null
          updated_at: string
        }
        Insert: {
          about_text?: string | null
          additional_info?: string | null
          contact_info?: string | null
          created_at?: string
          editable_sections?: Json | null
          enable_hero_background_blur?: boolean | null
          footer_contact_info?: Json | null
          footer_custom_links?: Json | null
          footer_links?: Json
          footer_text?: string | null
          hero_background_image_url?: string | null
          hero_gallery?: Json
          hero_image_url?: string | null
          hero_subtitle?: string | null
          hero_title?: string | null
          hero_watch_image_url?: string | null
          homepage_blocks?: Json
          id?: string
          layout_options?: Json | null
          mid_banners?: Json
          show_category_carousel?: boolean
          show_mid_banners?: boolean
          site_title?: string | null
          social_links?: Json | null
          updated_at?: string
        }
        Update: {
          about_text?: string | null
          additional_info?: string | null
          contact_info?: string | null
          created_at?: string
          editable_sections?: Json | null
          enable_hero_background_blur?: boolean | null
          footer_contact_info?: Json | null
          footer_custom_links?: Json | null
          footer_links?: Json
          footer_text?: string | null
          hero_background_image_url?: string | null
          hero_gallery?: Json
          hero_image_url?: string | null
          hero_subtitle?: string | null
          hero_title?: string | null
          hero_watch_image_url?: string | null
          homepage_blocks?: Json
          id?: string
          layout_options?: Json | null
          mid_banners?: Json
          show_category_carousel?: boolean
          show_mid_banners?: boolean
          site_title?: string | null
          social_links?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      add_user_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: undefined
      }
      generate_whatsapp_link: { Args: { cart_data: Json }; Returns: string }
      get_content_block_public: {
        Args: { p_content_key: string }
        Returns: {
          body: string
          content_key: string
          extra: Json
          image_url: string
          subtitle: string
          title: string
        }[]
      }
      get_site_settings_public: {
        Args: never
        Returns: {
          about_text: string
          additional_info: string
          contact_info: string
          editable_sections: Json
          enable_hero_background_blur: boolean
          footer_contact_info: Json
          footer_custom_links: Json
          footer_links: Json
          footer_text: string
          hero_background_image_url: string
          hero_gallery: Json
          hero_image_url: string
          hero_subtitle: string
          hero_title: string
          hero_watch_image_url: string
          homepage_blocks: Json
          layout_options: Json
          mid_banners: Json
          show_category_carousel: boolean
          show_mid_banners: boolean
          site_title: string
          social_links: Json
        }[]
      }
      get_site_settings_public_secure: {
        Args: never
        Returns: {
          about_text: string
          editable_sections: Json
          enable_hero_background_blur: boolean
          footer_links: Json
          footer_text: string
          hero_background_image_url: string
          hero_gallery: Json
          hero_image_url: string
          hero_subtitle: string
          hero_title: string
          hero_watch_image_url: string
          homepage_blocks: Json
          layout_options: Json
          mid_banners: Json
          show_category_carousel: boolean
          show_mid_banners: boolean
          site_title: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: { user_id: string }; Returns: boolean }
      is_super_admin: { Args: { user_id: string }; Returns: boolean }
      log_admin_action: {
        Args: {
          action_type: string
          details?: Json
          record_id: string
          table_name: string
        }
        Returns: undefined
      }
      log_admin_action_enhanced: {
        Args: {
          action_type: string
          details?: Json
          record_id: string
          table_name: string
        }
        Returns: undefined
      }
      log_security_event: {
        Args: { p_details?: Json; p_event_type: string; p_severity?: string }
        Returns: undefined
      }
      log_security_event_enhanced: {
        Args: { p_details?: Json; p_event_type: string; p_severity?: string }
        Returns: undefined
      }
      remove_user_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: undefined
      }
      search_products_json: {
        Args: { result_limit?: number; search_term: string }
        Returns: Json
      }
      search_products_secure: {
        Args: { result_limit?: number; search_term: string }
        Returns: {
          brand: string
          created_at: string
          description: string
          id: string
          image_url: string
          images: string[]
          name: string
          price: number
        }[]
      }
      update_user_role: {
        Args: { new_role: string; target_user_id: string }
        Returns: boolean
      }
      update_user_role_secure: {
        Args: { new_role: string; target_user_id: string }
        Returns: boolean
      }
      upsert_content_block: {
        Args: { data: Json; p_content_key: string }
        Returns: {
          body: string | null
          content_key: string
          created_at: string
          extra: Json | null
          id: string
          image_url: string | null
          subtitle: string | null
          title: string | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "content_blocks"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      upsert_site_settings: {
        Args: { new_settings: Json }
        Returns: {
          about_text: string | null
          additional_info: string | null
          contact_info: string | null
          created_at: string
          editable_sections: Json | null
          enable_hero_background_blur: boolean | null
          footer_contact_info: Json | null
          footer_custom_links: Json | null
          footer_links: Json
          footer_text: string | null
          hero_background_image_url: string | null
          hero_gallery: Json
          hero_image_url: string | null
          hero_subtitle: string | null
          hero_title: string | null
          hero_watch_image_url: string | null
          homepage_blocks: Json
          id: string
          layout_options: Json | null
          mid_banners: Json
          show_category_carousel: boolean
          show_mid_banners: boolean
          site_title: string | null
          social_links: Json | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "site_settings"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      app_role: "admin" | "user"
      product_status: "active" | "inactive" | "out_of_stock"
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
      app_role: ["admin", "user"],
      product_status: ["active", "inactive", "out_of_stock"],
    },
  },
} as const
