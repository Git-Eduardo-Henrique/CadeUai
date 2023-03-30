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
    ngOnInit() {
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

module.exports = "\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJtYXBhcy1zYWx2b3MucGFnZS5zY3NzIn0= */";

/***/ }),

/***/ 7577:
/*!**********************************************************************!*\
  !*** ./src/app/pages/mapas-salvos/mapas-salvos.page.html?ngResource ***!
  \**********************************************************************/
/***/ ((module) => {

module.exports = "<ion-header>\n  <ion-toolbar>\n\n    <ion-buttons slot=\"start\">\n      <ion-back-button></ion-back-button>\n    </ion-buttons>\n    \n    <ion-title>mapas salvos</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-label color=\"danger\">Area em beta</ion-label>\n\n  <ion-grid fixed>\n\n    <ion-row justify-content-center>\n\n      <ion-col size=\"12\" size-md=\"6\" size-lg=\"3\">\n        <ion-button expand=\"block\" routerLink=\"/home/1\">Shopping-entrada-1-( id 1 )</ion-button>\n      </ion-col>\n\n      <ion-col size=\"12\" size-md=\"6\" size-lg=\"3\">\n        <ion-button expand=\"block\" routerLink=\"/home/2\">Shopping-entrada-2-( id 2 )</ion-button>\n      </ion-col>\n\n    </ion-row>\n    <ion-row justify-content-center>\n\n      <ion-col size=\"12\" size-md=\"6\" size-lg=\"3\">\n        <ion-button expand=\"block\" routerLink=\"/home/3\">Shopping-praça-( id 3 )</ion-button>\n      </ion-col>\n\n      <ion-col size=\"12\" size-md=\"6\" size-lg=\"3\">\n        <ion-button expand=\"block\" routerLink=\"/home/4\">Shopping-entrada-( id 4 )</ion-button>\n      </ion-col>\n\n    </ion-row>\n\n  </ion-grid>\n\n</ion-content>\n\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_mapas-salvos_mapas-salvos_module_ts.js.map