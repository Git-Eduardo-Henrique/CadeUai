"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_app_pages_tela-inicio_tela-inicio_module_ts"],{

/***/ 125:
/*!*****************************************************************!*\
  !*** ./src/app/pages/tela-inicio/tela-inicio-routing.module.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TelaInicioPageRoutingModule": () => (/* binding */ TelaInicioPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 124);
/* harmony import */ var _tela_inicio_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tela-inicio.page */ 4280);




const routes = [
    {
        path: '',
        component: _tela_inicio_page__WEBPACK_IMPORTED_MODULE_0__.TelaInicioPage
    }
];
let TelaInicioPageRoutingModule = class TelaInicioPageRoutingModule {
};
TelaInicioPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], TelaInicioPageRoutingModule);



/***/ }),

/***/ 7883:
/*!*********************************************************!*\
  !*** ./src/app/pages/tela-inicio/tela-inicio.module.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TelaInicioPageModule": () => (/* binding */ TelaInicioPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 4666);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 2508);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 3819);
/* harmony import */ var _tela_inicio_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tela-inicio-routing.module */ 125);
/* harmony import */ var _tela_inicio_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./tela-inicio.page */ 4280);







let TelaInicioPageModule = class TelaInicioPageModule {
};
TelaInicioPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _tela_inicio_routing_module__WEBPACK_IMPORTED_MODULE_0__.TelaInicioPageRoutingModule
        ],
        declarations: [_tela_inicio_page__WEBPACK_IMPORTED_MODULE_1__.TelaInicioPage]
    })
], TelaInicioPageModule);



/***/ }),

/***/ 4280:
/*!*******************************************************!*\
  !*** ./src/app/pages/tela-inicio/tela-inicio.page.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TelaInicioPage": () => (/* binding */ TelaInicioPage)
/* harmony export */ });
/* harmony import */ var C_Users_Eduardo_Documents_GitHub_Projeto_map_cadeuai_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 1670);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 4929);
/* harmony import */ var _tela_inicio_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./tela-inicio.page.html?ngResource */ 88);
/* harmony import */ var _tela_inicio_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./tela-inicio.page.scss?ngResource */ 9748);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2560);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 124);
/* harmony import */ var _capacitor_community_barcode_scanner__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @capacitor-community/barcode-scanner */ 8353);







let TelaInicioPage = class TelaInicioPage {
  constructor(router) {
    this.router = router;
    this.content_visibility = '';
    this.camera_visibility = 'hidden';
    this.camera_scan = false;
    this.check = false;
  }

  checkPermission() {
    return (0,C_Users_Eduardo_Documents_GitHub_Projeto_map_cadeuai_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        // check or request permission
        const status = yield _capacitor_community_barcode_scanner__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.checkPermission({
          force: true
        });

        if (status.granted) {
          // the user granted permission
          return true;
        }

        return false;
      } catch (e) {
        console.log(e);
      }
    })();
  }

  startScan() {
    var _this = this;

    return (0,C_Users_Eduardo_Documents_GitHub_Projeto_map_cadeuai_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        // verifica se a camera esta com permição
        const permission = yield _this.checkPermission();

        if (!permission) {
          return;
        }

        _this.camera_scan = true;
        _this.check = false; // remove o fundo dos elementos html

        yield _capacitor_community_barcode_scanner__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.hideBackground();
        _this.content_visibility = 'hidden';
        _this.camera_visibility = '';
        document.querySelector('body').classList.add('scanner-active'); // le o qr code e guarda o valor 

        const result = yield _capacitor_community_barcode_scanner__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.startScan();
        _this.check = true;
        console.log(result); // mostra o fundo dos elementos html

        _capacitor_community_barcode_scanner__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.showBackground();
        document.querySelector('body').classList.remove('scanner-active');
        _this.content_visibility = '';
        _this.camera_visibility = 'hidden'; // apos a ler o qr code ele nevega o usuario para a pagina

        if (result?.hasContent) {
          _this.check = true;

          _this.router.navigate([result.content]);

          console.log(result.content);
        }
      } catch (e) {
        // mostra o erro
        console.log(e);

        _this.stopScan();
      }
    })();
  }

  stopScan() {
    _capacitor_community_barcode_scanner__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.showBackground();
    _capacitor_community_barcode_scanner__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.stopScan();
    document.querySelector('body').classList.remove('scanner-active');
    this.content_visibility = '';
    this.camera_visibility = 'hidden';
    this.camera_scan = false;
    this.check = false;
  }

  ngOnDestroy() {
    this.stopScan();
  }

};

TelaInicioPage.ctorParameters = () => [{
  type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router
}];

TelaInicioPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([(0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
  selector: 'app-tela-inicio',
  template: _tela_inicio_page_html_ngResource__WEBPACK_IMPORTED_MODULE_1__,
  styles: [_tela_inicio_page_scss_ngResource__WEBPACK_IMPORTED_MODULE_2__]
})], TelaInicioPage);


/***/ }),

/***/ 9748:
/*!********************************************************************!*\
  !*** ./src/app/pages/tela-inicio/tela-inicio.page.scss?ngResource ***!
  \********************************************************************/
/***/ ((module) => {

module.exports = "body {\n  background: linear-gradient(to bottom, #0F1F33, #0668B1, #028DF1);\n  background-repeat: no-repeat;\n  background-size: cover;\n  background-attachment: fixed;\n  overflow: hidden;\n}\n\n.titulo {\n  position: absolute;\n  left: 50%;\n  z-index: 999;\n  color: #ffffff;\n  font-family: \"Franklin Gothic Medium\", \"Arial Narrow\", Arial, sans-serif;\n  width: max-content;\n  text-shadow: 4px 4px 4px #123;\n}\n\n.botao {\n  display: flex;\n  justify-content: space-evenly;\n  align-items: center;\n  flex-direction: column;\n  gap: 20px;\n  margin-top: 155%;\n}\n\nh3 {\n  font-family: sans-serif;\n  font-size: 1.7em;\n  top: 0%;\n  left: 80%;\n  transform: translate(-50%, -50%);\n}\n\n.Rec91, .Rec94 {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background: #A13840;\n  border-radius: 4em;\n  width: 12em;\n  box-shadow: 3px 3px 3px rgb(145, 147, 150);\n}\n\n.Rec91 h1 {\n  font-size: 1.5em;\n  font-weight: 600;\n  color: #fff;\n}\n\n.Rec94 h1 {\n  font-size: 1.5em;\n  font-weight: 600;\n  color: #fff;\n}\n\n.gps {\n  display: flex;\n  position: absolute;\n  left: 35%;\n  bottom: 60%;\n  width: 30vw;\n  animation-name: floating;\n  animation-duration: 3s;\n  animation-iteration-count: infinite;\n  animation-timing-function: ease-in-out;\n}\n\n@keyframes floating {\n  0% {\n    transform: translate(0, 0px);\n  }\n  50% {\n    transform: translate(0, 15px);\n  }\n  100% {\n    transform: translate(0, -1px);\n  }\n}\n\n.center {\n  position: absolute;\n  top: 89%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  z-index: -1;\n}\n\n#cloud2 {\n  background: rgb(255, 255, 255);\n  width: 300px;\n  height: 100px;\n  border-radius: 150px;\n  box-shadow: 10px 10px 10px rgba(0, 0, 0, 0.2);\n  animation: move 10s infinite;\n  margin-left: 5em;\n  margin-bottom: 3em;\n}\n\n#cloud2:after {\n  content: \"\";\n  background: rgb(255, 255, 255);\n  position: absolute;\n  width: 100px;\n  height: 100px;\n  border-radius: 50%;\n  bottom: 3em;\n  left: 60%;\n}\n\n#cloud2:before {\n  content: \"\";\n  background: rgb(255, 255, 255);\n  position: absolute;\n  width: 170px;\n  height: 150px;\n  border-radius: 50%;\n  bottom: 1em;\n  left: 15%;\n  bottom: 45%;\n}\n\n#cloud3 {\n  background: rgb(255, 255, 255);\n  width: 300px;\n  height: 100px;\n  border-radius: 150px;\n  box-shadow: 10px 10px rgba(0, 0, 0, 0.2);\n  animation: move 6s infinite;\n  position: absolute;\n  bottom: 2%;\n}\n\n#cloud3:after {\n  content: \"\";\n  background: rgb(255, 255, 255);\n  position: absolute;\n  width: 100px;\n  height: 100px;\n  border-radius: 50%;\n  top: -40px;\n  left: 17px;\n}\n\n#cloud3:before {\n  content: \"\";\n  background: rgb(255, 255, 255);\n  position: absolute;\n  width: 170px;\n  height: 150px;\n  border-radius: 50%;\n  top: -90px;\n  right: 40px;\n}\n\n@keyframes move {\n  0% {\n    transform: translatex(0);\n  }\n  50% {\n    transform: translatex(-30px);\n  }\n}\n\n.footer_div_camera {\n  display: flex;\n  justify-content: space-between;\n  padding-left: 1rem;\n  padding-right: 1rem;\n}\n\n.footer_toolbar_camera {\n  --background: black;\n}\n\n.button_camera_null {\n  --color:black;\n  --background: black;\n  height: 4rem;\n  width: 4rem;\n}\n\n.footer_buttons_icon_null {\n  height: 2rem;\n  width: 2rem;\n}\n\n.footer_button_scan_icon_camera {\n  height: 4rem;\n  width: 4rem;\n}\n\n.camera_label {\n  color: #fff;\n  font-family: Sans-serif;\n  font-weight: 100;\n  font-size: 1rem;\n}\n\n#img_check_true {\n  transform: scale(2.5);\n}\n\n.footer_buttons_icon {\n  height: 2rem;\n  width: 2rem;\n}\n\n.footer_buttons {\n  --color: #fff;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInRlbGEtaW5pY2lvLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUVJLGlFQUFBO0VBQ0EsNEJBQUE7RUFDQSxzQkFBQTtFQUNBLDRCQUFBO0VBQ0EsZ0JBQUE7QUFBSjs7QUFJRTtFQUNFLGtCQUFBO0VBQ0EsU0FBQTtFQUNBLFlBQUE7RUFDQSxjQUFBO0VBQ0Esd0VBQUE7RUFDQSxrQkFBQTtFQUNBLDZCQUFBO0FBREo7O0FBSUU7RUFDRSxhQUFBO0VBQ0EsNkJBQUE7RUFDQSxtQkFBQTtFQUNBLHNCQUFBO0VBQ0EsU0FBQTtFQUNBLGdCQUFBO0FBREo7O0FBS0k7RUFDQSx1QkFBQTtFQUNBLGdCQUFBO0VBQ0EsT0FBQTtFQUNBLFNBQUE7RUFDQSxnQ0FBQTtBQUZKOztBQUlFO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLDBDQUFBO0FBREo7O0FBS0k7RUFDRSxnQkFBQTtFQUNBLGdCQUFBO0VBQ0EsV0FBQTtBQUZOOztBQUlJO0VBQ0UsZ0JBQUE7RUFDQSxnQkFBQTtFQUNBLFdBQUE7QUFETjs7QUFNSTtFQUNFLGFBQUE7RUFDQSxrQkFBQTtFQUNBLFNBQUE7RUFDQSxXQUFBO0VBQ0EsV0FBQTtFQUdBLHdCQUFBO0VBQ0Esc0JBQUE7RUFDQSxtQ0FBQTtFQUNBLHNDQUFBO0FBTE47O0FBUUk7RUFDRTtJQUNFLDRCQUFBO0VBTE47RUFPSTtJQUNFLDZCQUFBO0VBTE47RUFPSTtJQUNFLDZCQUFBO0VBTE47QUFDRjs7QUFVSTtFQUNFLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLFNBQUE7RUFDQSxnQ0FBQTtFQUNBLFdBQUE7QUFSTjs7QUErQ0k7RUFDRSw4QkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esb0JBQUE7RUFDQSw2Q0FBQTtFQUNBLDRCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtBQTVDTjs7QUFnREk7RUFDRSxXQUFBO0VBQ0EsOEJBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0VBQ0EsU0FBQTtBQTdDTjs7QUFpREk7RUFDRSxXQUFBO0VBQ0EsOEJBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0VBQ0EsU0FBQTtFQUNBLFdBQUE7QUE5Q047O0FBaURJO0VBRUUsOEJBQUE7RUFDQSxZQUFBO0VBQ0EsYUFBQTtFQUNBLG9CQUFBO0VBQ0Esd0NBQUE7RUFDQSwyQkFBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtBQS9DTjs7QUFrREk7RUFFRSxXQUFBO0VBQ0EsOEJBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0VBQ0EsVUFBQTtBQWhETjs7QUFtREk7RUFHRSxXQUFBO0VBQ0EsOEJBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0VBQ0EsV0FBQTtBQWxETjs7QUFvREk7RUFDRTtJQUNFLHdCQUFBO0VBakROO0VBbURJO0lBQ0UsNEJBQUE7RUFqRE47QUFDRjs7QUFxREk7RUFDRSxhQUFBO0VBQ0EsOEJBQUE7RUFDQSxrQkFBQTtFQUNBLG1CQUFBO0FBbkROOztBQXFESTtFQUNFLG1CQUFBO0FBbEROOztBQW9ESTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFlBQUE7RUFDQSxXQUFBO0FBakROOztBQW9ESTtFQUNFLFlBQUE7RUFDQSxXQUFBO0FBakROOztBQW1ESTtFQUNFLFlBQUE7RUFDQSxXQUFBO0FBaEROOztBQWtESTtFQUNFLFdBQUE7RUFFQSx1QkFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtBQWhETjs7QUFtREk7RUFDRSxxQkFBQTtBQWhETjs7QUFvREU7RUFDRSxZQUFBO0VBQ0EsV0FBQTtBQWpESjs7QUFtREU7RUFDRSxhQUFBO0FBaERKIiwiZmlsZSI6InRlbGEtaW5pY2lvLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbImJvZHkge1xyXG4gICAgLy8gYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHRvIGJvdHRvbSwgI2JhZTlhYiwgIzU3MTkxOSk7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQodG8gYm90dG9tLCAjMEYxRjMzLCAjMDY2OEIxLCAjMDI4REYxKTtcclxuICAgIGJhY2tncm91bmQtcmVwZWF0OiBuby1yZXBlYXQ7XHJcbiAgICBiYWNrZ3JvdW5kLXNpemU6IGNvdmVyO1xyXG4gICAgYmFja2dyb3VuZC1hdHRhY2htZW50OiBmaXhlZDtcclxuICAgIG92ZXJmbG93OiBoaWRkZW47XHJcbiAgICBcclxuICB9XHJcbiAgXHJcbiAgLnRpdHVsb3tcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIGxlZnQ6IDUwJTtcclxuICAgIHotaW5kZXg6IDk5OTtcclxuICAgIGNvbG9yOiAjZmZmZmZmO1xyXG4gICAgZm9udC1mYW1pbHk6ICdGcmFua2xpbiBHb3RoaWMgTWVkaXVtJywgJ0FyaWFsIE5hcnJvdycsIEFyaWFsLCBzYW5zLXNlcmlmO1xyXG4gICAgd2lkdGg6IG1heC1jb250ZW50O1xyXG4gICAgdGV4dC1zaGFkb3c6IDRweCA0cHggNHB4ICMxMjM7XHJcbiAgfVxyXG4gIFxyXG4gIC5ib3Rhb3tcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWV2ZW5seTtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICAgZ2FwOiAyMHB4O1xyXG4gICAgbWFyZ2luLXRvcDogMTU1JTtcclxuICBcclxuICB9XHJcbiAgXHJcbiAgICBoMyB7XHJcbiAgICBmb250LWZhbWlseTpzYW5zLXNlcmlmO1xyXG4gICAgZm9udC1zaXplOiAxLjdlbTtcclxuICAgIHRvcDogMCU7XHJcbiAgICBsZWZ0OiA4MCU7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLCAtNTAlKTtcclxuICAgIH1cclxuICAuUmVjOTEsIC5SZWM5NHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBiYWNrZ3JvdW5kOiAgI0ExMzg0MDtcclxuICAgIGJvcmRlci1yYWRpdXM6IDRlbTtcclxuICAgIHdpZHRoOiAxMmVtO1xyXG4gICAgYm94LXNoYWRvdzogM3B4IDNweCAzcHggcmdiKDE0NSwgMTQ3LCAxNTApO1xyXG4gIH1cclxuICBcclxuICAgIFxyXG4gICAgLlJlYzkxIGgxe1xyXG4gICAgICBmb250LXNpemU6IDEuNWVtO1xyXG4gICAgICBmb250LXdlaWdodDogNjAwO1xyXG4gICAgICBjb2xvcjogI2ZmZjtcclxuICAgIH1cclxuICAgIC5SZWM5NCBoMXtcclxuICAgICAgZm9udC1zaXplOiAxLjVlbTtcclxuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgICAgY29sb3I6ICNmZmY7XHJcbiAgICB9XHJcbiAgICBcclxuICAgIC8vIFRlc3RlIGRvIEZsb2F0XHJcbiAgXHJcbiAgICAuZ3Bze1xyXG4gICAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICAgIGxlZnQ6IDM1JTtcclxuICAgICAgYm90dG9tOiA2MCU7XHJcbiAgICAgIHdpZHRoOiAzMHZ3O1xyXG4gIFxyXG4gICAgICBcclxuICAgICAgYW5pbWF0aW9uLW5hbWU6IGZsb2F0aW5nO1xyXG4gICAgICBhbmltYXRpb24tZHVyYXRpb246IDNzO1xyXG4gICAgICBhbmltYXRpb24taXRlcmF0aW9uLWNvdW50OiBpbmZpbml0ZTtcclxuICAgICAgYW5pbWF0aW9uLXRpbWluZy1mdW5jdGlvbjogZWFzZS1pbi1vdXQ7XHJcbiAgICAgIFxyXG4gICAgfVxyXG4gICAgQGtleWZyYW1lcyBmbG9hdGluZ3tcclxuICAgICAgMCV7XHJcbiAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgMHB4KTtcclxuICAgICAgfVxyXG4gICAgICA1MCV7XHJcbiAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgMTVweCk7XHJcbiAgICAgIH1cclxuICAgICAgMTAwJXtcclxuICAgICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgwLCAtMXB4KTtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAgXHJcbiAgICAvLyAtLS0tLS0tLS0tLS0tTiBVIFYgRSBNLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgXHJcbiAgICAuY2VudGVyIHtcclxuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgICB0b3A6ODklO1xyXG4gICAgICBsZWZ0OjUwJTtcclxuICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwtNTAlKTtcclxuICAgICAgei1pbmRleDogLTE7XHJcbiAgICB9XHJcbiAgICBcclxuICAgIC8vICNjbG91ZCB7XHJcbiAgICAvLyAgIGJhY2tncm91bmQ6IHJnYigyNTUsIDI1NSwgMjU1KTtcclxuICAgIC8vICAgd2lkdGg6IDMwMHB4OyBcclxuICAgIC8vICAgaGVpZ2h0OiAxMDBweDtcclxuICAgIC8vICAgYm9yZGVyLXJhZGl1czogMTUwcHg7IFxyXG4gICAgLy8gICBib3gtc2hhZG93OiAxMHB4IDEwcHggcmdiYSgwLDAsMCwwLjIpO1xyXG4gICAgLy8gICBhbmltYXRpb246IG1vdmUgMTBzIGluZmluaXRlO1xyXG4gICAgICBcclxuICAgIC8vICAgbWFyZ2luLXRvcDogMy42ZW07XHJcbiAgICAvLyAgIG1hcmdpbi1sZWZ0OiAyLjRlbTtcclxuICAgIC8vIH1cclxuICAgIFxyXG4gICAgLy8gI2Nsb3VkOmFmdGVyIHtcclxuICAgIC8vICAgY29udGVudDogJyc7XHJcbiAgICAvLyAgIGJhY2tncm91bmQ6IHJnYigyNTUsIDI1NSwgMjU1KTtcclxuICAgIC8vICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgLy8gICB3aWR0aDogMTAwcHg7XHJcbiAgICAvLyAgIGhlaWdodDogMTAwcHg7XHJcbiAgICAvLyAgIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICAgIC8vICAgdG9wOiAtNTBweDtcclxuICAgIC8vICAgbGVmdDogNTBweDtcclxuICAgIC8vIH1cclxuICAgIFxyXG4gICAgLy8gI2Nsb3VkOmJlZm9yZSB7XHJcbiAgICAvLyAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgLy8gICBiYWNrZ3JvdW5kOiByZ2IoMjU1LCAyNTUsIDI1NSk7XHJcbiAgICAvLyAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIC8vICAgd2lkdGg6IDE3MHB4O1xyXG4gICAgLy8gICBoZWlnaHQ6IDE1MHB4O1xyXG4gICAgLy8gICBib3JkZXItcmFkaXVzOiA1MCU7XHJcbiAgICAvLyAgIHRvcDogLTkwcHg7XHJcbiAgICAvLyAgIHJpZ2h0OiA0MHB4O1xyXG4gICAgLy8gfVxyXG4gICAgXHJcbiAgXHJcbiAgXHJcbiAgICAjY2xvdWQyIHtcclxuICAgICAgYmFja2dyb3VuZDogcmdiKDI1NSwgMjU1LCAyNTUpO1xyXG4gICAgICB3aWR0aDogMzAwcHg7IFxyXG4gICAgICBoZWlnaHQ6IDEwMHB4O1xyXG4gICAgICBib3JkZXItcmFkaXVzOiAxNTBweDsgXHJcbiAgICAgIGJveC1zaGFkb3c6IDEwcHggMTBweCAxMHB4IHJnYmEoMCwwLDAsMC4yKTtcclxuICAgICAgYW5pbWF0aW9uOiBtb3ZlIDEwcyBpbmZpbml0ZTtcclxuICAgICAgbWFyZ2luLWxlZnQ6IDVlbTtcclxuICAgICAgbWFyZ2luLWJvdHRvbTogM2VtO1xyXG4gICAgICBcclxuICAgIH1cclxuICAgIFxyXG4gICAgI2Nsb3VkMjphZnRlciB7XHJcbiAgICAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgICBiYWNrZ3JvdW5kOiByZ2IoMjU1LCAyNTUsIDI1NSk7XHJcbiAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgICAgd2lkdGg6IDEwMHB4O1xyXG4gICAgICBoZWlnaHQ6IDEwMHB4O1xyXG4gICAgICBib3JkZXItcmFkaXVzOiA1MCU7XHJcbiAgICAgIGJvdHRvbTogM2VtO1xyXG4gICAgICBsZWZ0OiA2MCU7XHJcbiAgICAgXHJcbiAgICB9XHJcbiAgICBcclxuICAgICNjbG91ZDI6YmVmb3JlIHtcclxuICAgICAgY29udGVudDogJyc7XHJcbiAgICAgIGJhY2tncm91bmQ6IHJnYigyNTUsIDI1NSwgMjU1KTtcclxuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgICB3aWR0aDogMTcwcHg7XHJcbiAgICAgIGhlaWdodDogMTUwcHg7XHJcbiAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICAgICAgYm90dG9tOiAxZW07XHJcbiAgICAgIGxlZnQ6IDE1JTtcclxuICAgICAgYm90dG9tOiA0NSU7XHJcbiAgICAgIFxyXG4gICAgfVxyXG4gICAgI2Nsb3VkMyB7XHJcbiAgICAgIFxyXG4gICAgICBiYWNrZ3JvdW5kOiByZ2IoMjU1LCAyNTUsIDI1NSk7XHJcbiAgICAgIHdpZHRoOiAzMDBweDsgXHJcbiAgICAgIGhlaWdodDogMTAwcHg7XHJcbiAgICAgIGJvcmRlci1yYWRpdXM6IDE1MHB4OyBcclxuICAgICAgYm94LXNoYWRvdzogMTBweCAxMHB4IHJnYmEoMCwwLDAsMC4yKTtcclxuICAgICAgYW5pbWF0aW9uOiBtb3ZlIDZzIGluZmluaXRlO1xyXG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICAgIGJvdHRvbTogMiU7XHJcbiAgICB9XHJcbiAgICBcclxuICAgICNjbG91ZDM6YWZ0ZXIge1xyXG4gICAgIFxyXG4gICAgICBjb250ZW50OiAnJztcclxuICAgICAgYmFja2dyb3VuZDogcmdiKDI1NSwgMjU1LCAyNTUpO1xyXG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICAgIHdpZHRoOiAxMDBweDtcclxuICAgICAgaGVpZ2h0OiAxMDBweDtcclxuICAgICAgYm9yZGVyLXJhZGl1czogNTAlO1xyXG4gICAgICB0b3A6IC00MHB4O1xyXG4gICAgICBsZWZ0OiAxN3B4O1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICAjY2xvdWQzOmJlZm9yZSB7XHJcbiAgICAgXHJcbiAgICAgIFxyXG4gICAgICBjb250ZW50OiAnJztcclxuICAgICAgYmFja2dyb3VuZDogcmdiKDI1NSwgMjU1LCAyNTUpO1xyXG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICAgIHdpZHRoOiAxNzBweDtcclxuICAgICAgaGVpZ2h0OiAxNTBweDtcclxuICAgICAgYm9yZGVyLXJhZGl1czogNTAlO1xyXG4gICAgICB0b3A6IC05MHB4O1xyXG4gICAgICByaWdodDogNDBweDtcclxuICAgIH1cclxuICAgIEBrZXlmcmFtZXMgbW92ZXtcclxuICAgICAgMCV7XHJcbiAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGV4KDApO1xyXG4gICAgICB9XHJcbiAgICAgIDUwJXtcclxuICAgICAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZXgoLTMwcHgpO1xyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgIFxyXG4vLyBjYW1lcmFcclxuICAgIC5mb290ZXJfZGl2X2NhbWVyYXtcclxuICAgICAgZGlzcGxheTogZmxleDsgXHJcbiAgICAgIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICAgICAgcGFkZGluZy1sZWZ0OiAxcmVtO1xyXG4gICAgICBwYWRkaW5nLXJpZ2h0OiAxcmVtO1xyXG4gICAgfVxyXG4gICAgLmZvb3Rlcl90b29sYmFyX2NhbWVyYXtcclxuICAgICAgLS1iYWNrZ3JvdW5kOiBibGFjaztcclxuICAgIH1cclxuICAgIC5idXR0b25fY2FtZXJhX251bGx7XHJcbiAgICAgIC0tY29sb3I6YmxhY2s7XHJcbiAgICAgIC0tYmFja2dyb3VuZDogYmxhY2s7XHJcbiAgICAgIGhlaWdodDogNHJlbTtcclxuICAgICAgd2lkdGg6IDRyZW07XHJcbiAgICB9XHJcbiAgICBcclxuICAgIC5mb290ZXJfYnV0dG9uc19pY29uX251bGx7XHJcbiAgICAgIGhlaWdodDogMnJlbTtcclxuICAgICAgd2lkdGg6IDJyZW07XHJcbiAgICB9XHJcbiAgICAuZm9vdGVyX2J1dHRvbl9zY2FuX2ljb25fY2FtZXJhIHtcclxuICAgICAgaGVpZ2h0OiA0cmVtO1xyXG4gICAgICB3aWR0aDogNHJlbTtcclxuICAgIH1cclxuICAgIC5jYW1lcmFfbGFiZWx7XHJcbiAgICAgIGNvbG9yOiAjZmZmO1xyXG4gICAgXHJcbiAgICAgIGZvbnQtZmFtaWx5OiBTYW5zLXNlcmlmO1xyXG4gICAgICBmb250LXdlaWdodDogMTAwO1xyXG4gICAgICBmb250LXNpemU6IDFyZW07XHJcbiAgICB9XHJcbiAgICBcclxuICAgICNpbWdfY2hlY2tfdHJ1ZXtcclxuICAgICAgdHJhbnNmb3JtOiBzY2FsZSgyLjUpO1xyXG4gICAgfVxyXG5cclxuICAgICAgXHJcbiAgLmZvb3Rlcl9idXR0b25zX2ljb257XHJcbiAgICBoZWlnaHQ6IDJyZW07XHJcbiAgICB3aWR0aDogMnJlbTtcclxuICB9XHJcbiAgLmZvb3Rlcl9idXR0b25ze1xyXG4gICAgLS1jb2xvcjogI2ZmZjtcclxuICB9Il19 */";

/***/ }),

/***/ 88:
/*!********************************************************************!*\
  !*** ./src/app/pages/tela-inicio/tela-inicio.page.html?ngResource ***!
  \********************************************************************/
/***/ ((module) => {

module.exports = "\n<ion-content [style.visibility]=\"content_visibility\">\n  <body>\n  <div id=\"icone\" style=\"text-align: center;\">\n    <img class=\"gps\" src=\"assets/map-shopping/telainiciall/iconeMap.png\" alt=\"icone Map\">\n  </div>\n\n  <h3 class=\"titulo\" style=\" margin-top: 100%;\">Bem-Vindo</h3>\n\n  <div class=\"botao\">\n    <div class=\"Rec91\" (click)=\"startScan()\">\n       <h1>Ler QR Code</h1>\n    </div>\n\n    <div class=\"Rec94\" routerLink=\"/mapas-salvos\" mode=\"ios\">\n      <h1>Ir ao Mapa</h1> \n    </div>\n  </div>\n  \n  <!-- =========== DESIGN NUVENS ================= -->\n <div class=\"center\">\n   <div id=\"cloud\"></div>\n   <div id=\"cloud2\"></div>\n   <div id=\"cloud3\"></div>\n </div>\n\n  </body>\n \n</ion-content>\n\n<ion-footer *ngIf=\"camera_scan\">\n  <ion-toolbar class=\"footer_toolbar_camera\" mode=\"ios\" [style.visibility]=\"camera_visibility\">\n\n    <h3 class=\"camera_label\">aponte a câmera para o QR code</h3>\n\n    <div class=\"footer_div_camera\" [style.visibility]=\"camera_visibility\">\n      <ion-button [style.visibility]=\"camera_visibility\" class=\"footer_buttons\" slot=\"start\" fill=\"clear\" (click)=\"stopScan()\">\n        <ion-icon name=\"home\" class=\"footer_buttons_icon\"></ion-icon>\n      </ion-button>\n\n      <ion-thumbnail [style.visibility]=\"camera_visibility\" fill=\"clear\" class=\"footer_button_scan_icon_camera\">\n        <!-- <ion-icon name=\"close-circle\" class=\"footer_button_scan_icon_camera\"></ion-icon> -->\n        <img src=\"../../assets/icon/not_check.png\" alt=\"\" *ngIf=\"!check\">\n        <img src=\"../../assets/icon/check_!.gif\" alt=\"\" *ngIf=\"check\" id=\"img_check_true\">\n        <!-- *ngIf=\"check\"  -->\n      </ion-thumbnail>\n      \n      <ion-button class=\"button_camera_null\" [style.visibility]=\"camera_visibility\" slot=\"end\" fill=\"clear\">\n        <ion-icon name=\"thumbs-down\" class=\"footer_buttons_icon_null\"></ion-icon>\n      </ion-button>\n    </div>\n\n  </ion-toolbar>\n\n</ion-footer>";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_tela-inicio_tela-inicio_module_ts.js.map