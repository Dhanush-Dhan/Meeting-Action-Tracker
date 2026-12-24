#!/bin/bash
set -o errexit

echo "Installing Python dependencies..."
pip install --upgrade pip setuptools wheel

echo "Installing requirements (binary-only to avoid Rust compilation)..."
pip install --only-binary :all: -r requirements.txt --no-cache-dir

echo "Build complete!"
