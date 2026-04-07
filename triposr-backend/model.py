import os

def generate_3d(image_path):
    command = f"""
    python ../TripoSR/run.py {image_path} \
    --output-dir ../TripoSR/output \
    --model-save-format glb
    """
    os.system(command)
