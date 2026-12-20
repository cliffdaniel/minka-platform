// Compila los paquetes compartidos (packages/*) después de `npm ci` en la raíz, para que las apps
// los encuentren ya listos al correr directo (por ejemplo `npm run dev` en runkay-web).
// En Docker, la etapa que instala solo tiene los package.json: ahí no hay código y se omite.
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';

const packages = [{ name: '@runkay/rules', source: 'packages/rules/src' }];

for (const { name, source } of packages) {
    if (!existsSync(source)) {
        console.log(`[postinstall] ${name}: sin código fuente, se omite la compilación.`);
        continue;
    }
    execSync(`npm run build --workspace ${name}`, { stdio: 'inherit' });
}
