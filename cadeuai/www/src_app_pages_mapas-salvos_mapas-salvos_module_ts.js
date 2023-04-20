"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_mapas-salvos_mapas-salvos_module_ts"],{

/***/ 6394:
/*!*******************************************************************!*\
  !*** ./src/app/pages/mapas-salvos/mapas-salvos-routing.module.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MapasSalvosPageRoutingModule": () => (/* binding */ MapasSalvosPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 124);
/* harmony import */ var _mapas_salvos_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./mapas-salvos.page */ 8290);




const routes = [
    {
        path: '',
        component: _mapas_salvos_page__WEBPACK_IMPORTED_MODULE_0__.MapasSalvosPage
    }
];
let MapasSalvosPageRoutingModule = class MapasSalvosPageRoutingModule {
};
MapasSalvosPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], MapasSalvosPageRoutingModule);



/***/ }),

/***/ 579:
/*!***********************************************************!*\
  !*** ./src/app/pages/mapas-salvos/mapas-salvos.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MapasSalvosPageModule": () => (/* binding */ MapasSalvosPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 4666);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 2508);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 3819);
/* harmony import */ var _mapas_salvos_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./mapas-salvos-routing.module */ 6394);
/* harmony import */ var _mapas_salvos_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./mapas-salvos.page */ 8290);







let MapasSalvosPageModule = class MapasSalvosPageModule {
};
MapasSalvosPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _mapas_salvos_routing_module__WEBPACK_IMPORTED_MODULE_0__.MapasSalvosPageRoutingModule
        ],
        declarations: [_mapas_salvos_page__WEBPACK_IMPORTED_MODULE_1__.MapasSalvosPage]
    })
], MapasSalvosPageModule);



/***/ }),

/***/ 8290:
/*!*********************************************************!*\
  !*** ./src/app/pages/mapas-salvos/mapas-salvos.page.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MapasSalvosPage": () => (/* binding */ MapasSalvosPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _mapas_salvos_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./mapas-salvos.page.html?ngResource */ 7577);
/* harmony import */ var _mapas_salvos_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./mapas-salvos.page.scss?ngResource */ 9406);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2560);




let MapasSalvosPage = class MapasSalvosPage {
    constructor() { }
    change_open() {
        if (this.open) {
            this.open = false;
        }
        else {
            this.open = true;
        }
    }
    ionViewDidEnter() {
        // quando clicar em mapas salvos no menu ele volta para o card inicial
        this.open = false;
    }
};
MapasSalvosPage.ctorParameters = () => [];
MapasSalvosPage = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
        selector: 'app-mapas-salvos',
        template: _mapas_salvos_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_mapas_salvos_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], MapasSalvosPage);



/***/ }),

/***/ 9406:
/*!**********************************************************************!*\
  !*** ./src/app/pages/mapas-salvos/mapas-salvos.page.scss?ngResource ***!
  \**********************************************************************/
/***/ ((module) => {

module.exports = "@charset \"UTF-8\";\n.toolbar {\n  --background: #FFFFFF;\n  --color: black;\n}\n.toolbar-back-button {\n  padding-left: 0.5rem;\n  --color: black;\n}\n.content {\n  --background: #1e3140;\n}\n.content-card {\n  --background: #0b1d2b;\n  --color: #fff;\n}\n.content-card-title {\n  --color: #fff;\n}\n.content-card {\n  background-attachment: fixed;\n}\n.div {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n  padding-top: 0.5rem;\n  padding-left: 1rem;\n  padding-right: 1rem;\n}\n.div-entrada-1 {\n  width: 100%;\n  height: 6rem;\n  border-radius: 0.5rem;\n  background-image: linear-gradient(to right, rgba(255, 255, 255, 0.212), rgba(11, 29, 43, 0.8) 70%), url('entrada-1.jpeg');\n  background-size: cover;\n  background-position: center;\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  padding-right: 1rem; /* Ajuste o espaçamento do título à direita */\n}\n.div-entrada-2 {\n  width: 100%;\n  height: 6rem;\n  border-radius: 0.5rem;\n  background-image: linear-gradient(to right, rgba(255, 255, 255, 0.212), rgba(11, 29, 43, 0.8) 70%), url('entrada-2.jpeg');\n  background-size: cover;\n  background-position: center;\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  padding-right: 1rem; /* Ajuste o espaçamento do título à direita */\n}\n.div-entrada-3 {\n  width: 100%;\n  height: 6rem;\n  border-radius: 0.5rem;\n  background-image: linear-gradient(to right, rgba(255, 255, 255, 0.212), rgba(11, 29, 43, 0.8) 70%), url('entrada-3.jpeg');\n  background-size: cover;\n  background-position: center;\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  padding-right: 1rem; /* Ajuste o espaçamento do título à direita */\n}\n.div-entrada-4 {\n  width: 100%;\n  height: 6rem;\n  border-radius: 0.5rem;\n  background-image: linear-gradient(to right, rgba(255, 255, 255, 0.212), rgba(11, 29, 43, 0.8) 70%), url('praca.jpeg');\n  background-size: cover;\n  background-position: center;\n  display: flex;\n  justify-content: flex-end;\n  align-items: center;\n  padding-right: 1rem; /* Ajuste o espaçamento do título à direita */\n}\n.div-entrada-titulo {\n  color: #fff;\n  font-size: 1rem;\n  margin: 0;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm1hcGFzLXNhbHZvcy5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsZ0JBQWdCO0FBQWhCO0VBQ0kscUJBQUE7RUFDQSxjQUFBO0FBRUo7QUFDQTtFQUNJLG9CQUFBO0VBQ0EsY0FBQTtBQUVKO0FBQ0E7RUFDSSxxQkFBQTtBQUVKO0FBQUE7RUFDSSxxQkFBQTtFQUNBLGFBQUE7QUFHSjtBQURBO0VBQ0ksYUFBQTtBQUlKO0FBRkE7RUFDSSw0QkFBQTtBQUtKO0FBRkE7RUFDSSxhQUFBO0VBQ0Esc0JBQUE7RUFDQSxTQUFBO0VBRUEsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLG1CQUFBO0FBSUo7QUFEQTtFQUNJLFdBQUE7RUFDQSxZQUFBO0VBQ0EscUJBQUE7RUFFQSx5SEFBQTtFQUdBLHNCQUFBO0VBQ0EsMkJBQUE7RUFDQSxhQUFBO0VBQ0EseUJBQUE7RUFDQSxtQkFBQTtFQUNBLG1CQUFBLEVBQUEsNkNBQUE7QUFDSjtBQUNBO0VBQ0ksV0FBQTtFQUNBLFlBQUE7RUFDQSxxQkFBQTtFQUVBLHlIQUFBO0VBR0Esc0JBQUE7RUFDQSwyQkFBQTtFQUNBLGFBQUE7RUFDQSx5QkFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUEsRUFBQSw2Q0FBQTtBQURKO0FBR0E7RUFDSSxXQUFBO0VBQ0EsWUFBQTtFQUNBLHFCQUFBO0VBRUEseUhBQUE7RUFHQSxzQkFBQTtFQUNBLDJCQUFBO0VBQ0EsYUFBQTtFQUNBLHlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQSxFQUFBLDZDQUFBO0FBSEo7QUFLQTtFQUNJLFdBQUE7RUFDQSxZQUFBO0VBQ0EscUJBQUE7RUFFQSxxSEFBQTtFQUdBLHNCQUFBO0VBQ0EsMkJBQUE7RUFDQSxhQUFBO0VBQ0EseUJBQUE7RUFDQSxtQkFBQTtFQUNBLG1CQUFBLEVBQUEsNkNBQUE7QUFMSjtBQVFBO0VBQ0ksV0FBQTtFQUNBLGVBQUE7RUFDQSxTQUFBO0FBTEoiLCJmaWxlIjoibWFwYXMtc2Fsdm9zLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi50b29sYmFye1xyXG4gICAgLS1iYWNrZ3JvdW5kOiAjRkZGRkZGO1xyXG4gICAgLS1jb2xvcjogYmxhY2s7XHJcbn1cclxuXHJcbi50b29sYmFyLWJhY2stYnV0dG9ue1xyXG4gICAgcGFkZGluZy1sZWZ0OiAwLjVyZW07XHJcbiAgICAtLWNvbG9yOiBibGFjaztcclxufVxyXG5cclxuLmNvbnRlbnR7XHJcbiAgICAtLWJhY2tncm91bmQ6ICMxZTMxNDA7XHJcbn1cclxuLmNvbnRlbnQtY2FyZHtcclxuICAgIC0tYmFja2dyb3VuZDogIzBiMWQyYjtcclxuICAgIC0tY29sb3I6ICNmZmY7XHJcbn1cclxuLmNvbnRlbnQtY2FyZC10aXRsZXtcclxuICAgIC0tY29sb3I6ICNmZmY7XHJcbn1cclxuLmNvbnRlbnQtY2FyZHtcclxuICAgIGJhY2tncm91bmQtYXR0YWNobWVudDogZml4ZWQ7XHJcbn1cclxuXHJcbi5kaXZ7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgIGdhcDogMXJlbTtcclxuXHJcbiAgICBwYWRkaW5nLXRvcDogMC41cmVtO1xyXG4gICAgcGFkZGluZy1sZWZ0OiAxcmVtO1xyXG4gICAgcGFkZGluZy1yaWdodDogMXJlbTtcclxufVxyXG5cclxuLmRpdi1lbnRyYWRhLTEge1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDZyZW07XHJcbiAgICBib3JkZXItcmFkaXVzOiAwLjVyZW07XHJcblxyXG4gICAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHRvIHJpZ2h0LCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMjEyKSwgIzBiMWQyYmNjIDcwJSksIFxyXG4gICAgdXJsKCcuLi8uLi8uLi9hc3NldHMvbWFwLXNob3BwaW5nL3NhdmUtbWFwLWltYWdlcy9lbnRyYWRhLTEuanBlZycpO1xyXG5cclxuICAgIGJhY2tncm91bmQtc2l6ZTogY292ZXI7XHJcbiAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxcmVtOyAvKiBBanVzdGUgbyBlc3Bhw6dhbWVudG8gZG8gdMOtdHVsbyDDoCBkaXJlaXRhICovXHJcbn1cclxuLmRpdi1lbnRyYWRhLTIge1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDZyZW07XHJcbiAgICBib3JkZXItcmFkaXVzOiAwLjVyZW07XHJcblxyXG4gICAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHRvIHJpZ2h0LCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMjEyKSwgIzBiMWQyYmNjIDcwJSksIFxyXG4gICAgdXJsKCcuLi8uLi8uLi9hc3NldHMvbWFwLXNob3BwaW5nL3NhdmUtbWFwLWltYWdlcy9lbnRyYWRhLTIuanBlZycpO1xyXG5cclxuICAgIGJhY2tncm91bmQtc2l6ZTogY292ZXI7XHJcbiAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxcmVtOyAvKiBBanVzdGUgbyBlc3Bhw6dhbWVudG8gZG8gdMOtdHVsbyDDoCBkaXJlaXRhICovXHJcbn1cclxuLmRpdi1lbnRyYWRhLTMge1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDZyZW07XHJcbiAgICBib3JkZXItcmFkaXVzOiAwLjVyZW07XHJcblxyXG4gICAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHRvIHJpZ2h0LCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMjEyKSwgIzBiMWQyYmNjIDcwJSksIFxyXG4gICAgdXJsKCcuLi8uLi8uLi9hc3NldHMvbWFwLXNob3BwaW5nL3NhdmUtbWFwLWltYWdlcy9lbnRyYWRhLTMuanBlZycpO1xyXG5cclxuICAgIGJhY2tncm91bmQtc2l6ZTogY292ZXI7XHJcbiAgICBiYWNrZ3JvdW5kLXBvc2l0aW9uOiBjZW50ZXI7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxcmVtOyAvKiBBanVzdGUgbyBlc3Bhw6dhbWVudG8gZG8gdMOtdHVsbyDDoCBkaXJlaXRhICovXHJcbn1cclxuLmRpdi1lbnRyYWRhLTQge1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBoZWlnaHQ6IDZyZW07XHJcbiAgICBib3JkZXItcmFkaXVzOiAwLjVyZW07XHJcblxyXG4gICAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHRvIHJpZ2h0LCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMjEyKSwgIzBiMWQyYmNjIDcwJSksIFxyXG4gICAgdXJsKCcuLi8uLi8uLi9hc3NldHMvbWFwLXNob3BwaW5nL3NhdmUtbWFwLWltYWdlcy9wcmFjYS5qcGVnJyk7XHJcblxyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICAgIGJhY2tncm91bmQtcG9zaXRpb246IGNlbnRlcjtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtZW5kO1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIHBhZGRpbmctcmlnaHQ6IDFyZW07IC8qIEFqdXN0ZSBvIGVzcGHDp2FtZW50byBkbyB0w610dWxvIMOgIGRpcmVpdGEgKi9cclxufVxyXG4gIFxyXG4uZGl2LWVudHJhZGEtdGl0dWxvIHtcclxuICAgIGNvbG9yOiAjZmZmO1xyXG4gICAgZm9udC1zaXplOiAxcmVtO1xyXG4gICAgbWFyZ2luOiAwO1xyXG4gIH1cclxuICAiXX0= */";

/***/ }),

/***/ 7577:
/*!**********************************************************************!*\
  !*** ./src/app/pages/mapas-salvos/mapas-salvos.page.html?ngResource ***!
  \**********************************************************************/
/***/ ((module) => {

module.exports = "<ion-header mode=\"ios\">\r\n  <ion-toolbar class=\"toolbar\">\r\n\r\n    <ion-buttons slot=\"start\">\r\n      <ion-back-button class=\"toolbar-back-button\" text=\"\" icon=\"arrow-back\"></ion-back-button>\r\n    </ion-buttons>\r\n    \r\n    <ion-title>Mapas Salvos</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content mode=\"ios\" class=\"content\">\r\n\r\n  <!-- card do shopping salvo -->\r\n  <ion-card *ngIf=\"!open\" class=\"content-card\" (click)=\"change_open()\">\r\n    <img class=\"imgcard\" alt=\"Silhouette of mountains\" src=\"../../../assets/map-shopping/save-map-images/shopping-serra-sul.jpg\" />\r\n    <ion-card-header>\r\n      <ion-card-title class=\"content-card-title\">SerraSul Shopping</ion-card-title>\r\n    </ion-card-header>\r\n  \r\n    <ion-card-content>\r\n      O MAIOR E MAIS COMPLETO SHOPPING DO SUL DE MINAS\r\n    </ion-card-content>\r\n  </ion-card>\r\n\r\n  <!-- cards das entradas -->\r\n  <div *ngIf=\"open\" class=\"div\">\r\n\r\n    <div class=\"div-entrada-1\" routerLink=\"/home/1\">\r\n      <h2 class=\"div-entrada-titulo\">Portaria 1</h2>\r\n    </div>\r\n\r\n    <div class=\"div-entrada-2\" routerLink=\"/home/2\">\r\n      <h2 class=\"div-entrada-titulo\">Portaria 3</h2>\r\n    </div>\r\n\r\n    <div class=\"div-entrada-3\" routerLink=\"/home/3\">\r\n      <h2 class=\"div-entrada-titulo\">Portaria 5</h2>\r\n    </div>\r\n\r\n    <div class=\"div-entrada-4\" routerLink=\"/home/4\">\r\n      <h2 class=\"div-entrada-titulo\">Praça</h2>\r\n    </div>\r\n\r\n  </div>\r\n\r\n</ion-content>";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_mapas-salvos_mapas-salvos_module_ts.js.map