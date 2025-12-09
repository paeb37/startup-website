#!/usr/bin/env python3
"""
Convert a multi-page PDF into high-quality PNGs.
Usage:
    python pdf_to_png.py slides.pdf
Outputs:
    slides-1.png, slides-2.png, ..., slides-N.png
"""

import sys
import os
from pdf2image import convert_from_path

def pdf_to_png(pdf_path, dpi=300):
    base = os.path.splitext(pdf_path)[0]

    # Convert all pages
    pages = convert_from_path(pdf_path, dpi=dpi)

    for i, page in enumerate(pages, start=1):
        out_path = f"{base}-{i}.png"
        page.save(out_path, "PNG")
        print(f"Saved: {out_path}")

if __name__ == "__main__":
    if len(sys.argv) != 2:
        print("Usage: python pdf_to_png.py file.pdf")
        sys.exit(1)

    pdf_to_png(sys.argv[1])
