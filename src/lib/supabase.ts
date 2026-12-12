import {createClient} from "@supabase/supabase-js";
const url=import.meta.env.VITE_SUPABASE_URL as string|undefined;
const key=import.meta.env.VITE_SUPABASE_ANON_KEY as string|undefined;
export const configured=Boolean(url&&key);
export const supabase=configured?createClient(url!,key!):null;
export async function uploadImage(file:File,folder="site"){
 if(!supabase)throw new Error("Supabase is not configured");
 const ext=file.name.split(".").pop()?.toLowerCase()||"jpg";
 const path=`${folder}/${crypto.randomUUID()}.${ext}`;
 const {error}=await supabase.storage.from("moniza-media").upload(path,file,{upsert:false,contentType:file.type});
 if(error)throw error;
 return supabase.storage.from("moniza-media").getPublicUrl(path).data.publicUrl;
}