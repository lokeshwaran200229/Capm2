using { Dra_ent.db as db } from '../db/schema';

service DrfAPI {
     entity Order as projection on db.Order;

}
