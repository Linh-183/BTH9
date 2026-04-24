// Cố tình làm event loop bị block bằng vòng lặp đồng bộ
exports.heavySync = (req, res) => {
    console.log("Start Sync Task");
    const end = Date.now() + 5000; // Block CPU trong 5 giây
    while (Date.now() < end) {}
    console.log("End Sync Task");
    res.json({ message: "Heavy Sync Task Completed" });
};

// Sử dụng setTimeout để xử lý bất đồng bộ, không block event loop
exports.heavyAsync = (req, res) => {
    console.log("Start Async Task");
    setTimeout(() => {
        console.log("End Async Task");
        res.json({ message: "Heavy Async Task Completed" });
    }, 5000); // Đợi 5 giây
};