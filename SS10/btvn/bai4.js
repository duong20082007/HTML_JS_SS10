const players = [
    { name: "Messi", years: 18, salary: 100 },
    { name: "Ronaldo", years: 20, salary: 95 },
    { name: "Neymar", years: 12, salary: 90 },
    { name: "Mbappe", years: 7, salary: 85 },
    { name: "Haaland", years: 5, salary: 80 },
    { name: "Modric", years: 22, salary: 70 },
    { name: "Benzema", years: 19, salary: 75 },
];

const analyzeSalary = (minYears, teamPlayers) => {
    const filteredPlayers = teamPlayers.filter(player => player.years >= minYears);

    if (filteredPlayers.length === 0) {
        const totalSalary = 0;
        const highestPaid = null;
        const lowestPaid = null;
        return { totalSalary, highestPaid, lowestPaid };
    }
    const totalSalary = filteredPlayers.reduce((sum, player) => sum + player.salary, 0);

    const highestPaid = filteredPlayers.reduce((max, player) => 
        (player.salary > max.salary ? player : max), filteredPlayers[0]
        
    );

    const lowestPaid = filteredPlayers.reduce((min, player) => 
        (player.salary < min.salary ? player : min), filteredPlayers[0]
    );

    return {
        "Tổng lương đội bóng": totalSalary,
        "Cầu thủ lương cao nhất": highestPaid,
        "Cầu thủ lương thấp nhất": lowestPaid
    };
};

console.log(analyzeSalary(10, players)); 

console.log(analyzeSalary(30, players));