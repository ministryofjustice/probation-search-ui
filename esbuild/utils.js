const { deleteSync } = require('del')

function cleanPlugin(patterns) {
  return {
    name: 'clean',
    setup(build) {
      build.onStart(() => {
        deleteSync(patterns)
      })
    },
  }
}

module.exports = { cleanPlugin }
