import globalData from '@csstools/postcss-global-data'
import mixins from 'postcss-mixins'
import nested from 'postcss-nested'
import presetEnv from 'postcss-preset-env'

export default {
  plugins: [
    globalData({ files: ['./src/styles/generated/breakpoints.pcss'] }),
    mixins({ mixinsFiles: ['./src/styles/mixins.pcss'] }),
    nested(),
    presetEnv({ stage: 0 }),
  ],
}
