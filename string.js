

const client = require('./client');

async function init (){
  const result = await client.set("username", "zeeshan");
  console.log(result);
  const getResult = await client.get("username");
  console.log(getResult);
  
}

init();