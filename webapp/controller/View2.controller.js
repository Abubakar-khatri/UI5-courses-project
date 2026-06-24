sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("courses.controller.View2", {

        onInit: function () {
            console.log("View2 onInit");
            // Attach route matched event
            this.getOwnerComponent()
                .getRouter()
                .getRoute("RouteView2")
                .attachPatternMatched(
                    this._onObjectMatched,
                    this
                );
        },

        _onObjectMatched: function (oEvent) {

            // Get route parameter
            var sCourseId =
                oEvent.getParameter("arguments").courseId;

            // Get courses from model
            var aCourses =
                this.getView()
                    .getModel()
                    .getProperty("/courses");

            var iIndex = aCourses.findIndex(function (oCourse) {
                return oCourse.courseId === sCourseId;
            });

            if (iIndex !== -1) {

                this.getView().bindElement({
                    path: "/courses/" + iIndex
                });
            }
        },

        onNavBack: function () {

            // Navigate back
            history.go(-1);
        }
    });
});