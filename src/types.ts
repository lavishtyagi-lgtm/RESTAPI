export interface Projects {
    Id:number
    Name:string
    Drawings:Drawings[]
    Layers:Layers[]
}

export interface Layers {
    Id:number
    Name:string
}
export interface  Drawings{
    Id:number
    Name:string
    Type:string
}

