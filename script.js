const systemNodes = document.querySelectorAll(".map-node");

systemNodes.forEach((node, index) => {
  node.style.setProperty("--node-index", index);
});
