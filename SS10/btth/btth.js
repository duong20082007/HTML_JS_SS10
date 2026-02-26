let squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5,  position: "MF" },
    { id: 3, name: "Le Van C",   goals: 0,  position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0,  position: "GK" }
];

const displaySquad = (list) => {
    console.log("--- DANH SÁCH ĐỘI BÓNG ---");
    list.forEach(player => {
        console.log(`Mã [${player.id}] - ${player.name} (${player.position}): ${player.goals} bàn`);
    });
};

const addPlayer = (list) => {
    const name = prompt("Nhập tên cầu thủ:");
    const goals = +prompt("Nhập số bàn thắng:");
    const position = prompt("Nhập vị trí (FW/MF/DF/GK):").toUpperCase();
    
    let newId;
    if (squad.length === 0) {
        newId = 1; 
    } else {
        let lastPlayer = squad[squad.length - 1]; 
        newId = lastPlayer.id + 1; 
    }
    const newPlayer = {
        id: newId,
        name,
        goals,
        position
    };
    list.push(newPlayer);
};

const findById = (list) => {
    const id = +prompt("Nhập ID cầu thủ cần tìm:");
    const found = list.find(p => 
        p.id === id
    ); 
    
    if (found) {
        console.log("Thông tin cầu thủ:", found);
    } else {
        console.log("Không tìm thấy cầu thủ có ID này.");
    }
};

const updateGoals = (list) => {
    const id = +prompt("Nhập ID cầu thủ vừa ghi bàn:");
    const player = list.find(p => 
        p.id === id
    );
    
    if (player) {
        player.goals += 1; 
        console.log(`Đã cập nhật! ${player.name} hiện có ${player.goals} bàn.`);
    } else {
        console.log("Không tìm thấy ID.");
    }
};

const deletePlayer = (list) => {
    const id = +prompt("Nhập ID cầu thủ cần xóa:");
    const index = list.findIndex(p =>
        p.id === id
    ); 
    
    if (index !== -1) {
        const deleted = list.splice(index, 1); 
        console.log(`Đã xóa cầu thủ: ${deleted[0].name}`);
    } else {
        console.log("ID không tồn tại.");
    }
};

let choice; 
while (choice !== 0) {
    choice = +prompt(`
        --- FOOTBALL MANAGER PRO ---
        1. Danh sách đội bóng (Read)
        2. Thêm cầu thủ mới (Create)
        3. Tìm cầu thủ theo ID (Read/Find)
        4. Cập nhật thành tích (Update)
        5. Chuyển nhượng cầu thủ (Delete)
        0. Thoát chương trình
    `);

    switch (choice) {
        case 1:
            displaySquad(squad);
            break;
        case 2:
            addPlayer(squad); 
            break;
        case 3:
            findById(squad);
            break;
        case 4:
            updateGoals(squad);
            break;
        case 5:
            deletePlayer(squad);
            break;
        case 0:
            alert("Tạm biệt");
            break;
        default:
            alert("Lựa chọn không hợp lệ");
            break;
    }
}