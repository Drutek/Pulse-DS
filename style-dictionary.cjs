const StyleDictionary = require('style-dictionary');

// Register Custom Transform
StyleDictionary.registerTransform({
  name: 'name/pulse-prefix',
  type: 'name',
  transformer: function(prop) {
    return `pulse-${prop.name}`;
  }
});

// Register Custom Transform Group
StyleDictionary.registerTransformGroup({
  name: 'css/pulse',
  transforms: ['attribute/cti', 'name/cti/kebab', 'name/pulse-prefix', 'size/px', 'color/css']
});

const config = {
    source: ["src/tokens/**/*.json"],
    platforms: {
      css: {
        transformGroup: 'css/pulse',  // Use the custom transform group
        buildPath: "dist/css/",
        files: [{
          destination: "_variables.scss",
          format: "css/variables",
        }],
        options: {
          outputReferences: true
        }
      }
    }
};

// Extend and Build
StyleDictionary.extend(config).buildAllPlatforms();
