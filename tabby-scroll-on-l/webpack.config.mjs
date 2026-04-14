import * as path from 'path'
import * as url from 'url'

const __dirname = url.fileURLToPath(new URL('.', import.meta.url))

export default {
    target: 'node',
    entry: './src/index.ts',
    context: __dirname,
    devtool: 'source-map',
    output: {
        path: path.resolve(__dirname, 'dist'),
        filename: 'index.js',
        libraryTarget: 'umd',
    },
    mode: 'production',
    resolve: {
        modules: ['.', 'src', 'node_modules'],
        extensions: ['.ts', '.js'],
        alias: {
            'tabby-core': path.resolve(__dirname, '../tabby-core/src'),
            'tabby-terminal': path.resolve(__dirname, '../tabby-terminal/src'),
        }
    },
    module: {
        rules: [
            {
                test: /\.ts$/,
                use: [
                    {
                        loader: 'ts-loader',
                        options: {
                            transpileOnly: true,
                        }
                    },
                ],
            },
        ],
    },
    externals: [
        /^@angular/,
        /^rxjs/,
        /^tabby-/,
    ],
}
