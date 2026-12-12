# HUMANO data layout

## Download the full dataset

The default benchmark workflow uses the complete dataset. Choose **one** mirror: [Hugging Face](https://huggingface.co/datasets/Symbiosis-Robotics/HUMANO) or [ModelScope](https://www.modelscope.cn/datasets/SymbiosisRobotics/HUMANO). Run the commands from the HUMANO repository root.

| Scope | Tasks | Training demonstrations | Evaluation episodes | Use |
| --- | ---: | ---: | ---: | --- |
| Full dataset | 100 | 5,000 | 20,000 | All-suite experiments |
| Basic suite | 10 | 500 | 2,000 | Suite-level experiments |
| Single task | 1 | 50 | 200 | Debugging and smoke tests |

Each task archive contains 50 training demonstrations, 25 ID episodes, and 25 episodes for each of seven OOD conditions, with frozen evaluation bindings. Task names can recur across suites; always retain the suite directory.

The [HUMANO installation](../docs/install.md) already includes the `hf` CLI. Activate its locked environment and use the existing version; do not upgrade download dependencies inside the simulator environment.

**Hugging Face (default, installed HUMANO environment):**

```bash
source .venv/bin/activate
bash scripts/download_dataset.sh
```

**Standalone downloads or ModelScope:** use a separate download environment so its packages do not change HUMANO's pinned dependencies. Run from the repository root in a new terminal:

```bash
python3 -m venv downloads/venv
source downloads/venv/bin/activate
# Choose one mirror:
pip install -U huggingface_hub
bash scripts/download_dataset.sh
# Or, in this same separate download environment:
# pip install -U modelscope
# bash scripts/download_dataset.sh --source modelscope
```

Return to HUMANO's `.venv` when running simulation or evaluation.

The script selects task ZIPs using `configs/suites/<suite>.json`, downloads them to `downloads/data/<suite>/`, checks that every selected archive is present, and extracts them into `data/`. ZIP extraction checks archive CRCs as files are read. Existing files at the same paths are overwritten; rerunning reuses the download CLI's cache. Simulation resources are separate; install them with the [Simulation Resources Guide](../docs/data/resources.md).

## Download a single suite

```bash
bash scripts/download_dataset.sh --suite basic
# Or use the other mirror:
bash scripts/download_dataset.sh --suite basic --source modelscope
```

Valid suites are `basic`, `advanced`, `spatial`, `long`, `goal`, `condition`, `object`, and `movement`; `--suite all` is the default. Basic selects all ten tasks, including their ID/OOD evaluation episodes and frozen bindings. Run `bash scripts/download_dataset.sh --help` for the supported options.

<a id="download-and-extract-a-task"></a>

## Download a single task

Single-task downloads are useful for debugging data loading and policy integration. For example, download Box Lifting from either mirror:

```bash
archive='data/basic/G1WholebodyGroundBoxPickTeleop.zip'
# Choose one mirror:
hf download Symbiosis-Robotics/HUMANO "$archive" --repo-type dataset --local-dir downloads
# modelscope download --dataset SymbiosisRobotics/HUMANO --include "$archive" --local_dir downloads
unzip -o "downloads/$archive" -d data/
```

For a browser download, use the saved ZIP path in the `unzip` command. Box Lifting extracts to `data/train/basic/G1WholebodyGroundBoxPickTeleop/` and `data/eval/id/basic/G1WholebodyGroundBoxPickTeleop/`, plus OOD data and bindings.

## Extracted layout

| Use | Path under the HUMANO checkout |
| --- | --- |
| Training demonstrations | `data/train/<suite>/<task>/` |
| Assembled HUMANO-Plus demonstrations | `data/train_plus/<condition>/<suite>/<task>/` |
| ID evaluation | `data/eval/id/<suite>/<task>/` |
| OOD evaluation | `data/eval/ood/<dimension>/<suite>/<task>/` |
| Frozen evaluation bindings | `data/cache/bindings/eval/<suite>/<task>/binding_XX/` |

Each extracted task directory is a LeRobot dataset containing Parquet sequences, camera videos, instructions, schema and statistics. Use these fields in your model’s own framework; see [Data Format and Splits](../docs/data/format.md). For evaluation, pass the ID or OOD task directory to `--data-dir`. Each episode supplies an initial state and a configuration that locates its bundled cache. Install the matching robot and scene resources for simulation. See [Evaluation](../docs/benchmark/evaluation.md) for commands.

## Assemble HUMANO-Plus demonstrations

HUMANO-Plus provides a delta ZIP for each training condition and task. Pair
`plus/<condition>/<suite>/<task>.zip` with `data/<suite>/<task>.zip` from the same
revision of the [Hugging Face dataset](https://huggingface.co/datasets/Symbiosis-Robotics/HUMANO)
or the [ModelScope dataset](https://www.modelscope.cn/datasets/SymbiosisRobotics/HUMANO).
Find available tasks in the dataset repository's `plus/manifest.csv`.
Each delta lists reusable ID files in `reuse.txt` and supplies the replacements
and assembled task metadata under `payload/`.

| Condition | Replacements supplied by the Plus ZIP |
| --- | --- |
| `language` | Rewritten instructions, task indices that change, and updated metadata |
| `sensor_noise` | The blurred head RGB videos and task metadata |
| `camera` | Rerendered videos and camera metadata |
| `lighting` | Rerendered videos and lighting metadata |
| `background` | Rerendered videos and scene binding metadata |
| `distractor` | Rerendered videos, simulator state Parquet, and object layout metadata |

The example below assembles the Language variant of Basic BallKick. Run it from
the HUMANO checkout. ModelScope users can download the same two archive paths
into `downloads/` from the dataset's Files page.

```bash
suite=basic
task=G1WholebodyBallKickTeleop
condition=language
id_archive="data/$suite/$task.zip"
plus_archive="plus/$condition/$suite/$task.zip"

hf download Symbiosis-Robotics/HUMANO "$id_archive" "$plus_archive" \
  --repo-type dataset --local-dir downloads
unzip -q "downloads/$id_archive" -d downloads/plus-example/id
unzip -q "downloads/$plus_archive" -d downloads/plus-example/delta

python3 scripts/assemble_plus_task.py \
  --id-task "downloads/plus-example/id/train/$suite/$task" \
  --delta downloads/plus-example/delta \
  --output "data/train_plus/$condition/$suite/$task"
```

If you already have the matching ID task, use
`--id-task "data/train/$suite/$task"` directly. The output is a new directory
that you can load as a LeRobot v2.1 training task. Use the original
`data/eval/` directories for benchmark evaluation.

## Simulation resources

For the ModelScope archive list, download commands and external dependencies, see [Install simulation resources](../docs/data/resources.md).

See the [dataset field reference](../docs/data/format.md#stored-fields) for the stored schema, model inputs and action targets.
