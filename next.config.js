const nextConfig = {
  // keep empty or add other configs here
};

const originalEmit = process.emit;
process.emit = function (name, data) {
  if (
    name === "warning" &&
    data?.name === "DeprecationWarning" &&
    data?.message?.includes("url.parse")
  ) {
    return false;
  }
  return originalEmit.apply(process, arguments);
};

module.exports = nextConfig;