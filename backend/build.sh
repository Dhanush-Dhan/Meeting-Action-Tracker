#!/bin/bash
set -o errexit

echo "Installing Python dependencies..."
pip install --upgrade pip setuptools wheel

echo "Installing requirements (binary-only to avoid compilation)..."
pip install --only-binary :all: --prefer-binary -r requirements.txt

echo "Build complete!"
