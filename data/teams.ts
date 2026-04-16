// Add to each team object the following fields:
// stadium: string (name of the stadium)
// titles: number (national titles won)
// founded: number (year the team was founded)
// coach: string (current coach name)
// winRate: number (between 0 and 1, example: 0.75)
// league: string (league name)
import { ImageSourcePropType } from "react-native";
export interface Teams {
  id: string;
  name: string;
  city: string;
  logo: ImageSourcePropType;
    stadium: string;
    titles: number;
    founded: number;
    coach: string;
    winRate: number;
    league: string;
}

export const teams: Teams[]=[{
    id:"1",
    name:"Barcelona",
    city:"Guayaquil",
        logo:require("../assets/images/BSC.jpeg"),
        stadium: "Estadio Monumental Banco Pichincha",
        titles: 16,
        founded: 1925,
        coach: "Segundo Castillo",
        winRate: 0.71,
        league: "LigaPro Serie A"

},
{
    id:"2",
    name:"Liga",
    city:"Quito",
        logo:require("../assets/images/Liga.jpeg"),
        stadium: "Estadio Rodrigo Paz Delgado",
        titles: 12,
        founded: 1930,
        coach: "Pablo Sanchez",
        winRate: 0.68,
        league: "LigaPro Serie A"},
    {
        id:"3",
                name:"Emelec",
        city:"Guayaquil",
                logo:require("../assets/images/EML.jpeg"),
                stadium: "Estadio George Capwell",
                titles: 14,
                founded: 1929,
                coach: "Jorge Celine",
                winRate: 0.66,
                league: "LigaPro Serie A"
    },
]