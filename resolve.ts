import dns from 'dns/promises';
(async () => {
  try {
    const addresses = await dns.resolve('59mwg35j.ap-southeast.database.insforge.app');
    console.log(addresses);
  } catch (err) {
    console.error(err);
  }
})();
