"""Validated episode prefixes and the configuration needed to reuse them."""

from __future__ import annotations

import json
import math
import os
from collections.abc import Mapping
from dataclasses import asdict
from pathlib import Path
from typing import Any

from humano.evals.api import EvalConfig, resolve_wbc_controller
from humano.evals.time_budget import load_task_time_budget


def _read_task_stats(stats_path: Path) -> dict[str, bool]:
    if not stats_path.is_file():
        raise RuntimeError(f"Task eval did not write stats: {stats_path}")
    stats: dict[str, bool] = {}
    for line in stats_path.read_text().splitlines():
        key, separator, value = line.partition(":")
        if not separator or not key.startswith("episode_"):
            continue
        normalized = value.strip().lower()
        if normalized not in {"true", "false"}:
            raise ValueError(f"Invalid episode result in {stats_path}: {line}")
        if key in stats:
            raise ValueError(f"Duplicate episode result for {key} in {stats_path}")
        stats[key] = normalized == "true"
    if not stats:
        raise RuntimeError(f"Task eval produced no episode results: {stats_path}")
    return stats


def _read_task_metrics(metrics_path: Path) -> dict[str, dict[str, Any]]:
    if not metrics_path.is_file():
        raise RuntimeError(f"Task eval did not write metrics: {metrics_path}")
    records: dict[str, dict[str, Any]] = {}
    for line_number, line in enumerate(metrics_path.read_text().splitlines(), start=1):
        try:
            record = json.loads(line)
        except json.JSONDecodeError as exc:
            raise ValueError(f"Invalid metric JSON at {metrics_path}:{line_number}") from exc
        if not isinstance(record, dict) or not isinstance(record.get("episode"), str):
            raise ValueError(f"Metric record needs an episode id at {metrics_path}:{line_number}")
        if "fall_detected" not in record and "fell" in record:
            record = {**record, "fall_detected": record["fell"]}
        required = {
            "success",
            "fall_detected",
            "timed_out",
            "termination_reason",
            "completion_time_s",
            "dimensionless_jerk",
        }
        numeric_values = (
            record.get("completion_time_s"),
            record.get("dimensionless_jerk"),
        )
        if (
            not required.issubset(record)
            or not isinstance(record["success"], bool)
            or not isinstance(record["fall_detected"], bool)
            or not isinstance(record["timed_out"], bool)
            or not isinstance(record["termination_reason"], str)
            or record["termination_reason"]
            not in {
                "success",
                "timeout",
                "fall_down",
                "wall_collision",
                "policy_exhausted",
                "ended_without_success",
            }
            or any(
                value is not None
                and (
                    isinstance(value, bool)
                    or not isinstance(value, (int, float))
                    or not math.isfinite(value)
                    or value < 0.0
                )
                for value in numeric_values
            )
        ):
            raise ValueError(f"Invalid metric record at {metrics_path}:{line_number}")
        episode = record["episode"]
        if episode in records:
            raise ValueError(f"Duplicate metric record for {episode} in {metrics_path}")
        records = {
            **records,
            episode: {key: value for key, value in record.items() if key != "episode"},
        }
    if not records:
        raise RuntimeError(f"Task eval produced no metric records: {metrics_path}")
    return records


def resume_settings(config: EvalConfig, options: Mapping[str, Any]) -> dict[str, Any]:
    settings = {
        key: value
        for key, value in asdict(config).items()
        if key not in {"resume", "host", "port", "eval_dir"}
    }
    settings["resume_protocol"] = 1
    settings["seed"] = options.get("seed", config.seed)
    settings["wbc_controller"] = resolve_wbc_controller(config.policy, config.wbc_controller)
    settings["data_dir"] = str(Path(config.data_dir).expanduser().resolve())
    settings["time_budget"] = (
        load_task_time_budget(
            config.env_id,
            Path(config.data_dir),
            Path(config.time_budget_file) if config.time_budget_file else None,
        )
        if config.max_episode_steps is None
        else None
    )
    defaults = {
        "env_step_dt": None,
        "sonic_control_dt": None,
        "fast": False,
        "hand_type": "dex3",
        "movement": False,
        "sonic_handoff_mode": "wbc_sonic_warmup",
        "sonic_warmup_token": "zero",
        "sonic_config": None,
    }
    settings["options"] = {key: options.get(key, value) for key, value in defaults.items()}
    settings["runtime"] = {
        key: os.environ.get(key)
        for key in (
            "HUMANO_EVAL_POLICY_CONFIG",
            "HUMANO_WBC_CONTROLLER",
            "HUMANO_AMO_WEIGHTS_DIR",
            "HUMANO_TWIST2_MODEL_PATH",
            "HUMANO_SONIC_MODE",
            "HUMANO_SONIC_PROVIDER",
            "HUMANO_ACT_STARTUP_MODE",
            "HUMANO_ACT_START_POSE_DRIFT",
            "HUMANO_EVAL_INSTRUCTION_SOURCE",
            "HUMANO_ISAAC_EXPERIENCE",
        )
    }
    return settings


def read_resume_results(
    config: EvalConfig, settings: Mapping[str, Any]
) -> tuple[dict[str, bool], dict[str, dict[str, Any]]] | None:
    directory = Path(config.eval_dir)
    try:
        if json.loads((directory / "eval_resume.json").read_text()) != settings:
            return None
        stats = _read_task_stats(directory / "eval_stats.txt")
        metrics = _read_task_metrics(directory / "eval_metrics.jsonl")
    except (OSError, UnicodeError, RuntimeError, ValueError):
        return None
    expected = tuple(
        f"episode_{index}"
        for index in range(config.episode_start, config.episode_start + len(stats))
    )
    if len(stats) > config.num_episodes or tuple(stats) != expected or tuple(metrics) != expected:
        return None
    if any(stats[key] != metrics[key]["success"] for key in stats):
        return None
    return stats, metrics
