import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseKey)

export const base44 = {
  entities: {
    Product: {
      list: async (order = '-created_at', limit = 200) => {
        const col = order.startsWith('-') ? order.slice(1) : order
        const asc = !order.startsWith('-')
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order(col, { ascending: asc })
          .limit(limit)
        if (error) throw error
        return data
      },
      filter: async (filters = {}, order = '-created_at', limit = 100) => {
        const col = order.startsWith('-') ? order.slice(1) : order
        const asc = !order.startsWith('-')
        let query = supabase.from('products').select('*')
        Object.entries(filters).forEach(([key, value]) => {
          query = query.eq(key, value)
        })
        const { data, error } = await query
          .order(col, { ascending: asc })
          .limit(limit)
        if (error) throw error
        return data
      },
      create: async (data) => {
        const { data: result, error } = await supabase
          .from('products')
          .insert(data)
          .select()
          .single()
        if (error) throw error
        return result
      },
      update: async (id, data) => {
        const { data: result, error } = await supabase
          .from('products')
          .update(data)
          .eq('id', id)
          .select()
          .single()
        if (error) throw error
        return result
      },
      delete: async (id) => {
        const { error } = await supabase
          .from('products')
          .delete()
          .eq('id', id)
        if (error) throw error
      },
      // Supabase n'a pas de subscribe natif comme Base44
      // On utilise le realtime de Supabase
      subscribe: (callback) => {
        const channel = supabase
          .channel('products-changes')
          .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, (payload) => {
            if (payload.eventType === 'INSERT') callback({ type: 'create', data: payload.new })
            else if (payload.eventType === 'UPDATE') callback({ type: 'update', id: payload.new.id, data: payload.new })
            else if (payload.eventType === 'DELETE') callback({ type: 'delete', id: payload.old.id })
          })
          .subscribe()
        // Retourne la fonction de désabonnement
        return () => supabase.removeChannel(channel)
      }
    },

    Order: {
      list: async (order = '-created_at', limit = 200) => {
        const col = order.startsWith('-') ? order.slice(1) : order
        const asc = !order.startsWith('-')
        const { data, error } = await supabase
          .from('orders')
          .select('*')
          .order(col, { ascending: asc })
          .limit(limit)
        if (error) throw error
        return data
      },
      create: async (data) => {
        const { data: result, error } = await supabase
          .from('orders')
          .insert(data)
          .select()
          .single()
        if (error) throw error
        return result
      },
      update: async (id, data) => {
        const { data: result, error } = await supabase
          .from('orders')
          .update(data)
          .eq('id', id)
          .select()
          .single()
        if (error) throw error
        return result
      },
      delete: async (id) => {
        const { error } = await supabase
          .from('orders')
          .delete()
          .eq('id', id)
        if (error) throw error
      }
    },

    CartItem: {
      list: async (order = '-created_at', limit = 100) => {
        const col = order.startsWith('-') ? order.slice(1) : order
        const asc = !order.startsWith('-')
        const { data, error } = await supabase
          .from('cart_items')
          .select('*')
          .order(col, { ascending: asc })
          .limit(limit)
        if (error) throw error
        return data
      },
      filter: async (filters = {}) => {
        let query = supabase.from('cart_items').select('*')
        Object.entries(filters).forEach(([key, value]) => {
          query = query.eq(key, value)
        })
        const { data, error } = await query
        if (error) throw error
        return data
      },
      create: async (data) => {
        const { data: result, error } = await supabase
          .from('cart_items')
          .insert(data)
          .select()
          .single()
        if (error) throw error
        return result
      },
      update: async (id, data) => {
        const { data: result, error } = await supabase
          .from('cart_items')
          .update(data)
          .eq('id', id)
          .select()
          .single()
        if (error) throw error
        return result
      },
      delete: async (id) => {
        const { error } = await supabase
          .from('cart_items')
          .delete()
          .eq('id', id)
        if (error) throw error
      }
    },

    WishlistItem: {
      filter: async (filters = {}) => {
        let query = supabase.from('wishlist_items').select('*')
        Object.entries(filters).forEach(([key, value]) => {
          query = query.eq(key, value)
        })
        const { data, error } = await query
        if (error) throw error
        return data
      },
      create: async (data) => {
        const { data: result, error } = await supabase
          .from('wishlist_items')
          .insert(data)
          .select()
          .single()
        if (error) throw error
        return result
      },
      delete: async (id) => {
        const { error } = await supabase
          .from('wishlist_items')
          .delete()
          .eq('id', id)
        if (error) throw error
      }
    }
  }
}