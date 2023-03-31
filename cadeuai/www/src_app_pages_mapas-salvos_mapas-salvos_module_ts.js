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

module.exports = ".header {\n  --background: #FFFFFF;\n  --color: black;\n}\n\n.header-back {\n  padding-left: 0.5rem;\n  --color: black;\n}\n\n.content {\n  --background: #1e3140;\n}\n\n.content-card {\n  --background: #0b1d2b;\n  --color: #fff;\n}\n\n.content-card-title {\n  --color: #fff;\n}\n\n.div-entradas {\n  padding-left: 1rem;\n  padding-right: 1rem;\n  padding-top: 0.5rem;\n}\n\n.entradas {\n  --background: #0b1d2b;\n  padding-top: 0.5rem;\n  border-radius: 0.5rem;\n  --color: #fff;\n}\n\n.content-card {\n  background-attachment: fixed;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm1hcGFzLXNhbHZvcy5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxxQkFBQTtFQUNBLGNBQUE7QUFDSjs7QUFFQTtFQUNJLG9CQUFBO0VBQ0EsY0FBQTtBQUNKOztBQUVBO0VBQ0kscUJBQUE7QUFDSjs7QUFDQTtFQUNJLHFCQUFBO0VBQ0EsYUFBQTtBQUVKOztBQUFBO0VBQ0ksYUFBQTtBQUdKOztBQUFBO0VBQ0ksa0JBQUE7RUFDQSxtQkFBQTtFQUNBLG1CQUFBO0FBR0o7O0FBREE7RUFDSSxxQkFBQTtFQUNBLG1CQUFBO0VBQ0EscUJBQUE7RUFDQSxhQUFBO0FBSUo7O0FBQ0E7RUFFSSw0QkFBQTtBQUNKIiwiZmlsZSI6Im1hcGFzLXNhbHZvcy5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuaGVhZGVye1xyXG4gICAgLS1iYWNrZ3JvdW5kOiAjRkZGRkZGO1xyXG4gICAgLS1jb2xvcjogYmxhY2s7XHJcbn1cclxuXHJcbi5oZWFkZXItYmFja3tcclxuICAgIHBhZGRpbmctbGVmdDogMC41cmVtO1xyXG4gICAgLS1jb2xvcjogYmxhY2s7XHJcbn1cclxuXHJcbi5jb250ZW50e1xyXG4gICAgLS1iYWNrZ3JvdW5kOiAjMWUzMTQwO1xyXG59XHJcbi5jb250ZW50LWNhcmR7XHJcbiAgICAtLWJhY2tncm91bmQ6ICMwYjFkMmI7XHJcbiAgICAtLWNvbG9yOiAjZmZmO1xyXG59XHJcbi5jb250ZW50LWNhcmQtdGl0bGV7XHJcbiAgICAtLWNvbG9yOiAjZmZmO1xyXG59XHJcblxyXG4uZGl2LWVudHJhZGFze1xyXG4gICAgcGFkZGluZy1sZWZ0OiAxcmVtO1xyXG4gICAgcGFkZGluZy1yaWdodDogMXJlbTtcclxuICAgIHBhZGRpbmctdG9wOiAwLjVyZW07XHJcbn1cclxuLmVudHJhZGFze1xyXG4gICAgLS1iYWNrZ3JvdW5kOiAjMGIxZDJiO1xyXG4gICAgcGFkZGluZy10b3A6IDAuNXJlbTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDAuNXJlbTtcclxuICAgIC0tY29sb3I6ICNmZmY7XHJcbn1cclxuXHJcblxyXG5cclxuLmNvbnRlbnQtY2FyZHtcclxuXHJcbiAgICBiYWNrZ3JvdW5kLWF0dGFjaG1lbnQ6IGZpeGVkO1xyXG5cclxufSJdfQ== */";

/***/ }),

/***/ 7577:
/*!**********************************************************************!*\
  !*** ./src/app/pages/mapas-salvos/mapas-salvos.page.html?ngResource ***!
  \**********************************************************************/
/***/ ((module) => {

module.exports = "<ion-header mode=\"ios\" class=\"header\">\r\n  <ion-toolbar class=\"header\">\r\n\r\n    <ion-buttons slot=\"start\">\r\n      <ion-back-button class=\"header-back\" text=\"\" icon=\"arrow-back\"></ion-back-button>\r\n    </ion-buttons>\r\n    \r\n    <ion-title>Mapas Salvos</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content mode=\"ios\" class=\"content\">\r\n\r\n  <ion-card *ngIf=\"!open\" class=\"content-card\" (click)=\"change_open()\">\r\n    <img class=\"imgcard\" alt=\"Silhouette of mountains\" src=\"../../../assets/map-shopping/shopping-serra-sul.jpg\" />\r\n    <ion-card-header>\r\n      <ion-card-title class=\"content-card-title\">SerraSul Shopping</ion-card-title>\r\n    </ion-card-header>\r\n  \r\n    <ion-card-content>\r\n      O MAIOR E MAIS COMPLETO SHOPPING DO SUL DE MINAS\r\n    </ion-card-content>\r\n  </ion-card>\r\n\r\n\r\n\r\n  <div *ngIf=\"open\" class=\"div-entradas\">\r\n\r\n    <ion-item class=\"entradas\" routerLink=\"/home/1\" lines=\"none\">\r\n      <ion-thumbnail slot=\"start\">\r\n        <img alt=\"Silhouette of mountains\" src=\"https://ionicframework.com/docs/img/demos/thumbnail.svg\" />\r\n      </ion-thumbnail>\r\n      <ion-label >Entrada 1</ion-label>\r\n    </ion-item>\r\n \r\n    <ion-item class=\"entradas\" routerLink=\"/home/2\" lines=\"none\">\r\n      <ion-thumbnail slot=\"start\">\r\n        <img alt=\"Silhouette of mountains\" src=\"https://ionicframework.com/docs/img/demos/thumbnail.svg\" />\r\n      </ion-thumbnail>\r\n      <ion-label >Entrada 2</ion-label>\r\n    </ion-item>\r\n\r\n    <ion-item class=\"entradas\" routerLink=\"/home/4\" lines=\"none\">\r\n      <ion-thumbnail slot=\"start\">\r\n        <img alt=\"Silhouette of mountains\" src=\"https://ionicframework.com/docs/img/demos/thumbnail.svg\" />\r\n      </ion-thumbnail>\r\n      <ion-label >Entrada 3</ion-label>\r\n    </ion-item>\r\n\r\n    <ion-item class=\"entradas\" routerLink=\"/home/3\" lines=\"none\">\r\n      <ion-thumbnail slot=\"start\">\r\n        <img alt=\"Silhouette of mountains\" src=\"https://ionicframework.com/docs/img/demos/thumbnail.svg\" />\r\n      </ion-thumbnail>\r\n      <ion-label >praça</ion-label>\r\n    </ion-item>\r\n\r\n  </div>\r\n \r\n\r\n</ion-content>\r\n\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_mapas-salvos_mapas-salvos_module_ts.js.map