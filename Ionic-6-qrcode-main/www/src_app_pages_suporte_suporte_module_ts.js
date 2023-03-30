"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_suporte_suporte_module_ts"],{

/***/ 4827:
/*!*********************************************************!*\
  !*** ./src/app/pages/suporte/suporte-routing.module.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SuportePageRoutingModule": () => (/* binding */ SuportePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 124);
/* harmony import */ var _suporte_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./suporte.page */ 1846);




const routes = [
    {
        path: '',
        component: _suporte_page__WEBPACK_IMPORTED_MODULE_0__.SuportePage
    }
];
let SuportePageRoutingModule = class SuportePageRoutingModule {
};
SuportePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], SuportePageRoutingModule);



/***/ }),

/***/ 1354:
/*!*************************************************!*\
  !*** ./src/app/pages/suporte/suporte.module.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SuportePageModule": () => (/* binding */ SuportePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 4666);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 2508);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 3819);
/* harmony import */ var _suporte_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./suporte-routing.module */ 4827);
/* harmony import */ var _suporte_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./suporte.page */ 1846);







let SuportePageModule = class SuportePageModule {
};
SuportePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _suporte_routing_module__WEBPACK_IMPORTED_MODULE_0__.SuportePageRoutingModule
        ],
        declarations: [_suporte_page__WEBPACK_IMPORTED_MODULE_1__.SuportePage]
    })
], SuportePageModule);



/***/ }),

/***/ 1846:
/*!***********************************************!*\
  !*** ./src/app/pages/suporte/suporte.page.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SuportePage": () => (/* binding */ SuportePage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _suporte_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./suporte.page.html?ngResource */ 5463);
/* harmony import */ var _suporte_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./suporte.page.scss?ngResource */ 7286);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2560);




let SuportePage = class SuportePage {
    constructor() {
        this.clicado = false;
    }
    ngOnInit() {
    }
    mudar_click() {
        if (this.clicado) {
            this.clicado = false;
        }
        else {
            this.clicado = true;
        }
    }
};
SuportePage.ctorParameters = () => [];
SuportePage = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.Component)({
        selector: 'app-suporte',
        template: _suporte_page_html_ngResource__WEBPACK_IMPORTED_MODULE_0__,
        styles: [_suporte_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_1__]
    })
], SuportePage);



/***/ }),

/***/ 7286:
/*!************************************************************!*\
  !*** ./src/app/pages/suporte/suporte.page.scss?ngResource ***!
  \************************************************************/
/***/ ((module) => {

module.exports = "@media only screen and (max-width: 600px) {\n  .container {\n    max-width: 100%;\n    padding: 20px;\n  }\n  .container .question {\n    font-size: 1.2rem;\n  }\n  .container .answer {\n    visibility: hidden;\n    font-size: 1rem;\n  }\n}\n.body {\n  --display: flex;\n  --background-color: #1E3140;\n  --background:var(--background-color) ;\n}\n.title {\n  font-family: Sans-serif;\n  font-weight: 600;\n  font-size: 24px;\n  line-height: 31px;\n  margin-left: 45px;\n  cursor: default;\n  color: white;\n  font-size: 24px;\n}\n.resposta {\n  --color: #1E3140;\n  --border-radius: 3em;\n  --display: flex;\n  --background-color: #CCEAFF;\n  --background:var(--background-color) ;\n}\n.pergunta {\n  padding: 2px 2px;\n  margin-top: 3.4em;\n  display: grid;\n  background-color: #1E3140;\n}\n.pergunta2 {\n  border: #122736 3px solid;\n  border-radius: 3em;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInN1cG9ydGUucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0k7SUFDQSxlQUFBO0lBQ0EsYUFBQTtFQUNGO0VBRUU7SUFDSSxpQkFBQTtFQUFOO0VBR0U7SUFDSSxrQkFBQTtJQUNBLGVBQUE7RUFETjtBQUNGO0FBS0E7RUFDSSxlQUFBO0VBQ0EsMkJBQUE7RUFDQSxxQ0FBQTtBQUhKO0FBWUE7RUFFSSx1QkFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBQ0EsaUJBQUE7RUFFQSxlQUFBO0VBQ0EsWUFBQTtFQUNBLGVBQUE7QUFYSjtBQXVCQTtFQUNJLGdCQUFBO0VBQ0Esb0JBQUE7RUFDQSxlQUFBO0VBQ0EsMkJBQUE7RUFDQSxxQ0FBQTtBQXBCSjtBQXVCQTtFQUNJLGdCQUFBO0VBQ0EsaUJBQUE7RUFDQSxhQUFBO0VBQ0EseUJBQUE7QUFwQko7QUF1QkE7RUFDSSx5QkFBQTtFQUNBLGtCQUFBO0FBcEJKIiwiZmlsZSI6InN1cG9ydGUucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWF4LXdpZHRoOiA2MDBweCkge1xyXG4gICAgLmNvbnRhaW5lciB7XHJcbiAgICBtYXgtd2lkdGg6IDEwMCU7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gICAgXHJcbiAgICBcclxuICAgIC5xdWVzdGlvbiB7XHJcbiAgICAgICAgZm9udC1zaXplOiAxLjJyZW07XHJcbiAgICB9XHJcbiAgICBcclxuICAgIC5hbnN3ZXIge1xyXG4gICAgICAgIHZpc2liaWxpdHk6IGhpZGRlbjtcclxuICAgICAgICBmb250LXNpemU6IDFyZW07XHJcbiAgICB9XHJcbn1cclxufVxyXG5cclxuLmJvZHkge1xyXG4gICAgLS1kaXNwbGF5OiBmbGV4O1xyXG4gICAgLS1iYWNrZ3JvdW5kLWNvbG9yOiAjMUUzMTQwO1xyXG4gICAgLS1iYWNrZ3JvdW5kOnZhcigtLWJhY2tncm91bmQtY29sb3IpXHJcbn1cclxuXHJcbi8vIC5kaXZfdGl0aWxlIHtcclxuLy8gIHdpZHRoOiAzOTBweDtcclxuLy8gIGhlaWdodDogMTIwcHg7XHJcbi8vICBib3JkZXI6IG5vbmU7XHJcbi8vIH1cclxuXHJcbi50aXRsZXtcclxuXHJcbiAgICBmb250LWZhbWlseTogU2Fucy1zZXJpZjtcclxuICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICBmb250LXNpemU6IDI0cHg7XHJcbiAgICBsaW5lLWhlaWdodDogMzFweDtcclxuICAgIG1hcmdpbi1sZWZ0OiA0NXB4O1xyXG5cclxuICAgIGN1cnNvcjogZGVmYXVsdDtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIGZvbnQtc2l6ZTogMjRweDtcclxufVxyXG5cclxuLy8gaDN7XHJcbiAgICBcclxuLy8gZm9udC1mYW1pbHk6ICdJbnRlcic7XHJcbi8vIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbi8vIGZvbnQtc2l6ZTogMjZweDtcclxuLy8gbGluZS1oZWlnaHQ6IDMxcHg7XHJcbi8vIGNvbG9yOiBhbnRpcXVld2hpdGU7XHJcbi8vIH1cclxuXHJcbi5yZXNwb3N0YXtcclxuICAgIC0tY29sb3I6ICMxRTMxNDA7XHJcbiAgICAtLWJvcmRlci1yYWRpdXM6IDNlbTtcclxuICAgIC0tZGlzcGxheTogZmxleDtcclxuICAgIC0tYmFja2dyb3VuZC1jb2xvcjogI0NDRUFGRjtcclxuICAgIC0tYmFja2dyb3VuZDp2YXIoLS1iYWNrZ3JvdW5kLWNvbG9yKVxyXG59XHJcblxyXG4ucGVyZ3VudGF7XHJcbiAgICBwYWRkaW5nOiAycHggMnB4O1xyXG4gICAgbWFyZ2luLXRvcDogMy40ZW07XHJcbiAgICBkaXNwbGF5OiBncmlkO1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogICMxRTMxNDA7XHJcbn1cclxuXHJcbi5wZXJndW50YTJ7XHJcbiAgICBib3JkZXI6ICMxMjI3MzYgM3B4IHNvbGlkO1xyXG4gICAgYm9yZGVyLXJhZGl1czogM2VtO1xyXG59Il19 */";

/***/ }),

/***/ 5463:
/*!************************************************************!*\
  !*** ./src/app/pages/suporte/suporte.page.html?ngResource ***!
  \************************************************************/
/***/ ((module) => {

module.exports = "<ion-header>\n  <ion-toolbar>\n    \n    <ion-buttons slot=\"start\">\n      <ion-back-button></ion-back-button>\n    </ion-buttons>\n\n    <ion-title>Suporte</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content class=\"body\">\n\n  <div  class=\"div_title\" lines=\"none\">\n    <h3 class=\"title\">Perguntas frequentes</h3>\n  </div>\n\n    <ion-list class=\"pergunta\">\n\n      <ion-item (click)=\"mudar_click()\" lines=\"full\" class=\"pergunta2\">\n        <ion-label class=\"question\">Como criar uma conta?</ion-label>\n        <ion-icon name=\"add-circle\" slot=\"end\"\n        style=\"color: #FF8E80;\"></ion-icon>\n      </ion-item>\n\n      <ion-item *ngIf=\"clicado\" lines=\"none\" class=\"resposta\">\n        <ion-icon name=\"return-down-forward\" slot=\"start\"></ion-icon>\n        <ion-label>criando ué, mó burro</ion-label>\n      </ion-item>\n\n      <ion-item class=\"pergunta2\" >\n        <ion-label class=\"question\">Como redefinir minha senha?</ion-label>\n        <ion-icon name=\"add-circle\" slot=\"end\"\n        style=\"color: #FF8E80;\"></ion-icon>\n      </ion-item>\n      \n      <!-- Adicione mais perguntas e respostas conforme necessário -->\n    </ion-list>\n\n</ion-content>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_suporte_suporte_module_ts.js.map