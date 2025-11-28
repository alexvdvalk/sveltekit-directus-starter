import { getRequestEvent } from '$app/server';
import { createDirectus, rest, staticToken } from '@directus/sdk';
import { DIRECTUS_SERVER, DIRECTUS_TOKEN } from '$env/static/private';
import type { Schema } from '$lib/types/directus-schema';

const getDirectus = () => {

    if (!DIRECTUS_SERVER || !DIRECTUS_TOKEN) {
        throw new Error('DIRECTUS_SERVER and DIRECTUS_TOKEN must be set');
    }
    const { fetch } = getRequestEvent();



    const directus = createDirectus<Schema>(DIRECTUS_SERVER, { globals: { fetch } })
        .with(rest())
        .with(staticToken(DIRECTUS_TOKEN));

    return directus
}

export default getDirectus;