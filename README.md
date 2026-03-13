# Citizen Grievance Management System

An AI-powered civic complaint platform built on Salesforce that automates complaint classification, urgency scoring, and department escalation. Built for the AGENT X Asian Tech National Salesforce Hackathon 2025.

**Achievement:** 1st Place, Smart City Domain - AGENT X National Salesforce Hackathon (200+ teams)

---

## About the Project

Citizens often face delays when reporting civic issues because complaints are manually reviewed, misrouted, or duplicated across departments. This platform automates the entire process.

When a citizen submits a complaint through the web form, an AI agent takes over. It checks for duplicate complaints, calculates an urgency score based on the issue type and description, and automatically decides which department to escalate it to. The system then tracks accountability and sends real-time status updates back to the citizen.

---

## Features

**Citizen Side**
- Submit civic complaints through a simple web form
- Real-time status updates on complaint progress
- Transparent resolution tracking

**AI Agent (Automated)**
- Duplicate complaint detection
- Urgency score calculation based on issue content
- Automatic department routing and escalation priority
- No human intervention required for classification

**Admin and Department Side**
- Automated department accountability tracking
- Complaint status management via Salesforce Flow
- Dashboard to monitor resolution timelines

---

## Tech Stack

| Layer | Technology |
|---|---|
| Platform | Salesforce |
| AI Agent | Salesforce AgentForce |
| Automation | Salesforce Flow |
| Data | Salesforce Objects and Records |
| Interface | Salesforce Web Form |

---

## How It Works

```
Citizen submits complaint
        |
        v
AI Agent checks for duplicates
        |
        v
Urgency score calculated
        |
        v
Department automatically assigned
        |
        v
Status tracked and updated in real time
        |
        v
Citizen notified of resolution
```

---

## Setup and Deployment

This project runs entirely on the Salesforce platform.

```
1. Set up a Salesforce Developer Org
2. Configure AgentForce with the provided prompt templates
3. Import the Flow definitions
4. Set up the web form connected to Salesforce objects
5. Configure department routing rules in the Flow
```

> Note: A Salesforce Developer account is required to run this project locally.

---

## Team

| Name | Role |
|---|---|
| Tella Sindhu Priya | Project Lead |

BVRIT Narsapur

Built at AGENT X Asian Tech National Salesforce Hackathon 2025

---

## Future Enhancements

- Multilingual complaint submission for broader citizen access
- Mobile app for complaint tracking
- Integration with government department APIs for faster resolution
- Historical data analytics for identifying recurring civic issues
- SMS notifications for citizens without smartphones

---

## Acknowledgements

Built at the AGENT X Asian Tech National Salesforce Hackathon 2026, Smart City Domain. Secured 1st Place among 200 plus competing teams.
