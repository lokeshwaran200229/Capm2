using { Postgre.db as db } from '../db/schema';

service PostgreAPI{
    entity Order as projection on db.Order;
}
