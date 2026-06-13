const employees = [
    {
        "id": 1,
        "firstName": "Aman",
        "email": "amanrajput17925@gmail.com",
        "password": "123",
        "taskCounts": {
            "active": 1,
            "newTask": 1,
            "completed": 1,
            "failed": 1
        },
        "tasks": [
            {
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Redesign landing page",
                "taskDescription": "Update the landing page layout to align with the new brand identity and improve conversion rates.",
                "taskDate": "2024-10-18",
                "category": "Design"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "API integration",
                "taskDescription": "Integrate the third-party payment gateway API and write unit tests to cover all edge cases.",
                "taskDate": "2024-10-16",
                "category": "Development"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Weekly status report",
                "taskDescription": "Compile and share the weekly progress report with all stakeholders before Friday EOD.",
                "taskDate": "2024-10-11",
                "category": "Reporting"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskTitle": "Performance audit",
                "taskDescription": "Run a full performance audit on the production environment and document the bottlenecks found.",
                "taskDate": "2024-10-08",
                "category": "DevOps"
            }
        ]
    },
    {
        "id": 2,
        "firstName": "Arjun",
        "email": "e@e.com",
        "password": "123",
        "taskCounts": {
            "active": 1,
            "newTask": 1,
            "completed": 1,
            "failed": 1
        },
        "tasks": [
            {
                "active": false,
                "newTask": true,
                "completed": false,
                "failed": false,
                "taskTitle": "Update homepage design",
                "taskDescription": "Revamp the homepage to match the new brand guidelines and improve user engagement.",
                "taskDate": "2024-10-15",
                "category": "Design"
            },
            {
                "active": true,
                "newTask": false,
                "completed": false,
                "failed": false,
                "taskTitle": "Fix critical bugs",
                "taskDescription": "Resolve all P0 bugs reported in the issue tracker before the next release.",
                "taskDate": "2024-10-14",
                "category": "Development"
            },
            {
                "active": false,
                "newTask": false,
                "completed": true,
                "failed": false,
                "taskTitle": "Client meeting notes",
                "taskDescription": "Document and share notes from the Q3 strategy meeting with all stakeholders.",
                "taskDate": "2024-10-10",
                "category": "Meeting"
            },
            {
                "active": false,
                "newTask": false,
                "completed": false,
                "failed": true,
                "taskTitle": "Deploy staging build",
                "taskDescription": "Deploy the latest build to the staging environment for QA team review.",
                "taskDate": "2024-10-08",
                "category": "DevOps"
            }
        ]
    }
]

const admin = [{
    "id": 1,
    "email": "abhayrajput112005@gmail.com",
    "password": "123"
}]


export const setlocalStorage = () => {
    localStorage.setItem("employees", JSON.stringify(employees))
    localStorage.setItem("admin", JSON.stringify(admin))
}


export const getlocalStorage = () => {
    const employees = JSON.parse(localStorage.getItem("employees"))
    const admin = JSON.parse(localStorage.getItem("admin"))
    return { employees, admin }
}
