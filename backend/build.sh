#!/bin/bash
set -o errexit

echo "Installing Python dependencies..."
pip install --upgrade pip setuptools wheel

echo "Installing requirements..."
pip install --only-binary :all: pydantic-core==2.10.1 || \
pip install --no-binary pydantic-core pydantic-core==2.10.1 || \
pip install -r requirements.txt --no-cache-dir

echo "Build complete!"
