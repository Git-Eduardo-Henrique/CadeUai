"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_sobre_sobre_module_ts"],{

/***/ 877:
/*!*****************************************************!*\
  !*** ./src/app/pages/sobre/sobre-routing.module.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SobrePageRoutingModule": () => (/* binding */ SobrePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 124);
/* harmony import */ var _sobre_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sobre.page */ 6801);




const routes = [
    {
        path: '',
        component: _sobre_page__WEBPACK_IMPORTED_MODULE_0__.SobrePage
    }
];
let SobrePageRoutingModule = class SobrePageRoutingModule {
};
SobrePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], SobrePageRoutingModule);



/***/ }),

/***/ 4701:
/*!*********************************************!*\
  !*** ./src/app/pages/sobre/sobre.module.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SobrePageModule": () => (/* binding */ SobrePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 4666);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 2508);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 3819);
/* harmony import */ var _sobre_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sobre-routing.module */ 877);
/* harmony import */ var _sobre_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sobre.page */ 6801);







let SobrePageModule = class SobrePageModule {
};
SobrePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _sobre_routing_module__WEBPACK_IMPORTED_MODULE_0__.SobrePageRoutingModule
        ],
        declarations: [_sobre_page__WEBPACK_IMPORTED_MODULE_1__.SobrePage]
    })
], SobrePageModule);



/***/ }),

/***/ 6801:
/*!*******************************************!*\
  !*** ./src/app/pages/sobre/sobre.page.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SobrePage": () => (/* binding */ SobrePage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _sobre_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sobre.page.html?ngResource */ 324);
/* harmony import */ var _sobre_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./sobre.page.scss?ngResource */ 7623);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2560);




let SobrePage = class SobrePage {
    constructor() { }
    ngOnInit() {
    }
};
SobrePage.ctorParameters = () => [];
SobrePage = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
        selector: 'app-sobre',
        template: _sobre_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_sobre_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], SobrePage);



/***/ }),

/***/ 7623:
/*!********************************************************!*\
  !*** ./src/app/pages/sobre/sobre.page.scss?ngResource ***!
  \********************************************************/
/***/ ((module) => {

module.exports = ".content {\n  --background: #1e3140;\n}\n\n.content-items {\n  padding-top: 2rem;\n}\n\n.cards {\n  --background:#0b1d2b;\n  color: #fff;\n  font-family: Sans-serif;\n  font-weight: 100;\n  font-size: 14px;\n}\n\n.cards-button {\n  --background: #FF8E80;\n  --color: #fff;\n}\n\n.card-4-lb {\n  color: #FF8E80;\n}\n\n.header {\n  --background: #FFFFFF;\n  --color: black;\n}\n\n.header-back {\n  padding-left: 0.5rem;\n  --color: black;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNvYnJlLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLHFCQUFBO0FBQ0o7O0FBRUE7RUFDSSxpQkFBQTtBQUNKOztBQUVBO0VBQ0ksb0JBQUE7RUFDQSxXQUFBO0VBRUEsdUJBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7QUFBSjs7QUFHQTtFQUNJLHFCQUFBO0VBQ0EsYUFBQTtBQUFKOztBQUlBO0VBQ0ksY0FBQTtBQURKOztBQU1BO0VBQ0kscUJBQUE7RUFDQSxjQUFBO0FBSEo7O0FBTUE7RUFDSSxvQkFBQTtFQUNBLGNBQUE7QUFISiIsImZpbGUiOiJzb2JyZS5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuY29udGVudHtcclxuICAgIC0tYmFja2dyb3VuZDogIzFlMzE0MDtcclxufVxyXG5cclxuLmNvbnRlbnQtaXRlbXN7XHJcbiAgICBwYWRkaW5nLXRvcDogMnJlbTtcclxufVxyXG5cclxuLmNhcmRze1xyXG4gICAgLS1iYWNrZ3JvdW5kOiMwYjFkMmI7XHJcbiAgICBjb2xvcjogI2ZmZjtcclxuXHJcbiAgICBmb250LWZhbWlseTogU2Fucy1zZXJpZjtcclxuICAgIGZvbnQtd2VpZ2h0OiAxMDA7XHJcbiAgICBmb250LXNpemU6IDE0cHg7XHJcblxyXG59XHJcbi5jYXJkcy1idXR0b257XHJcbiAgICAtLWJhY2tncm91bmQ6ICNGRjhFODA7XHJcbiAgICAtLWNvbG9yOiAjZmZmO1xyXG59XHJcblxyXG5cclxuLmNhcmQtNC1sYntcclxuICAgIGNvbG9yOiAjRkY4RTgwO1xyXG59XHJcblxyXG5cclxuXHJcbi5oZWFkZXJ7XHJcbiAgICAtLWJhY2tncm91bmQ6ICNGRkZGRkY7XHJcbiAgICAtLWNvbG9yOiBibGFjaztcclxufVxyXG5cclxuLmhlYWRlci1iYWNre1xyXG4gICAgcGFkZGluZy1sZWZ0OiAwLjVyZW07XHJcbiAgICAtLWNvbG9yOiBibGFjaztcclxufSJdfQ== */";

/***/ }),

/***/ 324:
/*!********************************************************!*\
  !*** ./src/app/pages/sobre/sobre.page.html?ngResource ***!
  \********************************************************/
/***/ ((module) => {

module.exports = "<ion-header mode=\"ios\" class=\"header\">\r\n  <ion-toolbar class=\"header\" mode=\"ios\">\r\n\r\n    <ion-buttons slot=\"start\">\r\n      <ion-back-button class=\"header-back\" text=\"\" icon=\"arrow-back\"></ion-back-button>\r\n    </ion-buttons>\r\n\r\n    <ion-title>Sobre</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class=\"content\" mode=\"ios\">\r\n\r\n  <div class=\"content-items\">\r\n\r\n    <ion-card class=\"cards\">\r\n      <ion-card-content>\r\n        <p>O CadeUai é uma aplicação com o intuito de auxiliar as buscas dos clientes em estabelecimentos de \r\n          grande porte, como shoppings, mercados ou eventos.</p>\r\n      </ion-card-content>\r\n    </ion-card>\r\n\r\n    <ion-card class=\"cards\">\r\n      <ion-card-content>\r\n        <p>Quer saber mais? Acesse nosso site:</p>\r\n      </ion-card-content>\r\n    </ion-card>\r\n\r\n    <ion-grid class=\"ion-align-items-center\">\r\n      <ion-row>\r\n        <ion-col class=\"ion-text-center\">\r\n\r\n          <ion-button href=\"https://last-football-beige-bahrain.bohr.io\" class=\"cards-button\">\r\n            <ion-icon name=\"git-network\" slot=\"start\"></ion-icon>\r\n           <ion-label>ir para o site</ion-label>\r\n          </ion-button>\r\n          \r\n        </ion-col>\r\n      </ion-row>\r\n    </ion-grid>\r\n\r\n    <ion-card class=\"cards\">\r\n      <ion-card-content>\r\n        <p>Ou nos envie um email para:</p>\r\n        <p class=\"card-4-lb\">Cadeuai@gmail.com</p>\r\n      </ion-card-content>\r\n    </ion-card>\r\n    \r\n  </div>\r\n\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_sobre_sobre_module_ts.js.map