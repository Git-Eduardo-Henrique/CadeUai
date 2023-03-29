import { Injectable } from '@angular/core';
// import { maps } from '../modal/maps.model';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// import { Firestore, collectionData, collection} from '@angular/fire/firestore';
import { getStorage, ref, getDownloadURL} from "firebase/storage";

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

    public arraymapas = [
      {nomeloja: "1 a 99", rotaloja: "1,99"},
      {nomeloja: "Agencia de Modelos", rotaloja: "agencia_de_modelos"},
      {nomeloja: "Agua de Cheiro", rotaloja: "agua_de_cheiro"},
      {nomeloja: "Americanas", rotaloja: "americanas"},
      {nomeloja: "Bloco do Urso",rotaloja: "bloco_do_urso"},
      {nomeloja: "Burger King",rotaloja: "burguer_king"},
      {nomeloja: "Casarao",rotaloja: "casarao"},
      {nomeloja: "Centauro",rotaloja: "centauro"},
      {nomeloja: "Chiquinho",rotaloja: "chiquinho"},
      {nomeloja: "Cineart",rotaloja: "cineart"},
      {nomeloja: "Click sss",rotaloja: "click_sss"},
      {nomeloja: "CVC",rotaloja: "cvc"},
      {nomeloja: "Day Cambio",rotaloja: "day_cambio"},
      {nomeloja: "DetranMG",rotaloja: "detranmg"},
      {nomeloja: "Fair Play",rotaloja: "fair_play"},
      {nomeloja: "Foco",rotaloja: "foco"},
      {nomeloja: "Griletto",rotaloja: "grilleto"},
      {nomeloja: "Havana",rotaloja: "havana"},
      {nomeloja: "Katuxa",rotaloja: "katuxa"},
      {nomeloja: "Kobe",rotaloja: "kobe"},
      {nomeloja: "Lamello",rotaloja: "lamello"},
      {nomeloja: "Le Postiche",rotaloja: "le_postiche"},
      {nomeloja: "Livruz",rotaloja: "livruz"},
      {nomeloja: "Magia dos Pes",rotaloja: "magia_dos_pes"},
      {nomeloja: "Magic Bowling",rotaloja: "magic_bowling"},
      {nomeloja: "Maria Bonita",rotaloja: "maria_bonita"},
      {nomeloja: "Marisa",rotaloja: "marisa"},
      {nomeloja: "MC Donalds",rotaloja: "mc_donalds"},
      {nomeloja: "Montana Express",rotaloja: "montana_express"},
      {nomeloja: "Morana",rotaloja: "morana"},
      {nomeloja: "MR.Fit",rotaloja: "mr_fit"},
      {nomeloja: "Mundo das Fritas",rotaloja: "mundo_das_fritas"},
      {nomeloja: "Nuts Burguer",rotaloja: "nuts_burguer"},
      {nomeloja: "Oboticario",rotaloja: "oboticario"},
      {nomeloja: "Paraiso Makeup",rotaloja: "paraiso_makeup"},
      {nomeloja: "Parmeggio",rotaloja: "parmeggio"},
      {nomeloja: "Polo Wear",rotaloja: "polo_wear"},
      {nomeloja: "Prato Fino",rotaloja: "prato_fino"},
      {nomeloja: "Renner",rotaloja: "renner"},
      {nomeloja: "Ri Happy",rotaloja: "ri_happy"},
      {nomeloja: "Riachuelo",rotaloja: "riachuelo"},
      {nomeloja: "Rui Despachante",rotaloja: "rui_despachante"},
      {nomeloja: "Sao Paulo",rotaloja: "sao_paulo"},
      {nomeloja: "Subway",rotaloja: "subway"},
      {nomeloja: "Supermercado BH",rotaloja: "bh"},
      {nomeloja: "The Point",rotaloja: "the_point"},
      {nomeloja: "Track & Field",rotaloja: "track_field"},
      {nomeloja: "Travesseiro de Coluna",rotaloja: "travesseiro_de_coluna"},
      {nomeloja: "Uai Fai",rotaloja: "uai_fai"},
      {nomeloja: "World Tennis",rotaloja: "world_tennis"},
      {nomeloja: "Zinzane",rotaloja: "zinzane"},
    ]


    constructor() {}
  


    getmapsimages() {
      const storage = getStorage();
      getDownloadURL(ref(storage, 'mapa_shopping/Ponto_de_inicio(P4).png')).then((url) => {
          
          const xhr = new XMLHttpRequest()
          xhr.responseType = 'blob'
          xhr.onload = (event) => { const blob = xhr.response }
          xhr.open('GET', url)
          xhr.send()
        })
        .catch((error) => {
          switch (error.code) {
            case 'storage/object-not-found':
              
              break;
            case 'storage/unauthorized':
              console.log('User doesnt have permission to access the object')
              break;
            case 'storage/canceled':
              console.log('User canceled the upload')
              break;
            case 'storage/unknown':
              console.log('Unknown error occurred, inspect the server response')
              break;
          }
        })
      }
}
