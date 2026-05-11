sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ordermanagement/test/integration/pages/OrderList",
	"ordermanagement/test/integration/pages/OrderObjectPage"
], function (JourneyRunner, OrderList, OrderObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ordermanagement') + '/test/flp.html#app-preview',
        pages: {
			onTheOrderList: OrderList,
			onTheOrderObjectPage: OrderObjectPage
        },
        async: true
    });

    return runner;
});

