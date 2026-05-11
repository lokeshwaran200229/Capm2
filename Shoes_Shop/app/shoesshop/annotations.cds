using MyService as service from '../../srv/service';
annotate service.Shows_Shop with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'ID',
                Value : ID,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Categories',
                Value : Categories,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Order_ID',
                Value : Order_ID,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',  
            Label : 'ID',
            Value : ID,
        }, 
        {
            $Type : 'UI.DataField',
            Label : 'Categories',
            Value : Categories,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Order_ID',
            Value : Order_ID,
        },
    ],

    //SELECTION fields
    UI.SelectionFields :[
        ID,
        Categories,
        Deler.Deler_ID,
        Deler_ID
    ]
);
 


annotate service.Shows_Shop with {
    Order @Common.ValueList : {
        $Type : 'Common.ValueListType',
        CollectionPath : 'Order',
        Parameters : [
            {
                $Type : 'Common.ValueListParameterInOut',
                LocalDataProperty : Order_ID,
                ValueListProperty : 'ID',
            },
            {
                $Type : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty : 'Order_Item',
            },
            {
                $Type : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty : 'Status',
            },
            {
                $Type : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty : 'Shoes_Shop_ID',
            },
            {
                $Type : 'Common.ValueListParameterDisplayOnly',
                ValueListProperty : 'Order_price',
            },
        ],
    };
   
};


annotate service.Shoes_Deler with {
    Deler @Common.ValueList:{
        $Type:'Common.ValueListType',
        CollectionPath:'Deler',
        Parameters:[
            {
                $Type:'Common.ValueListParameterInOut',
                LocalDataProperty:Deler_ID,
                ValueListProperty:'ID'
            }
        ]
    };
    Deler @Common.ValueListWithFixedValues:true;
    Deler @Common.ValueListShowValuesImmediately:true;
};


