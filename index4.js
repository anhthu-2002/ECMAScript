// Bối cảnh: Sau các bài test kỹ năng, mỗi học viên sẽ có một bảng điểm cho từng phần (Git,
// HTML/CSS, JS). Yêu cầu: Cho mảng kết quả sau:
 const examResults = [
 { skill: "Git/GitHub", score: 8.0 },
 { skill: "HTML/CSS", score: 9.0 },
 { skill: "JavaScript", score: 7.5 },
 { skill: "ReactJS", score: 8.5 },
 { skill: "NodeJS", score: 7.0 },
 { skill: "Docker", score: 6.5 },
 { skill: "Python", score: 8.0 },
 { skill: "Machine Learning", score: 7.5 },
];

// 10.Chỉ sử dụng phương thức reduce(), hãy viết đoạn code tính điểm trung bình của cả 
// 3 kỹ năng trên.


const scores = [8.0, 9.0, 7.5, 8.5, 7.0, 6.5, 8.0, 7.5];

const averageScores = scores.reduce((sum, skill) => {
    return sum + skill;
}, 0) / scores.length;

  console.log(averageScores);


// 11. Trả về kết quả đã được làm tròn đến 1 chữ số thập phân.

console.log(averageScores.toFixed(1));


















