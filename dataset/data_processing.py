from abc import ABC, abstractmethod
from typing import Any

class DataProcessing(ABC):
    dataset: Any
    @abstractmethod
    def load_dataset(self, dataset_name):
        pass

    @abstractmethod
    def process(self):
        pass

    @abstractmethod
    def convert_to_json(self):
        pass