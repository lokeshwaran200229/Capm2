sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ns/shoesshop/test/integration/pages/Shows_ShopList",
	"ns/shoesshop/test/integration/pages/Shows_ShopObjectPage",
	"ns/shoesshop/test/integration/pages/Shoes_DelerObjectPage"
], function (JourneyRunner, Shows_ShopList, Shows_ShopObjectPage, Shoes_DelerObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ns/shoesshop') + '/test/flp.html#app-preview',
        pages: {
			onTheShows_ShopList: Shows_ShopList,
			onTheShows_ShopObjectPage: Shows_ShopObjectPage,
			onTheShoes_DelerObjectPage: Shoes_DelerObjectPage
        },
        async: true
    });

    return runner;
});

