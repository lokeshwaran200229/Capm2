const cds = require('@sap/cds');
const { UPDATE } = require('@sap/cds/lib/ql/cds-ql');

module.exports = cds.service.impl(async function(){
    const{Book} = this.entities;
    console.log(Book);
    

    this.on('getannualprice',async(req)=>{
        const {ID} = req.data;
        console.log(ID)
        const result = await SELECT.one.from(Book).where({ID})
        console.log(result)

        return result.Price*12;

    })
    this.on('PromoteAuthor',async(req)=>{
        const {ID,newName} = req.data;
        console.log(ID);
        const PromoteAuther = await UPDATE(Book).set({Author : newName }).where({ID});
        
    })
})