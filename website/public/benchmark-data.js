// Editable leaderboard data. Missing Joint results remain unpublished.
// See BENCHMARK-MAINTENANCE.md for submissions, updates and replacing icon placeholders.
window.HUMANO_LEADERBOARD_DATA = {
  "published": {
    "idResults": {
      "columns": [
        "Basic",
        "Advanced",
        "Spatial",
        "Object",
        "Movement",
        "Goal",
        "Long",
        "Conditional"
      ],
      "rows": [
        {
          "model": "Diffusion Policy",
          "scores": [
            2.8,
            0.4,
            4.6,
            12.4,
            11.6,
            3.6,
            0.6,
            0.4
          ],
          "reportedAverage": 4.6,
          "submissionId": "technical-report-2026-11-30"
        },
        {
          "model": "Flow Matching",
          "scores": [
            2,
            1.2,
            9.8,
            26.4,
            20,
            4.4,
            3.2,
            6.8
          ],
          "reportedAverage": 9.2,
          "submissionId": "technical-report-2026-11-30"
        },
        {
          "model": "ACT",
          "scores": [
            4,
            2.4,
            9.8,
            32,
            29.6,
            3.6,
            1.2,
            7.2
          ],
          "reportedAverage": 11.2,
          "submissionId": "technical-report-2026-11-30"
        },
        {
          "model": "π0.5",
          "scores": [
            20.4,
            37.6,
            27,
            41.6,
            38.4,
            8.8,
            3.8,
            13.6
          ],
          "reportedAverage": 23.9,
          "submissionId": "technical-report-2026-11-30"
        },
        {
          "model": "GR00T N1.7",
          "scores": [
            21.6,
            34,
            35.8,
            41.6,
            36.4,
            19.2,
            14.6,
            24.8
          ],
          "reportedAverage": 28.5,
          "submissionId": "technical-report-2026-11-30"
        },
        {
          "model": "Ψ0",
          "scores": [
            8.8,
            17.6,
            12.6,
            31.6,
            38.4,
            4.8,
            1,
            6.4
          ],
          "reportedAverage": 15.2,
          "submissionId": "technical-report-2026-11-30"
        }
      ]
    },
    "oodResults": {
      "columns": [
        "Distractor",
        "Lighting",
        "Background",
        "Camera",
        "Language",
        "Sensor",
        "Robot Init."
      ],
      "rows": [
        {
          "model": "Diffusion Policy",
          "scores": [
            3.9,
            1.7,
            4.8,
            0.2,
            4.3,
            0.4,
            2.1
          ],
          "reportedAverage": 2.5,
          "submissionId": "technical-report-2026-11-30"
        },
        {
          "model": "Flow Matching",
          "scores": [
            5.9,
            3.6,
            9.5,
            2.4,
            9.3,
            1.6,
            7.7
          ],
          "reportedAverage": 5.7,
          "submissionId": "technical-report-2026-11-30"
        },
        {
          "model": "ACT",
          "scores": [
            5.5,
            2.5,
            10,
            0.8,
            11.3,
            0.6,
            7.6
          ],
          "reportedAverage": 5.4,
          "submissionId": "technical-report-2026-11-30"
        },
        {
          "model": "π0.5",
          "scores": [
            21.1,
            20.1,
            22,
            14.3,
            23,
            8.1,
            15.7
          ],
          "reportedAverage": 17.8,
          "submissionId": "technical-report-2026-11-30"
        },
        {
          "model": "GR00T N1.7",
          "scores": [
            21.8,
            24.7,
            28.5,
            11,
            26.9,
            10.3,
            17
          ],
          "reportedAverage": 20,
          "submissionId": "technical-report-2026-11-30"
        },
        {
          "model": "Ψ0",
          "scores": [
            10.4,
            12.3,
            12.8,
            6.8,
            13.2,
            2.5,
            9.1
          ],
          "reportedAverage": 9.6,
          "submissionId": "technical-report-2026-11-30"
        }
      ]
    }
  },
  "benchmark": {
    "joint": {
      "id": {
        "columns": [
          "Basic",
          "Advanced",
          "Spatial",
          "Object",
          "Movement",
          "Goal",
          "Long",
          "Conditional"
        ],
        "rows": []
      },
      "ood": {
        "columns": [
          "Distractor",
          "Lighting",
          "Background",
          "Camera",
          "Language",
          "Sensor",
          "Robot Init."
        ],
        "rows": []
      }
    }
  },
  "updatesFeed": [
    {
      "date": "2026-11-30",
      "type": "BASELINE RELEASE",
      "organization": "Symbiosis Robotics Team",
      "title": "Six baselines · Per-Suite",
      "description": "Initial ID and OOD results published in the technical report.",
      "url": "https://arxiv.org/pdf/2611.41337",
      "protocol": "per-suite",
      "splits": [
        "id",
        "ood"
      ],
      "displayTitle": "Six baselines"
    }
  ],
  "submissions": {
    "technical-report-2026-11-30": {
      "organization": "Symbiosis Robotics Team",
      "date": "2026-11-30",
      "paper": "https://arxiv.org/pdf/2611.41337",
      "details": "Technical report, Tables 2–3. 25 rollouts per task per setting. Averages are reported as published; seed and checkpoint details are not recorded in this leaderboard.",
      "organizationShort": "Symbiosis Robotics"
    }
  },
  "metricIcons": {
    "id": {
      "Basic": {
        "src": "assets/illustrations/task-suites/basic.svg"
      },
      "Advanced": {
        "src": "assets/illustrations/task-suites/advanced.svg"
      },
      "Spatial": {
        "src": "assets/illustrations/task-suites/spatial.svg"
      },
      "Object": {
        "src": "assets/illustrations/task-suites/object.svg"
      },
      "Movement": {
        "src": "assets/illustrations/task-suites/movement.svg"
      },
      "Goal": {
        "src": "assets/illustrations/task-suites/goal.svg"
      },
      "Long": {
        "src": "assets/illustrations/task-suites/long-horizon.svg"
      },
      "Conditional": {
        "src": "assets/illustrations/task-suites/conditional.svg"
      }
    },
    "ood": {
      "Distractor": {
        "src": "assets/illustrations/ood-settings/distractor.svg"
      },
      "Lighting": {
        "src": "assets/illustrations/ood-settings/lighting.svg"
      },
      "Background": {
        "src": "assets/illustrations/ood-settings/background.svg"
      },
      "Camera": {
        "src": "assets/illustrations/ood-settings/camera-viewpoint.svg"
      },
      "Language": {
        "src": "assets/illustrations/ood-settings/language.svg"
      },
      "Sensor": {
        "src": "assets/illustrations/ood-settings/sensor-noise.svg"
      },
      "Robot Init.": {
        "src": "assets/illustrations/ood-settings/robot-initial-state.svg"
      }
    }
  }
};
