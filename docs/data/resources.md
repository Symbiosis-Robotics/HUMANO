# Install simulation resources

HUMANO installs simulation resources under `data/resources/`. Install the five base archives and four supplements for the resource files used by the released tasks. The supplements supply additional objects, robot models, scenes, material libraries and corrected model references.

## Download and extract

Run from the HUMANO checkout, extracting the base archives before the supplements.

```bash
mkdir -p data/resources
for name in molmospaces-ithor rigid-objects unitree-g1-urdf humano_material polyfork-kitchen-bin objects-supplement robots-supplement materials-supplement scenes-supplement; do
  archive="resources/$name.zip"
  modelscope download --repo-type dataset SymbiosisRobotics/HUMANO "$archive" --local-dir downloads
  unzip -o "downloads/$archive" -d data/resources/
done
test -f data/resources/objects/articulated/006/output_mjcf/006.xml
test -f data/resources/objects/rigid/apple/apple_001/original/output_usd/apple_001.extracted_visual.usd
```

For Hugging Face, replace the download line with `hf download --repo-type dataset Symbiosis-Robotics/HUMANO "$archive" --local-dir downloads`. Both mirrors provide the same archives.

If the five base archives are already installed, download and extract only `objects-supplement.zip`, `robots-supplement.zip`, `materials-supplement.zip`, and `scenes-supplement.zip`, in that order, using `unzip -o` into `data/resources/`. The supplements add missing files and replace files whose references need correction. Keep all contained paths and model instance names intact. Each supplement includes its file inventory under `package_info/`.

| Supplement | Contents |
| --- | --- |
| `objects-supplement.zip` | Additional rigid instances, articulated models including 006–008, GraspNet resources, meshes, textures and corrected object references. |
| `robots-supplement.zip` | Additional G1 robot MJCF, USD, URDF and mesh resources. |
| `materials-supplement.zip` | Material libraries, textures and the matching HUMANO `material_split.npy` assignments. |
| `scenes-supplement.zip` | Additional scene assets and corrected scene references. |

Download the [task ZIP](../../data/README.md) as well for demonstrations, frozen evaluation configurations, and placement bindings. Install the Python/simulator environment and SONIC components using the [installation guide](../install.md). TensorRT software is required only for configurations that select it.

## Base archives

| Archive | What it installs |
| --- | --- |
| `molmospaces-ithor.zip` | The scene catalog, 90 iTHOR FloorPlans covering 93 room entries, and their referenced THOR models and textures under `scenes/` and `objects/thor/`. |
| `rigid-objects.zip` | 65 rigid object models under `objects/rigid/`: 31 apples, 30 plates and four pens, with the included visual and collision files. |
| `unitree-g1-urdf.zip` | Three G1 URDFs (29-DoF body, Dex3 and whole-body Dex3) and the 52 STL meshes they reference under `robots/g1/`. |
| `humano_material.zip` | The HUMANO matte-brown table material under `materials/vMaterials_2/SolidColor/`. It imports NVIDIA's MDL core definitions. |
| `polyfork-kitchen-bin.zip` | The optional Polyfork Kitchen Bin source GLB and attribution under `objects/source/polyfork/kitchen_bin/`. The GLB has no simulated joint or collision configuration. |
