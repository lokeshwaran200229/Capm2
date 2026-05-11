namespace Annot.db;

@cds.query.limit: 100
entity Course{
    key ID : String;
        @cds.localized
        C_Name : String;
        Students : Association to Students;
}
@readonly @cds.autoexpose
entity Students{
    key ID : String;
    @cds.search
        Name : String;
         @cds.api.ignore
        Gender : String;
        
}