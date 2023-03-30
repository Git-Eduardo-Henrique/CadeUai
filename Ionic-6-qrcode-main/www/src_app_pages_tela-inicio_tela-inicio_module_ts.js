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
/* harmony import */ var C_Users_Eduardo_Documents_GitHub_Projeto_map_Ionic_6_qrcode_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 1670);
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
  }

  checkPermission() {
    return (0,C_Users_Eduardo_Documents_GitHub_Projeto_map_Ionic_6_qrcode_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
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

    return (0,C_Users_Eduardo_Documents_GitHub_Projeto_map_Ionic_6_qrcode_main_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const permission = yield _this.checkPermission();

        if (!permission) {
          return;
        }

        yield _capacitor_community_barcode_scanner__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.hideBackground();
        document.querySelector('body').classList.add('scanner-active');
        _this.content_visibility = 'hidden';
        const result = yield _capacitor_community_barcode_scanner__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.startScan();
        console.log(result);
        _capacitor_community_barcode_scanner__WEBPACK_IMPORTED_MODULE_3__.BarcodeScanner.showBackground();
        document.querySelector('body').classList.remove('scanner-active');
        _this.content_visibility = '';

        if (result?.hasContent) {
          _this.router.navigate([result.content]);

          console.log(result.content);
        }
      } catch (e) {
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

module.exports = "body {\n  background: linear-gradient(to bottom, #0F1F33, #0668B1, #028DF1);\n  background-repeat: no-repeat;\n  background-size: cover;\n  background-attachment: fixed;\n  overflow: hidden;\n}\n\n.titulo {\n  position: absolute;\n  left: 50%;\n  z-index: 999;\n  color: #ffffff;\n  font-family: \"Franklin Gothic Medium\", \"Arial Narrow\", Arial, sans-serif;\n  width: max-content;\n  text-shadow: 4px 4px 4px #123;\n}\n\n.botao {\n  display: flex;\n  justify-content: space-evenly;\n  align-items: center;\n  flex-direction: column;\n  gap: 20px;\n  margin-top: 155%;\n}\n\nh3 {\n  font-family: sans-serif;\n  font-size: 1.7em;\n  top: 0%;\n  left: 80%;\n  transform: translate(-50%, -50%);\n}\n\n.Rec91, .Rec94 {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background: #A13840;\n  border-radius: 4em;\n  width: 12em;\n  box-shadow: 3px 3px 3px rgb(145, 147, 150);\n}\n\n.Rec91 h1 {\n  font-size: 1.5em;\n  font-weight: 600;\n  color: #fff;\n}\n\n.Rec94 h1 {\n  font-size: 1.5em;\n  font-weight: 600;\n  color: #fff;\n}\n\n.gps {\n  display: flex;\n  position: absolute;\n  left: 35%;\n  bottom: 60%;\n  width: 30vw;\n  animation-name: floating;\n  animation-duration: 3s;\n  animation-iteration-count: infinite;\n  animation-timing-function: ease-in-out;\n}\n\n@keyframes floating {\n  0% {\n    transform: translate(0, 0px);\n  }\n  50% {\n    transform: translate(0, 15px);\n  }\n  100% {\n    transform: translate(0, -1px);\n  }\n}\n\n.center {\n  position: absolute;\n  top: 89%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  z-index: -1;\n}\n\n#cloud2 {\n  background: rgb(255, 255, 255);\n  width: 300px;\n  height: 100px;\n  border-radius: 150px;\n  box-shadow: 10px 10px 10px rgba(0, 0, 0, 0.2);\n  animation: move 10s infinite;\n  margin-left: 5em;\n  margin-bottom: 3em;\n}\n\n#cloud2:after {\n  content: \"\";\n  background: rgb(255, 255, 255);\n  position: absolute;\n  width: 100px;\n  height: 100px;\n  border-radius: 50%;\n  bottom: 3em;\n  left: 60%;\n}\n\n#cloud2:before {\n  content: \"\";\n  background: rgb(255, 255, 255);\n  position: absolute;\n  width: 170px;\n  height: 150px;\n  border-radius: 50%;\n  bottom: 1em;\n  left: 15%;\n  bottom: 45%;\n}\n\n#cloud3 {\n  background: rgb(255, 255, 255);\n  width: 300px;\n  height: 100px;\n  border-radius: 150px;\n  box-shadow: 10px 10px rgba(0, 0, 0, 0.2);\n  animation: move 6s infinite;\n  position: absolute;\n  bottom: 2%;\n}\n\n#cloud3:after {\n  content: \"\";\n  background: rgb(255, 255, 255);\n  position: absolute;\n  width: 100px;\n  height: 100px;\n  border-radius: 50%;\n  top: -40px;\n  left: 17px;\n}\n\n#cloud3:before {\n  content: \"\";\n  background: rgb(255, 255, 255);\n  position: absolute;\n  width: 170px;\n  height: 150px;\n  border-radius: 50%;\n  top: -90px;\n  right: 40px;\n}\n\n@keyframes move {\n  0% {\n    transform: translatex(0);\n  }\n  50% {\n    transform: translatex(-30px);\n  }\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInRlbGEtaW5pY2lvLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUVJLGlFQUFBO0VBQ0EsNEJBQUE7RUFDQSxzQkFBQTtFQUNBLDRCQUFBO0VBQ0EsZ0JBQUE7QUFBSjs7QUFJRTtFQUNFLGtCQUFBO0VBQ0EsU0FBQTtFQUNBLFlBQUE7RUFDQSxjQUFBO0VBQ0Esd0VBQUE7RUFDQSxrQkFBQTtFQUNBLDZCQUFBO0FBREo7O0FBSUU7RUFDRSxhQUFBO0VBQ0EsNkJBQUE7RUFDQSxtQkFBQTtFQUNBLHNCQUFBO0VBQ0EsU0FBQTtFQUNBLGdCQUFBO0FBREo7O0FBS0k7RUFDQSx1QkFBQTtFQUNBLGdCQUFBO0VBQ0EsT0FBQTtFQUNBLFNBQUE7RUFDQSxnQ0FBQTtBQUZKOztBQUlFO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLDBDQUFBO0FBREo7O0FBS0k7RUFDRSxnQkFBQTtFQUNBLGdCQUFBO0VBQ0EsV0FBQTtBQUZOOztBQUlJO0VBQ0UsZ0JBQUE7RUFDQSxnQkFBQTtFQUNBLFdBQUE7QUFETjs7QUFNSTtFQUNFLGFBQUE7RUFDQSxrQkFBQTtFQUNBLFNBQUE7RUFDQSxXQUFBO0VBQ0EsV0FBQTtFQUdBLHdCQUFBO0VBQ0Esc0JBQUE7RUFDQSxtQ0FBQTtFQUNBLHNDQUFBO0FBTE47O0FBUUk7RUFDRTtJQUNFLDRCQUFBO0VBTE47RUFPSTtJQUNFLDZCQUFBO0VBTE47RUFPSTtJQUNFLDZCQUFBO0VBTE47QUFDRjs7QUFVSTtFQUNFLGtCQUFBO0VBQ0EsUUFBQTtFQUNBLFNBQUE7RUFDQSxnQ0FBQTtFQUNBLFdBQUE7QUFSTjs7QUErQ0k7RUFDRSw4QkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esb0JBQUE7RUFDQSw2Q0FBQTtFQUNBLDRCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxrQkFBQTtBQTVDTjs7QUFnREk7RUFDRSxXQUFBO0VBQ0EsOEJBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0VBQ0EsU0FBQTtBQTdDTjs7QUFpREk7RUFDRSxXQUFBO0VBQ0EsOEJBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0VBQ0EsU0FBQTtFQUNBLFdBQUE7QUE5Q047O0FBaURJO0VBRUUsOEJBQUE7RUFDQSxZQUFBO0VBQ0EsYUFBQTtFQUNBLG9CQUFBO0VBQ0Esd0NBQUE7RUFDQSwyQkFBQTtFQUNBLGtCQUFBO0VBQ0EsVUFBQTtBQS9DTjs7QUFrREk7RUFFRSxXQUFBO0VBQ0EsOEJBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0VBQ0EsVUFBQTtBQWhETjs7QUFtREk7RUFHRSxXQUFBO0VBQ0EsOEJBQUE7RUFDQSxrQkFBQTtFQUNBLFlBQUE7RUFDQSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0VBQ0EsV0FBQTtBQWxETjs7QUFvREk7RUFDRTtJQUNFLHdCQUFBO0VBakROO0VBbURJO0lBQ0UsNEJBQUE7RUFqRE47QUFDRiIsImZpbGUiOiJ0ZWxhLWluaWNpby5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJib2R5IHtcclxuICAgIC8vIGJhY2tncm91bmQtaW1hZ2U6IGxpbmVhci1ncmFkaWVudCh0byBib3R0b20sICNiYWU5YWIsICM1NzE5MTkpO1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KHRvIGJvdHRvbSwgIzBGMUYzMywgIzA2NjhCMSwgIzAyOERGMSk7XHJcbiAgICBiYWNrZ3JvdW5kLXJlcGVhdDogbm8tcmVwZWF0O1xyXG4gICAgYmFja2dyb3VuZC1zaXplOiBjb3ZlcjtcclxuICAgIGJhY2tncm91bmQtYXR0YWNobWVudDogZml4ZWQ7XHJcbiAgICBvdmVyZmxvdzogaGlkZGVuO1xyXG4gICAgXHJcbiAgfVxyXG4gIFxyXG4gIC50aXR1bG97XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICBsZWZ0OiA1MCU7XHJcbiAgICB6LWluZGV4OiA5OTk7XHJcbiAgICBjb2xvcjogI2ZmZmZmZjtcclxuICAgIGZvbnQtZmFtaWx5OiAnRnJhbmtsaW4gR290aGljIE1lZGl1bScsICdBcmlhbCBOYXJyb3cnLCBBcmlhbCwgc2Fucy1zZXJpZjtcclxuICAgIHdpZHRoOiBtYXgtY29udGVudDtcclxuICAgIHRleHQtc2hhZG93OiA0cHggNHB4IDRweCAjMTIzO1xyXG4gIH1cclxuICBcclxuICAuYm90YW97XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAganVzdGlmeS1jb250ZW50OiBzcGFjZS1ldmVubHk7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcclxuICAgIGdhcDogMjBweDtcclxuICAgIG1hcmdpbi10b3A6IDE1NSU7XHJcbiAgXHJcbiAgfVxyXG4gIFxyXG4gICAgaDMge1xyXG4gICAgZm9udC1mYW1pbHk6c2Fucy1zZXJpZjtcclxuICAgIGZvbnQtc2l6ZTogMS43ZW07XHJcbiAgICB0b3A6IDAlO1xyXG4gICAgbGVmdDogODAlO1xyXG4gICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoLTUwJSwgLTUwJSk7XHJcbiAgICB9XHJcbiAgLlJlYzkxLCAuUmVjOTR7XHJcbiAgICBkaXNwbGF5OiBmbGV4O1xyXG4gICAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gICAgYmFja2dyb3VuZDogICNBMTM4NDA7XHJcbiAgICBib3JkZXItcmFkaXVzOiA0ZW07XHJcbiAgICB3aWR0aDogMTJlbTtcclxuICAgIGJveC1zaGFkb3c6IDNweCAzcHggM3B4IHJnYigxNDUsIDE0NywgMTUwKTtcclxuICB9XHJcbiAgXHJcbiAgICBcclxuICAgIC5SZWM5MSBoMXtcclxuICAgICAgZm9udC1zaXplOiAxLjVlbTtcclxuICAgICAgZm9udC13ZWlnaHQ6IDYwMDtcclxuICAgICAgY29sb3I6ICNmZmY7XHJcbiAgICB9XHJcbiAgICAuUmVjOTQgaDF7XHJcbiAgICAgIGZvbnQtc2l6ZTogMS41ZW07XHJcbiAgICAgIGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgICAgIGNvbG9yOiAjZmZmO1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICAvLyBUZXN0ZSBkbyBGbG9hdFxyXG4gIFxyXG4gICAgLmdwc3tcclxuICAgICAgZGlzcGxheTogZmxleDtcclxuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgICBsZWZ0OiAzNSU7XHJcbiAgICAgIGJvdHRvbTogNjAlO1xyXG4gICAgICB3aWR0aDogMzB2dztcclxuICBcclxuICAgICAgXHJcbiAgICAgIGFuaW1hdGlvbi1uYW1lOiBmbG9hdGluZztcclxuICAgICAgYW5pbWF0aW9uLWR1cmF0aW9uOiAzcztcclxuICAgICAgYW5pbWF0aW9uLWl0ZXJhdGlvbi1jb3VudDogaW5maW5pdGU7XHJcbiAgICAgIGFuaW1hdGlvbi10aW1pbmctZnVuY3Rpb246IGVhc2UtaW4tb3V0O1xyXG4gICAgICBcclxuICAgIH1cclxuICAgIEBrZXlmcmFtZXMgZmxvYXRpbmd7XHJcbiAgICAgIDAle1xyXG4gICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIDBweCk7XHJcbiAgICAgIH1cclxuICAgICAgNTAle1xyXG4gICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKDAsIDE1cHgpO1xyXG4gICAgICB9XHJcbiAgICAgIDEwMCV7XHJcbiAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGUoMCwgLTFweCk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuICAgIFxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLU4gVSBWIEUgTS0tLS0tLS0tLS0tLS0tLS0tLS0tLVxyXG4gIFxyXG4gICAgLmNlbnRlciB7XHJcbiAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgICAgdG9wOjg5JTtcclxuICAgICAgbGVmdDo1MCU7XHJcbiAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRlKC01MCUsLTUwJSk7XHJcbiAgICAgIHotaW5kZXg6IC0xO1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICAvLyAjY2xvdWQge1xyXG4gICAgLy8gICBiYWNrZ3JvdW5kOiByZ2IoMjU1LCAyNTUsIDI1NSk7XHJcbiAgICAvLyAgIHdpZHRoOiAzMDBweDsgXHJcbiAgICAvLyAgIGhlaWdodDogMTAwcHg7XHJcbiAgICAvLyAgIGJvcmRlci1yYWRpdXM6IDE1MHB4OyBcclxuICAgIC8vICAgYm94LXNoYWRvdzogMTBweCAxMHB4IHJnYmEoMCwwLDAsMC4yKTtcclxuICAgIC8vICAgYW5pbWF0aW9uOiBtb3ZlIDEwcyBpbmZpbml0ZTtcclxuICAgICAgXHJcbiAgICAvLyAgIG1hcmdpbi10b3A6IDMuNmVtO1xyXG4gICAgLy8gICBtYXJnaW4tbGVmdDogMi40ZW07XHJcbiAgICAvLyB9XHJcbiAgICBcclxuICAgIC8vICNjbG91ZDphZnRlciB7XHJcbiAgICAvLyAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgLy8gICBiYWNrZ3JvdW5kOiByZ2IoMjU1LCAyNTUsIDI1NSk7XHJcbiAgICAvLyAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgIC8vICAgd2lkdGg6IDEwMHB4O1xyXG4gICAgLy8gICBoZWlnaHQ6IDEwMHB4O1xyXG4gICAgLy8gICBib3JkZXItcmFkaXVzOiA1MCU7XHJcbiAgICAvLyAgIHRvcDogLTUwcHg7XHJcbiAgICAvLyAgIGxlZnQ6IDUwcHg7XHJcbiAgICAvLyB9XHJcbiAgICBcclxuICAgIC8vICNjbG91ZDpiZWZvcmUge1xyXG4gICAgLy8gICBjb250ZW50OiAnJztcclxuICAgIC8vICAgYmFja2dyb3VuZDogcmdiKDI1NSwgMjU1LCAyNTUpO1xyXG4gICAgLy8gICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICAvLyAgIHdpZHRoOiAxNzBweDtcclxuICAgIC8vICAgaGVpZ2h0OiAxNTBweDtcclxuICAgIC8vICAgYm9yZGVyLXJhZGl1czogNTAlO1xyXG4gICAgLy8gICB0b3A6IC05MHB4O1xyXG4gICAgLy8gICByaWdodDogNDBweDtcclxuICAgIC8vIH1cclxuICAgIFxyXG4gIFxyXG4gIFxyXG4gICAgI2Nsb3VkMiB7XHJcbiAgICAgIGJhY2tncm91bmQ6IHJnYigyNTUsIDI1NSwgMjU1KTtcclxuICAgICAgd2lkdGg6IDMwMHB4OyBcclxuICAgICAgaGVpZ2h0OiAxMDBweDtcclxuICAgICAgYm9yZGVyLXJhZGl1czogMTUwcHg7IFxyXG4gICAgICBib3gtc2hhZG93OiAxMHB4IDEwcHggMTBweCByZ2JhKDAsMCwwLDAuMik7XHJcbiAgICAgIGFuaW1hdGlvbjogbW92ZSAxMHMgaW5maW5pdGU7XHJcbiAgICAgIG1hcmdpbi1sZWZ0OiA1ZW07XHJcbiAgICAgIG1hcmdpbi1ib3R0b206IDNlbTtcclxuICAgICAgXHJcbiAgICB9XHJcbiAgICBcclxuICAgICNjbG91ZDI6YWZ0ZXIge1xyXG4gICAgICBjb250ZW50OiAnJztcclxuICAgICAgYmFja2dyb3VuZDogcmdiKDI1NSwgMjU1LCAyNTUpO1xyXG4gICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgICAgIHdpZHRoOiAxMDBweDtcclxuICAgICAgaGVpZ2h0OiAxMDBweDtcclxuICAgICAgYm9yZGVyLXJhZGl1czogNTAlO1xyXG4gICAgICBib3R0b206IDNlbTtcclxuICAgICAgbGVmdDogNjAlO1xyXG4gICAgIFxyXG4gICAgfVxyXG4gICAgXHJcbiAgICAjY2xvdWQyOmJlZm9yZSB7XHJcbiAgICAgIGNvbnRlbnQ6ICcnO1xyXG4gICAgICBiYWNrZ3JvdW5kOiByZ2IoMjU1LCAyNTUsIDI1NSk7XHJcbiAgICAgIHBvc2l0aW9uOiBhYnNvbHV0ZTtcclxuICAgICAgd2lkdGg6IDE3MHB4O1xyXG4gICAgICBoZWlnaHQ6IDE1MHB4O1xyXG4gICAgICBib3JkZXItcmFkaXVzOiA1MCU7XHJcbiAgICAgIGJvdHRvbTogMWVtO1xyXG4gICAgICBsZWZ0OiAxNSU7XHJcbiAgICAgIGJvdHRvbTogNDUlO1xyXG4gICAgICBcclxuICAgIH1cclxuICAgICNjbG91ZDMge1xyXG4gICAgICBcclxuICAgICAgYmFja2dyb3VuZDogcmdiKDI1NSwgMjU1LCAyNTUpO1xyXG4gICAgICB3aWR0aDogMzAwcHg7IFxyXG4gICAgICBoZWlnaHQ6IDEwMHB4O1xyXG4gICAgICBib3JkZXItcmFkaXVzOiAxNTBweDsgXHJcbiAgICAgIGJveC1zaGFkb3c6IDEwcHggMTBweCByZ2JhKDAsMCwwLDAuMik7XHJcbiAgICAgIGFuaW1hdGlvbjogbW92ZSA2cyBpbmZpbml0ZTtcclxuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgICBib3R0b206IDIlO1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICAjY2xvdWQzOmFmdGVyIHtcclxuICAgICBcclxuICAgICAgY29udGVudDogJyc7XHJcbiAgICAgIGJhY2tncm91bmQ6IHJnYigyNTUsIDI1NSwgMjU1KTtcclxuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgICB3aWR0aDogMTAwcHg7XHJcbiAgICAgIGhlaWdodDogMTAwcHg7XHJcbiAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICAgICAgdG9wOiAtNDBweDtcclxuICAgICAgbGVmdDogMTdweDtcclxuICAgIH1cclxuICAgIFxyXG4gICAgI2Nsb3VkMzpiZWZvcmUge1xyXG4gICAgIFxyXG4gICAgICBcclxuICAgICAgY29udGVudDogJyc7XHJcbiAgICAgIGJhY2tncm91bmQ6IHJnYigyNTUsIDI1NSwgMjU1KTtcclxuICAgICAgcG9zaXRpb246IGFic29sdXRlO1xyXG4gICAgICB3aWR0aDogMTcwcHg7XHJcbiAgICAgIGhlaWdodDogMTUwcHg7XHJcbiAgICAgIGJvcmRlci1yYWRpdXM6IDUwJTtcclxuICAgICAgdG9wOiAtOTBweDtcclxuICAgICAgcmlnaHQ6IDQwcHg7XHJcbiAgICB9XHJcbiAgICBAa2V5ZnJhbWVzIG1vdmV7XHJcbiAgICAgIDAle1xyXG4gICAgICAgIHRyYW5zZm9ybTogdHJhbnNsYXRleCgwKTtcclxuICAgICAgfVxyXG4gICAgICA1MCV7XHJcbiAgICAgICAgdHJhbnNmb3JtOiB0cmFuc2xhdGV4KC0zMHB4KTtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gICAiXX0= */";

/***/ }),

/***/ 88:
/*!********************************************************************!*\
  !*** ./src/app/pages/tela-inicio/tela-inicio.page.html?ngResource ***!
  \********************************************************************/
/***/ ((module) => {

module.exports = "\n<ion-content [style.visibility]=\"content_visibility\">\n  <body>\n  <!-- <div>\n    <ion-button routerLink=\"/select-entry\" (click)=\"download()\">Mapas Salvos</ion-button>  \n    <ion-button id=\"FileLocal\" (click)=\"takePicture()\">Camera</ion-button>\n  </div> -->\n  <div id=\"icone\" style=\"text-align: center;\">\n\n    <img class=\"gps\" src=\"assets/map-shopping/telainiciall/iconeMap.png\" alt=\"icone Map\"\n    >\n\n  </div>\n\n    <h3 class=\"titulo\" style=\" margin-top: 100%;\">Bem-Vindo</h3>\n\n  <div class=\"botao\">\n    <div class=\"Rec91\" (click)=\"startScan()\">\n       <h1>Ler QR Code</h1>\n    </div>\n\n    <div class=\"Rec94\" routerLink=\"/mapas-salvos\" mode=\"ios\">\n      <h1>Ir ao Mapa</h1> \n    </div>\n  </div>\n  \n  <!-- =========== DESIGN NUVENS ================= -->\n <div class=\"center\">\n   <div id=\"cloud\"></div>\n   <div id=\"cloud2\"></div>\n   <div id=\"cloud3\"></div>\n </div>\n\n  </body>\n \n</ion-content>\n";

/***/ })

}]);
//# sourceMappingURL=src_app_pages_tela-inicio_tela-inicio_module_ts.js.map