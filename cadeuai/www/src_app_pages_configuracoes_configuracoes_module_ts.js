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
/* harmony import */ var C_Users_Eduardo_Documents_GitHub_Projeto_map_cadeuai_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 1670);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _configuracoes_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./configuracoes.page.html?ngResource */ 9838);
/* harmony import */ var _configuracoes_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./configuracoes.page.scss?ngResource */ 6733);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _capacitor_local_notifications__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @capacitor/local-notifications */ 5568);






let ConfiguracoesPage = class ConfiguracoesPage {
  constructor() {
    this.valorcheck = true;
  }

  ngOnInit() {}

  toggleNotifications() {
    var _this = this;

    return (0,C_Users_Eduardo_Documents_GitHub_Projeto_map_cadeuai_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.valorcheck) {
        // Crie uma nova notificação
        yield _capacitor_local_notifications__WEBPACK_IMPORTED_MODULE_3__.LocalNotifications.schedule({
          notifications: [{
            title: 'Promoção em Americanas (SerraSul Shopping)',
            body: 'God of War Ragnarok de R$250 por R200',
            id: 1,
            schedule: {
              at: new Date(Date.now())
            },
            sound: null,
            attachments: null,
            actionTypeId: '',
            extra: null
          }]
        });
        console.log("notificacoes abilitadas");
      } else {
        console.log("notificacoes desabilitadas");
      }
    })();
  }

};

ConfiguracoesPage.ctorParameters = () => [];

ConfiguracoesPage = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
  selector: 'app-configuracoes',
  template: _configuracoes_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [_configuracoes_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__]
})], ConfiguracoesPage);


/***/ }),

/***/ 6398:
/*!*****************************************************************************!*\
  !*** ./node_modules/@capacitor/local-notifications/dist/esm/definitions.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Weekday": () => (/* binding */ Weekday)
/* harmony export */ });
/// <reference types="@capacitor/cli" />

/**
 * Day of the week. Used for scheduling notifications on a particular weekday.
 */
var Weekday;

(function (Weekday) {
  Weekday[Weekday["Sunday"] = 1] = "Sunday";
  Weekday[Weekday["Monday"] = 2] = "Monday";
  Weekday[Weekday["Tuesday"] = 3] = "Tuesday";
  Weekday[Weekday["Wednesday"] = 4] = "Wednesday";
  Weekday[Weekday["Thursday"] = 5] = "Thursday";
  Weekday[Weekday["Friday"] = 6] = "Friday";
  Weekday[Weekday["Saturday"] = 7] = "Saturday";
})(Weekday || (Weekday = {}));

/***/ }),

/***/ 5568:
/*!***********************************************************************!*\
  !*** ./node_modules/@capacitor/local-notifications/dist/esm/index.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LocalNotifications": () => (/* binding */ LocalNotifications),
/* harmony export */   "Weekday": () => (/* reexport safe */ _definitions__WEBPACK_IMPORTED_MODULE_1__.Weekday)
/* harmony export */ });
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @capacitor/core */ 5099);
/* harmony import */ var _definitions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./definitions */ 6398);

const LocalNotifications = (0,_capacitor_core__WEBPACK_IMPORTED_MODULE_0__.registerPlugin)('LocalNotifications', {
  web: () => __webpack_require__.e(/*! import() */ "node_modules_capacitor_local-notifications_dist_esm_web_js").then(__webpack_require__.bind(__webpack_require__, /*! ./web */ 7671)).then(m => new m.LocalNotificationsWeb())
});



/***/ }),

/***/ 6733:
/*!************************************************************************!*\
  !*** ./src/app/pages/configuracoes/configuracoes.page.scss?ngResource ***!
  \************************************************************************/
/***/ ((module) => {

module.exports = "body {\n  display: flex;\n  flex-direction: column;\n  background-color: #1E3140;\n  background-repeat: no-repeat;\n  background-size: contain;\n}\n\nion-label, .title {\n  color: white;\n}\n\nion-label {\n  cursor: pointer;\n  font-size: 26px;\n  font-family: Sans-serif;\n  font-weight: 100;\n  font-size: 24px;\n  line-height: 31px;\n}\n\ndiv {\n  width: 90%;\n  border-top: 1px solid black;\n  height: 55px;\n  display: flex;\n  align-items: center;\n  flex-direction: row;\n  margin-left: 10px;\n}\n\nion-item {\n  cursor: pointer;\n  font-size: 26px;\n  font-family: Sans-serif;\n  font-weight: 100;\n  font-size: 24px;\n  line-height: 31px;\n  --background: #1E3140;\n  --color:#fff;\n}\n\n.div_title {\n  width: 390px;\n  height: 120px;\n  border: none;\n}\n\n.title {\n  font-family: Sans-serif;\n  font-weight: 700;\n  font-size: 26px;\n  line-height: 31px;\n  cursor: default;\n  color: white;\n  font-size: 25px;\n}\n\na {\n  border: none;\n  text-decoration: none;\n}\n\n.seta {\n  cursor: pointer;\n  position: absolute;\n  right: 10px;\n}\n\n.icon {\n  transform: scale(0.75);\n}\n\n.divend {\n  border-bottom: 1px solid black;\n}\n\n.header {\n  --background: #FFFFFF;\n  --color: black;\n}\n\n.header-back {\n  padding-left: 0.5rem;\n  --color: black;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNvbmZpZ3VyYWNvZXMucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksYUFBQTtFQUNBLHNCQUFBO0VBR0EseUJBQUE7RUFDQSw0QkFBQTtFQUNBLHdCQUFBO0FBREo7O0FBSUE7RUFDSSxZQUFBO0FBREo7O0FBS0E7RUFDSSxlQUFBO0VBQ0EsZUFBQTtFQUdBLHVCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7QUFKSjs7QUFTQTtFQUVJLFVBQUE7RUFFQSwyQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGlCQUFBO0FBUko7O0FBVUE7RUFDSSxlQUFBO0VBQ0EsZUFBQTtFQUdBLHVCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxlQUFBO0VBQ0EsaUJBQUE7RUFFQSxxQkFBQTtFQUNBLFlBQUE7QUFWSjs7QUFjQTtFQUNJLFlBQUE7RUFDQSxhQUFBO0VBQ0EsWUFBQTtBQVhKOztBQWVBO0VBR0ksdUJBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtFQUVBLGVBQUE7RUFDQSxZQUFBO0VBQ0EsZUFBQTtBQWZKOztBQWtCQTtFQUVJLFlBQUE7RUFDQSxxQkFBQTtBQWhCSjs7QUFtQkE7RUFDSSxlQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0FBaEJKOztBQW9CQTtFQUVJLHNCQUFBO0FBbEJKOztBQXFCQTtFQUNJLDhCQUFBO0FBbEJKOztBQXVCQTtFQUNJLHFCQUFBO0VBQ0EsY0FBQTtBQXBCSjs7QUFzQkE7RUFDSSxvQkFBQTtFQUNBLGNBQUE7QUFuQkoiLCJmaWxlIjoiY29uZmlndXJhY29lcy5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJib2R5e1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgIFxyXG4gICAgXHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMUUzMTQwO1xyXG4gICAgYmFja2dyb3VuZC1yZXBlYXQ6IG5vLXJlcGVhdDtcclxuICAgIGJhY2tncm91bmQtc2l6ZTogY29udGFpbjtcclxufVxyXG5cclxuaW9uLWxhYmVsLC50aXRsZXtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuXHJcbn1cclxuXHJcbmlvbi1sYWJlbHtcclxuICAgIGN1cnNvcjogcG9pbnRlcjtcclxuICAgIGZvbnQtc2l6ZTogMjZweDtcclxuICAgIC8vIG1hcmdpbi1sZWZ0OiAxNXB4O1xyXG5cclxuICAgIGZvbnQtZmFtaWx5OiBTYW5zLXNlcmlmO1xyXG4gICAgZm9udC13ZWlnaHQ6IDEwMDtcclxuICAgIGZvbnQtc2l6ZTogMjRweDtcclxuICAgIGxpbmUtaGVpZ2h0OiAzMXB4O1xyXG5cclxuXHJcbn1cclxuXHJcbmRpdntcclxuXHJcbiAgICB3aWR0aDogOTAlO1xyXG5cclxuICAgIGJvcmRlci10b3A6IDFweCBzb2xpZCBibGFjaztcclxuICAgIGhlaWdodDogNTVweDtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgZmxleC1kaXJlY3Rpb246IHJvdztcclxuICAgIG1hcmdpbi1sZWZ0OiAxMHB4O1xyXG59XHJcbmlvbi1pdGVte1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gICAgZm9udC1zaXplOiAyNnB4O1xyXG4gICAgLy8gbWFyZ2luLWxlZnQ6IDE1cHg7XHJcblxyXG4gICAgZm9udC1mYW1pbHk6IFNhbnMtc2VyaWY7XHJcbiAgICBmb250LXdlaWdodDogMTAwO1xyXG4gICAgZm9udC1zaXplOiAyNHB4O1xyXG4gICAgbGluZS1oZWlnaHQ6IDMxcHg7XHJcblxyXG4gICAgLS1iYWNrZ3JvdW5kOiAjMUUzMTQwO1xyXG4gICAgLS1jb2xvcjojZmZmO1xyXG59XHJcblxyXG5cclxuLmRpdl90aXRsZXtcclxuICAgIHdpZHRoOiAzOTBweDtcclxuICAgIGhlaWdodDogMTIwcHg7XHJcbiAgICBib3JkZXI6IG5vbmU7XHJcblxyXG59XHJcblxyXG4udGl0bGV7XHJcblxyXG4gICAgXHJcbiAgICBmb250LWZhbWlseTogU2Fucy1zZXJpZjtcclxuICAgIGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgICBmb250LXNpemU6IDI2cHg7XHJcbiAgICBsaW5lLWhlaWdodDogMzFweDtcclxuXHJcbiAgICBjdXJzb3I6IGRlZmF1bHQ7XHJcbiAgICBjb2xvcjogd2hpdGU7XHJcbiAgICBmb250LXNpemU6IDI1cHg7XHJcbn1cclxuXHJcbmF7XHJcbiAgICBcclxuICAgIGJvcmRlcjogbm9uZTtcclxuICAgIHRleHQtZGVjb3JhdGlvbjogbm9uZTtcclxufVxyXG5cclxuLnNldGF7XHJcbiAgICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICByaWdodDogMTBweDtcclxuXHJcbn1cclxuXHJcbi5pY29ue1xyXG4gICAgLy8gbWFyZ2luLXJpZ2h0OiAxLjJyZW07XHJcbiAgICB0cmFuc2Zvcm06IHNjYWxlKDAuNzUpO1xyXG59XHJcblxyXG4uZGl2ZW5ke1xyXG4gICAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkIGJsYWNrO1xyXG59XHJcblxyXG5cclxuXHJcbi5oZWFkZXJ7XHJcbiAgICAtLWJhY2tncm91bmQ6ICNGRkZGRkY7XHJcbiAgICAtLWNvbG9yOiBibGFjaztcclxufVxyXG4uaGVhZGVyLWJhY2t7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDAuNXJlbTtcclxuICAgIC0tY29sb3I6IGJsYWNrO1xyXG59Il19 */";

/***/ }),

/***/ 9838:
/*!************************************************************************!*\
  !*** ./src/app/pages/configuracoes/configuracoes.page.html?ngResource ***!
  \************************************************************************/
/***/ ((module) => {

module.exports = "\r\n<ion-header class=\"header\">\r\n  <ion-toolbar mode=\"ios\" class=\"header\">\r\n    \r\n    <ion-buttons slot=\"start\" >\r\n      <ion-back-button class=\"header-back\" text=\"\" icon=\"arrow-back\"></ion-back-button>\r\n    </ion-buttons>\r\n\r\n    <ion-title>\r\n      Configurações\r\n    </ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content [fullscreen]=\"true\" mode=\"ios\" >\r\n  <body>\r\n\r\n    <!----------------------------- app ---------------------------------->\r\n    <div  class=\"div_title\" lines=\"none\">\r\n      <h3 class=\"title\">Geral</h3>\r\n    </div>\r\n    \r\n  \r\n    <ion-item lines=\"full\">\r\n      <img src=\"../../../assets/icon/notif.png\" alt=\"\" class=\"icon\" slot=\"start\">\r\n      <ion-label class=\"comp\">Notificações</ion-label>\r\n      <ion-toggle [(ngModel)]=\"valorcheck\" (ionChange)=\"toggleNotifications()\"></ion-toggle>\r\n    </ion-item>\r\n\r\n    <ion-item lines=\"full\" routerLink=\"/sobre\">\r\n      <img src=\"../../../assets/icon/sobre.png\"  slot=\"start\" class=\"icon\">\r\n      <ion-label class=\"comp\">Sobre</ion-label>\r\n    </ion-item>\r\n\r\n  </body>\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_configuracoes_configuracoes_module_ts.js.map