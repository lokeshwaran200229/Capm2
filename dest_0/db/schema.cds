namespace Myapp.db;

entity Students{
    key ID : String;
        Name : String;
        Gender : String;
        Address : String;
        Courses : Association to Courses;

}
entity Courses{
    key ID : String;
        C_Name : String;
        Fee    : Integer;
}