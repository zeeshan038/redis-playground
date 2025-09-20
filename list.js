const client = require('./client');


async function init (){
   client.lpush("messages",1);
   client.lpush("messages",2);
   client.lpush("messages",3);
   client.lpush("messages",4);

  const result = await client.rpop("messages");
  console.log(result);
}

init();