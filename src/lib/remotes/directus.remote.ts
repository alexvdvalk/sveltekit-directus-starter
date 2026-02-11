import { query } from "$app/server";
import { readUsers } from "@directus/sdk";
import getDirectus from "$lib/server/directus/directus";



export const getUsers = query(async () => {
    const directus = getDirectus();
    return await directus.request(readUsers());
});