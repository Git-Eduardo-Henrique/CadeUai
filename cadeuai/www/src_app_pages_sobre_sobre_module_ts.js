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

module.exports = ".content {\n  --background: #1e3140;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n.titulos {\n  width: 64%;\n  height: auto;\n  text-shadow: 3px 2px 2px #000;\n  margin: 5em 3.5em;\n  font-size: sans-serif;\n  font-weight: 700;\n  font-size: 20px;\n  line-height: 34px;\n  color: #ffffff;\n}\n\n.mensagem {\n  width: 100%;\n  height: auto;\n  padding: 1em;\n  text-align: center;\n  font-size: sans-serif;\n  font-weight: 300;\n  font-size: 18px;\n  position: absolute;\n  bottom: 16em;\n  line-height: 1.2em;\n  color: rgba(255, 255, 255, 0.6862745098);\n}\n\n.subtitulo {\n  position: absolute;\n  width: 100%;\n  height: auto;\n  margin: 13em 6.5em;\n  font-family: \"sans-serif\";\n  font-weight: 900;\n  font-size: 20px;\n  line-height: 34px;\n  color: #ffffff;\n}\n\n.email {\n  position: absolute;\n  width: 100%;\n  height: 35px;\n  margin: 14em 4em;\n  font-family: \"sans-serif\";\n  font-style: normal;\n  font-weight: 500;\n  font-size: 20px;\n  line-height: 34px;\n  color: rgba(255, 255, 255, 0.7882352941);\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNvYnJlLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLHFCQUFBO0VBQ0EsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsbUJBQUE7QUFDSjs7QUFFQTtFQUNJLFVBQUE7RUFDQSxZQUFBO0VBQ0EsNkJBQUE7RUFFQSxpQkFBQTtFQUVBLHFCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFHQSxjQUFBO0FBSEo7O0FBTUE7RUFDSSxXQUFBO0VBQ0EsWUFBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtFQUdBLHFCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBRUEsa0JBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7RUFHQSx3Q0FBQTtBQVJKOztBQVdBO0VBQ0ksa0JBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0VBRUEseUJBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUVBLGNBQUE7QUFWSjs7QUFjQTtFQUNJLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUVBLHlCQUFBO0VBQ0Esa0JBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUVBLHdDQUFBO0FBYkoiLCJmaWxlIjoic29icmUucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmNvbnRlbnR7XHJcbiAgICAtLWJhY2tncm91bmQ6ICMxZTMxNDA7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG59XHJcblxyXG4udGl0dWxvc3tcclxuICAgIHdpZHRoOiA2NCU7XHJcbiAgICBoZWlnaHQ6IGF1dG87XHJcbiAgICB0ZXh0LXNoYWRvdzogM3B4IDJweCAycHggIzAwMDtcclxuICAgICAgICBcclxuICAgIG1hcmdpbjogNWVtIDMuNWVtO1xyXG5cclxuICAgIGZvbnQtc2l6ZTogc2Fucy1zZXJpZjtcclxuICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICBmb250LXNpemU6IDIwcHg7XHJcbiAgICBsaW5lLWhlaWdodDogMzRweDtcclxuXHJcbiAgICBcclxuICAgIGNvbG9yOiAjZmZmZmZmO1xyXG59XHJcblxyXG4ubWVuc2FnZW17XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogYXV0bztcclxuICAgIHBhZGRpbmc6IDFlbTtcclxuICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgIFxyXG5cclxuICAgIGZvbnQtc2l6ZTogc2Fucy1zZXJpZjtcclxuICAgIGZvbnQtd2VpZ2h0OiAzMDA7XHJcbiAgICBmb250LXNpemU6IDE4cHg7XHJcbiAgICBcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIGJvdHRvbTogMTZlbTtcclxuICAgIGxpbmUtaGVpZ2h0OiAxLjJlbTtcclxuICAgIFxyXG5cclxuICAgIGNvbG9yOiAjZmZmZmZmYWY7XHJcbn1cclxuXHJcbi5zdWJ0aXR1bG97XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB3aWR0aDogMTAwJTtcclxuICAgIGhlaWdodDogYXV0bztcclxuICAgIG1hcmdpbjogMTNlbSA2LjVlbTtcclxuICAgIFxyXG4gICAgZm9udC1mYW1pbHk6ICdzYW5zLXNlcmlmJztcclxuICAgIGZvbnQtd2VpZ2h0OiA5MDA7XHJcbiAgICBmb250LXNpemU6IDIwcHg7XHJcbiAgICBsaW5lLWhlaWdodDogMzRweDtcclxuXHJcbiAgICBjb2xvcjogI2ZmZmZmZjtcclxuXHJcbn1cclxuXHJcbi5lbWFpbHtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgaGVpZ2h0OiAzNXB4O1xyXG4gICAgbWFyZ2luOiAxNGVtIDRlbTtcclxuXHJcbiAgICBmb250LWZhbWlseTogJ3NhbnMtc2VyaWYnO1xyXG4gICAgZm9udC1zdHlsZTogbm9ybWFsO1xyXG4gICAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICAgIGZvbnQtc2l6ZTogMjBweDtcclxuICAgIGxpbmUtaGVpZ2h0OiAzNHB4O1xyXG5cclxuICAgIGNvbG9yOiAjZmZmZmZmYzk7XHJcblxyXG59Il19 */";

/***/ }),

/***/ 324:
/*!********************************************************!*\
  !*** ./src/app/pages/sobre/sobre.page.html?ngResource ***!
  \********************************************************/
/***/ ((module) => {

module.exports = "<ion-header>\n  <ion-toolbar>\n    <ion-title>sobre</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content class=\"content\">\n\n  <a href=\"https://www.trivago.com.br/\">\n    <div lines=\"full\" detail=\"false\" >\n      <img src=\"../../../assets/icon/site.png\" alt=\"\" class=\"icon\">\n      <ion-label class=\"comp\">Site</ion-label>\n      <img src=\"../../../assets/icon/seta.png\" alt=\"\" class=\"seta\">\n    </div>\n  </a>\n\n  <div class=\"titulos\">\n    <ion-label >Entre em contato</ion-label>\n  </div>\n  <div class=\"mensagem\">\n    <ion-label >Caso precise de auxilio ou esteja com duvida em algo. entre em contato conosco nos envie um email com o assunto desejado.</ion-label>\n  </div>\n  <ion-label class=\"subtitulo\">Email</ion-label>\n \n  <ion-label class=\"email\">Cadeuai@gmail.com</ion-label>\n\n  <div class=\"divend\" lines=\"full\" slot=\"start\">\n    <img src=\"../../../assets/icon/compartilhar.png\" alt=\"\" class=\"icon\">\n    <ion-label class=\"comp\">Recomendar o app</ion-label>\n    <img src=\"../../../assets/icon/seta.png\" alt=\"\" class=\"seta\">\n  </div>\n\n</ion-content>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_sobre_sobre_module_ts.js.map