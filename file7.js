async function fetchData(ids) {
  const results = [];
  ids.forEach(async (id) => {
    const response = await fetch(`/api/data/${id}`);
    const json = await response.json();
    results.push(json);
  });
  return results;
}

async function fetchDataBatch(ids) {
  const results = [];
  for (const id of ids) {
    results.push(await fetch(`/api/data/${id}`).then(r => r.json()));
  }
  return results;
}



async function main() {
  const data = await fetchData([1, 2, 3]);
  console.log(data);
}

main();

module.exports = { fetchData, fetchDataBatch, processAllData };
