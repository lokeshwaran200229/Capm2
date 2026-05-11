const cds = require('@sap/cds');
const { SELECT, UPDATE, where } = require('@sap/cds/lib/ql/cds-ql');

module.exports = cds.service.impl(async function(){
    const{Shoes_Shop,Deler,Order} = this.entities;

    this.on('READ','Shoes_Shop',async(req)=>{
        const result = await SELECT.from(Shoes_Shop).where({ID : '01'})
        return result;
    })
    this.before('CREATE',Deler,async(req)=>{
        const data = req.data;
        console.log(data);
        
        if(!data){
            return req.err(400,'data is not found in the Delar')
        }

    })
   this.on('UPDATE',Order,async(req)=>{
        // const ID = req.data;
        // console.log();
        
        const price = await SELECT.one.from(Order).where({ID : req.data.ID});
        const update = price.Order_price + 5000;
        
        const responce = await UPDATE(Order).set({Order_price : update}).
                         where({ID : req.data.ID})
        console.log(responce);
        
        return responce;
    })
    // const destination = cds.connect.to('cordation');
})