import { query } from "$app/server";
import getDirectus from "$lib/directus/directus";
import { readUsers } from "@directus/sdk";



export const getUsers = query(async () => {
    const directus = getDirectus();
    return await directus.request(readUsers());
});