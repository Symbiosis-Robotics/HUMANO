<!-- <p align="center">
  <img src="resources/branding/logo-full.png" width="300" alt="HUMANO">
</p> -->

<h1 align="center">HUMANO：A Large-Scale Benchmark for Generalist Humanoid Loco-Manipulation
</h1>

<p align="center">
  <a href="#citation">
    <img src="https://img.shields.io/badge/arXiv-Coming%20Soon-b31b1b.svg" alt="arXiv: Coming Soon">
  </a>
  <a href="https://symbiosis-robotics.github.io/HUMANO/">
    <img src="https://img.shields.io/badge/Project-Page-2f80ed.svg" alt="Project Page">
  </a>
  <a href="docs/README.md">
    <img src="https://img.shields.io/badge/Documentation-Guide-brightgreen.svg" alt="Documentation">
  </a>
  <a href="https://www.modelscope.cn/datasets/SymbiosisRobotics/HUMANO">
    <img src="https://img.shields.io/badge/ModelScope-Data-ffcc4d.svg" alt="ModelScope Data">
  </a>
  <a href="https://huggingface.co/datasets/Symbiosis-Robotics/HUMANO">
    <img src="https://img.shields.io/badge/Hugging%20Face-Data-ffcc4d.svg?logo=huggingface&amp;logoColor=black" alt="Hugging Face Data">
  </a>
  <a href="license.md">
    <img src="https://img.shields.io/badge/License-MIT-2f80ed.svg" alt="MIT License">
  </a>
</p>

<p align="center">
  <img src="assets/teaser.png" width="100%" alt="HUMANO teaser">
</p>

HUMANO evaluates how a Unitree G1 coordinates locomotion and manipulation across 100 tasks in eight suites. Use the v1 demonstrations to train a policy, then run its checkpoint on fixed evaluation episodes. HUMANO-Plus tests generalization across seven distribution shifts.

## News & Updates

- [x] **[2026-11-30]** We release the HUMANO dataset ([ModelScope](https://www.modelscope.cn/datasets/SymbiosisRobotics/HUMANO) · [Hugging Face](https://huggingface.co/datasets/Symbiosis-Robotics/HUMANO)) and the training and inference code. Get started with the [data download guide](data/README.md#download-and-extract-a-task), [GR00T N1.7 fine-tuning](docs/gr00t.md#train-a-policy), and [policy inference](docs/gr00t.md#run-inference).

## Using HUMANO


| Goal                                  | Guide                                                                                                                                      |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Set up the environment                | [Install HUMANO, SONIC and simulation assets](docs/install.md)                                                                             |
| Download training and evaluation data | [Task catalog](docs/benchmark/tasks.md) · [Download and extract a task](data/README.md#download-and-extract-a-task) · [v1 observations and action targets](docs/data/v1-fields.md) |
| Train a baseline                      | [Fine-tune GR00T N1.7 on Box Lifting](docs/gr00t.md#train-a-policy)                                                                        |
| Run a checkpoint                      | [Run GR00T inference](docs/gr00t.md#run-inference) or [connect your own policy](docs/quickstart.md)                                        |
| Benchmark a policy                    | [Evaluate across tasks and report ID and HUMANO-Plus results](docs/benchmark/evaluation.md)                                                |

## Citation

The BibTeX entry will accompany the public paper release.

## License and credits

HUMANO code is distributed under the [MIT License](license.md). Portions derive from SIMPLE. See the [third-party notices](docs/third-party-notices.md) and the terms supplied with the datasets, assets and model weights.
