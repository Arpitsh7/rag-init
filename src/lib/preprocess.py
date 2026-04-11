import re
from datapdf import all_text

def clean_text(text):
    # Reduce multiple newlines to a single newline
    text = re.sub(r'\n+', '\n', text)
    # Reduce multiple spaces/tabs to a single space (leaving \n alone)
    text = re.sub(r'[ \t]+', ' ', text)
    return text.strip()

cleaned_text = clean_text(all_text)
