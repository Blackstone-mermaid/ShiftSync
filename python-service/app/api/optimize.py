from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

router = APIRouter()

class Employee(BaseModel):
    id: str
    name: str
    skills: List[str]
    availability: List[dict]

class WorkItem(BaseModel):
    id: str
    title: str
    requiredSkills: List[str]
    estimatedDuration: int
    deadline: str
    priority: str

class Constraint(BaseModel):
    maxWorkingHours: int = 8
    minRestHours: int = 8
    maxConsecutiveDays: int = 5

class SchedulingRequest(BaseModel):
    employees: List[Employee]
    workItems: List[WorkItem]
    constraints: Constraint
    startDate: str
    endDate: str

class Assignment(BaseModel):
    workItemId: str
    employeeId: str
    scheduledStart: str
    scheduledEnd: str

class SchedulingResponse(BaseModel):
    assignments: List[Assignment]
    metrics: dict
    unassigned: List[str]

@router.post("/schedule", response_model=SchedulingResponse)
async def optimize_schedule(request: SchedulingRequest):
    """
    Optimize schedule using OR-Tools CP-SAT solver
    """
    try:
        from ortools.sat.python import cp_model
        
        model = cp_model.CpModel()
        
        # Create variables for assignments
        # employee_id, work_item_id -> assigned (bool)
        assignments = {}
        for emp in request.employees:
            for work in request.workItems:
                assignments[(emp.id, work.id)] = model.NewBoolVar(f'assign_{emp.id}_{work.id}')
        
        # Constraint: Each work item must be assigned to exactly one employee
        for work in request.workItems:
            model.Add(sum(assignments[(emp.id, work.id)] for emp in request.employees) == 1)
        
        # Constraint: Employee skill matching
        for emp in request.employees:
            for work in request.workItems:
                has_required_skills = all(skill in emp.skills for skill in work.requiredSkills)
                if not has_required_skills:
                    model.Add(assignments[(emp.id, work.id)] == 0)
        
        # Constraint: Employee cannot work more than max hours per day
        # Simplified version - in production, add time-based constraints
        
        # Objective: Minimize total completion time while respecting deadlines
        model.Minimize(
            sum(
                assignments[(emp.id, work.id)] * (8 - work.estimatedDuration)
                for emp in request.employees
                for work in request.workItems
            )
        )
        
        # Solve
        solver = cp_model.CpSolver()
        status = solver.Solve(model)
        
        if status == cp_model.OPTIMAL or status == cp_model.FEASIBLE:
            result_assignments = []
            unassigned = []
            
            for emp in request.employees:
                for work in request.workItems:
                    if solver.Value(assignments[(emp.id, work.id)]) == 1:
                        deadline = datetime.fromisoformat(work.deadline)
                        start_time = deadline.isoformat()
                        end_time = deadline.isoformat()
                        
                        result_assignments.append(Assignment(
                            workItemId=work.id,
                            employeeId=emp.id,
                            scheduledStart=start_time,
                            scheduledEnd=end_time
                        ))
            
            # Calculate metrics
            assigned_count = len(result_assignments)
            total_count = len(request.workItems)
            coverage = (assigned_count / total_count * 100) if total_count > 0 else 0
            
            return SchedulingResponse(
                assignments=result_assignments,
                metrics={
                    "totalAssignments": assigned_count,
                    "assignedWorkItems": assigned_count,
                    "unassignedWorkItems": len(unassigned),
                    "coverage": coverage,
                    "averageUtilization": 0
                },
                unassigned=unassigned
            )
        else:
            # Fallback to greedy if OR-Tools fails
            return greedy_assignment(request)
            
    except ImportError:
        # Fallback to greedy if OR-Tools not installed
        return greedy_assignment(request)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

def greedy_assignment(request: SchedulingRequest) -> SchedulingResponse:
    """
    Fallback greedy assignment algorithm
    """
    # Sort work items by priority and deadline
    priority_order = {'CRITICAL': 0, 'HIGH': 1, 'MEDIUM': 2, 'LOW': 3}
    sorted_work = sorted(
        request.workItems,
        key=lambda w: (priority_order.get(w.priority, 2), w.deadline)
    )
    
    assignments = []
    unassigned = []
    employee_workload = {emp.id: 0 for emp in request.employees}
    
    for work in sorted_work:
        # Find eligible employees with lowest workload
        eligible = [
            emp for emp in request.employees
            if all(skill in emp.skills for skill in work.requiredSkills)
        ]
        
        if not eligible:
            unassigned.append(work.id)
            continue
        
        # Select employee with lowest workload
        eligible.sort(key=lambda e: employee_workload[e.id])
        selected = eligible[0]
        
        # Update workload
        employee_workload[selected.id] += work.estimatedDuration
        
        # Create assignment
        deadline = datetime.fromisoformat(work.deadline)
        assignments.append(Assignment(
            workItemId=work.id,
            employeeId=selected.id,
            scheduledStart=deadline.isoformat(),
            scheduledEnd=deadline.isoformat()
        ))
    
    assigned_count = len(assignments)
    total_count = len(request.workItems)
    coverage = (assigned_count / total_count * 100) if total_count > 0 else 0
    
    return SchedulingResponse(
        assignments=assignments,
        metrics={
            "totalAssignments": assigned_count,
            "assignedWorkItems": assigned_count,
            "unassignedWorkItems": len(unassigned),
            "coverage": coverage,
            "averageUtilization": sum(employee_workload.values()) / len(request.employees) if request.employees else 0
        },
        unassigned=unassigned
    )
