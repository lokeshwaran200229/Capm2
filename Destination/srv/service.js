const cds = require('@sap/cds');
const { SELECT } = require('@sap/cds/lib/ql/cds-ql');

module.exports = cds.service.impl(async function(){
    const{Order}=this.entities;

    this.on('READ',Order,async(req)=>{
        // const data = req.data;
        const result = await SELECT.from(Order).where({ID:ID})
        console.log(result);
        return result;
        
    })
    this.on('getOrderdetails',async(req)=>{
        const {ID} = req.data;
        console.log(ID);

        const result = await SELECT.one.from(Order).where({ID})
        console.log(result);
        return result;
        
    })
})