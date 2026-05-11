using { ActFun.db as db } from '../db/schema';

service Myservice{
    entity Book as projection on db.Book;
    function getannualprice (ID : String) returns Decimal;
    action PromoteAuthor(ID:String, newName : String) returns String;
}
