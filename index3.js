 const projects = [
   { id: 1, name: "smart home", status: "completed" },
   { id: 2, name: "auto watering", status: "in-progress" },
   { id: 3, name: "weather station", status: "planned" },
   { id: 4, name: "leetcode clone platform", status: "in-progress" },
   { id: 5, name: "excode landing page", status: "completed" },
   { id: 6, name: "custom mechanical keyboard", status: "planned" },
   { id: 7, name: "ai face recognition", status: "in-progress" },
   { id: 8, name: "smart traffic light", status: "completed" },
];

// 1. Sử dụng map() để tạo mảng mới, trong đó tên của tất cả các dự án đều được viết 
// hoa toàn bộ (ví dụ: "SMART HOME").

const newProjectsName = projects.map((project) => {
    if (project.name) {
        project.name = `${project.name.toUpperCase()}`;
    }
        return project;
});

  console.log(newProjectsName);

// 2. Sử dụng filter() để lấy ra một mảng chỉ chứa các dự án đang thực hiện 
// (status là "in-progress"). 

const onGoingProjects = projects.filter((project) => {
    return project.status === "in-progress";
});

  console.log(onGoingProjects);