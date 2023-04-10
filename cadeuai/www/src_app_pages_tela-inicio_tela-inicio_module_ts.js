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

module.exports = ".content {\n  --background: linear-gradient(to bottom, #0F1F33, #0668B1, #028DF1);\n}\n\n.content-img-gps {\n  position: absolute;\n  left: 35%;\n  bottom: 60%;\n  width: 30vw;\n  animation-name: floating;\n  animation-duration: 3s;\n  animation-iteration-count: infinite;\n  animation-timing-function: ease-in-out;\n}\n\n.content-titulo {\n  position: absolute;\n  margin-top: 100%;\n  left: 50%;\n  color: #ffffff;\n  text-shadow: 4px 4px 4px #123;\n  font-family: sans-serif;\n  font-size: 1.7em;\n  transform: translate(-50%, -50%);\n}\n\n.content-div-b {\n  display: flex;\n  justify-content: space-evenly;\n  align-items: center;\n  flex-direction: column;\n  gap: 20px;\n  margin-top: 155%;\n}\n\n.content-div-b-buttons {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  width: 12em;\n  background: #A13840;\n  border-radius: 4em;\n  box-shadow: 3px 3px 3px rgb(145, 147, 150);\n  color: #fff;\n}\n\n.content-div-n {\n  position: absolute;\n  top: 89%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  z-index: -1;\n}\n\n#content-div-nuvem1 {\n  background: rgb(255, 255, 255);\n  width: 300px;\n  height: 100px;\n  border-radius: 150px;\n  box-shadow: 10px 10px 10px rgba(0, 0, 0, 0.2);\n  animation: move 10s infinite;\n  margin-left: 5em;\n  margin-bottom: 3em;\n}\n\n#content-div-nuvem1:after {\n  content: \"\";\n  background: rgb(255, 255, 255);\n  position: absolute;\n  width: 100px;\n  height: 100px;\n  border-radius: 50%;\n  bottom: 3em;\n  left: 60%;\n}\n\n#content-div-nuvem1:before {\n  content: \"\";\n  background: rgb(255, 255, 255);\n  position: absolute;\n  width: 170px;\n  height: 150px;\n  border-radius: 50%;\n  bottom: 1em;\n  left: 15%;\n  bottom: 45%;\n}\n\n#content-div-nuvem2 {\n  background: rgb(255, 255, 255);\n  width: 300px;\n  height: 100px;\n  border-radius: 150px;\n  box-shadow: 10px 10px rgba(0, 0, 0, 0.2);\n  animation: move 6s infinite;\n  position: absolute;\n  bottom: 2%;\n}\n\n#content-div-nuvem2:after {\n  content: \"\";\n  background: rgb(255, 255, 255);\n  position: absolute;\n  width: 100px;\n  height: 100px;\n  border-radius: 50%;\n  top: -40px;\n  left: 17px;\n}\n\n#content-div-nuvem2:before {\n  content: \"\";\n  background: rgb(255, 255, 255);\n  position: absolute;\n  width: 170px;\n  height: 150px;\n  border-radius: 50%;\n  top: -90px;\n  right: 40px;\n}\n\n.img_scan {\n  position: absolute;\n  top: 15%;\n  animation: 1s img_scan infinite;\n}\n\n.toolbar {\n  --background: black;\n}\n\n.toolbar_title {\n  color: #fff;\n  display: flex;\n  justify-content: center;\n  font-family: Sans-serif;\n  font-weight: 100;\n  font-size: 1rem;\n}\n\n.toolbar_div {\n  display: flex;\n  justify-content: space-between;\n  padding-left: 1rem;\n  padding-right: 1rem;\n}\n\n.toolbar_div_button {\n  --color: #fff;\n  z-index: 2;\n}\n\n.toolbar_div_button_icon {\n  height: 2rem;\n  width: 2rem;\n}\n\n.toolbar_div_thumb {\n  height: 4rem;\n  width: 10rem;\n}\n\n.toolbar_div_thumb_img {\n  transform: scale(2);\n  filter: drop-shadow(0px 0px 4px #ffffff) brightness(40);\n}\n\n.toolbar_div_button_null {\n  --color:black;\n  --background: black;\n  height: 4rem;\n  width: 4rem;\n}\n\n@keyframes floating {\n  0% {\n    transform: translate(0, 0px);\n  }\n  50% {\n    transform: translate(0, 15px);\n  }\n  100% {\n    transform: translate(0, -1px);\n  }\n}\n\n@keyframes move {\n  0% {\n    transform: translatex(0);\n  }\n  50% {\n    transform: translatex(-30px);\n  }\n}\n\n@keyframes img_scan {\n  0%, 100% {\n    transform: scale(0.65);\n  }\n  50% {\n    transform: scale(0.7);\n  }\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInRlbGEtaW5pY2lvLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDQTtFQUNJLG1FQUFBO0FBQUo7O0FBRUE7RUFDRSxrQkFBQTtFQUNBLFNBQUE7RUFDQSxXQUFBO0VBQ0EsV0FBQTtFQUVBLHdCQUFBO0VBQ0Esc0JBQUE7RUFDQSxtQ0FBQTtFQUNBLHNDQUFBO0FBQUY7O0FBR0E7RUFDRSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0EsU0FBQTtFQUVBLGNBQUE7RUFDQSw2QkFBQTtFQUNBLHVCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxnQ0FBQTtBQURGOztBQUlBO0VBQ0UsYUFBQTtFQUNBLDZCQUFBO0VBQ0EsbUJBQUE7RUFDQSxzQkFBQTtFQUNBLFNBQUE7RUFDQSxnQkFBQTtBQURGOztBQUlBO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsbUJBQUE7RUFDQSxXQUFBO0VBRUEsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLDBDQUFBO0VBRUEsV0FBQTtBQUhGOztBQU9BO0VBQ0ksa0JBQUE7RUFDQSxRQUFBO0VBQ0EsU0FBQTtFQUNBLGdDQUFBO0VBQ0EsV0FBQTtBQUpKOztBQU1BO0VBQ0UsOEJBQUE7RUFDQSxZQUFBO0VBQ0EsYUFBQTtFQUNBLG9CQUFBO0VBQ0EsNkNBQUE7RUFDQSw0QkFBQTtFQUNBLGdCQUFBO0VBQ0Esa0JBQUE7QUFIRjs7QUFLQTtFQUNFLFdBQUE7RUFDQSw4QkFBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7RUFDQSxrQkFBQTtFQUNBLFdBQUE7RUFDQSxTQUFBO0FBRkY7O0FBSUE7RUFDRSxXQUFBO0VBQ0EsOEJBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0VBQ0EsU0FBQTtFQUNBLFdBQUE7QUFERjs7QUFJQTtFQUNFLDhCQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7RUFDQSxvQkFBQTtFQUNBLHdDQUFBO0VBQ0EsMkJBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7QUFERjs7QUFHQTtFQUNFLFdBQUE7RUFDQSw4QkFBQTtFQUNBLGtCQUFBO0VBQ0EsWUFBQTtFQUNBLGFBQUE7RUFDQSxrQkFBQTtFQUNBLFVBQUE7RUFDQSxVQUFBO0FBQUY7O0FBRUE7RUFDRSxXQUFBO0VBQ0EsOEJBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0VBQ0EsV0FBQTtBQUNGOztBQUVBO0VBQ0Usa0JBQUE7RUFFQSxRQUFBO0VBRUEsK0JBQUE7QUFERjs7QUFJQTtFQUNFLG1CQUFBO0FBREY7O0FBSUE7RUFDRSxXQUFBO0VBQ0EsYUFBQTtFQUNBLHVCQUFBO0VBRUEsdUJBQUE7RUFDQSxnQkFBQTtFQUNBLGVBQUE7QUFGRjs7QUFLQTtFQUNFLGFBQUE7RUFDQSw4QkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7QUFGRjs7QUFLQTtFQUNFLGFBQUE7RUFDQSxVQUFBO0FBRkY7O0FBS0E7RUFDRSxZQUFBO0VBQ0EsV0FBQTtBQUZGOztBQUtBO0VBQ0UsWUFBQTtFQUNBLFlBQUE7QUFGRjs7QUFLQTtFQUNFLG1CQUFBO0VBQ0EsdURBQUE7QUFGRjs7QUFLQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFlBQUE7RUFDQSxXQUFBO0FBRkY7O0FBS0E7RUFDRTtJQUNFLDRCQUFBO0VBRkY7RUFJQTtJQUNFLDZCQUFBO0VBRkY7RUFJQTtJQUNFLDZCQUFBO0VBRkY7QUFDRjs7QUFLQTtFQUNFO0lBQ0Usd0JBQUE7RUFIRjtFQUtBO0lBQ0UsNEJBQUE7RUFIRjtBQUNGOztBQU1BO0VBQ0U7SUFDRSxzQkFBQTtFQUpGO0VBTUE7SUFDRSxxQkFBQTtFQUpGO0FBQ0YiLCJmaWxlIjoidGVsYS1pbmljaW8ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gY29udGVudCAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS1cclxuLmNvbnRlbnQge1xyXG4gICAgLS1iYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQodG8gYm90dG9tLCAjMEYxRjMzLCAjMDY2OEIxLCAjMDI4REYxKTtcclxufVxyXG4uY29udGVudC1pbWctZ3Bze1xyXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICBsZWZ0OiAzNSU7XHJcbiAgYm90dG9tOiA2MCU7XHJcbiAgd2lkdGg6IDMwdnc7XHJcblxyXG4gIGFuaW1hdGlvbi1uYW1lOiBmbG9hdGluZztcclxuICBhbmltYXRpb24tZHVyYXRpb246IDNzO1xyXG4gIGFuaW1hdGlvbi1pdGVyYXRpb24tY291bnQ6IGluZmluaXRlO1xyXG4gIGFuaW1hdGlvbi10aW1pbmctZnVuY3Rpb246IGVhc2UtaW4tb3V0O1xyXG59XHJcbiAgXHJcbi5jb250ZW50LXRpdHVsb3tcclxuICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgbWFyZ2luLXRvcDogMTAwJTtcclxuICBsZWZ0OiA1MCU7XHJcblxyXG4gIGNvbG9yOiAjZmZmZmZmO1xyXG4gIHRleHQtc2hhZG93OiA0cHggNHB4IDRweCAjMTIzO1xyXG4gIGZvbnQtZmFtaWx5OnNhbnMtc2VyaWY7XHJcbiAgZm9udC1zaXplOiAxLjdlbTtcclxuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLCAtNTAlKTtcclxufVxyXG4gIFxyXG4uY29udGVudC1kaXYtYntcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtZXZlbmx5O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICBnYXA6IDIwcHg7XHJcbiAgbWFyZ2luLXRvcDogMTU1JTtcclxufVxyXG5cclxuLmNvbnRlbnQtZGl2LWItYnV0dG9uc3tcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgd2lkdGg6IDEyZW07XHJcblxyXG4gIGJhY2tncm91bmQ6ICAjQTEzODQwO1xyXG4gIGJvcmRlci1yYWRpdXM6IDRlbTtcclxuICBib3gtc2hhZG93OiAzcHggM3B4IDNweCByZ2IoMTQ1LCAxNDcsIDE1MCk7XHJcblxyXG4gIGNvbG9yOiAjZmZmO1xyXG59XHJcblxyXG4vLyAtLS0tLS0tLS0tLS0tTiBVIFYgRSBNLS0tLS0tLS0tLS0tLS0tLS0tLS0tIFxyXG4uY29udGVudC1kaXYtbiB7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICB0b3A6ODklO1xyXG4gICAgbGVmdDo1MCU7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgtNTAlLC01MCUpO1xyXG4gICAgei1pbmRleDogLTE7XHJcbn1cclxuI2NvbnRlbnQtZGl2LW51dmVtMSB7XHJcbiAgYmFja2dyb3VuZDogcmdiKDI1NSwgMjU1LCAyNTUpO1xyXG4gIHdpZHRoOiAzMDBweDsgXHJcbiAgaGVpZ2h0OiAxMDBweDtcclxuICBib3JkZXItcmFkaXVzOiAxNTBweDsgXHJcbiAgYm94LXNoYWRvdzogMTBweCAxMHB4IDEwcHggcmdiYSgwLDAsMCwwLjIpO1xyXG4gIGFuaW1hdGlvbjogbW92ZSAxMHMgaW5maW5pdGU7XHJcbiAgbWFyZ2luLWxlZnQ6IDVlbTtcclxuICBtYXJnaW4tYm90dG9tOiAzZW07XHJcbn1cclxuI2NvbnRlbnQtZGl2LW51dmVtMTphZnRlciB7XHJcbiAgY29udGVudDogJyc7XHJcbiAgYmFja2dyb3VuZDogcmdiKDI1NSwgMjU1LCAyNTUpO1xyXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICB3aWR0aDogMTAwcHg7XHJcbiAgaGVpZ2h0OiAxMDBweDtcclxuICBib3JkZXItcmFkaXVzOiA1MCU7XHJcbiAgYm90dG9tOiAzZW07XHJcbiAgbGVmdDogNjAlO1xyXG59XHJcbiNjb250ZW50LWRpdi1udXZlbTE6YmVmb3JlIHtcclxuICBjb250ZW50OiAnJztcclxuICBiYWNrZ3JvdW5kOiByZ2IoMjU1LCAyNTUsIDI1NSk7XHJcbiAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gIHdpZHRoOiAxNzBweDtcclxuICBoZWlnaHQ6IDE1MHB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICBib3R0b206IDFlbTtcclxuICBsZWZ0OiAxNSU7XHJcbiAgYm90dG9tOiA0NSU7XHJcbn1cclxuICAgIFxyXG4jY29udGVudC1kaXYtbnV2ZW0yIHtcclxuICBiYWNrZ3JvdW5kOiByZ2IoMjU1LCAyNTUsIDI1NSk7XHJcbiAgd2lkdGg6IDMwMHB4OyBcclxuICBoZWlnaHQ6IDEwMHB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDE1MHB4OyBcclxuICBib3gtc2hhZG93OiAxMHB4IDEwcHggcmdiYSgwLDAsMCwwLjIpO1xyXG4gIGFuaW1hdGlvbjogbW92ZSA2cyBpbmZpbml0ZTtcclxuICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgYm90dG9tOiAyJTtcclxufVxyXG4jY29udGVudC1kaXYtbnV2ZW0yOmFmdGVyIHtcclxuICBjb250ZW50OiAnJztcclxuICBiYWNrZ3JvdW5kOiByZ2IoMjU1LCAyNTUsIDI1NSk7XHJcbiAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gIHdpZHRoOiAxMDBweDtcclxuICBoZWlnaHQ6IDEwMHB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICB0b3A6IC00MHB4O1xyXG4gIGxlZnQ6IDE3cHg7XHJcbn1cclxuI2NvbnRlbnQtZGl2LW51dmVtMjpiZWZvcmUge1xyXG4gIGNvbnRlbnQ6ICcnO1xyXG4gIGJhY2tncm91bmQ6IHJnYigyNTUsIDI1NSwgMjU1KTtcclxuICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgd2lkdGg6IDE3MHB4O1xyXG4gIGhlaWdodDogMTUwcHg7XHJcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xyXG4gIHRvcDogLTkwcHg7XHJcbiAgcmlnaHQ6IDQwcHg7XHJcbn1cclxuLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0gaW1nIGNhbWVyYSAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbi5pbWdfc2NhbiB7XHJcbiAgcG9zaXRpb246IGFic29sdXRlO1xyXG5cclxuICB0b3A6IDE1JTtcclxuXHJcbiAgYW5pbWF0aW9uOiAxcyBpbWdfc2NhbiBpbmZpbml0ZTtcclxufVxyXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLSBmb290ZXIgLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXVxyXG4udG9vbGJhcntcclxuICAtLWJhY2tncm91bmQ6IGJsYWNrO1xyXG59XHJcblxyXG4udG9vbGJhcl90aXRsZXtcclxuICBjb2xvcjogI2ZmZjtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG5cclxuICBmb250LWZhbWlseTogU2Fucy1zZXJpZjtcclxuICBmb250LXdlaWdodDogMTAwO1xyXG4gIGZvbnQtc2l6ZTogMXJlbTtcclxufVxyXG5cclxuLnRvb2xiYXJfZGl2e1xyXG4gIGRpc3BsYXk6IGZsZXg7IFxyXG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICBwYWRkaW5nLWxlZnQ6IDFyZW07XHJcbiAgcGFkZGluZy1yaWdodDogMXJlbTtcclxufVxyXG5cclxuLnRvb2xiYXJfZGl2X2J1dHRvbntcclxuICAtLWNvbG9yOiAjZmZmO1xyXG4gIHotaW5kZXg6IDI7XHJcbn1cclxuXHJcbi50b29sYmFyX2Rpdl9idXR0b25faWNvbntcclxuICBoZWlnaHQ6IDJyZW07XHJcbiAgd2lkdGg6IDJyZW07XHJcbn1cclxuXHJcbi50b29sYmFyX2Rpdl90aHVtYiB7XHJcbiAgaGVpZ2h0OiA0cmVtO1xyXG4gIHdpZHRoOiAxMHJlbTtcclxufVxyXG5cclxuLnRvb2xiYXJfZGl2X3RodW1iX2ltZ3tcclxuICB0cmFuc2Zvcm06IHNjYWxlKDIpO1xyXG4gIGZpbHRlcjogZHJvcC1zaGFkb3coIDBweCAwcHggNHB4ICNmZmZmZmYpIGJyaWdodG5lc3MoNDApO1xyXG59XHJcblxyXG4udG9vbGJhcl9kaXZfYnV0dG9uX251bGx7XHJcbiAgLS1jb2xvcjpibGFjaztcclxuICAtLWJhY2tncm91bmQ6IGJsYWNrO1xyXG4gIGhlaWdodDogNHJlbTtcclxuICB3aWR0aDogNHJlbTtcclxufVxyXG4vLyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tIGtleWZyYW1lcyAtLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbkBrZXlmcmFtZXMgZmxvYXRpbmd7XHJcbiAgMCV7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgwLCAwcHgpO1xyXG4gIH1cclxuICA1MCV7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZSgwLCAxNXB4KTtcclxuICB9XHJcbiAgMTAwJXtcclxuICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIC0xcHgpO1xyXG4gIH1cclxufVxyXG5cclxuQGtleWZyYW1lcyBtb3Zle1xyXG4gIDAle1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGV4KDApO1xyXG4gIH1cclxuICA1MCV7XHJcbiAgICB0cmFuc2Zvcm06IHRyYW5zbGF0ZXgoLTMwcHgpO1xyXG4gIH1cclxufVxyXG5cclxuQGtleWZyYW1lcyBpbWdfc2NhbntcclxuICAwJSwgMTAwJXtcclxuICAgIHRyYW5zZm9ybTogc2NhbGUoMC42NSk7XHJcbiAgfTtcclxuICA1MCV7XHJcbiAgICB0cmFuc2Zvcm06IHNjYWxlKDAuNyk7XHJcbiAgfVxyXG59XHJcbiJdfQ== */";

/***/ }),

/***/ 88:
/*!********************************************************************!*\
  !*** ./src/app/pages/tela-inicio/tela-inicio.page.html?ngResource ***!
  \********************************************************************/
/***/ ((module) => {

module.exports = "<ion-content [style.visibility]=\"content_visibility\" class=\"content\">\r\n    \r\n    <!-- imagem de ponteiro -->\r\n    <img class=\"content-img-gps\" src=\"../../../assets/app-essentials/iconeMap.png\" alt=\"icone Map\">\r\n\r\n    <h3 class=\"content-titulo\">Bem-Vindo</h3>\r\n\r\n    <div class=\"content-div-b\">\r\n      <div class=\"content-div-b-buttons\" (click)=\"startScan()\">\r\n        <h1>Ler QR Code</h1>\r\n      </div>\r\n\r\n      <div class=\"content-div-b-buttons\" routerLink=\"/mapas-salvos\" mode=\"ios\">\r\n        <h1>Ir ao Mapa</h1> \r\n      </div>\r\n    </div>\r\n    \r\n    <!-- =========== DESIGN NUVENS ================= -->\r\n  <div class=\"content-div-n\">\r\n    <div id=\"content-div-nuvem1\"></div>\r\n    <div id=\"content-div-nuvem2\"></div>\r\n  </div>\r\n\r\n</ion-content>\r\n\r\n<img class=\"img_scan\" src=\"../../../assets/app-essentials/scan.png\"  [style.visibility]=\"camera_visibility\">\r\n\r\n<ion-footer *ngIf=\"camera_scan\">\r\n  \r\n  <ion-toolbar class=\"toolbar\" mode=\"ios\" [style.visibility]=\"camera_visibility\">\r\n\r\n    <h3 class=\"toolbar_title\">Aponte a câmera para o QR code</h3>\r\n\r\n    <div class=\"toolbar_div\" [style.visibility]=\"camera_visibility\">\r\n      <ion-button [style.visibility]=\"camera_visibility\" class=\"toolbar_div_button\" slot=\"start\" fill=\"clear\" (click)=\"stopScan()\">\r\n        <ion-icon name=\"home\" class=\"toolbar_div_button_icon\"></ion-icon>\r\n      </ion-button>\r\n\r\n      <ion-thumbnail [style.visibility]=\"camera_visibility\" class=\"toolbar_div_thumb\">\r\n        <img src=\"../../../assets/app-essentials/loading.gif\" class=\"toolbar_div_thumb_img\">\r\n      </ion-thumbnail>\r\n      \r\n      <ion-button class=\"toolbar_div_button_null\" [style.visibility]=\"camera_visibility\" slot=\"end\" fill=\"clear\">\r\n        <ion-icon name=\"thumbs-down\"></ion-icon>\r\n      </ion-button>\r\n    </div>\r\n\r\n  </ion-toolbar>\r\n\r\n</ion-footer>";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_tela-inicio_tela-inicio_module_ts.js.map