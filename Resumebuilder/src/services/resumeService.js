import { supabase, TABLES } from '../config/supabase';

export const resumeService = {
  // Create a new resume
  async createResume(resumeData) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from(TABLES.RESUMES)
        .insert([
          {
            user_id: user.id,
            ...resumeData,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          }
        ])
        .select()
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  // Get all resumes for current user
  async getResumes() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from(TABLES.RESUMES)
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  // Get a single resume by ID
  async getResumeById(id) {
    try {
      const { data, error } = await supabase
        .from(TABLES.RESUMES)
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  // Update a resume
  async updateResume(id, resumeData) {
    try {
      const { data, error } = await supabase
        .from(TABLES.RESUMES)
        .update({
          ...resumeData,
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  // Delete a resume
  async deleteResume(id) {
    try {
      const { error } = await supabase
        .from(TABLES.RESUMES)
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { error: null };
    } catch (error) {
      return { error: error.message };
    }
  },

  // Search resumes
  async searchResumes(query) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from(TABLES.RESUMES)
        .select('*')
        .eq('user_id', user.id)
        .or(`title.ilike.%${query}%,personal_info->>skills.ilike.%${query}%`)
        .order('updated_at', { ascending: false });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  // Filter resumes by template
  async filterByTemplate(template) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from(TABLES.RESUMES)
        .select('*')
        .eq('user_id', user.id)
        .eq('template', template)
        .order('updated_at', { ascending: false });

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  }
};