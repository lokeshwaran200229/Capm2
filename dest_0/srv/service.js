const cds = require('@sap/cds');
const { SELECT } = require('@sap/cds/lib/ql/cds-ql');

module.exports = cds.service.impl(async function(){
    const {Students,Courses} = this.entities;
    const destination = await cds.connect.to('cordenates');

    this.on('getstatedetails',async(req)=>{
        const result = (await destination).send({
            method : 'GET',
            path : `odata/v4/geo/getinfo(pincode='${req.data.pincode}')`

        })
        console.log(result);

         return result;
        
    })
     this.on('READ','Students',async(req)=>{
        const res = await SELECT.one.from(Students).where({ID}).column({address});
        const desti = await cds.connect.to('cordenates')
         
        this.on('getstatedetails',async(req)=>{
            const res = (await destination).send({
                method : 'GET',
                path  :  'odata/v4/geo/getinfo'
            })
            console.log(res);
            return res;
            
        })

     })
    // this.on('getstatedetails',async(req)=>{
    //     // const data = req.data;
    //     const result = await SELECT.from(Students).where({ID});

    //     return result;
    // })
})