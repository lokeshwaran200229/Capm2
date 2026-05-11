sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'ns.shoesshop',
            componentId: 'Shows_ShopList',
            contextPath: '/Shows_Shop'
        },
        CustomPageDefinitions
    );
});