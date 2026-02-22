import * as chalk from 'chalk';
import { loadEnv } from './load-env';

// Load environment variables
console.log('Loading Environment Variables...');
loadEnv();
console.log('Environment Variables Loaded');
console.log('DEBUG: DB_HOST:', process.env.DB_HOST);
console.log('DEBUG: DB_PORT:', process.env.DB_PORT);
console.log('DEBUG: DB_NAME:', process.env.DB_NAME);
console.log('DEBUG: DB_USER:', process.env.DB_USER);
console.log('DEBUG: DB_PASS defined:', !!process.env.DB_PASS);
if (process.env.DB_PASS) {
	console.log('DEBUG: DB_PASS starts with:', process.env.DB_PASS.substring(0, 2));
}

async function main() {
	// Start measuring the overall API startup time
	console.time(chalk.green(`✔ Total API Startup Time`));

	console.log(chalk.green(`✔ API Starting...`));
	console.time(chalk.green(`✔ API Running`));

	console.log('Bootstrap Loading...');
	console.time('Bootstrap Time');
	const { bootstrap } = await import('@gauzy/core');
	console.timeEnd('Bootstrap Time');
	console.log('Bootstrap Loaded');

	console.log('Plugin Config Loading...');
	console.time('Plugin Config Time');
	const { pluginConfig } = await import('./plugin.config');
	console.timeEnd('Plugin Config Time');
	console.log('Plugin Config Loaded');

	await bootstrap(pluginConfig);

	console.timeEnd(chalk.green(`✔ API Running`));
	console.timeEnd(chalk.green(`✔ Total API Startup Time`));
}

main().catch(async (error) => {
	console.log(error);
	console.timeEnd(chalk.green(`✔ Total API Startup Time`));
	process.exit(1);
});
// Trigger restart
