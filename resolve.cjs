const fs = require('fs');
const { SourceMapConsumer } = require('source-map');

(async function() {
  const mapContent = fs.readFileSync('dist/assets/index-WRkZBtYD.js.map', 'utf8');
  await SourceMapConsumer.with(mapContent, null, consumer => {
    const pos = consumer.originalPositionFor({
      line: 443,
      column: 222
    });
    console.log('Original Position:', pos);
  });
})();
