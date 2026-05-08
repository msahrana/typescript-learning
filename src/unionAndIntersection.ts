// union -> |
type UserRole = "admin" | "user" |'guest';
const userDashboard = (role: UserRole)=>{
    if (role=== 'admin') {
        return 'adminDashboard'
    }else if(role==='user'){
        return 'userDashboard'
    }else{
        return 'geatsDashboard'
    }
}
userDashboard("guest");

// intersection -> &
type Manager = {
  designation: string;
  teamSize: number;
};

type Employee = {
  id: number;
  name: string;
  phoneNo: string;
};
type EmployeeManager = Employee & Manager;
const ChowdhuryShaheb: EmployeeManager = {
  id: 123,
  name: "Chowdhury Shaheb",
  phoneNo: "017",
  designation: "manager",
  teamSize: 20,
};
