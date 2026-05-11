using{Dest_01.db as db}from'../db/schema';

service DestAPI{
      entity Order as projection on db.Order;
      function getOrderdetails(Address:String)returns String;

      // type londandland{
      //   landitude : String;
      //   longditude : String;
      // }

}