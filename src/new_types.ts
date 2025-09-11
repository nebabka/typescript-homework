interface Standard {
    readonly name: string,
    readonly data: number,
    readonly country: string,
    readonly slogan: string,
    readonly genre: string,
    readonly time: number,
}

class Movie implements Standard {
    constructor (
        public name : string,
        public data : number,
        public country : string,
        public slogan : string,
        public genre : string,
        public time : number
    ) {}
}