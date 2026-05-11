sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ns/demo01/test/integration/pages/OrderList",
	"ns/demo01/test/integration/pages/OrderObjectPage"
], function (JourneyRunner, OrderList, OrderObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ns/demo01') + '/test/flp.html#app-preview',
        pages: {
			onTheOrderList: OrderList,
			onTheOrderObjectPage: OrderObjectPage
        },
        async: true
    });

    return runner;
});

