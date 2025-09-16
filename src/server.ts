import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({logger: true});

server.register(cors, {
    origin: "*"
});

const teams = [
    {id: 1, name: "Mercedes"},
    {id: 2, name: "Scuderia Ferrari"},
    {id: 3, name: "Red Bull Racing"},
    {id: 4, name: "McLaren"},
    {id: 5, name: "Aston Martin"},
    {id: 6, name: "Alpine"},
    {id: 7, name: "Williams"},
    {id: 8, name: "Racing Bulls"},
    {id: 9, name: "Sauber"},
    {id: 10, name: "Haas"}
];
const drivers = [
    // Mercedes
    {id: 1, name: "George Russell", team: "Mercedes"},
    {id: 2, name: "Andrea Kimi Antonelli", team: "Mercedes"},

    // Scuderia Ferrari
    {id: 3, name: "Charles Leclerc", team: "Scuderia Ferrari"},
    {id: 4, name: "Lewis Hamilton", team: "Scuderia Ferrari"},

    // Red Bull Racing
    {id: 5, name: "Max Verstappen", team: "Red Bull Racing"},
    {id: 6, name: "Sergio Pérez", team: "Red Bull Racing"},

    // McLaren
    {id: 7, name: "Lando Norris", team: "McLaren"},
    {id: 8, name: "Oscar Piastri", team: "McLaren"},

    // Aston Martin
    {id: 9, name: "Fernando Alonso", team: "Aston Martin"},
    {id: 10, name: "Lance Stroll", team: "Aston Martin"},

    // Alpine
    {id: 11, name: "Pierre Gasly", team: "Alpine"},
    {id: 12, name: "Jack Doohan", team: "Alpine"},

    // Williams
    {id: 13, name: "Alex Albon", team: "Williams"},
    {id: 14, name: "Carlos Sainz Jr.", team: "Williams"},

    // Racing Bulls
    {id: 15, name: "Yuki Tsunoda", team: "Racing Bulls"},
    {id: 16, name: "Liam Lawson", team: "Racing Bulls"},

    // Sauber (futura Audi)
    {id: 17, name: "Nico Hülkenberg", team: "Sauber"},
    {id: 18, name: "Gabriel Bortoleto", team: "Sauber"},

    // Haas
    {id: 19, name: "Oliver Bearman", team: "Haas"},
    {id: 20, name: "Esteban Ocon", team: "Haas"}
];

// Rotas
server.get("/teams", async (req, res) => {
    res.type("application/json").code(200);
    
    return teams;
});

server.get("/drivers", async (req, res) => {
    res.type("application/json").code(200);

    return drivers;
});

interface DriverParams {
    id: string;
};

// Rota com parâmetro
server.get<{Params: DriverParams}>("/drivers/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const driver = drivers.find(d => d.id === id);
    if (driver) {
        return driver;
    } else {
        return res.status(404).send({ error: "Corredor não encontrado!" });
    };
});


server.listen({port: 5555}, () => {
    console.log("\nServidor iniciado!");
    console.log("Acesse http://localhost:5555/teams para ver os times");
    console.log("Acesse http://localhost:5555/drivers para ver os pilotos");
});