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

module.exports = ".header {\n  --background: #0b1d2b;\n  --color: #fff;\n}\n\n.header-back {\n  padding-left: 0.5rem;\n  --color: #fff;\n}\n\n.content {\n  --background: #1e3140;\n}\n\n.content-card {\n  --background: #0b1d2b;\n  --color: #fff;\n}\n\n.div-entradas {\n  padding-left: 1rem;\n  padding-right: 1rem;\n  padding-top: 0.5rem;\n}\n\n.entradas {\n  --background: #0b1d2b;\n  padding-top: 0.5rem;\n  border-radius: 0.5rem;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm1hcGFzLXNhbHZvcy5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxxQkFBQTtFQUNBLGFBQUE7QUFDSjs7QUFFQTtFQUNJLG9CQUFBO0VBQ0EsYUFBQTtBQUNKOztBQUVBO0VBQ0kscUJBQUE7QUFDSjs7QUFDQTtFQUNJLHFCQUFBO0VBQ0EsYUFBQTtBQUVKOztBQUNBO0VBQ0ksa0JBQUE7RUFDQSxtQkFBQTtFQUNBLG1CQUFBO0FBRUo7O0FBQUE7RUFDSSxxQkFBQTtFQUNBLG1CQUFBO0VBQ0EscUJBQUE7QUFHSiIsImZpbGUiOiJtYXBhcy1zYWx2b3MucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmhlYWRlcntcclxuICAgIC0tYmFja2dyb3VuZDogIzBiMWQyYjtcclxuICAgIC0tY29sb3I6ICNmZmY7XHJcbn1cclxuXHJcbi5oZWFkZXItYmFja3tcclxuICAgIHBhZGRpbmctbGVmdDogMC41cmVtO1xyXG4gICAgLS1jb2xvcjogI2ZmZjtcclxufVxyXG5cclxuLmNvbnRlbnR7XHJcbiAgICAtLWJhY2tncm91bmQ6ICMxZTMxNDA7XHJcbn1cclxuLmNvbnRlbnQtY2FyZHtcclxuICAgIC0tYmFja2dyb3VuZDogIzBiMWQyYjtcclxuICAgIC0tY29sb3I6ICNmZmY7XHJcbn1cclxuXHJcbi5kaXYtZW50cmFkYXN7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDFyZW07XHJcbiAgICBwYWRkaW5nLXJpZ2h0OiAxcmVtO1xyXG4gICAgcGFkZGluZy10b3A6IDAuNXJlbTtcclxufVxyXG4uZW50cmFkYXN7XHJcbiAgICAtLWJhY2tncm91bmQ6ICMwYjFkMmI7XHJcbiAgICBwYWRkaW5nLXRvcDogMC41cmVtO1xyXG4gICAgYm9yZGVyLXJhZGl1czogMC41cmVtO1xyXG59Il19 */";

/***/ }),

/***/ 7577:
/*!**********************************************************************!*\
  !*** ./src/app/pages/mapas-salvos/mapas-salvos.page.html?ngResource ***!
  \**********************************************************************/
/***/ ((module) => {

module.exports = "<ion-header mode=\"ios\" class=\"header\">\n  <ion-toolbar class=\"header\">\n\n    <ion-buttons slot=\"start\">\n      <ion-back-button class=\"header-back\" text=\"\" icon=\"arrow-back\"></ion-back-button>\n    </ion-buttons>\n    \n    <ion-title>Mapas Salvos</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content mode=\"ios\" class=\"content\">\n\n  <ion-card *ngIf=\"!open\" class=\"content-card\" (click)=\"change_open()\">\n    <img alt=\"Silhouette of mountains\" src=\"../../../assets/map-shopping/shopping-serra-sul.jpg\" />\n    <ion-card-header>\n      <ion-card-title>SerraSul Shopping</ion-card-title>\n    </ion-card-header>\n  \n    <ion-card-content>\n      O MAIOR E MAIS COMPLETO SHOPPING DO SUL DE MINAS\n    </ion-card-content>\n  </ion-card>\n\n\n\n  <div *ngIf=\"open\" class=\"div-entradas\">\n\n    <ion-item class=\"entradas\" routerLink=\"/home/1\">\n      <ion-thumbnail slot=\"start\">\n        <img alt=\"Silhouette of mountains\" src=\"https://ionicframework.com/docs/img/demos/thumbnail.svg\" />\n      </ion-thumbnail>\n      <ion-label >Entrada 1</ion-label>\n    </ion-item>\n \n    <ion-item class=\"entradas\" routerLink=\"/home/2\">\n      <ion-thumbnail slot=\"start\">\n        <img alt=\"Silhouette of mountains\" src=\"https://ionicframework.com/docs/img/demos/thumbnail.svg\" />\n      </ion-thumbnail>\n      <ion-label >Entrada 2</ion-label>\n    </ion-item>\n\n    <ion-item class=\"entradas\" routerLink=\"/home/4\">\n      <ion-thumbnail slot=\"start\">\n        <img alt=\"Silhouette of mountains\" src=\"https://ionicframework.com/docs/img/demos/thumbnail.svg\" />\n      </ion-thumbnail>\n      <ion-label >Entrada 3</ion-label>\n    </ion-item>\n\n    <ion-item class=\"entradas\" routerLink=\"/home/3\">\n      <ion-thumbnail slot=\"start\">\n        <img alt=\"Silhouette of mountains\" src=\"https://ionicframework.com/docs/img/demos/thumbnail.svg\" />\n      </ion-thumbnail>\n      <ion-label >praça</ion-label>\n    </ion-item>\n\n  </div>\n \n\n</ion-content>\n\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_mapas-salvos_mapas-salvos_module_ts.js.map