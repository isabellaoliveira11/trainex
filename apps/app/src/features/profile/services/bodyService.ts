import { supabase } from "../../../lib/supabaseClient";
import { BodyMeasurement } from "../types";

export const bodyService = {
  
  async getHistory() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("User not loaded");

    const { data, error } = await supabase
      .from("measurements") 
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false }); 

    if (error) throw error;
    return data as BodyMeasurement[];
  },

  async getByDate(date: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data, error } = await supabase
      .from("measurements")
      .select("*")
      .eq("user_id", user.id)
      .eq("date", date)
      .maybeSingle();

    if (error) throw error;
    return data as BodyMeasurement | null;
  },

  async saveMeasurement(measurement: Partial<BodyMeasurement>) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("User not loaded");

    const payload = { ...measurement, user_id: user.id };

    const { data, error } = await supabase
      .from("measurements")
      .upsert(payload, { onConflict: "user_id, date" })
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async uploadPhoto(file: File, type: "front" | "side" | "back", date: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("User not loaded");

    const year = date.split("-")[0];
    const ext = file.name.split(".").pop();
    const path = `${user.id}/${year}/${date}_${type}.${ext}`;

    const { error } = await supabase.storage
      .from("progress_photos")
      .upload(path, file, { upsert: true });

    if (error) throw error;

    const { data } = supabase.storage.from("progress_photos").getPublicUrl(path);
    return data.publicUrl;
  }
};