#!/bin/bash
set -e;mkdir -p ~/ov;cd ~/ov;[ -d v ]||python3 -m venv v;v/bin/pip -q install torch torchaudio omnivoice soundfile
HF_HUB_DISABLE_XET=1 v/bin/hf download k2-fsa/OmniVoice --local-dir model
