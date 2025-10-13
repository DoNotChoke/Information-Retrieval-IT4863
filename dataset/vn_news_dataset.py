from dataset.data_processing import DataProcessing
from datasets import load_dataset
import re
import unicodedata
import json
from typing import List, Optional

_WS = re.compile(r'\s+', flags=re.UNICODE)

_PUNCT_SIDE_SPACES = [
    (re.compile(r'\s+([,.;:!?…])'), r'\1'),
    (re.compile(r'([(\[{“‘])\s+'), r'\1'),
    (re.compile(r'\s+([)\]}\]”’])'), r'\1'),
    (re.compile(r'\s+—\s+'), ' — '),
]

def _normalize_text(s: str) -> str:
    if s is None:
        s = ""
    if not isinstance(s, str):
        s = str(s)
    s = unicodedata.normalize('NFKC', s).replace('\xa0', ' ')
    s = _WS.sub(' ', s).strip().lower()
    for pat, repl in _PUNCT_SIDE_SPACES:
        s = pat.sub(repl, s)
    s = re.sub(r'([,.;:!?…])(\S)', r'\1 \2', s)
    return s

class VNDataset(DataProcessing):
    def __init__(self):
        self.dataset = None
        self.processed_dataset = None
        self.load_dataset()

    def load_dataset(self, dataset_name="bkai-foundation-models/NewsCategory"):
        self.dataset = load_dataset(dataset_name)
        self.dataset = self.dataset['train']
        print(f"Dataset loaded: {self.dataset}")

    def process(self):
        def preprocessing(samples):
            text_cols = ['label', 'title', 'sapo', 'content']
            out = {}
            for col in text_cols:
                vals = samples[col]
                out[col] = [_normalize_text(v) for v in vals]
            return out

        self.processed_dataset = self.dataset.map(preprocessing, batched=True, desc="Running preprocessing dataset")

    def convert_to_json(self, use_processed: bool = True) -> Optional[List]:
        if use_processed and self.processed_dataset is None:
            return None
        data = []
        for sample in self.dataset:
            json_sample = {}
            for feature, value in sample.items():
                json_sample[feature] = value
            data.append(json_sample)

        return data

dataset = VNDataset()
dataset.process()
data_json = dataset.convert_to_json()

