async function fetchData(ids) {
  const results = [];
  ids.forEach(async (id) => {
    const response = await fetch(`/api/data/${id}`);
    const json = await response.json();
    results.push(json);
  });
  return results;
}

async function main() {
  const data = await fetchData([1, 2, 3]);
  console.log(data);
}

main();

module.exports = fetchData;
