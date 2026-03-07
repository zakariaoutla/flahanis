import re
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

import pandas as pd
import requests
from bs4 import BeautifulSoup

OUTPUT_FILE = "disease_data.csv"
LOCAL_DATASET_ROOT = Path("data/raw/plantvillage")
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".gif", ".tif", ".tiff"}
USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/122.0.0.0 Safari/537.36"
)
DUCKDUCKGO_SEARCH = "https://duckduckgo.com/html/"
TRUSTED_DOMAINS = (
    "wikipedia.org",
    ".edu",
    ".gov",
    "cabi.org",
    "fao.org",
    "cgiar.org",
)

# Curated reliable pages per local disease label to avoid noisy search results.
DISEASE_SOURCE_MAP = {
    "bacterial spot": [
        "https://en.wikipedia.org/wiki/Xanthomonas_campestris_pv._vesicatoria",
    ],
    "early blight": [
        "https://en.wikipedia.org/wiki/Alternaria_solani",
    ],
    "late blight": [
        "https://en.wikipedia.org/wiki/Phytophthora_infestans",
    ],
    "target spot": [
        "https://en.wikipedia.org/wiki/Corynespora_cassiicola",
    ],
    "tomato mosaic virus": [
        "https://en.wikipedia.org/wiki/Tomato_mosaic_virus",
    ],
    "tomato yellowleaf curl virus": [
        "https://en.wikipedia.org/wiki/Tomato_yellow_leaf_curl_virus",
    ],
    "leaf mold": [
        "https://en.wikipedia.org/wiki/Leaf_mold",
    ],
    "septoria leaf spot": [
        "https://en.wikipedia.org/wiki/Septoria_lycopersici",
    ],
    "spider mites two spotted spider mite": [
        "https://en.wikipedia.org/wiki/Tetranychus_urticae",
    ],
}


def _normalize_name(text):
    return " ".join(text.replace("_", " ").replace("-", " ").split()).strip().lower()


def _parse_class_label(class_name):
    if "___" in class_name:
        crop, disease = class_name.split("___", 1)
    else:
        parts = class_name.split("_", 1)
        crop = parts[0]
        disease = parts[1] if len(parts) > 1 else class_name
    return " ".join(crop.replace("_", " ").split()), " ".join(disease.replace("_", " ").split())


def _is_class_folder(folder_path):
    try:
        return any(
            child.is_file() and child.suffix.lower() in IMAGE_EXTENSIONS
            for child in folder_path.iterdir()
        )
    except PermissionError:
        return False


def iter_image_records(dataset_root):
    class_folders = []
    for path in dataset_root.rglob("*"):
        if path.is_dir() and _is_class_folder(path):
            class_folders.append(path)

    seen = set()
    for class_folder in sorted(class_folders):
        class_label = class_folder.name
        crop, disease = _parse_class_label(class_label)

        for image_path in class_folder.iterdir():
            if not image_path.is_file() or image_path.suffix.lower() not in IMAGE_EXTENSIONS:
                continue
            image_key = str(image_path.resolve()).lower()
            if image_key in seen:
                continue
            seen.add(image_key)

            yield {
                "image_path": str(image_path.as_posix()),
                "class_label": class_label,
                "crop": crop,
                "disease_name": disease,
                "is_healthy": disease.lower() == "healthy",
            }


def _extract_ddg_redirect(link):
    if "duckduckgo.com/l/?" not in link:
        return link
    parsed = urlparse(link)
    qs = parse_qs(parsed.query)
    uddg = qs.get("uddg", [""])[0]
    return unquote(uddg) if uddg else ""


def _is_trusted_domain(url):
    host = urlparse(url).netloc.lower()
    return any(host.endswith(domain) or domain in host for domain in TRUSTED_DOMAINS)


def search_reliable_sources(disease_name, crop_name):
    headers = {"User-Agent": USER_AGENT}
    query = f"{disease_name} {crop_name} treatment management prevention organic chemical"

    try:
        response = requests.get(DUCKDUCKGO_SEARCH, params={"q": query}, headers=headers, timeout=30)
        response.raise_for_status()
    except requests.RequestException:
        return []

    soup = BeautifulSoup(response.text, "html.parser")
    links = []
    seen = set()

    for node in soup.select("a.result__a"):
        href = node.get("href", "").strip()
        resolved = _extract_ddg_redirect(href)
        if not resolved or resolved in seen:
            continue
        if not _is_trusted_domain(resolved):
            continue
        seen.add(resolved)
        links.append(resolved)
        if len(links) >= 5:
            break

    return links


def _split_sentences(text):
    return [s.strip() for s in re.split(r"(?<=[.!?])\s+", text) if len(s.strip()) > 30]


def _extract_by_keywords(sentences, keywords):
    matches = [s for s in sentences if any(k in s.lower() for k in keywords)]
    if not matches:
        return ""
    return " ".join(matches[:2])


def extract_treatment_fields(page_text):
    clean_text = " ".join(page_text.split())
    sentences = _split_sentences(clean_text)
    filtered = []
    for sentence in sentences:
        low = sentence.lower()
        if any(token in low for token in ["cookie", "privacy policy", "sign in", "copyright"]):
            continue
        filtered.append(sentence)
    sentences = filtered

    organic = _extract_by_keywords(
        sentences,
        [
            "organic",
            "biological",
            "biocontrol",
            "neem",
            "soap",
            "compost",
            "cultural control",
            "non-chemical",
        ],
    )
    chemical = _extract_by_keywords(
        sentences,
        [
            "chemical",
            "fungicide",
            "insecticide",
            "pesticide",
            "active ingredient",
            "copper",
            "spray",
            "no cure",
            "no treatment",
        ],
    )
    prevention = _extract_by_keywords(
        sentences,
        [
            "prevention",
            "prevent",
            "avoid",
            "rotation",
            "sanitation",
            "resistant",
            "monitoring",
            "management",
            "control",
        ],
    )

    return organic, chemical, prevention


def fetch_treatment_from_source(url):
    headers = {"User-Agent": USER_AGENT}
    try:
        response = requests.get(url, headers=headers, timeout=30)
        response.raise_for_status()
    except requests.RequestException:
        return None

    soup = BeautifulSoup(response.text, "html.parser")
    text = soup.get_text(" ", strip=True)
    organic, chemical, prevention = extract_treatment_fields(text)

    if not (organic or chemical or prevention):
        return None

    return {
        "organic_treatment": organic,
        "chemical_treatment": chemical,
        "prevention_tip": prevention,
        "source_url": url,
        "treatment_source": "reliable_web_source",
    }


def build_treatment_lookup(records):
    unique_pairs = sorted({(r["disease_name"], r["crop"]) for r in records})
    lookup = {}

    for disease_name, crop in unique_pairs:
        key = (_normalize_name(disease_name), _normalize_name(crop))
        if disease_name.lower() == "healthy":
            lookup[key] = {
                "organic_treatment": "",
                "chemical_treatment": "",
                "prevention_tip": "",
                "source_url": "",
                "treatment_source": "not_applicable_healthy",
            }
            continue

        normalized_disease = _normalize_name(disease_name)
        urls = list(DISEASE_SOURCE_MAP.get(normalized_disease, []))
        if not urls:
            urls = search_reliable_sources(disease_name, crop)
        chosen = None
        for url in urls:
            data = fetch_treatment_from_source(url)
            if data:
                chosen = data
                break

        if chosen:
            lookup[key] = chosen
        else:
            lookup[key] = {
                "organic_treatment": "",
                "chemical_treatment": "",
                "prevention_tip": "",
                "source_url": "",
                "treatment_source": "no_reliable_match_found",
            }

    return lookup


def build_dataset_rows(records, treatment_lookup):
    rows = []
    for item in records:
        key = (_normalize_name(item["disease_name"]), _normalize_name(item["crop"]))
        treatment = treatment_lookup.get(
            key,
            {
                "organic_treatment": "",
                "chemical_treatment": "",
                "prevention_tip": "",
                "source_url": "",
                "treatment_source": "no_reliable_match_found",
            },
        )

        rows.append(
            {
                **item,
                "organic_treatment": treatment["organic_treatment"],
                "chemical_treatment": treatment["chemical_treatment"],
                "prevention_tip": treatment["prevention_tip"],
                "source_url": treatment["source_url"],
                "data_source": treatment["treatment_source"],
            }
        )

    return rows


def main():
    if not LOCAL_DATASET_ROOT.exists():
        print(f"Dataset root not found: {LOCAL_DATASET_ROOT}")
        return

    image_records = list(iter_image_records(LOCAL_DATASET_ROOT))
    if not image_records:
        print("No image records found. CSV was not created.")
        return

    treatment_lookup = build_treatment_lookup(image_records)
    rows = build_dataset_rows(image_records, treatment_lookup)

    df = pd.DataFrame(rows).drop_duplicates(subset=["image_path"])
    df.to_csv(OUTPUT_FILE, index=False)

    with_treatment = (
        (df["organic_treatment"].fillna("") != "")
        | (df["chemical_treatment"].fillna("") != "")
        | (df["prevention_tip"].fillna("") != "")
    ).sum()

    print(f"Saved {len(df)} rows to {OUTPUT_FILE}")
    print(f"Rows with treatment/prevention data: {with_treatment}")


if __name__ == "__main__":
    main()
