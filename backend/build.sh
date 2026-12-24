#!/bin/bash
set -o errexit

echo "Installing Python dependencies..."
pip install --upgrade pip setuptools wheel

echo "Installing requirements (prefer binary wheels to avoid compilation)..."
pip install --prefer-binary -r requirements.txt

echo "Build complete!"
