const plugin = require("tailwindcss/plugin");

module.exports = plugin(function({ addVariant }) {
  addVariant('dark', '&:is(.dark *)');
});
