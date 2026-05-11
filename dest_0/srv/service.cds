using { Myapp.db as db } from '../db/schema';

service Myservice {
      entity Students as projection on db.Students;
      entity Courses as projection on db.Courses;
      function getstatedetails(pincode : String)returns String;
      
}
