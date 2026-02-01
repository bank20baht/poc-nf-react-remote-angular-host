const {
  withNativeFederation,
  shareAll,
} = require("@softarc/native-federation/build");

module.exports = withNativeFederation({
  name: "mfe1",

  exposes: {
    "./component": "./mfe1/appWrapper.tsx",

  },

  shared: {
    "react": { singleton: true, strictVersion: true, requiredVersion: '18.3.1' },
    "react-dom": { singleton: true, strictVersion: true, requiredVersion: '18.3.1' }
  },

  // skip: [
  //   '@softarc/native-federation'
  // ]

});
