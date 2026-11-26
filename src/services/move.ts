import { ImageSourcePropType } from "react-native"

export interface IMove{
    id:string
    titulo:string 
    capa:ImageSourcePropType
}


 export const destaqueMove:IMove[] =[
    {id:"1", titulo:"women hero", capa:require("@/assets/images/filme2.png")},
    {id:"2",titulo:"women hero", capa:require("@/assets/images/filme3.png")},
]

 export const AcaoMove:IMove[] =[
    {id:"3", titulo:"women hero", capa:require("@/assets/images/filme10.png")},
    {id:"4",titulo:"women hero", capa:require("@/assets/images/filme9.png")},
    {id:"5",titulo:"women hero", capa:require("@/assets/images/filme6.png")},
]
 export const Move:IMove[] =[
    {id:"6", titulo:"women hero", capa:require("@/assets/images/filme5.png")},
    {id:"7",titulo:"women hero", capa:require("@/assets/images/filme1.png")},
    {id:"8",titulo:"women hero", capa:require("@/assets/images/filme7.png")},
]

export const ListMove: IMove[] =[...destaqueMove, ...AcaoMove, ...Move]

