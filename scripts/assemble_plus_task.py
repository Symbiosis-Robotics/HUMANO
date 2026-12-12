"""Assemble one HUMANO-Plus task from its matching ID task and unpacked delta."""
import argparse
import json
from pathlib import Path
import shutil
import tempfile


def relative_path(text):
    path = Path(text)
    if path.is_absolute() or '..' in path.parts or not path.parts:
        raise ValueError(f'Expected task-relative path: {text!r}')
    return path


def assemble(id_task, delta, output):
    if output.exists():
        raise FileExistsError(output)
    files = {}
    payload = delta / 'payload'
    for item in payload.rglob('*'):
        if item.is_file():
            files[item.relative_to(payload)] = item
    info = json.loads((payload / 'meta/info.json').read_text())
    episodes = [json.loads(row) for row in (payload / 'meta/episodes.jsonl').read_text().splitlines()]
    if [e['episode_index'] for e in episodes] != list(range(info['total_episodes'])):
        raise ValueError('Output metadata must contain contiguous episode indices')
    for line in (delta / 'reuse.txt').read_text().splitlines():
        rel = relative_path(line)
        if rel in files or rel.parts[0] in {'meta', 'process'}:
            raise ValueError(f'Invalid ID reuse entry: {rel}')
        files[rel] = id_task / rel
    views = [key for key, val in info['features'].items() if val['dtype'] == 'video']
    for episode in episodes:
        i = episode['episode_index']
        fields = dict(episode_chunk=i // info['chunks_size'], episode_index=i)
        required = [info['data_path'].format(**fields)]
        required.extend(info['video_path'].format(video_key=view, **fields) for view in views)
        for name in required:
            if relative_path(name) not in files:
                raise ValueError(f'Missing episode file: {name}')
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as temporary:
        stage = Path(temporary) / 'task'
        for rel, source in files.items():
            dest = stage / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, dest)
        stage.rename(output)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for flag in ['--id-task', '--delta', '--output']:
        parser.add_argument(flag, type=Path, required=True)
    assemble(**vars(parser.parse_args()))
