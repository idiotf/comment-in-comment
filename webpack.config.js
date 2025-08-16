//@ts-check

import path from 'path'
import MiniCssExtractPlugin from 'mini-css-extract-plugin'

const mode = /** @type {'production' | 'development' | 'none'} */(process.env.NODE_ENV || 'production')
const devtool = mode == 'development' && 'inline-source-map'

/** @import { Configuration } from 'webpack' */
/** @type { Configuration } */
const config = {
  mode,
  entry: './src',
  devtool,
  resolve: {
    extensions: ['.css', '.js', '.ts'],
  },
  output: {
    filename: 'index.js',
    path: path.resolve(import.meta.dirname, 'build/dist'),
  },
  module: {
    rules: [
      {
        test: /\.ts$/i,
        exclude: /node_modules/,
        use: 'ts-loader',
      },
      {
        test: /\.css$/i,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: 'css-loader',
            options: {
              url: false,
            },
          },
        ],
      },
    ],
  },
  plugins: [new MiniCssExtractPlugin({ filename: 'style.css' })],
}

export default config
