using { Local.db as db } from '../db/schema';

service LocalService {
    entity Student as projection on db.Student;

}
