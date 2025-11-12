// import json using require
const jsonserver = require('json-server')
// create node server json-sever
const server = jsonserver.create()

// create middleware for handling json content
const middleware=jsonserver.defaults()
// to setup path for json file
const routes = jsonserver.router('db.json')

// use middleware & routes in server app
server.use(middleware)
server.use(routes)

const PORT = 3000

// to start app in brwser
// listen is used to start the server
server.listen(PORT,()=>{
    console.log("Server Started");
    
})