
import { useState, useCallback } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';

export const useJobsData = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleError = (error, action) => {
    console.error(`Error ${action}:`, error);
    toast({
      title: "Error",
      description: `Failed to ${action}. ${error.message}`,
      variant: "destructive",
    });
    return null;
  };

  const fetchAllJobs = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('job_openings')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data;
    } catch (error) {
      return handleError(error, "fetch jobs");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const fetchPublicJobs = useCallback(async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('job_openings')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data;
    } catch (error) {
      return handleError(error, "fetch public jobs");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const addJob = useCallback(async (jobData) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('job_openings')
        .insert([jobData])
        .select()
        .single();

      if (error) throw error;
      
      toast({
        title: "Success",
        description: "Job added successfully.",
      });
      return data;
    } catch (error) {
      return handleError(error, "add job");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const updateJob = useCallback(async (id, jobData) => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('job_openings')
        .update(jobData)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Success",
        description: "Job updated successfully.",
      });
      return data;
    } catch (error) {
      return handleError(error, "update job");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const deleteJob = useCallback(async (id) => {
    setLoading(true);
    try {
      const { error } = await supabase
        .from('job_openings')
        .delete()
        .eq('id', id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Job deleted successfully.",
      });
      return true;
    } catch (error) {
      return handleError(error, "delete job");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const toggleJobActive = useCallback(async (id, currentStatus) => {
    // Note: We don't set global loading here to avoid full UI freeze for a toggle
    try {
      const { data, error } = await supabase
        .from('job_openings')
        .update({ is_active: !currentStatus })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      toast({
        title: "Status Updated",
        description: `Job is now ${!currentStatus ? 'Active' : 'Inactive'}.`,
      });
      return data;
    } catch (error) {
      return handleError(error, "toggle job status");
    }
  }, [toast]);

  return {
    loading,
    fetchAllJobs,
    fetchPublicJobs,
    addJob,
    updateJob,
    deleteJob,
    toggleJobActive
  };
};
