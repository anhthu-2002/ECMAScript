// Bối cảnh: Mỗi cuối tuần, hệ thống sẽ tổng hợp số giờ code/nghiên cứu của một thành viên trong
// suốt 7 ngày. Yêu cầu: Cho một mảng lưu số giờ làm việc: const workHours = [2, 4, 0, 5, 3, 6, 2];
// 1. Viết một hàm tính tổng số giờ làm việc trong tuần bằng cách sử dụng vòng lặp for hoặc
// for...of.
// 2. Mở rộng hàm: Nếu ngày nào làm việc từ 5 giờ trở lên, in ra thông báo: "Ngày thứ [i + 1] làm
// việc rất năng suất!".

const workHours = [2, 4, 0, 5, 3, 6, 2];

const totalWorkHours = (hours) => {
  let sum = 0;

  for (let i = 0; i < hours.length; i++) {
    sum += hours[i];

    if (hours[i] >= 5) {
      console.log(`Ngày thứ ${i + 1} làm việc rất năng suất!`);
    }
  }

  return sum;
};

console.log(totalWorkHours(workHours));