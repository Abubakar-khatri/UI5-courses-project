sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("courses.controller.View3", {

        onInit: function () {

            // Create empty course model
            var oNewCourseModel = new JSONModel({
                courseId: "",
                courseName: "",
                trainer: "",
                duration: "",
                description: ""
            });

            // Set named model
            this.getView().setModel(
                oNewCourseModel,
                "newCourse"
            );
        },

        onSave: function () {

            // Get entered values
            var oNewCourse =
                this.getView()
                    .getModel("newCourse")
                    .getData();

            // Get existing courses
            var oMainModel =
                this.getOwnerComponent()
                    .getModel();

            var aCourses = oMainModel.getProperty("/courses");

            aCourses.push(oNewCourse);

            oMainModel.setProperty("/courses", aCourses);

            localStorage.setItem(
                "courses",
                JSON.stringify(aCourses)
            );
            console.log(localStorage.getItem("courses"));

            oMainModel.refresh(true);

            // Navigate back
            this.getOwnerComponent()
                .getRouter()
                .navTo("RouteView1");
        },

        onNavBack: function () {

            history.go(-1);
        }
    });
});