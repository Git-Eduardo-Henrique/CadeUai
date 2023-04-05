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
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _configuracoes_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./configuracoes.page.html?ngResource */ 9838);
/* harmony import */ var _configuracoes_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./configuracoes.page.scss?ngResource */ 6733);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 3819);
/* harmony import */ var _capacitor_local_notifications__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @capacitor/local-notifications */ 5568);








let ConfiguracoesPage = class ConfiguracoesPage {
  constructor(toastController, platform) {
    this.toastController = toastController;
    this.platform = platform;
  }

  change(event) {
    // se ativado ele irá mostra o toast e enviará uma notificação
    if (event.detail.checked) {
      this.presentToast();
      this.Notificacao();
    }
  }

  presentToast() {
    var _this = this;

    return (0,C_Users_Eduardo_Documents_GitHub_Projeto_map_cadeuai_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // cria o toast (mensagem que aparece na parte de baixo)
      const toast = yield _this.toastController.create({
        message: 'Notificações ativadas!',
        duration: 1000
      });
      toast.present();
    })();
  }

  Notificacao() {
    var _this2 = this;

    return (0,C_Users_Eduardo_Documents_GitHub_Projeto_map_cadeuai_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // faz uma notificação ser enviada para o app
      _this2.platform.ready().then(() => {
        // Enviar notificação local imediatamente após iniciar o aplicativo
        _capacitor_local_notifications__WEBPACK_IMPORTED_MODULE_3__.LocalNotifications.schedule({
          notifications: [{
            title: 'Promoção em Americanas (SerraSul Shopping)',
            body: 'God of War Ragnarok por R$200!!',
            id: 1,
            schedule: {
              at: new Date(Date.now() + 1000)
            },
            sound: null,
            attachments: null,
            actionTypeId: '',
            extra: null
          }]
        });
      });
    })();
  }

};

ConfiguracoesPage.ctorParameters = () => [{
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.ToastController
}, {
  type: _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.Platform
}];

ConfiguracoesPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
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

module.exports = ".header {\n  --background: #fff;\n  --color: black;\n}\n\n.header-back-button {\n  padding-left: 0.5rem;\n  --color: black;\n}\n\n.content {\n  display: flex;\n  flex-direction: column;\n  --background: #1E3140;\n}\n\n.content-title {\n  padding-top: 1rem;\n  padding-bottom: 1rem;\n  padding-left: 1rem;\n  font-family: Sans-serif;\n  font-weight: 700;\n  font-size: 2rem;\n  color: #fff;\n}\n\n.content-item {\n  --background: #1E3140;\n  font-family: Sans-serif;\n  font-weight: 700;\n  font-size: 1.5rem;\n  --color: #fff;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImNvbmZpZ3VyYWNvZXMucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNBO0VBQ0ksa0JBQUE7RUFDQSxjQUFBO0FBQUo7O0FBR0E7RUFDSSxvQkFBQTtFQUNBLGNBQUE7QUFBSjs7QUFHQTtFQUNJLGFBQUE7RUFDQSxzQkFBQTtFQUVBLHFCQUFBO0FBREo7O0FBSUE7RUFDSSxpQkFBQTtFQUNBLG9CQUFBO0VBQ0Esa0JBQUE7RUFFQSx1QkFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUVBLFdBQUE7QUFISjs7QUFNQTtFQUNJLHFCQUFBO0VBRUEsdUJBQUE7RUFDQSxnQkFBQTtFQUNBLGlCQUFBO0VBQ0EsYUFBQTtBQUpKIiwiZmlsZSI6ImNvbmZpZ3VyYWNvZXMucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLy8gLS0tLS0tLS0tLS0tLS0tIGhlYWRlciAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbi5oZWFkZXJ7XHJcbiAgICAtLWJhY2tncm91bmQ6ICNmZmY7XHJcbiAgICAtLWNvbG9yOiBibGFjaztcclxufVxyXG5cclxuLmhlYWRlci1iYWNrLWJ1dHRvbntcclxuICAgIHBhZGRpbmctbGVmdDogMC41cmVtO1xyXG4gICAgLS1jb2xvcjogYmxhY2s7XHJcbn1cclxuLy8gLS0tLS0tLS0tLS0tLS0tIGNvbnRlbnQgLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbi5jb250ZW50e1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgIFxyXG4gICAgLS1iYWNrZ3JvdW5kOiAjMUUzMTQwO1xyXG59XHJcblxyXG4uY29udGVudC10aXRsZXtcclxuICAgIHBhZGRpbmctdG9wOiAxcmVtO1xyXG4gICAgcGFkZGluZy1ib3R0b206IDFyZW07XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDFyZW07XHJcblxyXG4gICAgZm9udC1mYW1pbHk6IFNhbnMtc2VyaWY7XHJcbiAgICBmb250LXdlaWdodDogNzAwO1xyXG4gICAgZm9udC1zaXplOiAycmVtO1xyXG5cclxuICAgIGNvbG9yOiAjZmZmO1xyXG59XHJcblxyXG4uY29udGVudC1pdGVte1xyXG4gICAgLS1iYWNrZ3JvdW5kOiAjMUUzMTQwO1xyXG5cclxuICAgIGZvbnQtZmFtaWx5OiBTYW5zLXNlcmlmO1xyXG4gICAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgIGZvbnQtc2l6ZTogMS41cmVtO1xyXG4gICAgLS1jb2xvcjogI2ZmZjtcclxufSJdfQ== */";

/***/ }),

/***/ 9838:
/*!************************************************************************!*\
  !*** ./src/app/pages/configuracoes/configuracoes.page.html?ngResource ***!
  \************************************************************************/
/***/ ((module) => {

module.exports = "<ion-header>\r\n  <ion-toolbar mode=\"ios\" class=\"header\">\r\n    \r\n    <ion-buttons slot=\"start\" >\r\n      <ion-back-button class=\"header-back-button\" text=\"\" icon=\"arrow-back\"></ion-back-button>\r\n    </ion-buttons>\r\n\r\n    <ion-title>\r\n      Configurações\r\n    </ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content [fullscreen]=\"true\" mode=\"ios\" class=\"content\">\r\n    <!-- titulo -->\r\n      <h3 class=\"content-title\">Geral</h3>\r\n    \r\n    <!-- notificações -->\r\n    <ion-item lines=\"full\" class=\"content-item\">\r\n      <ion-icon name=\"notifications-circle\" slot=\"start\"></ion-icon>\r\n      <ion-label>Notificações</ion-label>\r\n      <ion-toggle (ionChange)=\"change($event)\" id=\"open-toast\"></ion-toggle>\r\n\r\n    </ion-item>\r\n\r\n    <!-- sobre -->\r\n    <ion-item lines=\"full\" class=\"content-item\" routerLink=\"/sobre\">\r\n      <ion-icon name=\"information-circle\" slot=\"start\"></ion-icon>\r\n      <ion-label>Sobre</ion-label>\r\n    </ion-item>\r\n\r\n</ion-content>\r\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_configuracoes_configuracoes_module_ts.js.map