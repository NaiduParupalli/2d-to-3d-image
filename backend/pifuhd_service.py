import os

def generate_3d_model(image_path):
    output_dir = "output"
    os.makedirs(output_dir, exist_ok=True)

    command = f"""
    python -m apps.simple_test \
        -i {image_path} \
        -o {output_dir} \
        -r 512
    """

    os.system(command)

    return os.path.join(output_dir, "result.obj")

