"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_configuracoes_configuracoes_module_ts"],{

/***/ 9087:
/*!*********************************************************************!*\
  !*** ./src/app/pages/configuracoes/configuracoes-routing.module.ts ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConfiguracoesPageRoutingModule": () => (/* binding */ ConfiguracoesPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 124);
/* harmony import */ var _configuracoes_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./configuracoes.page */ 2630);




const routes = [
    {
        path: '',
        component: _configuracoes_page__WEBPACK_IMPORTED_MODULE_0__.ConfiguracoesPage
    }
];
let ConfiguracoesPageRoutingModule = class ConfiguracoesPageRoutingModule {
};
ConfiguracoesPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], ConfiguracoesPageRoutingModule);



/***/ }),

/***/ 278:
/*!*************************************************************!*\
  !*** ./src/app/pages/configuracoes/configuracoes.module.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConfiguracoesPageModule": () => (/* binding */ ConfiguracoesPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 4666);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 2508);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 3819);
/* harmony import */ var _configuracoes_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./configuracoes-routing.module */ 9087);
/* harmony import */ var _configuracoes_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./configuracoes.page */ 2630);







let ConfiguracoesPageModule = class ConfiguracoesPageModule {
};
ConfiguracoesPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _configuracoes_routing_module__WEBPACK_IMPORTED_MODULE_0__.ConfiguracoesPageRoutingModule
        ],
        declarations: [_configuracoes_page__WEBPACK_IMPORTED_MODULE_1__.ConfiguracoesPage]
    })
], ConfiguracoesPageModule);



/***/ }),

/***/ 2630:
/*!***********************************************************!*\
  !*** ./src/app/pages/configuracoes/configuracoes.page.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConfiguracoesPage": () => (/* binding */ ConfiguracoesPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _configuracoes_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./configuracoes.page.html?ngResource */ 9838);
/* harmony import */ var _configuracoes_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./configuracoes.page.scss?ngResource */ 6733);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2560);




let ConfiguracoesPage = class ConfiguracoesPage {
    constructor() { }
    ngOnInit() {
    }
};
ConfiguracoesPage.ctorParameters = () => [];
ConfiguracoesPage = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
        selector: 'app-configuracoes',
        template: _configuracoes_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_configuracoes_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], ConfiguracoesPage);



/***/ }),

/***/ 6733:
/*!************************************************************************!*\
  !*** ./src/app/pages/configuracoes/configuracoes.page.scss?ngResource ***!
  \************************************************************************/
/***/ ((module) => {

module.exports = "body {\n  display: flex;\n  flex-direction: column;\n  background-color: #1E3140;\n  background-repeat: no-repeat;\n  background-size: contain;\n}\n\nion-label, .title {\n  color: white;\n}\n\nion-label {\n  cursor: pointer;\n  font-size: 26px;\n  font-family: Sans-serif;\n  font-weight: 100;\n  font-size: 24px;\n  line-height: 31px;\n}\n\ndiv {\n  width: 90%;\n  border-top: 1px solid black;\n  height: 55px;\n  display: flex;\n  align-items: center;\n  flex-direction: row;\n  margin-left: 10px;\n}\n\n.div_title {\n  width: 390px;\n  height: 120px;\n  border: none;\n}\n\n.title {\n  font-family: Sans-serif;\n  font-weight: 700;\n  font-size: 26px;\n  line-height: 31px;\n  cursor: default;\n  color: white;\n  font-size: 25px;\n}\n\na {\n  border: none;\n  text-decoration: none;\n}\n\n.seta {\n  cursor: pointer;\n  position: absolute;\n  right: 10px;\n}\n\n.icon {\n  transform: scale(0.75);\n}\n\n.divend {\n  border-bottom: 1px solid black;\n}\n\n.comp {\n  margin: 22px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNvbmZpZ3VyYWNvZXMucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksYUFBQTtFQUNBLHNCQUFBO0VBR0EseUJBQUE7RUFDQSw0QkFBQTtFQUNBLHdCQUFBO0FBREo7O0FBSUE7RUFDSSxZQUFBO0FBREo7O0FBS0E7RUFDSSxlQUFBO0VBQ0EsZUFBQTtFQUdBLHVCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7QUFKSjs7QUFTQTtFQUVJLFVBQUE7RUFFQSwyQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGlCQUFBO0FBUko7O0FBWUE7RUFDSSxZQUFBO0VBQ0EsYUFBQTtFQUNBLFlBQUE7QUFUSjs7QUFhQTtFQUdJLHVCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFFQSxlQUFBO0VBQ0EsWUFBQTtFQUNBLGVBQUE7QUFiSjs7QUFnQkE7RUFFSSxZQUFBO0VBQ0EscUJBQUE7QUFkSjs7QUFpQkE7RUFDSSxlQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0FBZEo7O0FBa0JBO0VBRUksc0JBQUE7QUFoQko7O0FBbUJBO0VBQ0ksOEJBQUE7QUFoQko7O0FBbUJBO0VBQ0ksWUFBQTtBQWhCSiIsImZpbGUiOiJjb25maWd1cmFjb2VzLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbImJvZHl7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgXHJcbiAgICBcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICMxRTMxNDA7XHJcbiAgICBiYWNrZ3JvdW5kLXJlcGVhdDogbm8tcmVwZWF0O1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb250YWluO1xyXG59XHJcblxyXG5pb24tbGFiZWwsLnRpdGxle1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG5cclxufVxyXG5cclxuaW9uLWxhYmVse1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgZm9udC1zaXplOiAyNnB4O1xyXG4gICAgLy8gbWFyZ2luLWxlZnQ6IDE1cHg7XHJcblxyXG4gICAgZm9udC1mYW1pbHk6IFNhbnMtc2VyaWY7XHJcbiAgICBmb250LXdlaWdodDogMTAwO1xyXG4gICAgZm9udC1zaXplOiAyNHB4O1xyXG4gICAgbGluZS1oZWlnaHQ6IDMxcHg7XHJcblxyXG5cclxufVxyXG5cclxuZGl2e1xyXG5cclxuICAgIHdpZHRoOiA5MCU7XHJcblxyXG4gICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIGJsYWNrO1xyXG4gICAgaGVpZ2h0OiA1NXB4O1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBmbGV4LWRpcmVjdGlvbjogcm93O1xyXG4gICAgbWFyZ2luLWxlZnQ6IDEwcHg7XHJcbn1cclxuXHJcblxyXG4uZGl2X3RpdGxle1xyXG4gICAgd2lkdGg6IDM5MHB4O1xyXG4gICAgaGVpZ2h0OiAxMjBweDtcclxuICAgIGJvcmRlcjogbm9uZTtcclxuXHJcbn1cclxuXHJcbi50aXRsZXtcclxuXHJcbiAgICBcclxuICAgIGZvbnQtZmFtaWx5OiBTYW5zLXNlcmlmO1xyXG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgIGZvbnQtc2l6ZTogMjZweDtcclxuICAgIGxpbmUtaGVpZ2h0OiAzMXB4O1xyXG5cclxuICAgIGN1cnNvcjogZGVmYXVsdDtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIGZvbnQtc2l6ZTogMjVweDtcclxufVxyXG5cclxuYXtcclxuICAgIFxyXG4gICAgYm9yZGVyOiBub25lO1xyXG4gICAgdGV4dC1kZWNvcmF0aW9uOiBub25lO1xyXG59XHJcblxyXG4uc2V0YXtcclxuICAgIGN1cnNvcjogcG9pbnRlcjtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHJpZ2h0OiAxMHB4O1xyXG5cclxufVxyXG5cclxuLmljb257XHJcbiAgICAvLyBtYXJnaW4tcmlnaHQ6IDEuMnJlbTtcclxuICAgIHRyYW5zZm9ybTogc2NhbGUoMC43NSk7XHJcbn1cclxuXHJcbi5kaXZlbmR7XHJcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgYmxhY2s7XHJcbn1cclxuXHJcbi5jb21we1xyXG4gICAgbWFyZ2luOiAyMnB4O1xyXG59Il19 */";

/***/ }),

/***/ 9838:
/*!************************************************************************!*\
  !*** ./src/app/pages/configuracoes/configuracoes.page.html?ngResource ***!
  \************************************************************************/
/***/ ((module) => {

module.exports = "<ion-header [translucent]=\"true\">\n  <ion-toolbar>\n    \n    <ion-buttons slot=\"start\">\n      <ion-back-button></ion-back-button>\n    </ion-buttons>\n\n    <ion-title>\n      Configurações\n    </ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content [fullscreen]=\"true\">\n  <body>\n\n    <!----------------------------- app ---------------------------------->\n    <div  class=\"div_title\" lines=\"none\">\n      <h3 class=\"title\">Aplicativo</h3>\n    </div>\n    \n  \n    <div lines=\"full\">\n      <img src=\"../../../assets/icon/notif.png\" alt=\"\" class=\"icon\">\n      <ion-label class=\"comp\">Notificações</ion-label>\n      <ion-toggle slot=\"end\" [checked]=\"true\" color=\"medium\"></ion-toggle>\n    </div>\n\n    <div lines=\"full\" slot=\"start\" routerLink=\"/sobre\">\n      <img src=\"../../../assets/icon/sobre.png\" alt=\"\" class=\"icon\">\n      <ion-label class=\"comp\">Sobre</ion-label>\n      <img src=\"../../../assets/icon/seta.png\" alt=\"\" class=\"seta\">\n    </div>\n\n  </body>\n</ion-content>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_configuracoes_configuracoes_module_ts.js.map