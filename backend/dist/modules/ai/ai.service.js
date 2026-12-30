"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIService = void 0;
class AIService {
    static async chat(message, context) {
        // In production, this would call an LLM API (OpenAI, Anthropic, etc.)
        // For now, we'll implement a simple rule-based assistant
        const lowerMessage = message.toLowerCase();
        // Employee-specific queries
        if (context.role === 'EMPLOYEE') {
            if (lowerMessage.includes('task') && lowerMessage.includes('due')) {
                return {
                    response: 'You have 3 tasks due this week. The highest priority task is "Implement authentication API" due on December 31st.',
                };
            }
            if (lowerMessage.includes('schedule') || lowerMessage.includes('today')) {
                return {
                    response: 'Your schedule today includes: Team stand-up (9:30-10:00), API development (10:30-13:00), and Code review (14:00-15:00).',
                };
            }
            if (lowerMessage.includes('leave') || lowerMessage.includes('balance')) {
                return {
                    response: 'You have 8 days of annual leave remaining. To request leave, go to the Leave section in your dashboard.',
                };
            }
            if (lowerMessage.includes('policy')) {
                return {
                    response: 'Our leave policy allows 20 days of annual leave per year. Leave requests require HR approval at least 3 days in advance.',
                };
            }
        }
        // Admin-specific queries
        if (context.role !== 'EMPLOYEE') {
            if (lowerMessage.includes('capacity') || lowerMessage.includes('workload')) {
                return {
                    response: 'Current workforce utilization is at 82%. The Engineering department is approaching capacity with 78% utilization. Consider redistributing some tasks or adding resources.',
                };
            }
            if (lowerMessage.includes('deadline') || lowerMessage.includes('risk')) {
                return {
                    response: '5 tasks are at high risk of missing their deadlines. The "Customer Portal" project has 3 critical tasks due next week with insufficient capacity.',
                };
            }
            if (lowerMessage.includes('employee') && lowerMessage.includes('skill')) {
                return {
                    response: 'Based on skill matching analysis, the best-fit employees for React tasks are Sarah Chen (95% match) and Mike Johnson (88% match).',
                };
            }
            if (lowerMessage.includes('unassigned')) {
                return {
                    response: 'There are currently 12 unassigned tasks. Most require Python and AWS skills. Consider hiring contractors or reassigning existing team members.',
                };
            }
        }
        // Default responses
        const defaultResponses = [
            "I can help you with information about your tasks, schedule, leave, and workplace policies. What would you like to know?",
            "I'm here to assist with workforce management queries. You can ask about your assignments, schedule, or organizational policies.",
            "I can provide insights about your work, team capacity, and scheduling. What specific information do you need?",
        ];
        return {
            response: defaultResponses[Math.floor(Math.random() * defaultResponses.length)],
        };
    }
    static async generateScheduleInsights(organizationId, scheduleId) {
        // In production, this would analyze the schedule and generate insights
        return {
            insights: [
                'Schedule coverage is at 94%, which is above the target of 90%.',
                'Engineering department has the highest workload at 78% utilization.',
                '3 schedule conflicts detected due to overlapping availability.',
                'Average task completion time is 7.2 hours, within estimated range.',
            ],
            recommendations: [
                'Consider redistributing tasks from Engineering to Design to balance workload.',
                'Review the 3 conflicting schedules and adjust manually.',
                'Monitor the 5 tasks at risk of missing deadlines.',
                'Consider adding temporary resources for the upcoming sprint.',
            ],
        };
    }
    static async analyzeCapacityForecast(organizationId, startDate, endDate) {
        // In production, this would use ML models to forecast capacity
        return {
            forecast: {
                demand: [120, 135, 142, 138, 125, 130, 140],
                capacity: [150, 150, 150, 150, 150, 150, 150],
                utilization: [80, 90, 95, 92, 83, 87, 93],
            },
            gaps: [
                'Week 3: Capacity shortfall of 8 hours expected',
                'Week 7: Peak utilization at 93%, consider adding resources',
            ],
        };
    }
}
exports.AIService = AIService;
AIService.pythonServiceUrl = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000';
//# sourceMappingURL=ai.service.js.map