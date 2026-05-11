namespace Local.db;

entity Student{
    key ID     :  String;
        Name   : localized String @title : '{i18n>Name}';
        Course : localized String @title : '{i18n>Course}';
        Gender : localized String @title : '{i18n>Gender}';
} 