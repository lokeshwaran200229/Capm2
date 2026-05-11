using { New_01.db as db } from '../db/schema';

service New_01API{
    entity Order as projection on db.Order;
    action get_OrderbyID(ID:String)returns Order;
}
