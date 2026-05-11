namespace Shoes_shop_Management.db;

entity Shoes_Shop{
    key ID      : String;
        Deler   : Association to many Shoes_Deler on Deler.Shoes_Shop = $self;
        //Customer: Association to many Customer;
        S_Brand : Association to S_Brand;
        Categories : String;
        Order   : Association to Order;
        
}
entity Deler{
    key ID      : String;
        D_Name  : String;
        Adderss : String;
        Shoes_Shop:Association to many Shoes_Deler on Shoes_Shop.Deler = $self ;

}
entity Shoes_Deler{
    key Deler : Association to Deler;
    key Shoes_Shop : Association to Shoes_Shop;

}
//entity Customer{
//     key ID : String;
//         C_Name : String;
//         C_Address: String;
//         Show_Shop : Association to many Show_Shop;


// }
entity Order{
    key ID : String;
        Order_Item : String;
        @assert.range : [Approved,Pending,Declined,Delevered]
        Status : String enum{
            Approved;
            Pending;
            Declined;
            Delevered;
        };
        Shoes_Shop : Association to Shoes_Shop;
        Order_price : Integer;


}
entity S_Brand{
    key ID : String;
        B_Name : String;
        Show_Shop : Association to Shoes_Shop ;
}