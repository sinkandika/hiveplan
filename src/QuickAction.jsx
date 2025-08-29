import { useState } from "react";
import AddIcon from "./assets/add-icon.svg";
import AddEmployee from "./AddEmployee";
import AddProject from "./AddProject";
import AddDepartment from "./AddDepartment";
import AddPosition from "./AddPosition";


function QuickAction () {

  const [showAddEmployee, setShowAddEmployee] = useState(false);
  const [showAddProject, setShowAddProject] = useState(false);
  const [showAddDepartment, setShowAddDepartment] = useState(false);
  const [showAddPosition, setShowAddPosition] = useState(false);

  const handleProjectSaved = () => {
    // optional: refresh your project list in Dashboard if needed
    console.log("Project saved!");
  };

  return (
    <div className="px-8 py-4">
      <h1 className="font-gilroy text-2xl font-bold tracking-wider text-[#353330]">
          Quick Action
      </h1>
      <div className="grid xl:grid-cols-2 2xl:grid-cols-4 mt-5">
        <div className="py-5 flex flex-col items-center">
          <div className= "flex">
            <span className="font-gilroy text-center font-bold text-lg tracking-wide text-[#353330] ">
                Add Project
            </span>
          </div>
          <div className="mt-4">
              <button onClick={() => setShowAddProject(true)}>
                  <img src={AddIcon} alt="add icon" className="w-max h-7"/>
              </button>
          </div>
        </div>
        <div className="py-5 flex flex-col items-center">
          <div className= "flex">
            <span className="font-gilroy text-center font-bold text-lg tracking-wide text-[#353330] ">
                Add Employee
            </span>
          </div>
          <div className="mt-4">
              <button onClick={() => setShowAddEmployee(true)}>
                  <img src={AddIcon} alt="add icon" className="w-max h-7"/>
              </button>
          </div>
        </div>
        <div className="py-5 flex flex-col items-center">
          <div className= "flex">
            <span className="font-gilroy text-center font-bold text-lg tracking-wide text-[#353330] ">
                Add Department
            </span>
          </div>
          <div className="mt-4">
              <button onClick={() => setShowAddDepartment(true)}>
                  <img src={AddIcon} alt="add icon" className="w-max h-7"/>
              </button>
          </div>
        </div>
        <div className="py-5 flex flex-col items-center">
          <div className= "flex">
            <span className="font-gilroy text-center font-bold text-lg tracking-wide text-[#353330] ">
                Add Postion
            </span>
          </div>
          <div className="mt-4">
              <button onClick={() => setShowAddPosition(true)}>
                  <img src={AddIcon} alt="add icon" className="w-max h-7"/>
              </button>
          </div>
        </div>
      </div>
      <AddProject
        isOpen={showAddProject}
        onClose={() => setShowAddProject(false)}
        onSaved={handleProjectSaved}
      />
      <AddEmployee
        isOpen={showAddEmployee}
        onClose={() => setShowAddEmployee(false)}
      />
      <AddDepartment 
        isOpen={showAddDepartment}
        onClose={() => setShowAddDepartment(false)}
      />
      <AddPosition 
        isOpen={showAddPosition}
        onClose={() => setShowAddPosition(false)}
      />
    </div>
  );

}

export default QuickAction;