from sentence_transformers import SentenceTransformer
import sys
import json
import os

os.environ["TOKENIZERS_PARALLELISM"] = "false"

model = SentenceTransformer("all-MiniLM-L6-v2")

texts = json.loads(sys.argv[1])

embeddings = model.encode(texts).tolist()

print(json.dumps(embeddings))
