import * as esbuild from 'esbuild';
import * as path from 'path';
import * as fs from 'fs';
import { createEsBuildAdapter } from '@softarc/native-federation-esbuild';
import { federationBuilder } from '@softarc/native-federation/build';

buildProject();

export async function buildProject() {

    const tsConfig = 'tsconfig.json';
    const outputPath = `dist/mfe1`;
    /*
        *  Step 1: Initialize Native Federation
    */

    await federationBuilder.init({
        options: {
            workspaceRoot: path.join(__dirname, '..'),
            outputPath,
            tsConfig,
            federationConfig: `mfe1/federation.config.js`,
            verbose: false,
        },

        /*
            * As this core lib is tooling-agnostic, you
            * need a simple adapter for your bundler.
            * It's just a matter of one function.
        */
        adapter: createEsBuildAdapter({ plugins: [] })
    });

    /*
        *  Step 2: Trigger your build process
        *
        *      You can use any tool for this. Here, we go with a very
        *      simple esbuild-based build.
        * 
        *      Just respect the externals in `federationBuilder.externals`.
    */

    fs.rmSync(outputPath, { force: true, recursive: true });

    await esbuild.build({
        entryPoints: [`mfe1/main.ts`],
        external: federationBuilder.externals,
        outdir: outputPath,
        bundle: true,
        platform: 'browser',
        format: 'esm',
        mainFields: ['es2020', 'browser', 'module', 'main'],
        conditions: ['es2020', 'es2015', 'module'],
        resolveExtensions: ['.ts', '.tsx', '.mjs', '.js'],
        tsconfig: tsConfig,
        splitting: true,
    });

    fs.copyFileSync(`mfe1/index.html`, `dist/mfe1/index.html`);
    fs.copyFileSync(`mfe1/favicon.ico`, `dist/mfe1/favicon.ico`);
    fs.copyFileSync(`mfe1/styles.css`, `dist/mfe1/styles.css`);

    /*
        *  Step 3: Let the build method do the additional tasks
        *       for supporting Native Federation
    */

    await federationBuilder.build();
}
