/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["courses/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
