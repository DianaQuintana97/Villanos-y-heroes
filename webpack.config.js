const path = require('path');

module.exports = {
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: [
          {
            loader: 'postcss-loader',
            options: {
              postcssOptions: {
                config: path.resolve(__dirname, 'postcss.config.mjs'),
              },
            },
          },
        ],
        include: path.resolve(__dirname, 'src'),
      },
    ],
  },
};
