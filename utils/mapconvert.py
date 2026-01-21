#!/usr/bin/env python3

from typing import Dict, Tuple, Iterable
from PIL import Image
from argparse import ArgumentParser
import sys
import os

Color = Tuple[int, int, int]

COLOR_MAP: Dict[Color, int] = {
    (  0,   0,   0): 0,
    (255,   0,   0): 2,
    (  0, 255,   0): 3,
    (  0,   0, 255): 4,
}

def pixel_to_value(pixel: Color, color_map: Dict[Color, int]) -> int:
    """Convert an RGB pixel to a map value."""
    try:
        return color_map[pixel]
    except KeyError:
        raise ValueError(f"Unknown color {pixel}")


def image_to_map(img: Image, color_map: Dict[Color, int]) -> Iterable[int]:
    """Yield map values row-major from an image."""
    w, h = img.size
    for y in range(h):
        for x in range(w):
            yield pixel_to_value(img.getpixel((x, y)), color_map)


def write_js_map(path: str, width: int, height: int, values: Iterable[int]) -> None:
    """Write the map data to a JS file."""
    with open(path, "w") as js:
        js.write(f"MAP_WIDTH = {width};\n")
        js.write(f"MAP_HEIGHT = {height};\n")
        js.write('MAP = [')

        i = 0
        for v in values:
            if i % width == 0:
                js.write('\n    ')
            js.write(f"{v}, ")
            i += 1

        js.write('\n];')


def convert_image_to_js(image_path: str, output_path: str,
                        color_map: Dict[Color, int] = COLOR_MAP) -> None:
    """Convert a map image to a JavaScript file."""
    with Image.open(image_path) as img:
        w, h = img.size
        values = image_to_map(img, color_map)
        write_js_map(output_path, w, h, values)


if __name__ == '__main__':
    parser: ArgumentParser = ArgumentParser(
        description='Convert a small PNG map into a JavaScript array '
                    'compatible with the raycaster.'
    )
    parser.add_argument('input', help='PNG image')
    parser.add_argument('output', help='JavaScript source file')
    convert_image_to_js(sys.argv[1], sys.argv[2])
