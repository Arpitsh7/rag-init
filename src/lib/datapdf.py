import fitz
doc=fitz.open("Arpit Sharma GSOC det")

for page_num,i in enumerate(doc):
    text=page.get_text()
    print(f"\n --- Page {page_num+1} --- \n")
    print(text)
