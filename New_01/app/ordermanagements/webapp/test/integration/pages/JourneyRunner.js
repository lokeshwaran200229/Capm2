sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ns/ordermanagements/test/integration/pages/OrderList",
	"ns/ordermanagements/test/integration/pages/OrderObjectPage"
], function (JourneyRunner, OrderList, OrderObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ns/ordermanagements') + '/test/flp.html#app-preview',
        pages: {
			onTheOrderList: OrderList,
			onTheOrderObjectPage: OrderObjectPage
        },
        async: true
    });

    return runner;
});

