// Alert data matching the screenshots
const alertsData = [
    {
        score: 750,
        priorityScore: 988,
        name: "LEN JACHIMEK",
        entityId: "10056215",
        entityType: "Customer",
        alertId: "5d5f3746-2592-414f-9b72-b35332bccbd00",
        queueId: "High-Score alerts",
        assignmentUser: "",
        statusDatetime: "Jan 17, 2024 2:51:4",
        queue: "tm_high_alert_queue",
        entityTypeCode: "PTY",
        updatedDate: "5/22/2024",
        updatedBy: "viadmin",
        scorecardDate: "Apr 27, 2022 1:34:05 PM",
        scenarios: [
            { name: "Rapid cash or wire deposits followed by a large withdrawal", score: 100, info: null },
            { name: "Recurring phone number", score: 100, info: null },
            { name: "Party percentage of high-risk funds", score: 100, info: null },
            { name: "Party velocity of volume deposits and wire withdrawals", score: 100, info: null },
            { name: "Low total assets", score: 50, info: null },
            { name: "Excessive transfer activity with unrelated parties", score: 50, info: null },
            { name: "Foreign wire activity", score: 50, info: null },
            { name: "High-risk deposits", score: 50, info: null }
        ]
    },
    {
        score: 650,
        priorityScore: 982,
        name: "JAMES ADAMS",
        entityId: "10314984",
        entityType: "Customer",
        alertId: "3c4392c0-af18-4dea-9c2d-f9e0c1ea50fa",
        queueId: "High-Score alerts",
        assignmentUser: "",
        statusDatetime: "May 16, 2022 12:27",
        queue: "tm_high_alert_queue",
        entityTypeCode: "PTY",
        updatedDate: "5/22/2024",
        updatedBy: "viadmin",
        scorecardDate: "May 16, 2022 12:27:00 PM",
        scenarios: [
            { name: "Rapid cash or wire deposits followed by a large withdrawal", score: 100, info: null },
            { name: "Party percentage of high-risk funds", score: 100, info: null },
            { name: "Party velocity of volume deposits and wire withdrawals", score: 100, info: null },
            { name: "Excessive transfer activity with unrelated parties", score: 100, info: null },
            { name: "Foreign wire activity", score: 100, info: null },
            { name: "High-risk deposits", score: 50, info: null },
            { name: "Low total assets", score: 50, info: null },
            { name: "Recurring phone number", score: 50, info: null }
        ]
    },
    {
        score: 550,
        priorityScore: 11,
        name: "MARIE CHUA",
        entityId: "10509413",
        entityType: "Customer",
        alertId: "1623a94e-47d5-418b-876c-c4233f5bfaaf",
        queueId: "Low-Score alerts",
        assignmentUser: "",
        statusDatetime: "Mar 11, 2022 9:10:5",
        queue: "tm_low_alert_queue",
        entityTypeCode: "PTY",
        updatedDate: "3/11/2022",
        updatedBy: "viadmin",
        scorecardDate: "Mar 11, 2022 9:10:00 AM",
        scenarios: [
            { name: "Rapid cash or wire deposits followed by a large withdrawal", score: 100, info: null },
            { name: "Party percentage of high-risk funds", score: 100, info: null },
            { name: "Foreign wire activity", score: 100, info: null },
            { name: "Low total assets", score: 50, info: null },
            { name: "Excessive transfer activity with unrelated parties", score: 50, info: null },
            { name: "High-risk deposits", score: 50, info: null },
            { name: "Recurring phone number", score: 50, info: null },
            { name: "Party velocity of volume deposits and wire withdrawals", score: 50, info: null }
        ]
    },
    {
        score: 500,
        priorityScore: 892,
        name: "ROBERT NIEDREMIR",
        entityId: "10085568",
        entityType: "Customer",
        alertId: "04eb89c6-d672-489a-a918-f5ec5ac2c0b5",
        queueId: "High-Score alerts",
        assignmentUser: "",
        statusDatetime: "Mar 11, 2022 9:14:2",
        queue: "tm_high_alert_queue",
        entityTypeCode: "PTY",
        updatedDate: "3/11/2022",
        updatedBy: "viadmin",
        scorecardDate: "Mar 11, 2022 9:14:00 AM",
        scenarios: [
            { name: "Rapid cash or wire deposits followed by a large withdrawal", score: 100, info: null },
            { name: "Party percentage of high-risk funds", score: 100, info: null },
            { name: "Foreign wire activity", score: 100, info: null },
            { name: "Low total assets", score: 50, info: null },
            { name: "Excessive transfer activity with unrelated parties", score: 50, info: null },
            { name: "High-risk deposits", score: 50, info: null },
            { name: "Recurring phone number", score: 50, info: null }
        ]
    },
    {
        score: 500,
        priorityScore: 895,
        name: "DEBORAH HARDEN",
        entityId: "10425872",
        entityType: "Customer",
        alertId: "d2b0f0f1-ef90-4d73-b1be-3b083c058f150",
        queueId: "High-Score alerts",
        assignmentUser: "",
        statusDatetime: "Mar 11, 2022 9:14:2",
        queue: "tm_high_alert_queue",
        entityTypeCode: "PTY",
        updatedDate: "3/11/2022",
        updatedBy: "viadmin",
        scorecardDate: "Mar 11, 2022 9:14:00 AM",
        scenarios: [
            { name: "Rapid cash or wire deposits followed by a large withdrawal", score: 100, info: null },
            { name: "Party percentage of high-risk funds", score: 100, info: null },
            { name: "Low total assets", score: 100, info: null },
            { name: "Foreign wire activity", score: 50, info: null },
            { name: "Excessive transfer activity with unrelated parties", score: 50, info: null },
            { name: "High-risk deposits", score: 50, info: null },
            { name: "Recurring phone number", score: 50, info: null }
        ]
    },
    {
        score: 475,
        priorityScore: 890,
        name: "TONY BRUNO 03-0000286043",
        entityId: "03-0000286043",
        entityType: "Account",
        alertId: "6a62f3ea-3f7b-4550-aa04-d388c362c061",
        queueId: "High-Score alerts",
        assignmentUser: "",
        statusDatetime: "Mar 3, 2023 12:13:4",
        queue: "tm_high_alert_queue",
        entityTypeCode: "ACC",
        updatedDate: "3/3/2023",
        updatedBy: "viadmin",
        scorecardDate: "Mar 3, 2023 12:13:00 PM",
        scenarios: [
            { name: "Rapid cash or wire deposits followed by a large withdrawal", score: 100, info: null },
            { name: "Party percentage of high-risk funds", score: 100, info: null },
            { name: "Foreign wire activity", score: 100, info: null },
            { name: "Low total assets", score: 50, info: null },
            { name: "High-risk deposits", score: 50, info: null },
            { name: "Excessive transfer activity with unrelated parties", score: 50, info: null },
            { name: "Recurring phone number", score: 25, info: null }
        ]
    },
    {
        score: 475,
        priorityScore: 905,
        name: "LOIS H. MALLORY",
        entityId: "90531272-09-9053",
        entityType: "External-Party Account",
        alertId: "50e5c893-adcb-4683-a323-983088250858",
        queueId: "High-Score alerts",
        assignmentUser: "",
        statusDatetime: "Mar 3, 2023 12:13:4",
        queue: "tm_high_alert_queue",
        entityTypeCode: "EPA",
        updatedDate: "3/3/2023",
        updatedBy: "viadmin",
        scorecardDate: "Mar 3, 2023 12:13:00 PM",
        scenarios: [
            { name: "Party percentage of high-risk funds", score: 100, info: null },
            { name: "Foreign wire activity", score: 100, info: null },
            { name: "Rapid cash or wire deposits followed by a large withdrawal", score: 100, info: null },
            { name: "Excessive transfer activity with unrelated parties", score: 50, info: null },
            { name: "High-risk deposits", score: 50, info: null },
            { name: "Low total assets", score: 50, info: null },
            { name: "Recurring phone number", score: 25, info: null }
        ]
    },
    {
        score: 450,
        priorityScore: 896,
        name: "TONY BRUNO",
        entityId: "10187754",
        entityType: "Customer",
        alertId: "05ab974e-3bac-450c-b973-f534407cab7e",
        queueId: "High-Score alerts",
        assignmentUser: "",
        statusDatetime: "Mar 11, 2022 9:11:3",
        queue: "tm_high_alert_queue",
        entityTypeCode: "PTY",
        updatedDate: "3/11/2022",
        updatedBy: "viadmin",
        scorecardDate: "Mar 11, 2022 9:11:00 AM",
        scenarios: [
            { name: "Rapid cash or wire deposits followed by a large withdrawal", score: 100, info: null },
            { name: "Party percentage of high-risk funds", score: 100, info: null },
            { name: "Foreign wire activity", score: 100, info: null },
            { name: "Low total assets", score: 50, info: null },
            { name: "High-risk deposits", score: 50, info: null },
            { name: "Excessive transfer activity with unrelated parties", score: 50, info: null }
        ]
    },
    {
        score: 450,
        priorityScore: 890,
        name: "LEO VON SCHEBEN",
        entityId: "10812419",
        entityType: "Customer",
        alertId: "9a1d5be4-5ff0-4539-86a6-bb8a3ed4fc57",
        queueId: "High-Score alerts",
        assignmentUser: "",
        statusDatetime: "Mar 11, 2022 9:11:1",
        queue: "tm_high_alert_queue",
        entityTypeCode: "PTY",
        updatedDate: "3/11/2022",
        updatedBy: "viadmin",
        scorecardDate: "Mar 11, 2022 9:11:00 AM",
        scenarios: [
            { name: "Party percentage of high-risk funds", score: 100, info: null },
            { name: "Foreign wire activity", score: 100, info: null },
            { name: "Low total assets", score: 50, info: null },
            { name: "High-risk deposits", score: 50, info: null },
            { name: "Excessive transfer activity with unrelated parties", score: 50, info: null },
            { name: "Recurring phone number", score: 50, info: null },
            { name: "Rapid cash or wire deposits followed by a large withdrawal", score: 50, info: null }
        ]
    },
    {
        score: 450,
        priorityScore: 943,
        name: "BRENDA BUTLER",
        entityId: "10425460",
        entityType: "Customer",
        alertId: "b9b16548-4e79-4aee-847a-e634fa53db2b",
        queueId: "High-Score alerts",
        assignmentUser: "",
        statusDatetime: "Mar 11, 2022 9:14:2",
        queue: "tm_high_alert_queue",
        entityTypeCode: "PTY",
        updatedDate: "3/11/2022",
        updatedBy: "viadmin",
        scorecardDate: "Mar 11, 2022 9:14:00 AM",
        scenarios: [
            { name: "Party percentage of high-risk funds", score: 100, info: null },
            { name: "Foreign wire activity", score: 100, info: null },
            { name: "Low total assets", score: 50, info: null },
            { name: "High-risk deposits", score: 50, info: null },
            { name: "Excessive transfer activity with unrelated parties", score: 50, info: null },
            { name: "Recurring phone number", score: 50, info: null },
            { name: "Rapid cash or wire deposits followed by a large withdrawal", score: 50, info: null }
        ]
    },
    {
        score: 400,
        priorityScore: 994,
        name: "SHARON MC BRIDE",
        entityId: "10235510",
        entityType: "Customer",
        alertId: "7ef8814a0-3872-48fb-9073-cab59d3c0bd0",
        queueId: "High-Score alerts",
        assignmentUser: "",
        statusDatetime: "Jul 19, 2022 8:51:4",
        queue: "tm_high_alert_queue",
        entityTypeCode: "PTY",
        updatedDate: "7/19/2022",
        updatedBy: "viadmin",
        scorecardDate: "Jul 19, 2022 8:51:00 AM",
        scenarios: [
            { name: "Party percentage of high-risk funds", score: 100, info: null },
            { name: "Rapid cash or wire deposits followed by a large withdrawal", score: 100, info: null },
            { name: "Low total assets", score: 50, info: null },
            { name: "High-risk deposits", score: 50, info: null },
            { name: "Foreign wire activity", score: 50, info: null },
            { name: "Excessive transfer activity with unrelated parties", score: 50, info: null }
        ]
    }
];

// Scorecard data for GREGORY A ABELL (CDD alert detail view)
const scorecardDetailData = {
    entityName: "GREGORY A ABELL",
    date: "Jan 30, 2024 11:00:47 AM",
    totalScore: 500,
    scenarios: [
        {
            name: "Individual automatic high-risk indicators",
            value: "PEP",
            score: 500,
            info: "Automatically assigned high-risk score: 500, Politically Exposed Person",
            hasHighlight: true
        },
        {
            name: "Individual country or region",
            value: "US",
            score: 1,
            info: null,
            hasHighlight: false
        },
        {
            name: "Individual country or region",
            value: "TG",
            score: 1,
            info: null,
            hasHighlight: false
        },
        {
            name: "Individual attributes",
            value: "SELF EMPLOYED",
            score: 1,
            info: null,
            hasHighlight: false
        },
        {
            name: "Customer product",
            value: "CHECKING ACCT",
            score: 1,
            info: null,
            hasHighlight: false
        },
        {
            name: "Age of accounts",
            value: "6974 days",
            score: 0,
            info: null,
            hasHighlight: false
        }
    ]
};
