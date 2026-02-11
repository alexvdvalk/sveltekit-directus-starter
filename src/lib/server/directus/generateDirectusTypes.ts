import { config } from 'dotenv';
import { generateDirectusTypes } from 'directus-sdk-typegen';
import { mkdir } from 'fs/promises';
import { dirname } from 'path';

config();

async function generateTypes() {
	const directusUrl = process.env.PUBLIC_DIRECTUS_SERVER;
	const directusToken = process.env.DIRECTUS_TOKEN;

	if (!directusUrl || !directusToken) {
		console.error(
			'Error: PUBLIC_DIRECTUS_SERVER or DIRECTUS_TOKEN is missing in the .env file.'
		);
		process.exit(1);
	}
	try {
		const outputPath = './src/lib/types/directus-schema.ts';

		// Ensure the directory exists
		await mkdir(dirname(outputPath), { recursive: true });

		await generateDirectusTypes({
			outputPath,
			directusUrl,
			directusToken
		});
		console.log('Types successfully generated!');
	} catch (error) {
		console.error('Failed to generate types:', error);
	}
}

generateTypes();
