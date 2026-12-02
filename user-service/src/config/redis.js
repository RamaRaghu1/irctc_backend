const Redis = require('ioredis');
const {config}= require('.');
const logger= require("./logger");

class RedisClient {
    static instance;
    static isConnected= false;
    constructor (){

    }

    static getInstance(){
        if(!RedisClient.instance){
            
        }
    }
}