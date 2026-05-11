using{Shoes_shop_Management.db as db}from '../db/schema';


service MyService {
    entity Shows_Shop as projection on db.Shoes_Shop;
    entity Deler as projection on db.Deler;
    // entity Customer as projection on db.Customer;
    entity Order as projection on db.Order;
    entity Shoes_Deler as projection on db.Shoes_Deler;
    function getaddressinfo(Address : String) returns{
        latitude : String;
        longitude: String;
        name     : String;
    };
}