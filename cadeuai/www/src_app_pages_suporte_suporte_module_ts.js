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

module.exports = "@media only screen and (max-width: 600px) {\n  .container {\n    max-width: 100%;\n    padding: 20px;\n  }\n  .container .question {\n    font-size: 1.2rem;\n  }\n  .container .answer {\n    visibility: hidden;\n    font-size: 1rem;\n  }\n}\n.body {\n  --display: flex;\n  --background-color: #1E3140;\n  --background:var(--background-color) ;\n}\n.title {\n  display: flex;\n  justify-content: center;\n  font-family: sans-serif;\n  font-weight: 600;\n  font-size: 24px;\n  line-height: 31px;\n  cursor: default;\n  color: white;\n  font-size: 24px;\n}\n.resposta {\n  --color: #1E3140;\n  --border-radius: 3em;\n  --display: flex;\n  --background-color: #CCEAFF;\n  --background:var(--background-color) ;\n}\n.pergunta {\n  padding: 2px 2px;\n  background: transparent;\n  margin-top: 3.4em;\n  display: grid;\n}\n.pergunta2 {\n  font-size: large;\n  color: #FFFFFF;\n  border: #05596e 3px solid;\n  border-radius: 3em;\n  --background: #122736;\n}\n.accordion {\n  background: #1E3140;\n  padding-top: 0.5rem;\n  filter: none;\n}\n.header {\n  --background: #FFFFFF;\n  --color: black;\n}\n.header-back {\n  padding-left: 0.5rem;\n  --color: black;\n}\n.icons {\n  color: #1E3140;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInN1cG9ydGUucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0k7SUFDQSxlQUFBO0lBQ0EsYUFBQTtFQUNGO0VBQ0U7SUFDSSxpQkFBQTtFQUNOO0VBR0U7SUFDSSxrQkFBQTtJQUNBLGVBQUE7RUFETjtBQUNGO0FBS0E7RUFDSSxlQUFBO0VBQ0EsMkJBQUE7RUFDQSxxQ0FBQTtBQUhKO0FBWUE7RUFDSSxhQUFBO0VBQ0EsdUJBQUE7RUFDQSx1QkFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0VBRUEsZUFBQTtFQUNBLFlBQUE7RUFDQSxlQUFBO0FBVko7QUFzQkE7RUFDSSxnQkFBQTtFQUNBLG9CQUFBO0VBQ0EsZUFBQTtFQUNBLDJCQUFBO0VBQ0EscUNBQUE7QUFuQko7QUFzQkE7RUFDSSxnQkFBQTtFQUNBLHVCQUFBO0VBQ0EsaUJBQUE7RUFDQSxhQUFBO0FBbkJKO0FBc0JBO0VBQ0ksZ0JBQUE7RUFDQSxjQUFBO0VBQ0EseUJBQUE7RUFDQSxrQkFBQTtFQUNBLHFCQUFBO0FBbkJKO0FBc0JBO0VBQ0ksbUJBQUE7RUFFQSxtQkFBQTtFQUNBLFlBQUE7QUFwQko7QUF1QkE7RUFDSSxxQkFBQTtFQUNBLGNBQUE7QUFwQko7QUF1QkE7RUFDSSxvQkFBQTtFQUNBLGNBQUE7QUFwQko7QUFzQkE7RUFDSSxjQUFBO0FBbkJKIiwiZmlsZSI6InN1cG9ydGUucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiQG1lZGlhIG9ubHkgc2NyZWVuIGFuZCAobWF4LXdpZHRoOiA2MDBweCkge1xyXG4gICAgLmNvbnRhaW5lciB7XHJcbiAgICBtYXgtd2lkdGg6IDEwMCU7XHJcbiAgICBwYWRkaW5nOiAyMHB4O1xyXG4gICAgXHJcbiAgICAucXVlc3Rpb24ge1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMS4ycmVtO1xyXG5cclxuICAgIH1cclxuICAgIFxyXG4gICAgLmFuc3dlciB7XHJcbiAgICAgICAgdmlzaWJpbGl0eTogaGlkZGVuO1xyXG4gICAgICAgIGZvbnQtc2l6ZTogMXJlbTtcclxuICAgIH1cclxufVxyXG59XHJcblxyXG4uYm9keSB7XHJcbiAgICAtLWRpc3BsYXk6IGZsZXg7XHJcbiAgICAtLWJhY2tncm91bmQtY29sb3I6ICMxRTMxNDA7XHJcbiAgICAtLWJhY2tncm91bmQ6dmFyKC0tYmFja2dyb3VuZC1jb2xvcilcclxufVxyXG5cclxuLy8gLmRpdl90aXRpbGUge1xyXG4vLyAgd2lkdGg6IDM5MHB4O1xyXG4vLyAgaGVpZ2h0OiAxMjBweDtcclxuLy8gIGJvcmRlcjogbm9uZTtcclxuLy8gfVxyXG5cclxuLnRpdGxle1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gICAgZm9udC1mYW1pbHk6IHNhbnMtc2VyaWY7XHJcbiAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgZm9udC1zaXplOiAyNHB4O1xyXG4gICAgbGluZS1oZWlnaHQ6IDMxcHg7XHJcblxyXG4gICAgY3Vyc29yOiBkZWZhdWx0O1xyXG4gICAgY29sb3I6IHdoaXRlO1xyXG4gICAgZm9udC1zaXplOiAyNHB4O1xyXG59XHJcblxyXG4vLyBoM3tcclxuICAgIFxyXG4vLyBmb250LWZhbWlseTogJ0ludGVyJztcclxuLy8gZm9udC13ZWlnaHQ6IDcwMDtcclxuLy8gZm9udC1zaXplOiAyNnB4O1xyXG4vLyBsaW5lLWhlaWdodDogMzFweDtcclxuLy8gY29sb3I6IGFudGlxdWV3aGl0ZTtcclxuLy8gfVxyXG5cclxuLnJlc3Bvc3Rhe1xyXG4gICAgLS1jb2xvcjogIzFFMzE0MDtcclxuICAgIC0tYm9yZGVyLXJhZGl1czogM2VtO1xyXG4gICAgLS1kaXNwbGF5OiBmbGV4O1xyXG4gICAgLS1iYWNrZ3JvdW5kLWNvbG9yOiAjQ0NFQUZGO1xyXG4gICAgLS1iYWNrZ3JvdW5kOnZhcigtLWJhY2tncm91bmQtY29sb3IpXHJcbn1cclxuXHJcbi5wZXJndW50YXtcclxuICAgIHBhZGRpbmc6IDJweCAycHg7XHJcbiAgICBiYWNrZ3JvdW5kOiB0cmFuc3BhcmVudDtcclxuICAgIG1hcmdpbi10b3A6IDMuNGVtO1xyXG4gICAgZGlzcGxheTogZ3JpZDtcclxufVxyXG5cclxuLnBlcmd1bnRhMntcclxuICAgIGZvbnQtc2l6ZTogbGFyZ2U7XHJcbiAgICBjb2xvcjogI0ZGRkZGRjtcclxuICAgIGJvcmRlcjogIzA1NTk2ZSAzcHggc29saWQ7XHJcbiAgICBib3JkZXItcmFkaXVzOiAzZW07XHJcbiAgICAtLWJhY2tncm91bmQ6ICMxMjI3MzY7XHJcbn1cclxuXHJcbi5hY2NvcmRpb257XHJcbiAgICBiYWNrZ3JvdW5kOiAjMUUzMTQwO1xyXG4gICBcclxuICAgIHBhZGRpbmctdG9wOiAwLjVyZW07XHJcbiAgICBmaWx0ZXI6bm9uZTtcclxufVxyXG5cclxuLmhlYWRlcntcclxuICAgIC0tYmFja2dyb3VuZDogI0ZGRkZGRjtcclxuICAgIC0tY29sb3I6IGJsYWNrO1xyXG59XHJcblxyXG4uaGVhZGVyLWJhY2t7XHJcbiAgICBwYWRkaW5nLWxlZnQ6IDAuNXJlbTtcclxuICAgIC0tY29sb3I6IGJsYWNrO1xyXG59XHJcbi5pY29uc3tcclxuICAgIGNvbG9yOiAjMUUzMTQwO1xyXG59XHJcbiJdfQ== */";

/***/ }),

/***/ 5463:
/*!************************************************************!*\
  !*** ./src/app/pages/suporte/suporte.page.html?ngResource ***!
  \************************************************************/
/***/ ((module) => {

module.exports = "<ion-header class=\"header\">\r\n  <ion-toolbar mode=\"ios\" class=\"header\">\r\n    \r\n    <ion-buttons slot=\"start\" >\r\n      <ion-back-button class=\"header-back\" text=\"\" icon=\"arrow-back\"></ion-back-button>\r\n    </ion-buttons>\r\n\r\n    <ion-title>Suporte</ion-title>\r\n  </ion-toolbar>\r\n</ion-header>\r\n\r\n<ion-content class=\"body\">\r\n\r\n  <div  class=\"div_title\" lines=\"none\">\r\n    <h3 class=\"title\">Perguntas frequentes</h3>\r\n  </div>\r\n<!---  =========== Perguntas/Resposta ============ -->\r\n    <ion-accordion-group >\r\n      <ion-accordion value=\"first\" toggleIcon=\"add-circle\"  class=\"accordion\">\r\n        <ion-item  lines=\"full\" class=\"pergunta2\" slot=\"header\">\r\n          <ion-label class=\"question\" text-wrap >Como utilizar o App?</ion-label>\r\n        </ion-item>\r\n      \r\n        <ion-item lines=\"none\" class=\"resposta\"  slot=\"content\">\r\n          <ion-icon name=\"return-down-forward\" slot=\"start\" class=\"icons\"></ion-icon>\r\n          <ion-label text-wrap > \r\n            Para utilizar o app, primeiro deve-se informar se o estabelecimento possui parceria com o CadeUai, procurando por um QrCode do CadeUai, caso tenha basta seguir os seguintes passos:\r\n            <br>\r\n            1 - Abra a câmera do app\r\n            <br>\r\n            2 - Aponte-a para o QrCode\r\n            <br>\r\n            3 - Espere o mapa carregar \r\n            <br>\r\n            Com o mapa aberto você conseguirá perceber sua localização\r\n            <br>\r\n            4 - Agora você pode procurar pelo local desejado das seguintes formas:\r\n            <br>\r\n            4.1 - através da barra de pesquisa escrevendo o nome da loja.\r\n            <br>\r\n            4.2 - abrindo a lista de lojas e procurando pela desejada.\r\n            <br>\r\n            5 - Após pesquisar, basta clicar na loja e irá abrir a rota da sua localização até a loja selecionada\r\n            <br>\r\n            6 - Agora apenas siga a rota, e pronto, você chegou ao seu destino!\r\n          </ion-label>\r\n        </ion-item>\r\n\r\n      </ion-accordion>\r\n\r\n<!---  =========== Uôni ============ -->\r\n    <ion-accordion value=\"second\" toggleIcon=\"add-circle\" class=\"accordion\">\r\n        <ion-item lines=\"full\" class=\"pergunta2\" slot=\"header\" >\r\n          <ion-label class=\"question\" text-wrap>Como escanear o QrCode?</ion-label>\r\n        </ion-item>\r\n\r\n        <ion-item lines=\"none\" class=\"resposta\" slot=\"content\">\r\n          <ion-icon name=\"return-down-forward\" slot=\"start\" class=\"icons\"></ion-icon>\r\n          <ion-label text-wrap>1 - Abra a câmera do app\r\n            <br>\r\n            2 - Aponte-a para o QrCode\r\n            <br>\r\n            3 - E pronto QrCode escaneado!</ion-label>\r\n        </ion-item>\r\n    </ion-accordion>\r\n<!---  =========== Tio ============ -->\r\n    <ion-accordion value=\"third\" toggleIcon=\"add-circle\" class=\"accordion\">\r\n        <ion-item lines=\"full\" class=\"pergunta2\" slot=\"header\">\r\n          <ion-label class=\"question\" text-wrap>Para que serve a lista?</ion-label>\r\n        </ion-item>\r\n\r\n        <ion-item lines=\"none\" class=\"resposta\" slot=\"content\">\r\n          <ion-icon name=\"return-down-forward\" slot=\"start\" class=\"icons\"></ion-icon>\r\n          <ion-label text-wrap>A lista foi criada para que você possa observar de forma geral todas \r\n            as lojas existentes no estabelecimento, podendo também procurar por\r\n            uma loja e seleciona-lá para ver a rota da sua localização até ela.</ion-label>\r\n        </ion-item>\r\n    </ion-accordion>\r\n<!---  =========== Truí ============ -->\r\n    <ion-accordion value=\"four\" toggleIcon=\"add-circle\" class=\"accordion\">\r\n        <ion-item  lines=\"full\" class=\"pergunta2\" slot=\"header\">\r\n          <ion-label class=\"question\" text-wrap>Para que serve as novidades?</ion-label>\r\n        </ion-item>\r\n  \r\n        <ion-item lines=\"none\" class=\"resposta\" slot=\"content\">\r\n          <ion-icon name=\"return-down-forward\" slot=\"start\" class=\"icons\"></ion-icon>\r\n          <ion-label text-wrap>\r\n           As novidades tem a intenção de divulgar possíveis promoções das lojas \r\n           dentro do shopping, fazendo com que a busca dos clientes por produtos \r\n           com boas ofertas seja facilitada.</ion-label>\r\n        </ion-item>\r\n    </ion-accordion>\r\n<!---  =========== Fuor ============ -->\r\n    <ion-accordion value=\"five\" toggleIcon=\"add-circle\" class=\"accordion\">\r\n        <ion-item  lines=\"full\" class=\"pergunta2\" slot=\"header\">\r\n          <ion-label class=\"question\" text-wrap>Como adicionar o meu próprio mapa?</ion-label>\r\n        </ion-item>\r\n  \r\n        <ion-item  lines=\"none\" class=\"resposta\" slot=\"content\">\r\n          <ion-icon name=\"return-down-forward\" slot=\"start\" class=\"icons\"></ion-icon>\r\n          <ion-label text-wrap>Caso tenha se interessado pelo nosso aplicativo e deseja utilizá-lo em seu estabelecimento,\r\n             entre no nosso site e siga os passos para entrar em contato conosco:\r\n             <a href=\"https://last-football-beige-bahrain.bohr.io\">Site</a></ion-label>\r\n        </ion-item>\r\n    </ion-accordion>\r\n<!---  =========== Faivi ============ -->\r\n    <ion-accordion value=\"six\" toggleIcon=\"add-circle\" class=\"accordion\">\r\n        <ion-item lines=\"full\" class=\"pergunta2\" slot=\"header\">\r\n          <ion-label class=\"question\" text-wrap>Mais dúvidas? Informe-se em nosso site</ion-label>\r\n        </ion-item>\r\n  \r\n        <ion-item lines=\"none\" class=\"resposta\" slot=\"content\">\r\n          <ion-icon name=\"return-down-forward\" slot=\"start\" class=\"icons\"></ion-icon>\r\n          <ion-label text-wrap>Entre em contato clicando no link a seguir:\r\n            <a href=\"https://last-football-beige-bahrain.bohr.io\">Cadeuai</a>\r\n          </ion-label>\r\n        </ion-item>\r\n    </ion-accordion>\r\n<!---  =========== Six ============ -->\r\n      </ion-accordion-group>\r\n\r\n</ion-content>";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_suporte_suporte_module_ts.js.map