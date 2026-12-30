from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import numpy as np

router = APIRouter()

class DurationPredictionRequest(BaseModel):
    workItemId: str
    title: str
    requiredSkills: List[str]
    priority: str
    projectId: str
    historicalData: Optional[List[dict]] = None

class DurationPredictionResponse(BaseModel):
    predictedDuration: float
    confidence: float
    factors: dict

class DeadlineRiskRequest(BaseModel):
    workItemId: str
    deadline: str
    estimatedDuration: int
    employeeAvailability: float
    teamWorkload: float
    complexity: str

class DeadlineRiskResponse(BaseModel):
    riskLevel: str
    riskScore: float
    probability: float
    recommendations: List[str]

@router.post("/duration", response_model=DurationPredictionResponse)
async def predict_duration(request: DurationPredictionRequest):
    """
    Predict task duration using ML model
    """
    try:
        # Simplified ML prediction - in production, use trained XGBoost model
        base_duration = 8.0  # Default 8 hours
        
        # Adjust based on priority
        priority_multiplier = {
            'CRITICAL': 1.5,
            'HIGH': 1.2,
            'MEDIUM': 1.0,
            'LOW': 0.8
        }
        
        # Adjust based on skill count
        skill_factor = 1.0 + (len(request.requiredSkills) * 0.1)
        
        # Calculate predicted duration
        predicted = base_duration * priority_multiplier.get(request.priority, 1.0) * skill_factor
        
        # Add some randomness for simulation
        predicted *= np.random.uniform(0.9, 1.1)
        
        return DurationPredictionResponse(
            predictedDuration=round(predicted, 2),
            confidence=0.75,
            factors={
                "priority": request.priority,
                "skillCount": len(request.requiredSkills),
                "baseDuration": base_duration
            }
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/deadline-risk", response_model=DeadlineRiskResponse)
async def predict_deadline_risk(request: DeadlineRiskRequest):
    """
    Predict deadline risk using ML model
    """
    try:
        from datetime import datetime, timedelta
        
        deadline = datetime.fromisoformat(request.deadline)
        now = datetime.now()
        days_until_deadline = (deadline - now).days
        
        # Calculate risk factors
        time_pressure = max(0, 1 - (days_until_deadline / 30))  # Higher if deadline is close
        availability_risk = 1 - request.employeeAvailability  # Higher if less availability
        workload_risk = request.teamWorkload  # Higher if team is overloaded
        
        complexity_multiplier = {
            'LOW': 0.5,
            'MEDIUM': 1.0,
            'HIGH': 1.5
        }
        
        # Calculate risk score
        risk_score = (
            time_pressure * 0.4 +
            availability_risk * 0.3 +
            workload_risk * 0.2 +
            complexity_multiplier.get(request.complexity, 1.0) * 0.1
        )
        
        # Determine risk level
        if risk_score < 0.3:
            risk_level = "LOW"
        elif risk_score < 0.6:
            risk_level = "MEDIUM"
        elif risk_score < 0.8:
            risk_level = "HIGH"
        else:
            risk_level = "CRITICAL"
        
        # Generate recommendations
        recommendations = []
        if availability_risk > 0.5:
            recommendations.append("Consider adding more resources to the team")
        if workload_risk > 0.6:
            recommendations.append("Reprioritize other tasks to free up capacity")
        if time_pressure > 0.7:
            recommendations.append("Consider extending the deadline or reducing scope")
        if complexity_multiplier.get(request.complexity, 1.0) > 1.0:
            recommendations.append("Break down the task into smaller sub-tasks")
        
        return DeadlineRiskResponse(
            riskLevel=risk_level,
            riskScore=round(risk_score, 2),
            probability=round(risk_score, 2),
            recommendations=recommendations
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
