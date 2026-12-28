<h1 align="center">HUMANO：A Large-Scale Benchmark for Generalist Humanoid Loco-Manipulation
</h1>

<p align="center"><strong>ICLR 2027</strong></p>

<div align="center">

[Benchmark Updates](#benchmark-updates) · [Quick Start](#quick-start) · [Benchmark](#benchmark) · [Leaderboard](#leaderboard) · [Sim-to-Real](#sim-to-real) · [WeChat](#community)

</div>

<p align="center">
  <a href="https://arxiv.org/pdf/2611.41337">
    <img src="https://img.shields.io/badge/arXiv-2611.41337-b31b1b.svg" alt="arXiv: 2611.41337">
  </a>
  <a href="https://symbiosis-robotics.github.io/HUMANO/">
    <img src="https://img.shields.io/badge/Project-Page-2f80ed.svg" alt="Project Page">
  </a>
  <a href="docs/README.md">
    <img src="https://img.shields.io/badge/Documentation-Guide-brightgreen.svg" alt="Documentation">
  </a>
  <a href="license.md">
    <img src="https://img.shields.io/badge/License-MIT-2f80ed.svg" alt="MIT License">
  </a>
</p>

<p align="center">
  <a href="https://www.modelscope.cn/datasets/SymbiosisRobotics/HUMANO">
    <img src="https://img.shields.io/badge/ModelScope-Data-ffcc4d.svg" alt="ModelScope Data">
  </a>
  <a href="https://huggingface.co/datasets/Symbiosis-Robotics/HUMANO">
    <img src="https://img.shields.io/badge/Hugging%20Face-Data-ffcc4d.svg" alt="Hugging Face Data">
  </a>
  <a href="https://huggingface.co/Symbiosis-Robotics/HUMANO-models">
    <img src="https://img.shields.io/badge/Hugging%20Face-Checkpoints-ffcc4d.svg" alt="Hugging Face Checkpoints">
  </a>
</p>

<p align="center">
  <img src="assets/images/teaser.png" width="100%" alt="HUMANO teaser">
</p>

HUMANO evaluates generalist humanoid loco-manipulation on the Unitree G1. It provides demonstration data, policy adapters, and standardized evaluation on fixed initial states. HUMANO-Plus measures generalization under seven controlled distribution shifts.

## News

- **\[2026-12-18]** Released Per-Suite checkpoints for all six built-in baselines across all eight suites. [Hugging Face model files](https://huggingface.co/Symbiosis-Robotics/HUMANO-models/tree/main)

- **\[2026-12-17]** HUMANO has been accepted to **ICLR 2027**.

- **\[2026-12-12]** Released 30,000 HUMANO-Plus training demonstrations across six OOD conditions. Assemble the task-level delta ZIPs with the matching HUMANO ID dataset. [Hugging Face](https://huggingface.co/datasets/Symbiosis-Robotics/HUMANO/tree/main/plus) · [ModelScope](https://www.modelscope.cn/datasets/SymbiosisRobotics/HUMANO/files) · [Assembly guide](https://huggingface.co/datasets/Symbiosis-Robotics/HUMANO/blob/main/plus/README.md)

- **\[2026-12-06]** HUMANO is now integrated into [StarVLA](https://github.com/starVLA/starVLA), with GR00T N1.7 training, parallel suite evaluation, and public checkpoints for all 8 suites. See the [StarVLA guide](https://github.com/starVLA/starVLA/tree/starVLA_dev/examples/simBenchmarks/HUMANO) to get started.

- **\[2026-11-30]** Our [technical report](https://arxiv.org/pdf/2611.41337) is available. We release the HUMANO dataset ([Hugging Face](https://huggingface.co/datasets/Symbiosis-Robotics/HUMANO) · [ModelScope](https://www.modelscope.cn/datasets/SymbiosisRobotics/HUMANO)), policy integration, and evaluation code.

## Benchmark Updates

- **[2026-12-27]** Logos Intelligence Lab at Fudan University contributed Joint results for [**OpenHumaniom**](https://logosintelligence.ai/research/openhumaniom/), with 49.4% ID Task Avg., 51.8% ID Suite Avg., and 37.3% OOD Avg.
- **[2026-12-27]** We added Joint results for **Diffusion Policy**, with 4.9% ID Task Avg., 5.5% ID Suite Avg., and 2.9% OOD Avg.

- **[2026-12-24]** MARS Lab at Tsinghua University contributed Per-Suite results for [**WB-WAM**](https://wb-wam.github.io/), with 52.8% ID Task Avg., 52.8% ID Suite Avg., and 36.6% OOD Avg.
- **[2026-12-23]** We added Joint results for **Flow Matching**, with 24.6% ID Task Avg., 27.3% ID Suite Avg., and 12.4% OOD Avg.
- **[2026-12-17]** We added Joint results for [**ACT**](https://tonyzhaozh.github.io/aloha/), with 14.2% ID Task Avg., 16.3% ID Suite Avg., and 6.7% OOD Avg.
- **[2026-12-14]** X-Humanoid contributed Joint results for [**HEX**](https://hex-humanoid.github.io/), with 36.5% ID Task Avg., 38.6% ID Suite Avg., and 18.7% OOD Avg.
- **[2026-12-09]** We added Joint results for [**X-VLA**](https://arxiv.org/abs/2510.10274) (Tsinghua University), with 4.2% ID Task Avg., 4.5% ID Suite Avg., and 3.8% OOD Avg.
- **[2026-12-07]** The Lambda-Humanoid Team (Alibaba Token Hub and Amap) contributed Per-Suite results for **λ₀**, with 16.8% Task Avg. on ID and 11.7% OOD Avg.

<details>
<summary>Earlier updates</summary>

- **[2026-12-04]** The Lambda-Humanoid Team (Alibaba Token Hub and Amap) contributed Joint results for **λ₀**, with 38.1% Task Avg. on ID and 22.6% OOD Avg. Symbiosis Robotics ran the evaluation.
- **[2026-12-04]** D-Robotics contributed Per-Suite results for **CHAMP**, with 33.4% Task Avg. on ID and 19.4% OOD Avg.
- **[2026-12-04]** We added Joint results for **GR00T N1.7**, with 19.5% Task Avg. on ID and 14.1% OOD Avg.
- **[2026-11-30]** We added Per-Suite ID and OOD results for six baselines in the [technical report](https://arxiv.org/pdf/2611.41337). See the [benchmark](https://symbiosis-robotics.github.io/HUMANO/benchmark.html) for results and the [project news](https://symbiosis-robotics.github.io/HUMANO/#news) for the full update history.

</details>

## Roadmap

- [x] [StarVLA integration](https://github.com/starVLA/starVLA/tree/starVLA_dev/examples/simBenchmarks/HUMANO).
- [x] [HUMANO-Plus training demonstrations for six OOD conditions](https://huggingface.co/datasets/Symbiosis-Robotics/HUMANO/tree/main/plus).
- [x] [Per-Suite Protocol baseline checkpoints](https://huggingface.co/Symbiosis-Robotics/HUMANO-models/tree/main).
- [ ] Joint Protocol baseline results & checkpoints.

## Quick Start

### 1. Installation

Requires Linux x86_64, an NVIDIA GPU with an Isaac Sim-compatible driver, a CUDA toolkit, a C++ compiler, Git LFS, and uv.

```bash
git clone --recurse-submodules https://github.com/Symbiosis-Robotics/HUMANO.git
cd HUMANO
git lfs pull

# Create the Python environment and build cuRobo
uv sync --locked --python 3.10 --no-install-package nvidia-curobo
source .venv/bin/activate
bash scripts/setup/install_curobo.sh

# Configure local paths and rendering; edit .env for your machine
cp .env.sample .env

# Download SONIC models
python scripts/setup/download_model.py

# Check the evaluation entry point
humano-eval --help
```

See [Installation](docs/install.md) for environment details and optional configuration.

### 2. Download Assets and Dataset

Run in the installed HUMANO environment to download and extract from Hugging Face:

```bash
# Simulation assets: robots, scenes, objects, and materials → data/resources/
bash scripts/setup/download_data.sh

# Full dataset: all 100 tasks, including demonstrations and ID/OOD evaluation data → data/
bash scripts/download_dataset.sh
```

See [Asset Installation](docs/data/resources.md) and [Dataset Download](data/README.md) for details, ModelScope downloads, and suite/task selection.

### 3. Evaluate a Policy

Use two terminals: **Terminal 1 runs the policy server; Terminal 2 runs the evaluation.** Run the commands from the HUMANO repository root.

**Terminal 1 — Start a policy server**

Choose **one** of the following options and keep this terminal running.

**Built-in policy (GR00T example).** The integrated policies use HUMANO's default `.venv`; no separate baseline environment is needed. Provide a compatible checkpoint:

```bash
PYTHONPATH="$PWD:$PWD/src" .venv/bin/python -m baselines.gr00t_n17.deploy.gr00t_serve \
  --run-dir /path/to/gr00t-checkpoint --policy gr00t_n17 \
  --host 127.0.0.1 --port 22085 --device cuda:0
```

**Your own policy.** Implement `load_policy`, `predict`, and `reset` using the [adapter template](baselines/examples/policy_adapter.py). In your model's Python environment, start:

```bash
PYTHONPATH=/path/to/HUMANO/src:/path/to/my_model \
python -m humano.policy.server \
  --adapter my_adapter:load_policy --checkpoint /path/to/checkpoint \
  --host 127.0.0.1 --port 22085
```

**Terminal 2 — Evaluate the running policy**

After the server is ready, open a second terminal in the HUMANO repository. Set `POLICY=gr00t_n17` for the GR00T server above, or `POLICY=remote` for your own policy. This example evaluates **Basic ID: 10 tasks × 25 episodes**.

```bash
POLICY=gr00t_n17  # Use remote for your own policy
SUITE=basic
CONDITION=id
HUMANO_EVAL_INSTRUCTION_SOURCE=data .venv/bin/python scripts/run/launch_evaluation.py \
  --external-server --policy "$POLICY" --host 127.0.0.1 --port 22085 \
  --suite-config "configs/suites/$SUITE.json" --data-root "data/eval/$CONDITION" \
  --num-episodes 25 --eval-dir "runs/evals/$POLICY/$CONDITION/$SUITE"
```

Change `SUITE` to another suite (for example, `spatial`); use `CONDITION=id` or `ood/<dimension>` (for example, `ood/lighting`). See the [policy integration and evaluation guide](docs/benchmark/evaluation.md) for other built-in models, single-task evaluation, complete suites, and full-dataset runs.

### 4. Train and Evaluate with StarVLA

HUMANO is supported in [StarVLA](https://github.com/starVLA/starVLA) through its CosmosGR00T framework, extended for GR00T N1.7. The [HUMANO recipe](https://github.com/starVLA/starVLA/tree/starVLA_dev/examples/simBenchmarks/HUMANO) provides suite-level training, parallel ID/OOD evaluation across GPUs, and [converted checkpoints for all 8 suites](https://huggingface.co/Symbiosis-Robotics/HUMANO-models). The same suite checkpoint is used for its ID and OOD evaluations.

Use a StarVLA checkout containing [the HUMANO integration commit](https://github.com/starVLA/starVLA/commit/68239d100ea00efa7cb35971ca12bee0d6193f68) and download the current checkpoint configurations. Follow the [installation, training, and evaluation guide](https://github.com/starVLA/starVLA/blob/starVLA_dev/examples/simBenchmarks/HUMANO/train_files/gr00t/README.md) to set up the StarVLA policy environment and the HUMANO simulation environment.

## Benchmark

**100 tasks · 8 suites · 5,000 ID demonstrations · 7 OOD shifts**

### Task Suites

| Suite        | Tasks | Capability                                                    |
| ------------ | ----: | ------------------------------------------------------------- |
| Basic        |    10 | Fundamental whole-body skills.                                |
| Advanced     |    10 | Goal-directed loco-manipulation.                              |
| Spatial      |    20 | Generalization across target layouts and interaction heights. |
| Object       |    10 | Skill transfer across object categories and geometries.       |
| Movement     |    10 | Robustness to varying whole-body movement requirements.       |
| Goal         |    10 | Generalization across target goals and destinations.          |
| Long-Horizon |    20 | Sequential composition of locomotion and manipulation skills. |
| Conditional  |    10 | State-dependent action selection.                             |

<details>
<summary>View examples from 8 suites</summary>

<table>
<tr>
  <th align="center" width="50%">Basic</th>
  <th align="center" width="50%">Advanced</th>
</tr>
<tr>
  <td align="center" width="50%"><video src="https://github.com/user-attachments/assets/036f9e5f-7ec7-498a-90c4-c24fe07adec7" controls preload="none" width="100%"></video></td>
  <td align="center" width="50%"><video src="https://github.com/user-attachments/assets/6cdb3c02-10d1-4bf2-a4a6-c20b9536a8d3" controls preload="none" width="100%"></video></td>
</tr>
</table>

<table>
<tr>
  <th align="center" width="50%">Spatial</th>
  <th align="center" width="50%">Object</th>
</tr>
<tr>
  <td align="center" width="50%"><strong>High table</strong><br><video src="https://github.com/user-attachments/assets/5283e1b5-5f18-429e-8136-f4c1785714a3" controls preload="none" width="100%"></video><br><strong>Low table</strong><br><video src="https://github.com/user-attachments/assets/bb74400d-7e68-4819-bc0d-a07cc02f4fc4" controls preload="none" width="100%"></video></td>
  <td align="center" width="50%"><strong>Plate</strong><br><video src="https://github.com/user-attachments/assets/25cb3114-97f9-4e0f-9f28-2caeabf0763c" controls preload="none" width="100%"></video><br><strong>Tray</strong><br><video src="https://github.com/user-attachments/assets/d52f5959-ba54-48d2-9135-5829bf96b55e" controls preload="none" width="100%"></video></td>
</tr>
</table>

<table>
<tr>
  <th align="center" width="50%">Movement</th>
  <th align="center" width="50%">Long-Horizon</th>
</tr>
<tr>
  <td align="center" width="50%"><video src="https://github.com/user-attachments/assets/ba10acd1-b3e4-44a8-b9f3-fa277c081768" controls preload="none" width="100%"></video></td>
  <td align="center" width="50%"><video src="https://github.com/user-attachments/assets/17a68820-350b-43d2-90d1-af6056ccb1b3" controls preload="none" width="100%"></video></td>
</tr>
</table>

<table>
<tr>
  <th align="center" width="50%">Goal</th>
  <th align="center" width="50%">Conditional</th>
</tr>
<tr>
  <td align="center" width="50%"><strong>Cabinet</strong><br><video src="https://github.com/user-attachments/assets/c46de942-dd61-46ba-b85e-b31adb60f4a1" controls preload="none" width="100%"></video><br><strong>Shelf</strong><br><video src="https://github.com/user-attachments/assets/f8dfb1f8-3441-4640-bfb2-93448f2dd354" controls preload="none" width="100%"></video></td>
  <td align="center" width="50%"><strong>Closed drawer</strong><br><video src="https://github.com/user-attachments/assets/26246d19-0b68-44cf-b78a-398a78ee12e8" controls preload="none" width="100%"></video><br><strong>Open drawer</strong><br><video src="https://github.com/user-attachments/assets/d95af755-4aad-4e62-a15e-cb0c83dc5b51" controls preload="none" width="100%"></video></td>
</tr>
</table>

</details>

[Explore more examples on the project website](https://symbiosis-robotics.github.io/HUMANO/tasks.html).

### HUMANO-Plus

HUMANO-Plus evaluates robustness under seven controlled distribution shifts.

| OOD condition       | What changes                                                   |
| ------------------- | -------------------------------------------------------------- |
| Distractor          | Add task-irrelevant objects.                                   |
| Lighting            | Change workspace illumination.                                 |
| Background          | Replay the same task in a held-out room.                       |
| Camera              | Change the head-camera viewpoint.                              |
| Language            | Replace the canonical instruction with an equivalent phrasing. |
| Sensor Noise        | Blur RGB observations while retaining the simulator state.     |
| Robot Initial State | Change the robot's starting position and orientation.          |

<details>
<summary>View the 7 ID/OOD comparison examples</summary>

Examples use the same apple-to-basket task. **ID is on the left; OOD is on the right.**

**Distractor**

![Distractor comparison](assets/videos/readme-ood/distractor.gif)

**Lighting**

![Lighting comparison](assets/videos/readme-ood/lighting.gif)

**Background**

![Background comparison](assets/videos/readme-ood/background.gif)

**Camera**

![Camera comparison](assets/videos/readme-ood/camera.gif)

**Language**

- ID: “pick up the apple on the low table and place it in the basket”
- OOD: “The robot uses its right hand to pick up the apple from the low table and place it inside the basket.”

**Sensor Noise**

![Sensor noise comparison](assets/videos/readme-ood/sensor.gif)

**Robot Initial State**

![Robot initial state: ID left, OOD right; top view above, first-person view below](assets/videos/readme-ood/robot-initial.png)

</details>

[Explore more OOD comparisons on the project website](https://symbiosis-robotics.github.io/HUMANO/#humano-plus).

### Baselines

HUMANO integrates **GR00T N1.7, ACT, Diffusion Policy, Flow Matching, Pi0.5, and Psi0**. See the [evaluation guide](docs/benchmark/evaluation.md) to run an integrated model or connect your own policy.

### Evaluation Protocols

HUMANO defines 2 evaluation protocols to benchmark policies under different training scopes and adaptation strategies. All protocols evaluate policies on individual task suites using the same evaluation settings and metrics.

| Protocol         |  Training Data   | Policy Scope  |
| :--------------- | :--------------: | :-----------: |
| **Per-Suite** ⭐ | Individual Suite | One per Suite |
| **Joint**        |    All Suites    |  One for All  |

⭐ **Per-Suite** is the default evaluation protocol used in HUMANO. See the [evaluation protocol](docs/benchmark/evaluation.md) for details.

## Leaderboard

Check the [project leaderboard](https://symbiosis-robotics.github.io/HUMANO/benchmark.html) for detailed results.

### Per-Suite Protocol

One policy is trained for each suite and evaluated on that suite's ID and OOD tasks.

#### HUMANO (ID)

| Method           | Task Avg. | Suite Avg. |    Basic | Advanced |  Spatial |   Object | Movement |     Goal |     Long | Conditional |
| ---------------- | --------: | ---------: | -------: | -------: | -------: | -------: | -------: | -------: | -------: | ----------: |
| WB-WAM           |  **52.8** |   **52.8** |     60.0 | **38.4** | **56.0** | **59.2** | **66.0** | **43.2** | **49.4** |    **50.0** |
| CHAMP            |      33.4 |       35.1 | **66.0** |     22.4 |     35.8 |     50.4 |     51.6 |     18.0 |     16.8 |        20.0 |
| GR00T N1.7       |      27.8 |       28.5 |     21.6 |     34.0 |     35.8 |     41.6 |     36.4 |     19.2 |     14.6 |        24.8 |
| π0.5             |      22.2 |       23.9 |     20.4 |     37.6 |     27.0 |     41.6 |     38.4 |      8.8 |      3.8 |        13.6 |
| λ₀               |      16.8 |       18.2 |     22.0 |      7.6 |     18.0 |     28.8 |     46.0 |      4.8 |      4.4 |        14.0 |
| Ψ0               |      13.5 |       15.2 |      8.8 |     17.6 |     12.6 |     31.6 |     38.4 |      4.8 |      1.0 |         6.4 |
| ACT              |      10.1 |       11.2 |      4.0 |      2.4 |      9.8 |     32.0 |     29.6 |      3.6 |      1.2 |         7.2 |
| Flow Matching    |       8.7 |        9.2 |      2.0 |      1.2 |      9.8 |     26.4 |     20.0 |      4.4 |      3.2 |         6.8 |
| Diffusion Policy |       4.2 |        4.6 |      2.8 |      0.4 |      4.6 |     12.4 |     11.6 |      3.6 |      0.6 |         0.4 |

#### HUMANO-Plus (OOD)

| Method           | OOD Avg. | Distractor | Lighting | Background |   Camera | Language |  Sensor | Robot Init. |
| ---------------- | -------: | ---------: | -------: | ---------: | -------: | -------: | ------: | ----------: |
| WB-WAM           | **36.6** |   **45.9** | **41.4** |   **49.4** |     12.4 | **48.5** |**16.8** |    **41.9** |
| CHAMP            |     19.4 |       20.7 |     23.7 |       27.9 |     10.2 |     26.0 |     9.8 |        17.1 |
| GR00T N1.7       |     19.3 |       27.8 |     26.3 |       31.6 |      1.2 |     23.8 |     2.3 |        22.2 |
| π0.5             |     16.2 |       19.1 |     18.4 |       20.4 | **12.8** |     21.0 |     7.0 |        15.0 |
| λ₀               |     11.7 |       15.6 |      9.6 |       13.3 | **12.8** |     15.0 |    13.2 |         2.7 |
| Ψ0               |      8.6 |        9.6 |     10.9 |       11.7 |      5.8 |     12.0 |     2.2 |         8.3 |
| ACT              |      5.3 |        5.6 |      3.1 |        8.8 |      2.0 |      8.6 |     1.6 |         7.5 |
| Flow Matching    |      5.0 |        5.1 |      2.1 |        9.0 |      0.7 |     10.2 |     0.6 |         7.2 |
| Diffusion Policy |      2.2 |        3.4 |      1.4 |        4.3 |      0.1 |      3.9 |     0.3 |         2.1 |

### Joint Protocol

One policy is trained jointly on all suites and evaluated on all ID and OOD tasks. Results are maintained independently from Per-Suite.

#### HUMANO (ID)

| Method           | Task Avg. | Suite Avg. |    Basic | Advanced |  Spatial |   Object | Movement |     Goal |     Long | Conditional |
| ---------------- | --------: | ---------: | -------: | -------: | -------: | -------: | -------: | -------: | -------: | ----------: |
| OpenHumaniom     |  **49.4** |   **51.8** |     70.0 | **64.4** | **54.4** | **64.4** |     56.4 | **36.0** | **24.8** |    **44.0** |
| λ₀               |      38.1 |       41.3 | **71.2** |     53.2 |     35.0 |     50.4 | **71.2** |     12.0 |     15.2 |        22.4 |
| HEX              |      36.5 |       38.6 |     70.8 |     46.8 |     38.8 |     61.6 |     48.0 |     21.2 |     17.8 |         3.6 |
| Flow Matching    |      24.6 |       27.3 |     59.2 |     35.2 |     23.8 |     38.8 |     37.2 |      6.8 |      3.8 |        13.2 |
| GR00T N1.7       |      19.5 |       21.8 |     55.6 |     21.2 |     18.8 |     27.6 |     32.8 |      3.2 |      2.0 |        13.2 |
| ACT              |      14.2 |       16.3 |     43.6 |     16.4 |     10.0 |     24.8 |     24.4 |      2.0 |      2.4 |         6.4 |
| Diffusion Policy |       4.9 |        5.5 |     10.0 |      1.2 |      5.0 |     10.8 |     12.4 |      1.2 |      0.0 |         3.2 |
| X-VLA            |       4.2 |        4.5 |     12.4 |      6.8 |      5.8 |      1.2 |      5.6 |      1.2 |      0.0 |         2.8 |

#### HUMANO-Plus (OOD)

| Method           | OOD Avg. | Distractor | Lighting | Background |   Camera | Language |  Sensor | Robot Init. |
| ---------------- | -------: | ---------: | -------: | ---------: | -------: | -------: | ------: | ----------: |
| OpenHumaniom     | **37.3** |   **51.6** | **39.7** |   **55.6** |      0.2 | **56.3** |     0.1 |    **58.0** |
| λ₀               |     22.6 |       28.9 |     31.7 |       33.1 | **21.2** |      9.0 |     3.6 |        31.0 |
| HEX              |     18.7 |       23.6 |     23.7 |       29.0 |      0.2 |     25.4 |     0.7 |        28.3 |
| GR00T N1.7       |     14.1 |       15.5 |     17.3 |       19.9 |      6.1 |     16.0 | **9.6** |        14.4 |
| Flow Matching    |     12.4 |       11.0 |     13.0 |       18.9 |      1.1 |     18.5 |     1.9 |        22.7 |
| ACT              |      6.7 |        6.5 |      4.7 |        9.0 |      1.5 |     14.2 |     0.0 |        10.8 |
| X-VLA            |      3.8 |        3.5 |      2.8 |        3.7 |      4.2 |      4.4 |     4.2 |         3.6 |
| Diffusion Policy |      2.9 |        1.3 |      2.7 |        1.4 |      0.8 |      7.7 |     0.0 |         6.1 |

## Sim-to-Real

<details>
<summary>Apple Picking</summary>

<table>
<tr>
  <th align="center" width="50%">Simulation</th>
  <th align="center" width="50%">Real Robot</th>
</tr>
<tr>
  <td align="center" width="50%"><video src="https://github.com/user-attachments/assets/35c66e50-741c-4c4b-bcbe-e503329ebc6e" controls preload="none" width="100%"></video></td>
  <td align="center" width="50%"><video src="https://github.com/user-attachments/assets/e4cf9f8a-8422-4a8d-96df-efdfc81776c7" controls preload="none" width="100%"></video></td>
</tr>
</table>

</details>

<details>
<summary>Chair Pushing</summary>

<table>
<tr>
  <th align="center" width="50%">Simulation</th>
  <th align="center" width="50%">Real Robot</th>
</tr>
<tr>
  <td align="center" width="50%"><video src="https://github.com/user-attachments/assets/06216aa4-683e-4b79-9e3a-b8386ce12cf2" controls preload="none" width="100%"></video></td>
  <td align="center" width="50%"><video src="https://github.com/user-attachments/assets/aeacb13d-cb0d-446f-aab1-c823df0465f2" controls preload="none" width="100%"></video></td>
</tr>
</table>

</details>

<details>
<summary>Banana Placement</summary>

<table>
<tr>
  <th align="center" width="50%">Simulation</th>
  <th align="center" width="50%">Real Robot</th>
</tr>
<tr>
  <td align="center" width="50%"><video src="https://github.com/user-attachments/assets/93d04732-6589-4a5e-a70f-42ef9f8ea440" controls preload="none" width="100%"></video></td>
  <td align="center" width="50%"><video src="https://github.com/user-attachments/assets/58e43b21-6869-49cd-b477-8e778cac1aa5" controls preload="none" width="100%"></video></td>
</tr>
</table>

</details>

<details>
<summary>Basket Moving</summary>

<table>
<tr>
  <th align="center" width="50%">Simulation</th>
  <th align="center" width="50%">Real Robot</th>
</tr>
<tr>
  <td align="center" width="50%"><video src="https://github.com/user-attachments/assets/8f6d80cc-e29d-4b69-85fd-850f0b9c5fdc" controls preload="none" width="100%"></video></td>
  <td align="center" width="50%"><video src="https://github.com/user-attachments/assets/717a7a2c-1908-44e2-aef3-597e033a4f4c" controls preload="none" width="100%"></video></td>
</tr>
</table>

</details>

## Community

Join the **HUMANO benchmark 测试群** on WeChat to discuss the benchmark and share feedback.

<table align="center">
  <tr>
    <td align="center"><img src="assets/images/wechat-group-2.png" width="220" alt="WeChat QR code for HUMANO benchmark 测试群 2"></td>
  </tr>
</table>

## Citation

If you use HUMANO in your research, please cite our [technical report](https://arxiv.org/abs/2611.41337).

```bibtex
@article{fu2026humano,
  title         = {{HUMANO}: A Large-Scale Benchmark for Generalist Humanoid Loco-Manipulation},
  author        = {Jiajun Fu and Shuanghao Bai and Youyi Kou and Changjing He and
                   Baohua Yin and Hengtao Li and Jiacheng Liu and Peiyang Li and
                   Yulong Wu and Zijian Yang and Qishen Wang and Mingyang Sun and
                   Junyu Wu and Yao Mu and Badong Chen and Pengxiang Ding},
  year          = {2026},
  journal       = {CoRR},
  volume        = {abs/2611.41337},
  eprint        = {2611.41337},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO},
  doi           = {10.48550/arXiv.2611.41337},
  url           = {https://arxiv.org/abs/2611.41337}
}
```

## License & Acknowledgements

HUMANO code is distributed under the [MIT License](license.md). Some parts are derive from [SIMPLE](https://github.com/physical-superintelligence-lab/SIMPLE). See the [third-party notices](docs/third-party-notices.md) and the terms supplied with the datasets, assets and model weights.

We thank the authors and contributors of the open-source projects, datasets, and models that made HUMANO possible.
