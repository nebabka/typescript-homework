interface Standard {
    name: string,
    data: number,
    country: string,
    slogan: string,
    genre: string,
    time: number,
}

class Movie implements Standard {
    name: string;
    data: number;
    country: string;
    slogan: string;
    genre: string;
    time: number;

    constructor (name: string, data: number, country: string, slogan: string, genre: string, time: number) {
        this.name = name;
        this.data = data;
        this.country = country;
        this.slogan = slogan;
        this.genre = genre;
        this.time = time;
    }
}