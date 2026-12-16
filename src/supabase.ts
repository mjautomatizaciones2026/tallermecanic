import { createClient } from "@supabase/supabase-js";

// Clave pública (publishable) de Supabase: es segura en el navegador.
// La protección de los datos la dan las políticas RLS de la base de datos.
export const SUPABASE_URL = "https://bauyoglnfygvrnakdaqu.supabase.co";
export const SUPABASE_KEY = "sb_publishable_X9x1HSYno4wCIHU4v1s20w_FMzXVMgG";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
