# Portfolio preview pipeline (reference scripts)

These scripts produced the redacted, watermarked, image-only pages in `public/samples/`. They are provided for transparency and so previews can be regenerated.
Paths assume a working folder containing `source-folder/` (your original documents), `pdf/` (every document converted to PDF) and `src/`; adjust as needed.

1. `manifest3.py` lists the documents and assigns each a document type from its folder.
2. `scan.py` builds the vocabulary used to tell ordinary words from proper nouns.
3. `engine.py` + `engine3.py` redact **every page**: names (entity detection, a rare-capitalized-word test and filename-derived names), employers, institutions, cities, emails, phone numbers, addresses,
   receipt and A-numbers and web addresses are removed from the PDF text, and all images (logos, photos, scans) are blacked out, **before** the page is rendered. A single diagonal "PrimeEntry" watermark is then added to the image.
4. `run3.py` processes the documents. Each output folder also contains `redacted.txt`, the text left after redaction, for leak checks. Do not deploy those files.

Original documents are never copied into the website. Keep them out of Git and out of the deployed `dist/` folder.
