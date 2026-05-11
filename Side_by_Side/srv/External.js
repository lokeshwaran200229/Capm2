const cds = require('@sap/cds');
const axios = require('axios');
module.exports = cds.service.impl(function async(){
    this.on('getinfo',async(req)=>{
        const {pincode} = req.data;
        // if(!pincode){
        //     return req.err(404,'the is not found');
        // }
        const url = (`https://geocoding-api.open-meteo.com/v1/search?name=${pincode}&count=10&language=en&format=json`);

        // const response = (await fetch(url)).json();
        const response = (await axios.get(url)).data;

        console.log(response);
        // return response;
        // console.log(response.results.filter(obj=>{
        //      return
        // }));
        // return response.results.filter(({latitude,longitude})=>({latitude,longitude}));
        const data = await response.results;
        console.log(data);
        
        const obj ={
            name : data.name,
            latitude :data.latitude,
            longitude : data.longitude
        }
        console.log(obj);
        return obj;
        
        })


    })