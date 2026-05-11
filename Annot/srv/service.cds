using { Annot.db as db } from '../db/schema';

service AnnotService @(path:'AnnotService'){
    entity Course as projection on db.Course;
}
