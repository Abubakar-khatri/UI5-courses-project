sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    // Controller for the Course List View
    return Controller.extend("courses.controller.View1", {

        // Lifecycle hook executed when the view is initialized
        onInit() {

        },

        // Event handler triggered when a course list item is pressed
        onCoursePress: function (oEvent) {

            // ----------------------------------------------------
            // STEP 1: Get the binding context of the clicked item
            // ----------------------------------------------------
            // The binding context identifies which record from the
            // model is associated with the selected list item.
            var oContext = oEvent.getSource().getBindingContext();

            // ----------------------------------------------------
            // STEP 2: Retrieve the complete business object
            // ----------------------------------------------------
            // getObject() returns all data available at the
            // binding path (e.g. /courses/0).
            var oCourse = oContext.getObject();

            // Example:
            // {
            //     courseId: "C001",
            //     courseName: "SAP UI5",
            //     duration: "30 Days"
            // }

            // ----------------------------------------------------
            // STEP 3: Navigate to the Course Detail Page
            // ----------------------------------------------------
            // Router handles navigation between application views.
            // Passing courseId as a route parameter allows the
            // destination page to identify which course to display.
            this.getOwnerComponent()
                .getRouter()
                .navTo("RouteView2", {
                    courseId: oCourse.courseId
                });
        },

        // Event handler triggered when the Add Course button is pressed
        onAddCourse: function () {

            // ----------------------------------------------------
            // Navigate to the Create Course Page
            // ----------------------------------------------------
            // No data needs to be passed because the page is used
            // for creating a new course.
            this.getOwnerComponent()
                .getRouter()
                .navTo("RouteView3");
        }
    });
});