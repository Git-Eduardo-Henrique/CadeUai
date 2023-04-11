import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

  public arraymapas = [
    {nomeloja: "entrada atual", rotaloja: "entrada", img: "../../assets/app-essentials/entry.png"},
    {nomeloja: "1a99", rotaloja: "1,99", img: "../../assets/map-shopping/lojas-miniaturas/1a99.jpeg"},
    {nomeloja: "Agencia de Modelos", rotaloja: "agencia_de_modelos", img: "../../assets/map-shopping/lojas-miniaturas/agencia-de-modelos.jpeg"},
    {nomeloja: "Agua de Cheiro", rotaloja: "agua_de_cheiro", img: "../../assets/map-shopping/lojas-miniaturas/agua-de-cheiro.jpg"},
    {nomeloja: "Banheiro mais proximo", rotaloja: "banheiro_proximo", img: "../../assets/map-shopping/lojas-miniaturas/banheiro.jpg"},
    {nomeloja: "Burger King",rotaloja: "burger_king", img: "../../assets/map-shopping/lojas-miniaturas/burger-king.jpg"},
    {nomeloja: "Casarao",rotaloja: "casarao", img: "../../assets/map-shopping/lojas-miniaturas/casarao.jpeg"},
    {nomeloja: "Centauro",rotaloja: "centauro", img: "../../assets/map-shopping/lojas-miniaturas/centauro.jpeg"},
    {nomeloja: "Chiquinho",rotaloja: "chiquinho", img: "../../assets/map-shopping/lojas-miniaturas/chiquinho.jpg"},
    {nomeloja: "Cineart",rotaloja: "cineart", img: "../../assets/map-shopping/lojas-miniaturas/cineart.jpg"},
    {nomeloja: "Click sss",rotaloja: "click_sss", img: "../../assets/map-shopping/lojas-miniaturas/click-sss.jpeg"},
    {nomeloja: "CVC",rotaloja: "cvc", img: "../../assets/map-shopping/lojas-miniaturas/cvc.jpeg"},
    {nomeloja: "Day Cambio",rotaloja: "day_cambio", img: "../../assets/map-shopping/lojas-miniaturas/daycambio.png"},
    {nomeloja: "DetranMG",rotaloja: "detranmg", img: "../../assets/map-shopping/lojas-miniaturas/detranmg.jpeg"},
    {nomeloja: "Fair Play",rotaloja: "fair_play", img: "../../assets/map-shopping/lojas-miniaturas/fair-play.jpeg"},
    {nomeloja: "Foco",rotaloja: "foco", img: "../../assets/map-shopping/lojas-miniaturas/foco.jpeg"},
    {nomeloja: "Griletto",rotaloja: "griletto", img: "../../assets/map-shopping/lojas-miniaturas/griletto.jpeg"},
    {nomeloja: "Havanna",rotaloja: "havana", img: "../../assets/map-shopping/lojas-miniaturas/havanna.jpeg"},
    {nomeloja: "Katuxa",rotaloja: "katuxa", img: "../../assets/map-shopping/lojas-miniaturas/katuxa.jpeg"},
    {nomeloja: "Kobe",rotaloja: "kobe", img: "../../assets/map-shopping/lojas-miniaturas/kobe.jpeg"},
    {nomeloja: "Lamello",rotaloja: "lamello", img: "../../assets/map-shopping/lojas-miniaturas/lamello.jpeg"},
    {nomeloja: "Le Postiche",rotaloja: "le_postiche", img: "../../assets/map-shopping/lojas-miniaturas/le-postiche.jpeg"},
    {nomeloja: "Livruz",rotaloja: "livruz", img: "../../assets/map-shopping/lojas-miniaturas/livruz.jpeg"},
    {nomeloja: "Lojas Americanas", rotaloja: "americanas", img: "../../assets/map-shopping/lojas-miniaturas/americanas.jpg"},
    {nomeloja: "Magia dos Pes",rotaloja: "magia_dos_pes", img: "../../assets/map-shopping/lojas-miniaturas/magia-dos-pes.jpeg"},
    {nomeloja: "Magic Bowling",rotaloja: "magic_bowling", img: "../../assets/map-shopping/lojas-miniaturas/magic-bowling.jpg"},
    {nomeloja: "Maria Bonita",rotaloja: "maria_bonita", img: "../../assets/map-shopping/lojas-miniaturas/maria-bonita.jpeg"},
    {nomeloja: "MC Donalds",rotaloja: "mc_donalds", img: "../../assets/map-shopping/lojas-miniaturas/mc-donalds.jpg"},
    {nomeloja: "Montana Express",rotaloja: "montana_express", img: "../../assets/map-shopping/lojas-miniaturas/montana.jpeg"},
    {nomeloja: "Morana",rotaloja: "morana", img: "../../assets/map-shopping/lojas-miniaturas/morana.jpeg"},
    {nomeloja: "MR.Fit",rotaloja: "mr_fit", img: "../../assets/map-shopping/lojas-miniaturas/mr-fit.jpeg"},
    {nomeloja: "Mundo das Fritas",rotaloja: "mundo_das_fritas", img: "../../assets/map-shopping/lojas-miniaturas/mundo_das_fritas.jpg"},
    {nomeloja: "Nuts Burguer",rotaloja: "nuts_burger", img: "../../assets/map-shopping/lojas-miniaturas/nuts-burger.jpeg"},
    {nomeloja: "Oboticario",rotaloja: "oboticario", img: "../../assets/map-shopping/lojas-miniaturas/oboticario.jpg"},
    {nomeloja: "Paraiso Makeup",rotaloja: "paraiso_markup", img: "../../assets/map-shopping/lojas-miniaturas/paraiso-markup.jpeg"},
    {nomeloja: "Parmeggio",rotaloja: "parmeggio", img: "../../assets/map-shopping/lojas-miniaturas/parmeggio.jpeg"},
    {nomeloja: "Polo Wear",rotaloja: "polo_wear", img: "../../assets/map-shopping/lojas-miniaturas/polo-wear.jpeg"},
    {nomeloja: "Prato Fino",rotaloja: "prato_fino", img: "../../assets/map-shopping/lojas-miniaturas/prato-fino.jpeg"},
    {nomeloja: "Renner",rotaloja: "renner", img: "../../assets/map-shopping/lojas-miniaturas/renner.jpeg"},
    {nomeloja: "Ri Happy",rotaloja: "ri_happy", img: "../../assets/map-shopping/lojas-miniaturas/rihappy.jpeg"},
    {nomeloja: "Riachuelo",rotaloja: "riachuelo", img: "../../assets/map-shopping/lojas-miniaturas/riachuelo.jpeg"},
    {nomeloja: "Rui Despachante",rotaloja: "rui_despachante", img: "../../assets/map-shopping/lojas-miniaturas/rui-despachante.jpeg"},
    {nomeloja: "Sao Paulo",rotaloja: "sao_paulo", img: "../../assets/map-shopping/lojas-miniaturas/sao-paulo.jpeg"},
    {nomeloja: "Subway",rotaloja: "subway", img: "../../assets/map-shopping/lojas-miniaturas/subway.jpeg"},
    {nomeloja: "Supermercado BH",rotaloja: "supermercado_bh", img: "../../assets/map-shopping/lojas-miniaturas/supermercado-bh.jpg"},
    {nomeloja: "The Point",rotaloja: "the_point", img: "../../assets/map-shopping/lojas-miniaturas/the-point.jpeg"},
    {nomeloja: "Track & Field",rotaloja: "track_field", img: "../../assets/map-shopping/lojas-miniaturas/track-field.jpeg"},
    {nomeloja: "Travesseiro da Coluna",rotaloja: "travesseiro_de_coluna", img: "../../assets/map-shopping/lojas-miniaturas/travesseiro-da-coluna.jpeg"},
    {nomeloja: "Uai Fai",rotaloja: "uai_fai", img: "../../assets/map-shopping/lojas-miniaturas/uai-fai.jpg"},
    {nomeloja: "World Tennis",rotaloja: "world_tennis", img: "../../assets/map-shopping/lojas-miniaturas/world-tennis.png"},
    {nomeloja: "Zinzane",rotaloja: "zinzane", img: "../../assets/map-shopping/lojas-miniaturas/zinzane.jpeg"},
  ]

  constructor() { }

}
