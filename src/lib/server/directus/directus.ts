import { getRequestEvent } from '$app/server';
import { createDirectus, rest, staticToken } from '@directus/sdk';
import { DIRECTUS_TOKEN } from '$env/static/private';
import { PUBLIC_DIRECTUS_SERVER } from '$env/static/public';
import type { Schema } from '$lib/types/directus-schema';

const getDirectus = () => {

    if (!PUBLIC_DIRECTUS_SERVER || !DIRECTUS_TOKEN) {
        throw new Error('PUBLIC_DIRECTUS_SERVER and DIRECTUS_TOKEN must be set');
    }
    const { fetch } = getRequestEvent();



    const directus = createDirectus<Schema>(PUBLIC_DIRECTUS_SERVER, { globals: { fetch } })
        .with(rest())
        .with(staticToken(DIRECTUS_TOKEN));

    return directus
}

export default getDirectus;