import { useState, useEffect, useRef } from "react";

// ── Google Fonts ──────────────────────────────────────────────────────────────
const fontLink = document.createElement("link");
fontLink.rel = "stylesheet";
fontLink.href =
  "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,400&display=swap";
document.head.appendChild(fontLink);

// ── Global Styles ─────────────────────────────────────────────────────────────
const style = document.createElement("style");
style.textContent = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg:       #080c10;
    --bg2:      #0d1520;
    --bg3:      #121e2e;
    --panel:    #0f1b2d;
    --border:   #1e3048;
    --teal:     #00c9b1;
    --teal2:    #00a896;
    --amber:    #f4a147;
    --amber2:   #e07b2a;
    --earth:    #c17f5a;
    --earth2:   #9d5c3a;
    --slate:    #7aa5c8;
    --slate2:   #4d7ea8;
    --green:    #3ecf8e;
    --red:      #e05252;
    --muted:    #3a5068;
    --text:     #d0e4f4;
    --text2:    #7aa5c8;
    --text3:    #4a6a88;
    --font-d:   'Syne', sans-serif;
    --font-b:   'Crimson Pro', serif;
    --font-m:   'DM Mono', monospace;
  }
  html { scroll-behavior: smooth; }
  body { background: var(--bg); color: var(--text); font-family: var(--font-b); }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: var(--bg2); }
  ::-webkit-scrollbar-thumb { background: var(--muted); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: var(--slate2); }
  @keyframes fadeIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
  @keyframes glow { 0%,100% { box-shadow:0 0 12px #00c9b130; } 50% { box-shadow:0 0 28px #00c9b160; } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.5; } }
  @keyframes scanline { 0% { transform:translateY(-100%); } 100% { transform:translateY(100vh); } }
  @keyframes strata { 0% { background-position: 0 0; } 100% { background-position: 0 100px; } }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0; } }
  .fade-in { animation: fadeIn .4s ease both; }
  .glow-box { animation: glow 3s ease-in-out infinite; }
  .btn {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 8px 16px; border-radius: 6px; border: none; cursor: pointer;
    font-family: var(--font-d); font-size: 13px; font-weight: 600;
    transition: all .2s; letter-spacing: .03em;
  }
  .btn-primary { background: var(--teal); color: #080c10; }
  .btn-primary:hover { background: var(--teal2); transform: translateY(-1px); box-shadow: 0 4px 16px #00c9b140; }
  .btn-secondary { background: var(--border); color: var(--text); border: 1px solid var(--muted); }
  .btn-secondary:hover { background: var(--muted); }
  .btn-amber { background: var(--amber); color: #080c10; }
  .btn-amber:hover { background: var(--amber2); transform: translateY(-1px); }
  .card {
    background: var(--panel); border: 1px solid var(--border);
    border-radius: 12px; padding: 20px;
    transition: border-color .2s, transform .2s;
  }
  .card:hover { border-color: var(--muted); }
  .tag {
    display: inline-block; padding: 2px 10px; border-radius: 20px;
    font-family: var(--font-m); font-size: 11px; font-weight: 500;
    letter-spacing: .04em;
  }
  .tag-teal { background: #00c9b115; color: var(--teal); border: 1px solid #00c9b130; }
  .tag-amber { background: #f4a14715; color: var(--amber); border: 1px solid #f4a14730; }
  .tag-earth { background: #c17f5a15; color: var(--earth); border: 1px solid #c17f5a30; }
  .tag-green { background: #3ecf8e15; color: var(--green); border: 1px solid #3ecf8e30; }
  .tag-slate { background: #7aa5c815; color: var(--slate); border: 1px solid #7aa5c830; }
  .tag-red { background: #e0525215; color: var(--red); border: 1px solid #e0525230; }
  progress-bar-inner { display: block; height: 100%; border-radius: 4px; transition: width .8s ease; }
  .mono { font-family: var(--font-m); }
  .syne { font-family: var(--font-d); }
  input, textarea, select {
    background: var(--bg2); border: 1px solid var(--border); color: var(--text);
    border-radius: 8px; padding: 10px 14px; font-family: var(--font-b); font-size: 15px;
    outline: none; width: 100%; transition: border-color .2s;
  }
  input:focus, textarea:focus, select:focus { border-color: var(--teal); }
  textarea { resize: vertical; min-height: 80px; }
  .spinner { width: 20px; height: 20px; border: 2px solid var(--border); border-top-color: var(--teal); border-radius: 50%; animation: spin .7s linear infinite; display: inline-block; }
  .cursor-blink { animation: blink 1s step-end infinite; }
`;
document.head.appendChild(style);

// ── Data ──────────────────────────────────────────────────────────────────────

const LEVELS = [
  {
    id: 1, title: "Foundations", subtitle: "Python · Math · GIS Basics", color: "var(--earth)",
    months: "Months 1–2", icon: "⛰",
    topics: ["Python for geospatial", "NumPy & Pandas mastery", "Coordinate systems & projections", "Spatial data formats (GeoJSON, Shapefile, GeoTIFF)", "SQL & PostGIS basics", "Statistics refresher for spatial data"],
    skills: ["Geospatial Python scripting", "Vector & raster data handling", "Coordinate transformation", "Spatial queries in SQL", "Exploratory spatial analysis"],
    tools: ["Python 3.10+", "GeoPandas", "GDAL/OGR", "QGIS", "PostGIS", "Fiona", "Shapely", "Pyproj"],
    outcomes: ["Ingest, clean, and visualize geospatial datasets", "Perform spatial joins and buffer analysis", "Build a geospatial data pipeline in Python", "Create publication-quality maps with GeoPandas"]
  },
  {
    id: 2, title: "Geospatial Data Science", subtitle: "Raster · Vector · Visualization", color: "var(--teal)",
    months: "Months 3–4", icon: "🗺",
    topics: ["Advanced GeoPandas & Shapely", "Raster analysis with Rasterio", "Spatial statistics (Moran's I, Kriging)", "Interactive mapping (Folium, Plotly)", "Time-series geospatial analysis", "Network analysis with OSMnx"],
    skills: ["Raster/vector geoprocessing", "Spatial interpolation methods", "WebGIS visualization", "Temporal-spatial analysis", "Open Street Map data mining"],
    tools: ["Rasterio", "Folium", "Xarray", "OSMnx", "Scipy", "Scikit-gstat", "Kepler.gl", "DeckGL"],
    outcomes: ["Perform terrain analysis (slope, aspect, curvature)", "Build interactive web maps", "Apply kriging for mineral resource estimation", "Analyze road network connectivity"]
  },
  {
    id: 3, title: "Spatial Machine Learning", subtitle: "Scikit-Learn · Remote Sensing · GEE", color: "var(--slate)",
    months: "Months 5–6", icon: "🛰",
    topics: ["ML fundamentals for spatial data", "Random Forest / XGBoost for geology", "Google Earth Engine (GEE)", "Satellite image preprocessing", "Spectral indices (NDVI, NDWI, NBR)", "Landslide & flood susceptibility modelling"],
    skills: ["Supervised & unsupervised spatial classification", "Earth Engine JavaScript & Python API", "Multispectral image processing", "Feature engineering from satellite data", "Hazard susceptibility mapping"],
    tools: ["Scikit-Learn", "XGBoost", "Google Earth Engine", "Rasterio", "SNAP (ESA)", "ENVI", "SentinelHub", "PyGEOS"],
    outcomes: ["Classify land cover from Sentinel-2 imagery", "Build a landslide susceptibility model", "Automate GEE workflows for change detection", "Publish hazard maps as interactive dashboards"]
  },
  {
    id: 4, title: "GeoAI & Deep Learning", subtitle: "CNNs · U-Net · Transfer Learning", color: "var(--green)",
    months: "Months 7–9", icon: "🧠",
    topics: ["CNNs for image classification", "U-Net for semantic segmentation", "Transfer learning (ResNet, EfficientNet)", "Object detection (YOLO for aerial imagery)", "Graph Neural Networks for geological networks", "Point cloud deep learning (PointNet)"],
    skills: ["Deep learning model training & evaluation", "Semantic segmentation of satellite images", "GPU-accelerated geospatial processing", "Model interpretability (GradCAM)", "Geospatial data augmentation"],
    tools: ["PyTorch", "TensorFlow / Keras", "torchvision", "segmentation_models_pytorch", "Albumentations", "GDAL", "CUDA", "Weights & Biases"],
    outcomes: ["Train U-Net for building/road segmentation", "Detect geological features from aerial LiDAR", "Transfer-learn EfficientNet for rock type classification", "Build a flood mapping pipeline with satellite SAR"]
  },
  {
    id: 5, title: "Advanced GeoAI Applications", subtitle: "Foundation Models · MLOps · Deployment", color: "var(--amber)",
    months: "Months 10–12", icon: "🚀",
    topics: ["Geospatial Foundation Models (Prithvi, CLAY)", "SAR image analysis with deep learning", "MLOps for geospatial pipelines", "Spatiotemporal prediction (LSTM, Transformer)", "LLMs for geological report analysis", "Cloud-native geospatial (STAC, COG, Zarr)"],
    skills: ["Fine-tuning foundation models on geodata", "End-to-end ML pipeline deployment", "STAC catalog management", "Spatiotemporal forecasting", "NLP for scientific literature mining"],
    tools: ["HuggingFace Transformers", "MLflow", "FastAPI", "Docker", "Kubernetes", "STAC API", "Dask", "Ray", "AWS/GCP Geospatial"],
    outcomes: ["Deploy a GeoAI model as a REST API", "Build a change detection pipeline on cloud data", "Fine-tune Prithvi for geological mapping", "Publish a full GeoAI portfolio on GitHub"]
  }
];

const DAILY_TASKS = {
  1: {
    day: 1, week: 1, level: 1,
    objective: "Set up your GeoAI development environment",
    topic: "Python Environment & Geospatial Stack Installation",
    read: { title: "GeoPandas Official Installation Guide", url: "https://geopandas.org/en/stable/getting_started/install.html", time: "20 min" },
    watch: { title: "Setting Up Conda for Geospatial Python – YouTube", url: "https://youtube.com", time: "25 min" },
    practice: `# Day 1 – Environment Setup & First Geospatial Script
import geopandas as gpd
import matplotlib.pyplot as plt
from shapely.geometry import Point

# Load world countries from GeoPandas built-in dataset
world = gpd.read_file(gpd.datasets.get_path('naturalearth_lowres'))

# Filter to a region of interest
asia = world[world['continent'] == 'Asia']

# Basic plot
fig, ax = plt.subplots(1, 1, figsize=(12, 8))
asia.plot(column='pop_est', cmap='YlOrRd', legend=True, ax=ax)
ax.set_title('Asia Population Density', fontsize=16)
plt.tight_layout()
plt.savefig('day01_asia_map.png', dpi=150)
print(f"Countries loaded: {len(world)}, CRS: {world.crs}")`,
    assignment: "Install the full geospatial Python stack (geopandas, rasterio, folium, shapely). Create a map of earthquake epicenters in your country of interest using USGS earthquake data."
  },
  2: {
    day: 2, week: 1, level: 1,
    objective: "Understand coordinate reference systems (CRS) and projections",
    topic: "Spatial Reference Systems – WGS84, UTM, and Web Mercator",
    read: { title: "Pyproj CRS Documentation", url: "https://pyproj4.github.io/pyproj/stable/", time: "30 min" },
    watch: { title: "Coordinate Systems Explained – GIS Geography", url: "https://youtube.com", time: "20 min" },
    practice: `# Day 2 – CRS Transformation in Python
import geopandas as gpd
from pyproj import CRS, Transformer
import pandas as pd
from shapely.geometry import Point

# Create sample geological site data
sites = pd.DataFrame({
    'name': ['Site_A', 'Site_B', 'Site_C', 'Site_D'],
    'lon': [-119.4, -118.8, -120.1, -117.9],
    'lat': [37.2, 36.8, 37.9, 36.5],
    'rock_type': ['granite', 'basalt', 'schist', 'limestone']
})

# Create GeoDataFrame in WGS84
gdf = gpd.GeoDataFrame(
    sites, geometry=gpd.points_from_xy(sites.lon, sites.lat),
    crs="EPSG:4326"
)
print(f"Original CRS: {gdf.crs}")

# Project to UTM Zone 10N for accurate distance calculation
gdf_utm = gdf.to_crs("EPSG:32610")
print(f"Projected CRS: {gdf_utm.crs}")

# Calculate distances between sites in metres
for i, row in gdf_utm.iterrows():
    if i < len(gdf_utm) - 1:
        d = row.geometry.distance(gdf_utm.iloc[i+1].geometry)
        print(f"Distance {row['name']} → {gdf_utm.iloc[i+1]['name']}: {d:.1f} m")`,
    assignment: "Take a CSV of geological field observations (lat/lon). Convert them to 3 different CRS. Calculate the area of a geological polygon in both degrees and square kilometres."
  },
  12: {
    day: 12, week: 2, level: 1,
    objective: "Master spatial indexing and efficient spatial joins",
    topic: "R-Tree Indexing, Spatial Joins, and Proximity Analysis",
    read: { title: "GeoPandas Spatial Joins Tutorial", url: "https://geopandas.org/en/stable/docs/user_guide/mergingdata.html", time: "35 min" },
    watch: { title: "Spatial Indexing with R-Trees – CS Theory", url: "https://youtube.com", time: "18 min" },
    practice: `# Day 12 – Spatial Joins & R-Tree Indexing
import geopandas as gpd
import pandas as pd
from shapely.geometry import Point
import time, random

# Generate synthetic geological samples
n = 5000
samples = gpd.GeoDataFrame({
    'sample_id': range(n),
    'mineral': random.choices(['gold', 'copper', 'iron', 'silver'], k=n),
    'grade_ppm': [round(random.uniform(0.1, 50.0), 2) for _ in range(n)]
}, geometry=[Point(random.uniform(-120, -115), random.uniform(36, 40)) for _ in range(n)],
   crs="EPSG:4326")

# Create geological zones (buffers around key locations)
key_locs = gpd.GeoDataFrame({
    'zone': ['Zone_A', 'Zone_B', 'Zone_C'],
    'geology': ['skarn', 'porphyry', 'epithermal']
}, geometry=gpd.points_from_xy([-118, -117, -119], [38, 37, 39]),
   crs="EPSG:4326")
key_locs_utm = key_locs.to_crs("EPSG:32610")
zones = key_locs_utm.copy()
zones['geometry'] = zones.geometry.buffer(50000)  # 50 km radius
zones = zones.to_crs("EPSG:4326")

# Spatial join – assign each sample to a geological zone
t0 = time.time()
joined = gpd.sjoin(samples, zones[['zone', 'geology', 'geometry']], how='left', predicate='within')
print(f"Spatial join completed in {time.time()-t0:.3f}s")
print(joined.groupby('zone')['grade_ppm'].agg(['mean','count']))`,
    assignment: "Download USGS mineral deposit data and geological map polygons for a state. Perform a spatial join to count mineral occurrences per geological unit. Which unit has the highest gold potential?"
  }
};

const WEEKLY_PROJECTS = [
  {
    week: 1, level: 1, title: "Earthquake Epicenter Analysis",
    description: "Analyze global earthquake data to identify seismically active geological zones.",
    datasets: ["USGS Earthquake Catalog (earthquake.usgs.gov)", "Global Tectonic Plates shapefile"],
    steps: ["Download M≥5.0 earthquakes (past 30 years) via USGS API", "Load & clean data with Pandas", "Spatial join with tectonic plate boundaries", "Compute earthquake density heatmap", "Visualize with Folium interactive map"],
    output: "Interactive HTML map + PDF report with statistics",
    skills: ["GeoPandas", "Folium", "Pandas", "Spatial joins"],
    difficulty: "Beginner", time: "8 hrs", color: "var(--earth)"
  },
  {
    week: 4, level: 2, title: "Landslide Susceptibility Mapping",
    description: "Build a multi-criteria landslide susceptibility model using DEM, geology, and rainfall data.",
    datasets: ["SRTM 30m DEM (USGS EarthExplorer)", "Geological map (USGS)", "NASA TRMM Rainfall", "Historical landslide inventory"],
    steps: ["Derive terrain parameters (slope, aspect, curvature, TPI)", "Preprocess geological and land-use layers", "Apply weighted overlay analysis", "Validate with ROC/AUC against landslide inventory", "Export susceptibility map as GeoTIFF"],
    output: "Landslide susceptibility GeoTIFF + validation report",
    skills: ["Rasterio", "Scipy", "GDAL", "GeoPandas"],
    difficulty: "Intermediate", time: "16 hrs", color: "var(--teal)"
  },
  {
    week: 8, level: 3, title: "Sentinel-2 Land Cover Classification",
    description: "Classify land cover types from multispectral Sentinel-2 imagery using Random Forest.",
    datasets: ["Sentinel-2 L2A via Copernicus Hub", "ESA WorldCover ground truth labels"],
    steps: ["Download & preprocess Sentinel-2 bands (B02–B12)", "Compute spectral indices (NDVI, NDWI, NDBI)", "Extract training samples from WorldCover", "Train Random Forest classifier", "Apply to full scene & accuracy assessment (OA, Kappa)"],
    output: "Classified land cover raster + confusion matrix report",
    skills: ["Rasterio", "Scikit-Learn", "SentinelHub API", "Matplotlib"],
    difficulty: "Intermediate", time: "20 hrs", color: "var(--slate)"
  },
  {
    week: 12, level: 4, title: "U-Net Flood Extent Mapping from SAR",
    description: "Train a U-Net deep learning model to detect flood extent from Sentinel-1 SAR imagery.",
    datasets: ["Sentinel-1 SAR (Copernicus)", "Copernicus Emergency Management flood polygons", "Digital Elevation Model"],
    steps: ["Download pre/post-flood SAR images", "Create binary flood/no-flood masks", "Tile images into 256×256 patches", "Train U-Net with PyTorch", "Evaluate IoU, F1 score", "Deploy inference on new flood event"],
    output: "Trained U-Net model + flood extent GeoTIFF + metrics",
    skills: ["PyTorch", "segmentation_models_pytorch", "Rasterio", "GDAL"],
    difficulty: "Advanced", time: "40 hrs", color: "var(--green)"
  },
  {
    week: 16, level: 5, title: "Geological Lithology Classification with Vision Transformer",
    description: "Fine-tune a Vision Transformer on rock outcrop images for automated lithology mapping.",
    datasets: ["UCMerced Land Use Dataset", "Custom field photos (your own dataset)", "USGS Geological Survey images"],
    steps: ["Curate & label rock type image dataset", "Data augmentation (rotation, flipping, color jitter)", "Fine-tune ViT-Base from HuggingFace", "Evaluate with per-class F1", "Build Gradio inference app", "Package as Docker container"],
    output: "Fine-tuned ViT model + Gradio web demo + Docker image",
    skills: ["HuggingFace Transformers", "PyTorch", "Gradio", "Docker"],
    difficulty: "Advanced", time: "48 hrs", color: "var(--amber)"
  }
];

const MONTHLY_CAPSTONES = [
  {
    month: 1, title: "Geospatial Data Analysis Dashboard",
    description: "Build a full interactive dashboard analysing mineral resources, geology, and terrain across a study area.",
    stack: ["Python", "GeoPandas", "Plotly Dash", "Folium", "PostGIS"],
    deliverables: ["Interactive web dashboard", "GitHub repo with documentation", "LinkedIn post template"],
    color: "var(--earth)"
  },
  {
    month: 3, title: "Land-Use ML Classification Pipeline",
    description: "End-to-end ML pipeline: data ingestion → feature engineering → model training → map output → accuracy report.",
    stack: ["Google Earth Engine", "Scikit-Learn", "XGBoost", "Rasterio", "MLflow"],
    deliverables: ["Trained model (.pkl)", "Automated GEE script", "Accuracy assessment PDF", "GitHub Actions CI pipeline"],
    color: "var(--teal)"
  },
  {
    month: 6, title: "Flood Prediction GeoAI System",
    description: "Build a complete flood susceptibility and real-time prediction system using DEM, rainfall, and satellite SAR.",
    stack: ["PyTorch", "FastAPI", "Docker", "Sentinel Hub", "PostGIS"],
    deliverables: ["REST API endpoint", "Docker container", "Interactive forecast map", "Technical report"],
    color: "var(--slate)"
  },
  {
    month: 9, title: "Change Detection Pipeline for Mining",
    description: "Automated pipeline detecting surface mining changes using bi-temporal Sentinel-2 + deep learning.",
    stack: ["PyTorch", "STAC API", "Dask", "GeoPandas", "AWS S3"],
    deliverables: ["Change detection model", "STAC-powered data pipeline", "Cloud deployment", "Portfolio case study"],
    color: "var(--green)"
  },
  {
    month: 12, title: "Full-Stack GeoAI Application",
    description: "Production-ready GeoAI web application with model serving, geospatial database, and interactive map.",
    stack: ["React + Mapbox", "FastAPI", "PostgreSQL/PostGIS", "PyTorch", "Docker / K8s"],
    deliverables: ["Live deployed application", "Full documentation", "Technical blog post", "Conference presentation"],
    color: "var(--amber)"
  }
];

const RESOURCES = {
  "Python for Geospatial": [
    { type: "free", title: "Geographic Data Science with Python", url: "https://geographicdata.science/book/", time: "40 hrs", level: "Beginner" },
    { type: "free", title: "Automating GIS Processes – University of Helsinki", url: "https://autogis-site.readthedocs.io/", time: "60 hrs", level: "Beginner" },
    { type: "paid", title: "Complete Python Geospatial Bootcamp – Udemy", url: "https://udemy.com", time: "25 hrs", level: "Beginner" },
    { type: "youtube", title: "GeoPandas Full Tutorial – Spatial Thoughts", url: "https://youtube.com", time: "8 hrs", level: "Beginner" },
    { type: "book", title: "Python for Geospatial Analysis – Bonny P. McClain", url: "https://oreilly.com", time: "300 pages", level: "Intermediate" },
    { type: "docs", title: "GeoPandas Documentation", url: "https://geopandas.org", time: "Reference", level: "All" }
  ],
  "Remote Sensing & GEE": [
    { type: "free", title: "Google Earth Engine for Beginners – Coursera (audit)", url: "https://coursera.org", time: "20 hrs", level: "Intermediate" },
    { type: "free", title: "Remote Sensing Image Analysis – MIT OCW", url: "https://ocw.mit.edu", time: "45 hrs", level: "Intermediate" },
    { type: "paid", title: "Satellite Image Analysis with Python – Coursera", url: "https://coursera.org", time: "30 hrs", level: "Intermediate" },
    { type: "youtube", title: "Google Earth Engine Complete Course – GEE Tutorials", url: "https://youtube.com", time: "12 hrs", level: "Intermediate" },
    { type: "book", title: "Remote Sensing Digital Image Analysis – Richards", url: "https://springer.com", time: "450 pages", level: "Advanced" },
    { type: "paper", title: "Google Earth Engine: Planetary-scale geospatial analysis – Gorelick et al.", url: "https://doi.org/10.1016/j.rse.2017.06.031", time: "30 min", level: "Intermediate" }
  ],
  "Machine Learning for Geospatial": [
    { type: "free", title: "Applied ML for Geospatial – Stanford CS231n adapted", url: "https://cs231n.stanford.edu", time: "50 hrs", level: "Intermediate" },
    { type: "free", title: "Fast.ai Practical Deep Learning", url: "https://course.fast.ai", time: "35 hrs", level: "Intermediate" },
    { type: "paid", title: "Machine Learning Specialization – Coursera (DeepLearning.ai)", url: "https://coursera.org", time: "90 hrs", level: "Intermediate" },
    { type: "youtube", title: "Geospatial Deep Learning – 2023 Tutorial Series", url: "https://youtube.com", time: "15 hrs", level: "Intermediate" },
    { type: "book", title: "Deep Learning for the Earth Sciences – Camps-Valls", url: "https://wiley.com", time: "500 pages", level: "Advanced" },
    { type: "paper", title: "Segment Anything Model (SAM) for Remote Sensing – Wang et al. 2023", url: "https://arxiv.org", time: "45 min", level: "Advanced" }
  ]
};

const PROGRESS_SKILLS = [
  { name: "Python for Geospatial", pct: 72, color: "var(--teal)" },
  { name: "GIS & Spatial Analysis", pct: 85, color: "var(--earth)" },
  { name: "Machine Learning", pct: 48, color: "var(--slate)" },
  { name: "Remote Sensing", pct: 35, color: "var(--green)" },
  { name: "Deep Learning / GeoAI", pct: 20, color: "var(--amber)" },
  { name: "Cloud & MLOps", pct: 12, color: "var(--red)" }
];

const PORTFOLIO_PROJECTS = [
  { id: 1, title: "Earthquake Risk Dashboard", status: "complete", month: 1, tags: ["GeoPandas", "Folium", "Dash"], stars: 14 },
  { id: 2, title: "Landslide Susceptibility Model", status: "complete", month: 2, tags: ["Rasterio", "Scikit-Learn", "QGIS"], stars: 27 },
  { id: 3, title: "Sentinel-2 Land Cover Classifier", status: "in-progress", month: 3, tags: ["GEE", "Random Forest", "Python"], stars: 8 },
  { id: 4, title: "Flood Prediction API", status: "planned", month: 6, tags: ["PyTorch", "FastAPI", "Docker"], stars: 0 }
];

const BONUS_RESOURCES = {
  datasets: [
    { name: "USGS EarthExplorer", url: "https://earthexplorer.usgs.gov", desc: "Landsat, Sentinel, DEM data" },
    { name: "Copernicus Open Access Hub", url: "https://scihub.copernicus.eu", desc: "Sentinel-1/2/3/5P data" },
    { name: "OpenTopography", url: "https://opentopography.org", desc: "High-res LiDAR & DEM" },
    { name: "NASA Earthdata", url: "https://earthdata.nasa.gov", desc: "MODIS, VIIRS, GEDI, ICESat-2" },
    { name: "PANGAEA", url: "https://pangaea.de", desc: "Marine & geological datasets" },
    { name: "Global Lithological Map (GLiM)", url: "https://agupubs.onlinelibrary.wiley.com", desc: "Global rock type polygons" }
  ],
  kaggle: [
    { name: "Planet: Understanding the Amazon", desc: "Satellite multi-label classification" },
    { name: "DSTL Satellite Imagery", desc: "Feature detection in satellite images" },
    { name: "Flood Area Segmentation", desc: "U-Net flood mapping challenge" },
    { name: "Earthquake Damage Prediction", desc: "Structural damage classification" },
    { name: "EuroSAT Land Use Recognition", desc: "10-class land use classification" }
  ],
  labs: [
    { name: "NASA Jet Propulsion Laboratory (JPL)", desc: "AI for Earth science, SAR, LiDAR" },
    { name: "ESA Φ-lab (Phi-Lab)", desc: "Deep learning for satellite data" },
    { name: "Microsoft AI for Earth", desc: "Open-source geospatial AI tools" },
    { name: "Google Research – Geo", desc: "Earth Engine, Flood Forecasting" },
    { name: "National Center for Atmospheric Research", desc: "Climate & weather ML" },
    { name: "Stanford Earth AI Lab", desc: "Geology & seismology ML" }
  ]
};

const AI_INITIAL = [
  { role: "assistant", text: "👋 Hello! I'm **GAIA** — your GeoAI Intelligent Assistant. I'm trained to help you navigate the journey from Engineering Geologist to GeoAI Specialist.\n\nI can:\n• Explain geospatial ML concepts in depth\n• Review and debug your Python code\n• Suggest the best next learning resource\n• Walk you through project architectures\n• Answer questions about remote sensing & deep learning\n\nWhat would you like to explore today?" }
];

// ── Icons (inline SVG helpers) ────────────────────────────────────────────────
const Icon = ({ d, size = 16, color = "currentColor", fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

// ── Subcomponents ─────────────────────────────────────────────────────────────

function Sidebar({ active, setActive }) {
  const items = [
    { id: "dashboard", icon: "⬡", label: "Dashboard" },
    { id: "curriculum", icon: "🎓", label: "Mentor Curriculum", badge: "NEW" },
    { id: "roadmap", icon: "◈", label: "Roadmap" },
    { id: "daily", icon: "◷", label: "Daily Tasks" },
    { id: "qgis", icon: "🟩", label: "QGIS Track" },
    { id: "resources", icon: "◎", label: "Resources" },
    { id: "projects", icon: "◉", label: "Projects" },
    { id: "progress", icon: "▣", label: "Analytics" },
    { id: "portfolio", icon: "◫", label: "Portfolio" },
    { id: "mentor", icon: "◈", label: "AI Mentor" },
  ];
  return (
    <div style={{
      width: 220, minHeight: "100vh", background: "var(--bg2)",
      borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column",
      position: "fixed", top: 0, left: 0, zIndex: 100,
      backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 39px, #1e304820 39px, #1e304820 40px)"
    }}>
      {/* Logo */}
      <div style={{ padding: "24px 20px 16px", borderBottom: "1px solid var(--border)" }}>
        <div style={{ fontFamily: "var(--font-d)", fontSize: 22, fontWeight: 800, letterSpacing: "-.02em" }}>
          <span style={{ color: "var(--teal)" }}>Geo</span><span style={{ color: "var(--amber)" }}>AI</span>
        </div>
        <div style={{ fontFamily: "var(--font-m)", fontSize: 10, color: "var(--text3)", letterSpacing: ".12em", marginTop: 2 }}>
          LEARNING PLATFORM
        </div>
      </div>
      {/* User chip */}
      <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg, var(--earth), var(--teal))",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "var(--font-d)", fontWeight: 800, fontSize: 14, color: "#080c10", flexShrink: 0
        }}>EG</div>
        <div>
          <div style={{ fontFamily: "var(--font-d)", fontSize: 13, fontWeight: 700 }}>Engineering Geologist</div>
          <div style={{ fontFamily: "var(--font-m)", fontSize: 10, color: "var(--teal)" }}>→ GeoAI Specialist</div>
        </div>
      </div>
      {/* Nav */}
      <nav style={{ flex: 1, padding: "12px 8px" }}>
        {items.map(it => (
          <button key={it.id} onClick={() => setActive(it.id)}
            style={{
              width: "100%", display: "flex", alignItems: "center", gap: 10,
              padding: "10px 12px", borderRadius: 8, border: "none", cursor: "pointer",
              background: active === it.id ? "linear-gradient(90deg, #00c9b115, #00c9b108)" : "transparent",
              borderLeft: active === it.id ? "2px solid var(--teal)" : "2px solid transparent",
              color: active === it.id ? "var(--teal)" : "var(--text2)",
              fontFamily: "var(--font-d)", fontSize: 13, fontWeight: active === it.id ? 700 : 500,
              transition: "all .18s", textAlign: "left", marginBottom: 2
            }}>
            <span style={{ fontSize: 16, width: 20, textAlign: "center" }}>{it.icon}</span>
            <span style={{ flex: 1 }}>{it.label}</span>
            {it.badge && (
              <span style={{
                background: "var(--green)", color: "#080c10", borderRadius: 4,
                fontFamily: "var(--font-m)", fontSize: 9, fontWeight: 700,
                padding: "1px 5px", letterSpacing: ".06em"
              }}>{it.badge}</span>
            )}
          </button>
        ))}
      </nav>
      {/* Progress indicator */}
      <div style={{ padding: "14px 16px", borderTop: "1px solid var(--border)" }}>
        <div style={{ fontFamily: "var(--font-m)", fontSize: 10, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 6 }}>12-MONTH JOURNEY</div>
        <div style={{ background: "var(--bg3)", borderRadius: 4, height: 6, overflow: "hidden" }}>
          <div style={{ width: "28%", height: "100%", background: "linear-gradient(90deg, var(--earth), var(--teal))", borderRadius: 4 }} />
        </div>
        <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text2)", marginTop: 5 }}>Month 3 of 12 · Level 2</div>
      </div>
    </div>
  );
}

function Header({ page }) {
  const titles = {
    dashboard: ["Smart Learning Dashboard", "Your GeoAI journey at a glance"],
    curriculum: ["Mentor Curriculum", "Step-by-step guided path — exactly what to do, read, watch, and build"],
    roadmap: ["GeoAI Learning Roadmap", "5-level path from Geologist to GeoAI Specialist"],
    daily: ["Daily Learning System", "Today's tasks, readings, and code practice"],
    qgis: ["QGIS Learning Track", "From GUI to PyQGIS automation — your geospatial command centre"],
    resources: ["Learning Resources", "Curated courses, books, papers & documentation"],
    projects: ["Projects & Capstones", "Weekly projects and monthly capstones"],
    progress: ["Progress Analytics", "Skills mastered, hours logged, and growth metrics"],
    portfolio: ["Portfolio Builder", "Your GeoAI project showcase"],
    mentor: ["GAIA – AI Mentor", "Your intelligent GeoAI learning assistant"]
  };
  const [t, s] = titles[page] || ["GeoAI Platform", ""];
  return (
    <div style={{
      padding: "20px 32px", borderBottom: "1px solid var(--border)",
      background: "var(--bg2)", display: "flex", alignItems: "center", justifyContent: "space-between"
    }}>
      <div>
        <h1 style={{ fontFamily: "var(--font-d)", fontSize: 22, fontWeight: 800, letterSpacing: "-.02em" }}>{t}</h1>
        <p style={{ color: "var(--text2)", fontSize: 14, marginTop: 2 }}>{s}</p>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span className="tag tag-teal mono">Day 63 of 365</span>
        <span className="tag tag-amber mono">🔥 12-day streak</span>
      </div>
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function DashboardPage() {
  const stats = [
    { label: "Days Completed", value: "63", unit: "of 365", color: "var(--teal)" },
    { label: "Hours Studied", value: "187", unit: "hrs", color: "var(--amber)" },
    { label: "Projects Built", value: "4", unit: "of 17", color: "var(--green)" },
    { label: "Skills Earned", value: "18", unit: "badges", color: "var(--earth)" }
  ];

  const todayTasks = [
    { done: true, type: "READ", text: "GeoPandas: Spatial joins documentation" },
    { done: true, type: "WATCH", text: "R-Tree spatial indexing — 18 min video" },
    { done: false, type: "CODE", text: "Implement spatial join with mineral data" },
    { done: false, type: "BUILD", text: "Day 63 mini assignment — proximity analysis" }
  ];

  const weekGoals = [
    { done: true, text: "Complete Level 1 – Topic 4: Spatial Statistics" },
    { done: false, text: "Week 4 project: Landslide Susceptibility Map" },
    { done: false, text: "Log 20+ study hours this week" },
    { done: false, text: "Push code to GitHub repository" }
  ];

  return (
    <div className="fade-in" style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {stats.map((s, i) => (
          <div key={i} className="card" style={{ borderTop: `2px solid ${s.color}` }}>
            <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em" }}>{s.label.toUpperCase()}</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: 8 }}>
              <span style={{ fontFamily: "var(--font-d)", fontSize: 36, fontWeight: 800, color: s.color }}>{s.value}</span>
              <span style={{ fontFamily: "var(--font-m)", fontSize: 12, color: "var(--text3)" }}>{s.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 20 }}>
        {/* Today's tasks */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontFamily: "var(--font-d)", fontSize: 16, fontWeight: 700 }}>Today's Tasks <span style={{ color: "var(--text3)", fontWeight: 400 }}>· Day 63</span></h3>
            <span className="tag tag-teal mono">2 / 4 done</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {todayTasks.map((t, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "10px 14px",
                background: t.done ? "#00c9b108" : "var(--bg3)", borderRadius: 8,
                border: `1px solid ${t.done ? "#00c9b130" : "var(--border)"}`,
                opacity: t.done ? 0.7 : 1
              }}>
                <div style={{
                  width: 20, height: 20, borderRadius: "50%", flexShrink: 0,
                  background: t.done ? "var(--teal)" : "var(--bg2)",
                  border: `2px solid ${t.done ? "var(--teal)" : "var(--muted)"}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12
                }}>{t.done ? "✓" : ""}</div>
                <span className="tag tag-slate" style={{ flexShrink: 0, fontSize: 10 }}>{t.type}</span>
                <span style={{ fontSize: 14, textDecoration: t.done ? "line-through" : "none", color: t.done ? "var(--text3)" : "var(--text)" }}>{t.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly goals */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontFamily: "var(--font-d)", fontSize: 16, fontWeight: 700 }}>Week 9 Goals</h3>
            <span className="tag tag-amber mono">1 / 4 done</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {weekGoals.map((g, i) => (
              <div key={i} style={{ display: "flex", gap: 10, padding: "8px 10px", borderRadius: 6, background: g.done ? "#00c9b108" : "transparent" }}>
                <span style={{ color: g.done ? "var(--teal)" : "var(--muted)", flexShrink: 0, marginTop: 1 }}>{g.done ? "✓" : "○"}</span>
                <span style={{ fontSize: 14, color: g.done ? "var(--text3)" : "var(--text)", textDecoration: g.done ? "line-through" : "none" }}>{g.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skills progress */}
      <div className="card">
        <h3 style={{ fontFamily: "var(--font-d)", fontSize: 16, fontWeight: 700, marginBottom: 18 }}>Skills Progress</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px 40px" }}>
          {PROGRESS_SKILLS.map((s, i) => (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontFamily: "var(--font-d)", fontSize: 13, fontWeight: 600 }}>{s.name}</span>
                <span style={{ fontFamily: "var(--font-m)", fontSize: 12, color: s.color }}>{s.pct}%</span>
              </div>
              <div style={{ background: "var(--bg3)", borderRadius: 4, height: 6, overflow: "hidden" }}>
                <div style={{ width: `${s.pct}%`, height: "100%", background: s.color, borderRadius: 4, transition: "width 1s ease" }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline overview */}
      <div className="card">
        <h3 style={{ fontFamily: "var(--font-d)", fontSize: 16, fontWeight: 700, marginBottom: 18 }}>12-Month Learning Timeline</h3>
        <div style={{ display: "flex", gap: 0 }}>
          {[
            { label: "Python & GIS", months: "1–2", color: "var(--earth)", width: "17%" },
            { label: "Spatial DS", months: "3–4", color: "var(--teal)", width: "17%" },
            { label: "Spatial ML", months: "5–6", color: "var(--slate)", width: "17%" },
            { label: "Remote Sensing", months: "7–8", color: "var(--green)", width: "17%" },
            { label: "Deep Learning", months: "9–10", color: "var(--amber)", width: "17%" },
            { label: "Adv GeoAI", months: "11–12", color: "var(--red)", width: "17%" }
          ].map((block, i) => (
            <div key={i} style={{ flex: 1, position: "relative" }}>
              <div style={{
                height: 28, background: block.color, opacity: i < 2 ? 1 : i === 2 ? 0.7 : 0.3,
                borderLeft: i > 0 ? "2px solid var(--bg2)" : "none",
                display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <span style={{ fontFamily: "var(--font-m)", fontSize: 10, color: "#080c10", fontWeight: 700 }}>
                  {i < 2 ? "✓" : i === 2 ? "▶" : ""}
                </span>
              </div>
              <div style={{ padding: "6px 4px" }}>
                <div style={{ fontFamily: "var(--font-d)", fontSize: 11, fontWeight: 700, color: block.color, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{block.label}</div>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 10, color: "var(--text3)" }}>Mo {block.months}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Roadmap ──────────────────────────────────────────────────────────────────
function RoadmapPage() {
  const [expanded, setExpanded] = useState(1);
  return (
    <div className="fade-in" style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ fontFamily: "var(--font-b)", fontStyle: "italic", color: "var(--text2)", marginBottom: 8, fontSize: 16 }}>
        "Your geology expertise is your greatest asset — you already understand the Earth. Now learn to teach machines to see it."
      </div>
      {LEVELS.map(lvl => (
        <div key={lvl.id} className="card" style={{
          borderLeft: `3px solid ${lvl.color}`,
          cursor: "pointer"
        }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}
            onClick={() => setExpanded(expanded === lvl.id ? null : lvl.id)}>
            <div style={{
              width: 44, height: 44, borderRadius: "50%", border: `2px solid ${lvl.color}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              background: `${lvl.color}15`, fontSize: 22, flexShrink: 0
            }}>{lvl.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontFamily: "var(--font-m)", fontSize: 11, color: lvl.color, letterSpacing: ".08em" }}>LEVEL {lvl.id}</span>
                <span className="tag" style={{ background: `${lvl.color}15`, color: lvl.color, border: `1px solid ${lvl.color}30`, fontSize: 10 }}>{lvl.months}</span>
              </div>
              <h3 style={{ fontFamily: "var(--font-d)", fontSize: 18, fontWeight: 800, letterSpacing: "-.01em" }}>{lvl.title}</h3>
              <p style={{ color: "var(--text2)", fontSize: 13 }}>{lvl.subtitle}</p>
            </div>
            <span style={{ color: "var(--text3)", fontSize: 20, transition: "transform .2s", transform: expanded === lvl.id ? "rotate(90deg)" : "none" }}>›</span>
          </div>

          {expanded === lvl.id && (
            <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, animation: "fadeIn .3s ease" }}>
              <div>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 8 }}>TOPICS</div>
                {lvl.topics.map((t, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 14 }}>
                    <span style={{ color: lvl.color, flexShrink: 0 }}>›</span>{t}
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 8 }}>SKILLS GAINED</div>
                {lvl.skills.map((s, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 14 }}>
                    <span style={{ color: "var(--green)", flexShrink: 0 }}>✓</span>{s}
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 8 }}>TOOLS</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {lvl.tools.map((t, i) => (
                    <span key={i} className="tag tag-slate" style={{ fontSize: 11 }}>{t}</span>
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 8 }}>PRACTICAL OUTCOMES</div>
                {lvl.outcomes.map((o, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 14 }}>
                    <span style={{ color: lvl.color, flexShrink: 0 }}>◎</span>{o}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Daily Tasks ──────────────────────────────────────────────────────────────
function DailyPage() {
  const [dayIdx, setDayIdx] = useState(0);
  const days = [1, 2, 12];
  const task = DAILY_TASKS[days[dayIdx]];
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(task.practice).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fade-in" style={{ padding: "28px 32px" }}>
      {/* Day selector */}
      <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
        {days.map((d, i) => (
          <button key={d} className={`btn ${dayIdx === i ? "btn-primary" : "btn-secondary"}`}
            onClick={() => setDayIdx(i)}>Day {d}</button>
        ))}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
          <span className="tag tag-earth mono">Level {task.level}</span>
          <span className="tag tag-slate mono">Week {task.week}</span>
        </div>
      </div>

      {/* Objective banner */}
      <div style={{
        background: "linear-gradient(135deg, #00c9b110, #00a89608)", border: "1px solid #00c9b130",
        borderRadius: 12, padding: "18px 22px", marginBottom: 20
      }}>
        <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--teal)", letterSpacing: ".1em", marginBottom: 6 }}>DAY {task.day} OBJECTIVE</div>
        <h2 style={{ fontFamily: "var(--font-d)", fontSize: 22, fontWeight: 800 }}>{task.objective}</h2>
        <p style={{ color: "var(--text2)", marginTop: 4, fontSize: 15 }}>{task.topic}</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        {/* Read */}
        <div className="card" style={{ borderTop: "2px solid var(--earth)" }}>
          <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--earth)", letterSpacing: ".08em", marginBottom: 10 }}>📖 READ · {task.read.time}</div>
          <p style={{ fontFamily: "var(--font-d)", fontWeight: 600, fontSize: 15, marginBottom: 10 }}>{task.read.title}</p>
          <a href={task.read.url} target="_blank" rel="noreferrer"
            style={{ color: "var(--teal)", fontSize: 13, textDecoration: "none", fontFamily: "var(--font-m)" }}>
            → Open Resource ↗
          </a>
        </div>
        {/* Watch */}
        <div className="card" style={{ borderTop: "2px solid var(--slate)" }}>
          <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--slate)", letterSpacing: ".08em", marginBottom: 10 }}>▶ WATCH · {task.watch.time}</div>
          <p style={{ fontFamily: "var(--font-d)", fontWeight: 600, fontSize: 15, marginBottom: 10 }}>{task.watch.title}</p>
          <a href={task.watch.url} target="_blank" rel="noreferrer"
            style={{ color: "var(--teal)", fontSize: 13, textDecoration: "none", fontFamily: "var(--font-m)" }}>
            → Open Video ↗
          </a>
        </div>
      </div>

      {/* Code practice */}
      <div className="card" style={{ marginBottom: 16, borderTop: "2px solid var(--teal)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--teal)", letterSpacing: ".08em" }}>⌨ CODING PRACTICE</div>
          <button className="btn btn-secondary" onClick={copy} style={{ fontSize: 12, padding: "5px 12px" }}>
            {copied ? "✓ Copied" : "Copy Code"}
          </button>
        </div>
        <pre style={{
          background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8,
          padding: "16px 20px", overflow: "auto", fontSize: 13, lineHeight: 1.7,
          fontFamily: "var(--font-m)", color: "var(--text)", maxHeight: 380
        }}>{task.practice}</pre>
      </div>

      {/* Assignment */}
      <div className="card" style={{ borderLeft: "3px solid var(--amber)", background: "#f4a14708" }}>
        <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--amber)", letterSpacing: ".08em", marginBottom: 8 }}>✦ MINI ASSIGNMENT</div>
        <p style={{ fontSize: 15, lineHeight: 1.6 }}>{task.assignment}</p>
        <button className="btn btn-amber" style={{ marginTop: 14 }}>Mark Complete →</button>
      </div>
    </div>
  );
}

// ─── Resources ────────────────────────────────────────────────────────────────
function ResourcesPage() {
  const [topic, setTopic] = useState("Python for Geospatial");
  const typeStyle = {
    free: "tag-green", paid: "tag-amber", youtube: "tag-red", book: "tag-earth", paper: "tag-teal", docs: "tag-slate"
  };
  const typeLabel = { free: "FREE", paid: "PAID", youtube: "YOUTUBE", book: "BOOK", paper: "PAPER", docs: "DOCS" };

  return (
    <div className="fade-in" style={{ padding: "28px 32px" }}>
      {/* Topic tabs */}
      <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
        {Object.keys(RESOURCES).map(t => (
          <button key={t} className={`btn ${topic === t ? "btn-primary" : "btn-secondary"}`}
            onClick={() => setTopic(t)} style={{ fontSize: 12 }}>{t}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
        {(RESOURCES[topic] || []).map((r, i) => (
          <div key={i} className="card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <span className={`tag ${typeStyle[r.type]}`}>{typeLabel[r.type]}</span>
              <span style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)" }}>{r.time}</span>
            </div>
            <h4 style={{ fontFamily: "var(--font-d)", fontWeight: 700, fontSize: 15, lineHeight: 1.3 }}>{r.title}</h4>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "auto" }}>
              <span className="tag tag-slate" style={{ fontSize: 11 }}>{r.level}</span>
              <a href={r.url} target="_blank" rel="noreferrer"
                style={{ color: "var(--teal)", fontSize: 13, textDecoration: "none", fontFamily: "var(--font-m)" }}>
                Open ↗
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Bonus resources */}
      <div style={{ marginTop: 28 }}>
        <h3 style={{ fontFamily: "var(--font-d)", fontSize: 18, fontWeight: 800, marginBottom: 16 }}>🌐 Bonus: Public Datasets & Communities</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
          <div className="card">
            <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--teal)", letterSpacing: ".08em", marginBottom: 10 }}>PUBLIC DATASETS</div>
            {BONUS_RESOURCES.datasets.map((d, i) => (
              <div key={i} style={{ marginBottom: 8, paddingBottom: 8, borderBottom: i < BONUS_RESOURCES.datasets.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div style={{ fontFamily: "var(--font-d)", fontWeight: 600, fontSize: 13, color: "var(--teal)" }}>{d.name}</div>
                <div style={{ fontSize: 12, color: "var(--text3)" }}>{d.desc}</div>
              </div>
            ))}
          </div>
          <div className="card">
            <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--amber)", letterSpacing: ".08em", marginBottom: 10 }}>KAGGLE COMPETITIONS</div>
            {BONUS_RESOURCES.kaggle.map((k, i) => (
              <div key={i} style={{ marginBottom: 8, paddingBottom: 8, borderBottom: i < BONUS_RESOURCES.kaggle.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div style={{ fontFamily: "var(--font-d)", fontWeight: 600, fontSize: 13 }}>{k.name}</div>
                <div style={{ fontSize: 12, color: "var(--text3)" }}>{k.desc}</div>
              </div>
            ))}
          </div>
          <div className="card">
            <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--green)", letterSpacing: ".08em", marginBottom: 10 }}>RESEARCH LABS</div>
            {BONUS_RESOURCES.labs.map((l, i) => (
              <div key={i} style={{ marginBottom: 8, paddingBottom: 8, borderBottom: i < BONUS_RESOURCES.labs.length - 1 ? "1px solid var(--border)" : "none" }}>
                <div style={{ fontFamily: "var(--font-d)", fontWeight: 600, fontSize: 13, color: "var(--green)" }}>{l.name}</div>
                <div style={{ fontSize: 12, color: "var(--text3)" }}>{l.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────
function ProjectsPage() {
  const [view, setView] = useState("weekly");
  const [expanded, setExpanded] = useState(null);
  const statusColor = { complete: "var(--green)", "in-progress": "var(--amber)", planned: "var(--muted)" };

  return (
    <div className="fade-in" style={{ padding: "28px 32px" }}>
      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <button className={`btn ${view === "weekly" ? "btn-primary" : "btn-secondary"}`} onClick={() => setView("weekly")}>Weekly Projects</button>
        <button className={`btn ${view === "monthly" ? "btn-primary" : "btn-secondary"}`} onClick={() => setView("monthly")}>Monthly Capstones</button>
      </div>

      {view === "weekly" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {WEEKLY_PROJECTS.map(p => (
            <div key={p.week} className="card" style={{ borderLeft: `3px solid ${p.color}`, cursor: "pointer" }}
              onClick={() => setExpanded(expanded === p.week ? null : p.week)}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ fontFamily: "var(--font-d)", fontSize: 28, fontWeight: 800, color: p.color, minWidth: 56 }}>W{p.week}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 8, marginBottom: 4 }}>
                    <span className="tag" style={{ background: `${p.color}15`, color: p.color, border: `1px solid ${p.color}30`, fontSize: 10 }}>LEVEL {p.level}</span>
                    <span className="tag tag-slate" style={{ fontSize: 10 }}>{p.difficulty}</span>
                    <span className="tag tag-amber" style={{ fontSize: 10 }}>⏱ {p.time}</span>
                  </div>
                  <h3 style={{ fontFamily: "var(--font-d)", fontSize: 17, fontWeight: 800 }}>{p.title}</h3>
                  <p style={{ color: "var(--text2)", fontSize: 14, marginTop: 2 }}>{p.description}</p>
                </div>
                <span style={{ color: "var(--text3)", fontSize: 20, transition: "transform .2s", transform: expanded === p.week ? "rotate(90deg)" : "none" }}>›</span>
              </div>
              {expanded === p.week && (
                <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, animation: "fadeIn .3s ease" }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 8 }}>DATASETS</div>
                    {p.datasets.map((d, i) => <div key={i} style={{ fontSize: 13, marginBottom: 4, color: "var(--teal)" }}>• {d}</div>)}
                    <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em", margin: "12px 0 8px" }}>TOOLS</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                      {p.skills.map((s, i) => <span key={i} className="tag tag-slate" style={{ fontSize: 11 }}>{s}</span>)}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 8 }}>PROJECT STEPS</div>
                    {p.steps.map((s, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, fontSize: 13 }}>
                        <span style={{ color: p.color, flexShrink: 0, fontFamily: "var(--font-m)" }}>{i + 1}.</span>{s}
                      </div>
                    ))}
                    <div style={{ marginTop: 12, padding: "10px 14px", background: `${p.color}15`, borderRadius: 8, border: `1px solid ${p.color}30` }}>
                      <span style={{ fontFamily: "var(--font-m)", fontSize: 11, color: p.color }}>OUTPUT: </span>
                      <span style={{ fontSize: 13 }}>{p.output}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {view === "monthly" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {MONTHLY_CAPSTONES.map(c => (
            <div key={c.month} className="card" style={{ borderTop: `2px solid ${c.color}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <span style={{ fontFamily: "var(--font-d)", fontSize: 32, fontWeight: 800, color: c.color, opacity: .6 }}>M{c.month}</span>
                <span className="tag" style={{ background: `${c.color}15`, color: c.color, border: `1px solid ${c.color}30` }}>Month {c.month}</span>
              </div>
              <h3 style={{ fontFamily: "var(--font-d)", fontSize: 17, fontWeight: 800, marginBottom: 8 }}>{c.title}</h3>
              <p style={{ color: "var(--text2)", fontSize: 14, lineHeight: 1.5, marginBottom: 14 }}>{c.description}</p>
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 6 }}>STACK</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {c.stack.map((s, i) => <span key={i} className="tag tag-slate" style={{ fontSize: 11 }}>{s}</span>)}
                </div>
              </div>
              <div>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 6 }}>DELIVERABLES</div>
                {c.deliverables.map((d, i) => (
                  <div key={i} style={{ fontSize: 13, color: "var(--text2)", marginBottom: 4 }}>◎ {d}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Progress Analytics ────────────────────────────────────────────────────────
function ProgressPage() {
  const heatmap = Array.from({ length: 52 }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const idx = w * 7 + d;
      if (idx > 63) return 0;
      return Math.random() > 0.15 ? Math.ceil(Math.random() * 4) : 0;
    })
  );
  const intensityColor = [
    "var(--bg3)", "#1a4a3a", "#245c48", "#2e7a5e", "#3ecf8e"
  ];
  const badges = [
    { name: "Python Pioneer", earned: true, icon: "🐍", desc: "Completed 10 Python geospatial exercises" },
    { name: "CRS Master", earned: true, icon: "🌐", desc: "Projected data across 5 coordinate systems" },
    { name: "Raster Warrior", earned: true, icon: "🗺", desc: "Processed 10+ raster datasets" },
    { name: "Spatial Analyst", earned: true, icon: "📐", desc: "Performed 20+ spatial analyses" },
    { name: "GEE Explorer", earned: false, icon: "🛰", desc: "Complete first GEE workflow" },
    { name: "ML Geologist", earned: false, icon: "🧠", desc: "Train your first spatial ML model" },
    { name: "Deep Earth", earned: false, icon: "⚡", desc: "Deploy a deep learning model on geodata" },
    { name: "GeoAI Architect", earned: false, icon: "🚀", desc: "Complete Month 12 capstone project" }
  ];

  return (
    <div className="fade-in" style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Study streak heatmap */}
      <div className="card">
        <h3 style={{ fontFamily: "var(--font-d)", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Study Activity Heatmap</h3>
        <div style={{ display: "flex", gap: 3, overflowX: "auto", paddingBottom: 4 }}>
          {heatmap.map((week, w) => (
            <div key={w} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {week.map((val, d) => (
                <div key={d} title={`Week ${w + 1}, Day ${d + 1}: ${val} hrs`}
                  style={{
                    width: 12, height: 12, borderRadius: 2,
                    background: intensityColor[val] || intensityColor[0],
                    transition: "transform .1s", cursor: "default"
                  }} />
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 4, alignItems: "center", marginTop: 8, justifyContent: "flex-end" }}>
          <span style={{ fontFamily: "var(--font-m)", fontSize: 10, color: "var(--text3)" }}>Less</span>
          {intensityColor.map((c, i) => <div key={i} style={{ width: 10, height: 10, background: c, borderRadius: 2 }} />)}
          <span style={{ fontFamily: "var(--font-m)", fontSize: 10, color: "var(--text3)" }}>More</span>
        </div>
      </div>

      {/* Skill radar as bars */}
      <div className="card">
        <h3 style={{ fontFamily: "var(--font-d)", fontSize: 16, fontWeight: 700, marginBottom: 18 }}>Skill Mastery</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {PROGRESS_SKILLS.map((s, i) => (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontFamily: "var(--font-d)", fontWeight: 600, fontSize: 14 }}>{s.name}</span>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontFamily: "var(--font-m)", fontSize: 12, color: s.color }}>{s.pct}%</span>
                  <span style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)" }}>
                    {s.pct >= 70 ? "Advanced" : s.pct >= 40 ? "Intermediate" : "Beginner"}
                  </span>
                </div>
              </div>
              <div style={{ background: "var(--bg3)", borderRadius: 6, height: 10, overflow: "hidden", position: "relative" }}>
                <div style={{
                  width: `${s.pct}%`, height: "100%",
                  background: `linear-gradient(90deg, ${s.color}99, ${s.color})`,
                  borderRadius: 6, transition: "width 1.2s ease"
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Badges */}
      <div className="card">
        <h3 style={{ fontFamily: "var(--font-d)", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Achievement Badges</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
          {badges.map((b, i) => (
            <div key={i} style={{
              padding: "14px 12px", borderRadius: 10, textAlign: "center",
              background: b.earned ? "#3ecf8e0a" : "var(--bg3)",
              border: `1px solid ${b.earned ? "#3ecf8e40" : "var(--border)"}`,
              opacity: b.earned ? 1 : 0.5
            }}>
              <div style={{ fontSize: 28, marginBottom: 6, filter: b.earned ? "none" : "grayscale(1)" }}>{b.icon}</div>
              <div style={{ fontFamily: "var(--font-d)", fontWeight: 700, fontSize: 12, color: b.earned ? "var(--green)" : "var(--text3)", marginBottom: 4 }}>{b.name}</div>
              <div style={{ fontSize: 11, color: "var(--text3)", lineHeight: 1.3 }}>{b.desc}</div>
              {b.earned && <div style={{ marginTop: 6, fontFamily: "var(--font-m)", fontSize: 10, color: "var(--green)" }}>✓ EARNED</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Portfolio Builder ────────────────────────────────────────────────────────
function PortfolioPage() {
  const [selected, setSelected] = useState(null);
  const statusLabel = { complete: "Complete", "in-progress": "In Progress", planned: "Planned" };
  const statusTag = { complete: "tag-green", "in-progress": "tag-amber", planned: "tag-slate" };

  const proj = PORTFOLIO_PROJECTS.find(p => p.id === selected);

  const liTemplate = proj ? `🌍 Excited to share my latest GeoAI project: "${proj.title}"!

As part of my journey from Engineering Geologist → GeoAI Specialist, I built a ${proj.title.toLowerCase()} using ${proj.tags.join(", ")}.

Key highlights:
• Applied spatial machine learning to real-world geological data
• Processed satellite/geospatial datasets end-to-end
• Deployed an interactive visualization

The full code is open-source on GitHub. Check it out and let me know what you think!

#GeoAI #RemoteSensing #MachineLearning #Geospatial #Python #DataScience #Geology` : "";

  return (
    <div className="fade-in" style={{ padding: "28px 32px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 20 }}>
        {/* Project list */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <h3 style={{ fontFamily: "var(--font-d)", fontSize: 16, fontWeight: 700 }}>Your Projects</h3>
          {PORTFOLIO_PROJECTS.map(p => (
            <div key={p.id} className="card" style={{ cursor: "pointer", borderLeft: selected === p.id ? "3px solid var(--teal)" : "3px solid transparent" }}
              onClick={() => setSelected(p.id === selected ? null : p.id)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                <h4 style={{ fontFamily: "var(--font-d)", fontWeight: 700, fontSize: 15 }}>{p.title}</h4>
                <span className={`tag ${statusTag[p.status]}`} style={{ fontSize: 11, flexShrink: 0, marginLeft: 8 }}>{statusLabel[p.status]}</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginBottom: 8 }}>
                {p.tags.map((t, i) => <span key={i} className="tag tag-slate" style={{ fontSize: 10 }}>{t}</span>)}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontFamily: "var(--font-m)", fontSize: 12, color: "var(--text3)" }}>Month {p.month}</span>
                {p.stars > 0 && <span style={{ fontFamily: "var(--font-m)", fontSize: 12, color: "var(--amber)" }}>★ {p.stars}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* Right panel */}
        <div>
          {selected && proj ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="card" style={{ borderTop: "2px solid var(--teal)" }}>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--teal)", letterSpacing: ".08em", marginBottom: 10 }}>GITHUB REPO TEMPLATE</div>
                <pre style={{
                  background: "var(--bg)", borderRadius: 8, padding: "12px 16px",
                  fontFamily: "var(--font-m)", fontSize: 12, color: "var(--text2)", lineHeight: 1.6
                }}>{`📁 ${proj.title.toLowerCase().replace(/ /g, "-")}/
├── README.md
├── requirements.txt
├── data/
│   ├── raw/
│   └── processed/
├── notebooks/
│   ├── 01_eda.ipynb
│   ├── 02_preprocessing.ipynb
│   └── 03_modelling.ipynb
├── src/
│   ├── data_loader.py
│   ├── features.py
│   └── model.py
└── outputs/
    └── maps/`}</pre>
              </div>

              <div className="card" style={{ borderTop: "2px solid var(--amber)" }}>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--amber)", letterSpacing: ".08em", marginBottom: 10 }}>LINKEDIN POST TEMPLATE</div>
                <div style={{
                  background: "var(--bg)", borderRadius: 8, padding: "14px 16px",
                  fontFamily: "var(--font-b)", fontSize: 14, lineHeight: 1.7, color: "var(--text2)",
                  whiteSpace: "pre-wrap"
                }}>{liTemplate}</div>
              </div>
            </div>
          ) : (
            <div className="card" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 300, opacity: .6, textAlign: "center" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>◫</div>
              <p style={{ fontFamily: "var(--font-d)", fontSize: 16 }}>Select a project to generate portfolio assets</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── AI Mentor ─────────────────────────────────────────────────────────────────
function MentorPage() {
  const [messages, setMessages] = useState(AI_INITIAL);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streamText, setStreamText] = useState("");
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, streamText]);

  const SYSTEM = `You are GAIA (GeoAI Intelligent Assistant), an expert AI mentor for a professional Engineering Geologist who is learning to become a GeoAI Specialist. 

The learner profile:
- 6 years experience as Engineering Geologist
- Currently working as Data Analyst
- Has Python, statistics, GIS basics
- Learning path: Python for geospatial → Spatial ML → Remote Sensing → Deep Learning → Advanced GeoAI

You help with:
- Explaining geospatial and ML concepts clearly with geological context
- Reviewing and debugging Python/geospatial code
- Recommending the best next learning resources
- Suggesting project ideas and architectures
- Connecting geological domain knowledge to AI techniques

Be concise, technical when needed, and always relate concepts back to geological or geospatial applications. Format code with triple backtick code blocks. Use bullet points for lists. Keep responses focused and practical.`;

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", text: input.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setStreamText("");

    try {
      const apiMessages = [...messages, userMsg].map(m => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.text
      }));

      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM,
          messages: apiMessages
        })
      });
      const data = await res.json();
      const text = data.content?.map(c => c.text || "").join("") || "I couldn't process that. Please try again.";
      setMessages(prev => [...prev, { role: "assistant", text }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "assistant", text: "Connection error. Please check your network and try again." }]);
    }
    setLoading(false);
    setStreamText("");
  };

  const suggestions = [
    "Explain U-Net architecture for flood mapping",
    "How do I choose between Random Forest and XGBoost for lithology classification?",
    "What satellite bands are best for detecting mineral alteration?",
    "Review this GeoPandas spatial join code",
    "What is STAC and why should I learn it?"
  ];

  const renderText = (text) => {
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith("```")) {
        const code = part.replace(/^```[a-z]*\n?/, "").replace(/```$/, "");
        return (
          <pre key={i} style={{
            background: "var(--bg)", borderRadius: 8, padding: "12px 16px", margin: "10px 0",
            fontFamily: "var(--font-m)", fontSize: 13, lineHeight: 1.7,
            overflow: "auto", border: "1px solid var(--border)", color: "var(--teal)"
          }}>{code}</pre>
        );
      }
      return <span key={i} style={{ whiteSpace: "pre-wrap" }}>{part}</span>;
    });
  };

  return (
    <div className="fade-in" style={{ padding: "0", height: "calc(100vh - 73px)", display: "flex", flexDirection: "column" }}>
      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "24px 32px", display: "flex", flexDirection: "column", gap: 16 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: "flex", gap: 12, justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            {m.role === "assistant" && (
              <div style={{
                width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                background: "linear-gradient(135deg, var(--teal), var(--green))",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "var(--font-d)", fontWeight: 800, fontSize: 12, color: "#080c10"
              }}>AI</div>
            )}
            <div style={{
              maxWidth: "74%",
              background: m.role === "user" ? "var(--teal)" : "var(--panel)",
              color: m.role === "user" ? "#080c10" : "var(--text)",
              borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "4px 16px 16px 16px",
              padding: "14px 18px", fontSize: 15, lineHeight: 1.7,
              border: m.role === "assistant" ? "1px solid var(--border)" : "none",
              fontFamily: m.role === "user" ? "var(--font-d)" : "var(--font-b)"
            }}>
              {renderText(m.text)}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
              background: "linear-gradient(135deg, var(--teal), var(--green))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "var(--font-d)", fontWeight: 800, fontSize: 12, color: "#080c10"
            }}>AI</div>
            <div style={{
              background: "var(--panel)", border: "1px solid var(--border)",
              borderRadius: "4px 16px 16px 16px", padding: "14px 18px",
              display: "flex", alignItems: "center", gap: 8
            }}>
              <div className="spinner" />
              <span style={{ color: "var(--text3)", fontFamily: "var(--font-m)", fontSize: 13 }}>GAIA is thinking…</span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Suggestions */}
      <div style={{ padding: "0 32px 10px", display: "flex", gap: 8, flexWrap: "wrap" }}>
        {suggestions.map((s, i) => (
          <button key={i} onClick={() => setInput(s)}
            style={{
              background: "var(--bg3)", border: "1px solid var(--border)", color: "var(--text2)",
              borderRadius: 20, padding: "5px 12px", fontSize: 12, cursor: "pointer",
              fontFamily: "var(--font-b)", transition: "all .15s"
            }}
            onMouseEnter={e => { e.target.style.borderColor = "var(--teal)"; e.target.style.color = "var(--teal)"; }}
            onMouseLeave={e => { e.target.style.borderColor = "var(--border)"; e.target.style.color = "var(--text2)"; }}>
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: "12px 32px 20px", borderTop: "1px solid var(--border)", background: "var(--bg2)" }}>
        <div style={{ display: "flex", gap: 10 }}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder="Ask GAIA anything about GeoAI, geospatial ML, remote sensing, Python code…"
            style={{ minHeight: 52, maxHeight: 140, fontSize: 15, resize: "none" }}
          />
          <button className="btn btn-primary" onClick={send} disabled={loading}
            style={{ height: 52, padding: "0 20px", alignSelf: "flex-end", flexShrink: 0, opacity: loading ? .6 : 1 }}>
            {loading ? <div className="spinner" style={{ width: 16, height: 16 }} /> : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── QGIS Track ───────────────────────────────────────────────────────────────
const QGIS_PHASES = [
  {
    phase: 1, title: "QGIS Core Essentials", months: "Month 1", color: "var(--earth)",
    icon: "🗺", duration: "1 week",
    why: "Build your visual geospatial workspace. Before writing any Python, QGIS lets you instantly see, inspect, and validate your geological data.",
    topics: [
      "Installing QGIS & configuring plugins",
      "Loading vector (Shapefile, GeoJSON) & raster (GeoTIFF) layers",
      "Understanding CRS & on-the-fly reprojection",
      "Attribute table filtering & field calculator",
      "Symbology: single symbol, categorised, graduated, rule-based",
      "Map composer & print layout for geological maps",
      "Basic vector editing: digitising, splitting, merging features"
    ],
    tools: ["QGIS 3.x LTS", "Natural Earth Data", "GADM boundaries", "USGS Shapefiles"],
    project: "Create a styled geological map of a study area with custom symbols for rock types, faults, and mineral deposits. Export as print-ready PDF.",
    resources: [
      { title: "QGIS Training Manual (Official, Free)", url: "https://docs.qgis.org/3.34/en/docs/training_manual/", type: "free", time: "20 hrs" },
      { title: "Spatial Thoughts – QGIS Tutorials & Tips", url: "https://www.qgistutorials.com/", type: "free", time: "15 hrs" },
      { title: "Hans van der Kwast – QGIS for Hydrological Applications", url: "https://youtube.com", type: "youtube", time: "10 hrs" },
      { title: "QGIS Map Design – Anita Graser & Gretchen Peterson", url: "https://locatepress.com", type: "book", time: "200 pages" }
    ]
  },
  {
    phase: 2, title: "QGIS + GDAL: Terrain & Raster Analysis", months: "Month 2", color: "var(--teal)",
    icon: "⛰", duration: "3–4 days",
    why: "Terrain analysis is the bread and butter of engineering geology. QGIS wraps GDAL, GRASS, and SAGA algorithms for DEM analysis without writing a single line of code — yet.",
    topics: [
      "DEM loading & visualisation (hillshade, hypsometric tints)",
      "Terrain derivatives: slope, aspect, curvature, TPI, TRI",
      "Watershed delineation & flow accumulation",
      "Raster calculator for multi-criteria analysis",
      "Raster clipping, resampling, and reprojection",
      "Contour generation & 3D terrain visualisation",
      "SAGA & GRASS algorithms via Processing Toolbox"
    ],
    tools: ["QGIS Processing Toolbox", "GDAL", "GRASS GIS", "SAGA GIS", "SRTM 30m DEM", "OpenTopography LiDAR"],
    project: "Derive a full terrain analysis for a landslide-prone catchment: slope map, flow accumulation, curvature, and a composite susceptibility overlay.",
    resources: [
      { title: "QGIS DEM Analysis – Official Docs", url: "https://docs.qgis.org", type: "docs", time: "Reference" },
      { title: "Hans van der Kwast – DEM & Hydrology Series", url: "https://youtube.com", type: "youtube", time: "8 hrs" },
      { title: "GDAL Documentation", url: "https://gdal.org/en/stable/", type: "docs", time: "Reference" },
      { title: "Open Source GIS: A GRASS Intro – Free PDF", url: "https://grassbook.org", type: "free", time: "6 hrs" }
    ]
  },
  {
    phase: 3, title: "PyQGIS: Python Inside QGIS", months: "Month 3", color: "var(--slate)",
    icon: "🐍", duration: "1 week",
    why: "PyQGIS is the bridge between your GUI skills and Python automation. You can script everything QGIS does — batch process thousands of files, build custom tools, and automate map production.",
    topics: [
      "PyQGIS API overview & QGIS Python Console",
      "Loading layers programmatically (vector & raster)",
      "Iterating features & editing attributes with Python",
      "Running Processing algorithms from Python scripts",
      "Building a standalone PyQGIS script (outside QGIS)",
      "Writing a simple QGIS plugin",
      "Automating map exports (layout manager via Python)"
    ],
    tools: ["PyQGIS", "QGIS Python Console", "Qt Designer", "QGIS Plugin Builder"],
    project: "Write a PyQGIS script that: loads a folder of geological shapefiles, reprojects each to UTM, calculates area, exports a styled map PDF per file — fully automated.",
    resources: [
      { title: "PyQGIS Developer Cookbook (Official)", url: "https://docs.qgis.org/3.34/en/docs/pyqgis_developer_cookbook/", type: "docs", time: "Reference" },
      { title: "Automating Map Workflows with PyQGIS – Spatial Thoughts Course", url: "https://courses.spatialthoughts.com/pyqgis-in-a-day.html", type: "paid", time: "8 hrs" },
      { title: "PyQGIS 101 – Anita Graser Blog Series", url: "https://anitagraser.com/pyqgis-101-introduction-to-qgis-python-programming-for-non-programmers/", type: "free", time: "10 hrs" },
      { title: "QGIS Python Programming Cookbook – Joel Lawhead", url: "https://packt.com", type: "book", time: "320 pages" }
    ]
  },
  {
    phase: 4, title: "QGIS for ML Output Validation", months: "Months 5–12", color: "var(--green)",
    icon: "✓", duration: "Ongoing",
    why: "Every ML model you train produces spatial outputs (GeoTIFF predictions, vector polygons). QGIS is how you visually validate, debug, and communicate those results to stakeholders.",
    topics: [
      "Loading ML prediction rasters & visualising class maps",
      "Accuracy assessment: overlay predictions vs ground truth in QGIS",
      "Editing & correcting ML output polygons",
      "Creating publication-quality figures from ML results",
      "QGIS + PostGIS: connecting to your spatial database",
      "QGIS Server & QField for field validation of AI outputs",
      "Integrating QGIS Atlas for automated reporting"
    ],
    tools: ["QGIS", "PostGIS", "QField (mobile)", "QGIS Server", "Orfeo ToolBox (OTB)", "SCP Plugin"],
    project: "Load your trained U-Net flood prediction output into QGIS. Validate against official flood polygons, calculate accuracy metrics, and produce a final stakeholder report map.",
    resources: [
      { title: "Semi-Automatic Classification Plugin (SCP) – Free", url: "https://fromgistors.blogspot.com/p/semi-automatic-classification-plugin.html", type: "free", time: "8 hrs" },
      { title: "QGIS & PostGIS Integration – BoundlessGeo Tutorials", url: "https://boundlessgeo.com", type: "free", time: "5 hrs" },
      { title: "QField for Fieldwork – Official Docs", url: "https://docs.qfield.org", type: "docs", time: "Reference" },
      { title: "Discover QGIS 3.x – Kurt Menke", url: "https://locatepress.com", type: "book", time: "350 pages" }
    ]
  }
];

const QGIS_DAILY = [
  { day: 1, task: "Install QGIS 3.x LTS + QuickMapServices plugin. Load a world basemap and zoom to your study area. Save as a project file.", type: "SETUP" },
  { day: 2, task: "Download a geological shapefile from USGS. Load into QGIS, inspect the attribute table, and apply categorised symbology by rock type.", type: "VECTOR" },
  { day: 3, task: "Download SRTM 30m DEM from EarthExplorer. Load into QGIS. Generate hillshade, slope, and aspect rasters using the Processing Toolbox.", type: "RASTER" },
  { day: 4, task: "Use the Raster Calculator to create a slope > 30° mask (high landslide risk). Export as GeoTIFF. Overlay with your geological units.", type: "ANALYSIS" },
  { day: 5, task: "Open the QGIS Python Console. Write a script that prints the name and CRS of every layer currently loaded in the project.", type: "PYQGIS" },
  { day: 6, task: "Design a print layout: title, legend, north arrow, scale bar, geological map. Export as a 300 DPI PDF report.", type: "CARTOGRAPHY" },
  { day: 7, task: "Weekly project: Build a complete terrain analysis atlas for a mining study area using all tools from this week.", type: "PROJECT" }
];

const PYQGIS_CODE = `# PyQGIS Example: Batch reproject all shapefiles in a folder
# Run this in QGIS Python Console or as a standalone script

import os
from qgis.core import (QgsVectorLayer, QgsProject,
                        QgsCoordinateReferenceSystem,
                        QgsVectorFileWriter, QgsCoordinateTransformContext)

INPUT_FOLDER  = "/data/geological_maps/raw/"
OUTPUT_FOLDER = "/data/geological_maps/utm/"
TARGET_CRS    = QgsCoordinateReferenceSystem("EPSG:32610")  # UTM Zone 10N

os.makedirs(OUTPUT_FOLDER, exist_ok=True)

for fname in os.listdir(INPUT_FOLDER):
    if not fname.endswith(".shp"):
        continue

    in_path  = os.path.join(INPUT_FOLDER, fname)
    out_path = os.path.join(OUTPUT_FOLDER, fname.replace(".shp", "_UTM.shp"))

    layer = QgsVectorLayer(in_path, fname[:-4], "ogr")
    if not layer.isValid():
        print(f"  ✗ Could not load: {fname}")
        continue

    opts = QgsVectorFileWriter.SaveVectorOptions()
    opts.driverName = "ESRI Shapefile"
    opts.ct = QgsCoordinateTransform(
        layer.crs(), TARGET_CRS,
        QgsCoordinateTransformContext()
    )

    err, msg = QgsVectorFileWriter.writeAsVectorFormatV3(
        layer, out_path, QgsCoordinateTransformContext(), opts
    )
    status = "✓" if err == QgsVectorFileWriter.NoError else "✗"
    print(f"  {status} {fname} → UTM saved")

print("\\nAll files reprojected to UTM Zone 10N.")`;

function QGISPage() {
  const [activePhase, setActivePhase] = useState(1);
  const [copied, setCopied] = useState(false);
  const phase = QGIS_PHASES.find(p => p.phase === activePhase);
  const typeTag = { free: "tag-green", paid: "tag-amber", youtube: "tag-red", book: "tag-earth", docs: "tag-slate" };
  const typeLabel = { free: "FREE", paid: "PAID", youtube: "YOUTUBE", book: "BOOK", docs: "DOCS" };

  const copy = () => {
    navigator.clipboard?.writeText(PYQGIS_CODE).catch(() => {});
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fade-in" style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: 24 }}>

      {/* Banner */}
      <div style={{
        background: "linear-gradient(135deg, #3ecf8e10, #00c9b110, #c17f5a08)",
        border: "1px solid #3ecf8e30", borderRadius: 14, padding: "20px 24px",
        display: "flex", alignItems: "center", gap: 20
      }}>
        <div style={{ fontSize: 52 }}>🟩</div>
        <div>
          <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--green)", letterSpacing: ".1em", marginBottom: 4 }}>
            DEDICATED LEARNING TRACK
          </div>
          <h2 style={{ fontFamily: "var(--font-d)", fontSize: 22, fontWeight: 800, marginBottom: 6 }}>
            QGIS — Your Geospatial Command Centre
          </h2>
          <p style={{ color: "var(--text2)", fontSize: 15, lineHeight: 1.6, maxWidth: 680 }}>
            QGIS is your visual sandbox, validation tool, and automation engine. Use it alongside Python — 
            <em style={{ color: "var(--text)" }}> QGIS to explore & validate, Python to automate & scale.</em> Together they cover everything in your GeoAI roadmap.
          </p>
        </div>
        <div style={{ marginLeft: "auto", textAlign: "right", flexShrink: 0 }}>
          <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)" }}>QGIS VERSION</div>
          <div style={{ fontFamily: "var(--font-d)", fontSize: 20, fontWeight: 800, color: "var(--green)" }}>3.x LTS</div>
          <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", marginTop: 4 }}>Long Term Release</div>
        </div>
      </div>

      {/* Philosophy strip */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {[
          { icon: "👁", title: "See Before You Code", desc: "Inspect, validate, and understand your geological data visually before writing Python scripts." },
          { icon: "🔗", title: "QGIS + Python = Power", desc: "PyQGIS automates everything the GUI does — batch process thousands of files, build plugins, generate maps." },
          { icon: "✓", title: "Validate ML Outputs", desc: "Every model you train produces spatial files. QGIS is how you debug and communicate AI results." }
        ].map((item, i) => (
          <div key={i} className="card" style={{ textAlign: "center", padding: "18px 16px" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{item.icon}</div>
            <div style={{ fontFamily: "var(--font-d)", fontWeight: 700, fontSize: 14, color: "var(--teal)", marginBottom: 6 }}>{item.title}</div>
            <div style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.5 }}>{item.desc}</div>
          </div>
        ))}
      </div>

      {/* Phase tabs */}
      <div>
        <div style={{ display: "flex", gap: 8, marginBottom: 18, flexWrap: "wrap" }}>
          {QGIS_PHASES.map(p => (
            <button key={p.phase}
              className={`btn ${activePhase === p.phase ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setActivePhase(p.phase)}
              style={{ fontSize: 12 }}>
              {p.icon} Phase {p.phase}: {p.title}
            </button>
          ))}
        </div>

        {phase && (
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 18, animation: "fadeIn .3s ease" }}>
            {/* Left col */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div className="card" style={{ borderLeft: `3px solid ${phase.color}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: phase.color, letterSpacing: ".08em", marginBottom: 4 }}>
                      PHASE {phase.phase} · {phase.months} · {phase.duration}
                    </div>
                    <h3 style={{ fontFamily: "var(--font-d)", fontSize: 19, fontWeight: 800 }}>{phase.title}</h3>
                  </div>
                  <span style={{ fontSize: 32 }}>{phase.icon}</span>
                </div>
                <div style={{
                  background: `${phase.color}0f`, border: `1px solid ${phase.color}25`,
                  borderRadius: 8, padding: "12px 14px", marginBottom: 14,
                  fontFamily: "var(--font-b)", fontStyle: "italic", fontSize: 14, lineHeight: 1.6, color: "var(--text2)"
                }}>
                  💡 {phase.why}
                </div>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 10 }}>TOPICS COVERED</div>
                {phase.topics.map((t, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, marginBottom: 7, fontSize: 14 }}>
                    <span style={{ color: phase.color, flexShrink: 0 }}>›</span>{t}
                  </div>
                ))}
              </div>

              {/* Tools */}
              <div className="card">
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 10 }}>TOOLS & DATA</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {phase.tools.map((t, i) => <span key={i} className="tag tag-slate" style={{ fontSize: 11 }}>{t}</span>)}
                </div>
              </div>

              {/* Phase project */}
              <div className="card" style={{ background: `${phase.color}08`, border: `1px solid ${phase.color}30` }}>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: phase.color, letterSpacing: ".08em", marginBottom: 8 }}>🔨 PHASE PROJECT</div>
                <p style={{ fontSize: 14, lineHeight: 1.6 }}>{phase.project}</p>
                <button className="btn btn-secondary" style={{ marginTop: 12, fontSize: 12 }}>Add to Portfolio →</button>
              </div>
            </div>

            {/* Right col */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {/* Resources */}
              <div className="card">
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 12 }}>LEARNING RESOURCES</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {phase.resources.map((r, i) => (
                    <div key={i} style={{ padding: "12px 14px", background: "var(--bg3)", borderRadius: 8, border: "1px solid var(--border)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <span className={`tag ${typeTag[r.type]}`} style={{ fontSize: 10 }}>{typeLabel[r.type]}</span>
                        <span style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)" }}>{r.time}</span>
                      </div>
                      <div style={{ fontFamily: "var(--font-d)", fontWeight: 600, fontSize: 13, marginBottom: 6 }}>{r.title}</div>
                      <a href={r.url} target="_blank" rel="noreferrer"
                        style={{ fontFamily: "var(--font-m)", fontSize: 12, color: "var(--teal)", textDecoration: "none" }}>
                        Open ↗
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 7-day plan */}
      <div className="card">
        <h3 style={{ fontFamily: "var(--font-d)", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>7-Day QGIS Kickstart Plan</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 10 }}>
          {QGIS_DAILY.map((d, i) => {
            const typeColors = { SETUP: "var(--teal)", VECTOR: "var(--earth)", RASTER: "var(--slate)", ANALYSIS: "var(--amber)", PYQGIS: "var(--green)", CARTOGRAPHY: "var(--text2)", PROJECT: "var(--red)" };
            const c = typeColors[d.type] || "var(--teal)";
            return (
              <div key={i} style={{
                background: "var(--bg3)", border: `1px solid ${c}40`,
                borderTop: `2px solid ${c}`, borderRadius: 8, padding: "12px 10px"
              }}>
                <div style={{ fontFamily: "var(--font-d)", fontWeight: 800, fontSize: 18, color: c, marginBottom: 4 }}>D{d.day}</div>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 10, color: c, marginBottom: 6, letterSpacing: ".06em" }}>{d.type}</div>
                <div style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.5 }}>{d.task}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* PyQGIS code */}
      <div className="card" style={{ borderTop: "2px solid var(--green)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div>
            <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--green)", letterSpacing: ".08em", marginBottom: 4 }}>PYQGIS CODE EXAMPLE</div>
            <h4 style={{ fontFamily: "var(--font-d)", fontWeight: 700, fontSize: 15 }}>Batch Reproject Geological Shapefiles</h4>
          </div>
          <button className="btn btn-secondary" onClick={copy} style={{ fontSize: 12, padding: "6px 14px" }}>
            {copied ? "✓ Copied" : "Copy Code"}
          </button>
        </div>
        <pre style={{
          background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8,
          padding: "16px 20px", overflow: "auto", fontSize: 13, lineHeight: 1.7,
          fontFamily: "var(--font-m)", color: "var(--text)", maxHeight: 420
        }}>{PYQGIS_CODE}</pre>
      </div>

      {/* QGIS skill progress */}
      <div className="card">
        <h3 style={{ fontFamily: "var(--font-d)", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Your QGIS Skill Progress</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[
            { name: "QGIS Core (layers, CRS, symbology)", pct: 80, color: "var(--earth)" },
            { name: "Terrain & Raster Analysis (GDAL/SAGA/GRASS)", pct: 65, color: "var(--teal)" },
            { name: "PyQGIS Scripting & Automation", pct: 30, color: "var(--green)" },
            { name: "QGIS for ML Output Validation", pct: 15, color: "var(--amber)" },
            { name: "QGIS Server & QField (Field Validation)", pct: 5, color: "var(--slate)" }
          ].map((s, i) => (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ fontFamily: "var(--font-d)", fontWeight: 600, fontSize: 13 }}>{s.name}</span>
                <span style={{ fontFamily: "var(--font-m)", fontSize: 12, color: s.color }}>{s.pct}%</span>
              </div>
              <div style={{ background: "var(--bg3)", borderRadius: 6, height: 8, overflow: "hidden" }}>
                <div style={{ width: `${s.pct}%`, height: "100%", background: `linear-gradient(90deg, ${s.color}99, ${s.color})`, borderRadius: 6 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Mentor Curriculum ────────────────────────────────────────────────────────

const CURRICULUM = [
  // ── PHASE 1 ──────────────────────────────────────────────────────────────
  {
    phase: 1, phaseTitle: "Python & Geospatial Foundations", months: "Months 1–2",
    color: "var(--earth)", icon: "⛰",
    mentorNote: "Before anything else, you need a rock-solid Python geospatial foundation. Your geology experience already gives you domain intuition — now let's give you the coding muscle. Start with Spatial Thoughts; Ujaval Gandhi is arguably the best free teacher in this space.",
    steps: [
      {
        id: "s1", type: "COURSE", order: 1,
        title: "Python Foundation for Spatial Analysis",
        author: "Ujaval Gandhi – Spatial Thoughts",
        platform: "Spatial Thoughts (Free)",
        url: "https://courses.spatialthoughts.com/python-foundation.html",
        duration: "~30 hrs", cost: "FREE",
        mentorSays: "This is your first course. Ujaval Gandhi built this specifically for GIS professionals moving into Python. It's free, thorough, and starts from absolute basics. Complete every exercise. Don't skip.",
        why: "Bridges your GIS knowledge to Python — teaches you Pandas, GeoPandas, Shapely, and Rasterio through real geospatial examples.",
        outcome: "You can write Python scripts to load, clean, transform, and analyse vector and raster geospatial data."
      },
      {
        id: "s2", type: "COURSE", order: 2,
        title: "Introduction to QGIS",
        author: "Ujaval Gandhi – Spatial Thoughts",
        platform: "Spatial Thoughts (Free)",
        url: "https://courses.spatialthoughts.com/introduction-to-qgis.html",
        duration: "~20 hrs", cost: "FREE",
        mentorSays: "Do this in parallel with Step 1. QGIS is your visual canvas for understanding spatial data before you code it. After every Python script you write, open the output in QGIS to verify it. This habit will save you hours of debugging.",
        why: "Establishes your visual geospatial workspace. Essential for validating Python outputs and understanding CRS, symbology, and layer operations intuitively.",
        outcome: "You can load, style, and analyse vector/raster data in QGIS, create professional geological maps, and export to PDF."
      },
      {
        id: "s3", type: "COURSE", order: 3,
        title: "Spatial Analysis & Geospatial Data Science with Python",
        author: "Aziz Karimov",
        platform: "Udemy (Paid ~$15)",
        url: "https://www.udemy.com/course/spatial-data-science-with-python/",
        duration: "~25 hrs", cost: "~$15 USD",
        mentorSays: "Now reinforce everything with this project-based Udemy course. It fills gaps in GeoPandas, geocoding, Folium interactive maps, and OpenStreetMap data. Buy it during a Udemy sale — they run constantly.",
        why: "Hands-on projects with real datasets. Covers GeoPandas, Folium, geocoding, proximity analysis, and interactive visualization — all essential tools.",
        outcome: "You can build interactive geospatial web maps, perform proximity analysis, and geocode field data programmatically."
      },
      {
        id: "s4", type: "BOOK", order: 4,
        title: "Geographic Data Science with Python",
        author: "Sergio Rey, Dani Arribas-Bel, Levi John Wolf",
        platform: "Free Online Book",
        url: "https://geographicdata.science/book/",
        duration: "Read Chapters 1–6", cost: "FREE",
        mentorSays: "Don't read this cover to cover — read Chapters 1 through 6 alongside your courses. This is the academic companion that gives you the 'why' behind spatial statistics and exploratory spatial analysis. Your geology brain will love the rigour.",
        why: "Academic-level spatial statistics (Moran's I, spatial autocorrelation, ESDA) written for Python practitioners. Directly applicable to geological mapping.",
        outcome: "You understand spatial statistics, can run ESDA on geological datasets, and can explain spatial patterns quantitatively."
      },
      {
        id: "s5", type: "PROJECT", order: 5,
        title: "Phase 1 Project: Geological Hazard Dashboard",
        author: "Self-directed",
        platform: "Your GitHub",
        url: "https://earthquake.usgs.gov/fdsnws/event/1/",
        duration: "~2 weeks", cost: "FREE",
        mentorSays: "Build this before moving on. Push it to GitHub with a README. This is your first portfolio piece. Use USGS earthquake data + geological map from your country. Make it interactive with Folium.",
        why: "Integrates everything from Phase 1. Demonstrates Python, GeoPandas, QGIS, and interactive mapping in one cohesive project.",
        outcome: "Interactive HTML map + GitHub repository with full documentation. First portfolio entry complete."
      }
    ]
  },
  // ── PHASE 2 ──────────────────────────────────────────────────────────────
  {
    phase: 2, phaseTitle: "Advanced QGIS & Geospatial Data Science", months: "Months 3–4",
    color: "var(--teal)", icon: "🗺",
    mentorNote: "Now we go deeper into QGIS automation and raster analysis, while expanding your Python spatial data science skills. By the end of this phase you will be automating GIS workflows in Python that would take a GIS analyst days to do manually.",
    steps: [
      {
        id: "s6", type: "COURSE", order: 6,
        title: "Advanced QGIS — Automating GIS Workflows",
        author: "Ujaval Gandhi – Spatial Thoughts",
        platform: "Spatial Thoughts (Free)",
        url: "https://courses.spatialthoughts.com/advanced-qgis.html",
        duration: "~25 hrs", cost: "FREE",
        mentorSays: "This course teaches you QGIS Processing Framework, Model Builder, and expressions. This is where QGIS becomes a serious analytical tool, not just a viewer. The automation skills here directly map to Python geoprocessing.",
        why: "QGIS Processing Framework, model builder, and advanced expressions. Direct pathway to PyQGIS automation and batch processing.",
        outcome: "You can automate multi-step GIS workflows, build QGIS models, and process large datasets without manual intervention."
      },
      {
        id: "s7", type: "COURSE", order: 7,
        title: "PyQGIS Masterclass — Customizing QGIS with Python",
        author: "Ujaval Gandhi – Spatial Thoughts",
        platform: "Spatial Thoughts (Free)",
        url: "https://courses.spatialthoughts.com/pyqgis-masterclass.html",
        duration: "~30 hrs", cost: "FREE",
        mentorSays: "This is the bridge between QGIS and Python. After this, you can script everything — batch reprojection of 10,000 files, automated map generation, custom tools. This is a genuine professional skill that most geologists don't have.",
        why: "Full PyQGIS API: scripting layers, processing algorithms, plugin development, and GUI automation. The Python bridge for all QGIS operations.",
        outcome: "You can write PyQGIS scripts to automate any QGIS operation, build custom plugins, and generate hundreds of maps programmatically."
      },
      {
        id: "s8", type: "COURSE", order: 8,
        title: "Mapping and Data Visualization with Python",
        author: "Ujaval Gandhi – Spatial Thoughts",
        platform: "Spatial Thoughts (Free)",
        url: "https://courses.spatialthoughts.com/python-dataviz.html",
        duration: "~20 hrs", cost: "FREE",
        mentorSays: "Visualization is how you communicate insights to non-technical stakeholders — geologists, engineers, mine managers. This course teaches Matplotlib, Folium, Plotly and Xarray for raster visualizations. Essential for your reports.",
        why: "Covers Matplotlib, Folium, Plotly, Xarray, and Rioxarray for publication-quality maps and interactive dashboards.",
        outcome: "You can produce publication-quality geological maps, interactive web dashboards, and animated time-series visualizations."
      },
      {
        id: "s9", type: "BOOK", order: 9,
        title: "QGIS Map Design (2nd Edition)",
        author: "Anita Graser & Gretchen N. Peterson",
        platform: "Locate Press (Paid ~$35)",
        url: "https://locatepress.com/book/qmd2",
        duration: "Read Chapters 1–5", cost: "~$35 USD",
        mentorSays: "Your geological maps need to look professional. This book teaches you advanced QGIS cartography — custom symbols, rule-based rendering, atlas generation. Chapters 1–5 are essential. Use your own geological datasets as practice data.",
        why: "Advanced QGIS cartography for publication-quality geological maps. Rule-based symbology, atlas generation, and custom styles.",
        outcome: "Your geological maps look like published survey reports. You can auto-generate multi-page geological atlas documents."
      },
      {
        id: "s10", type: "PROJECT", order: 10,
        title: "Phase 2 Project: Automated Terrain Analysis Pipeline",
        author: "Self-directed",
        platform: "Your GitHub",
        url: "https://opentopography.org/",
        duration: "~2 weeks", cost: "FREE",
        mentorSays: "Build a fully automated terrain analysis pipeline using PyQGIS + Python. Input: any SRTM DEM. Output: slope, aspect, hillshade, curvature, TPI maps — all automatically generated and exported. This demonstrates automation skills employers want.",
        why: "Combines PyQGIS, GDAL, Rasterio and QGIS Processing into one production-grade pipeline. Directly applicable to mining and hazard assessment work.",
        outcome: "Automated Python script + GitHub repo. Takes a DEM as input and produces a full terrain analysis report automatically."
      }
    ]
  },
  // ── PHASE 3 ──────────────────────────────────────────────────────────────
  {
    phase: 3, phaseTitle: "Remote Sensing & Google Earth Engine", months: "Months 5–6",
    color: "var(--slate)", icon: "🛰",
    mentorNote: "This is where you go from desktop geospatial to planetary-scale analysis. Google Earth Engine has over 35 petabytes of satellite data and you can process it all for free in your browser. For a geologist, this is transformative — you can now analyse global geological change from a laptop.",
    steps: [
      {
        id: "s11", type: "COURSE", order: 11,
        title: "Remote Sensing Image Acquisition, Analysis and Applications",
        author: "Prof. John Richards – UNSW Sydney",
        platform: "Coursera (Free Audit)",
        url: "https://www.coursera.org/learn/remote-sensing",
        duration: "~15 hrs", cost: "FREE (audit)",
        mentorSays: "Audit this Coursera course first — it gives you the theoretical foundations of remote sensing that every GEE and satellite ML course assumes you know. Richards is one of the world's top remote sensing academics. 15 hours is worth every minute.",
        why: "Covers electromagnetic spectrum, sensor types, image preprocessing, spectral analysis, and classification algorithms at university level. No shortcuts.",
        outcome: "You understand how satellite sensors work, what bands mean physically, and how to preprocess imagery correctly before any ML work."
      },
      {
        id: "s12", type: "COURSE", order: 12,
        title: "End-to-End Google Earth Engine (Full Course)",
        author: "Ujaval Gandhi – Spatial Thoughts",
        platform: "Spatial Thoughts (Free)",
        url: "https://courses.spatialthoughts.com/end-to-end-gee.html",
        duration: "~40 hrs", cost: "FREE",
        mentorSays: "This is the most comprehensive free GEE course available. It covers everything from basic image filtering to supervised classification to change detection. Do every module. The ML classification section is directly applicable to geological mapping.",
        why: "Complete GEE curriculum: image collections, filtering, spectral indices, supervised classification with Random Forest, change detection, and Earth Engine Apps.",
        outcome: "You can run cloud-based geospatial analyses on decades of satellite imagery, classify land cover, detect changes, and publish GEE apps."
      },
      {
        id: "s13", type: "BOOK", order: 13,
        title: "Earth Engine and Geemap: Geospatial Data Science with Python",
        author: "Dr. Qiusheng Wu – University of Tennessee",
        platform: "Locate Press (Paid ~$35) / Free online at book.geemap.org",
        url: "https://book.geemap.org",
        duration: "~300 pages, read Chapters 1–8", cost: "FREE online / ~$35 print",
        mentorSays: "Dr. Wu is a Google Developer Expert for Earth Engine and the creator of geemap. This book teaches the Python API for GEE. After the JavaScript-based Spatial Thoughts course, this moves you to Python GEE — which is where all serious ML workflows live. The entire book is free online.",
        why: "The definitive GEE + Python book. Covers geemap, Earth Engine Python API, interactive analysis in Jupyter, and building web apps with Streamlit.",
        outcome: "You can run GEE workflows entirely in Python, build interactive geemap dashboards, and integrate satellite data into your ML pipelines."
      },
      {
        id: "s14", type: "COURSE", order: 14,
        title: "Cloud Native Remote Sensing with Python",
        author: "Ujaval Gandhi – Spatial Thoughts",
        platform: "Spatial Thoughts (Free)",
        url: "https://courses.spatialthoughts.com/",
        duration: "~15 hrs", cost: "FREE",
        mentorSays: "Modern satellite data is increasingly delivered as Cloud Optimized GeoTIFFs (COGs) via STAC catalogs. This course teaches you how to access and process planetary-scale data without downloading anything. This is the future of geospatial — learn it now.",
        why: "STAC API, COG, Xarray, Dask — the cloud-native geospatial stack that powers all modern GeoAI production systems.",
        outcome: "You can access and process any satellite dataset directly from cloud storage using STAC, without local download or storage."
      },
      {
        id: "s15", type: "PROJECT", order: 15,
        title: "Phase 3 Project: Mineral Alteration Mapping with Sentinel-2",
        author: "Self-directed",
        platform: "Your GitHub + GEE",
        url: "https://scihub.copernicus.eu/",
        duration: "~3 weeks", cost: "FREE",
        mentorSays: "This is your first professional-grade project. Use Sentinel-2 multispectral data in GEE to map hydrothermal alteration zones. Compute NDVI, Clay Minerals Ratio, Iron Oxide Ratio, and Ferrous Minerals Index. Apply Random Forest classification. This is publishable work.",
        why: "Directly applies your geological knowledge. Alteration zone mapping is a core economic geology skill — you're now doing it with AI at satellite scale.",
        outcome: "A GEE script + geemap Python notebook mapping alteration zones. This is a portfolio piece that sets you apart from pure data scientists."
      }
    ]
  },
  // ── PHASE 4 ──────────────────────────────────────────────────────────────
  {
    phase: 4, phaseTitle: "Machine Learning Foundations", months: "Months 5–7",
    color: "var(--green)", icon: "🧠",
    mentorNote: "Now we build your ML foundation. Don't skip this — even if you've used Scikit-Learn before. Andrew Ng's course will give you the theoretical scaffolding to understand WHY algorithms work. Then fast.ai gives you the practical muscle. Both are free.",
    steps: [
      {
        id: "s16", type: "COURSE", order: 16,
        title: "Machine Learning Specialization",
        author: "Prof. Andrew Ng – Stanford / DeepLearning.AI",
        platform: "Coursera (Free Audit)",
        url: "https://www.coursera.org/specializations/machine-learning-introduction",
        duration: "~90 hrs (3 courses)", cost: "FREE (audit)",
        mentorSays: "This is the best ML course ever made. 4.9/5 stars from 4.8 million learners. Audit all 3 courses for free. Andrew Ng teaches linear regression → neural networks → decision trees → XGBoost with perfect clarity. Every GeoAI specialist needs this foundation. Don't skip.",
        why: "The world's most complete ML foundation course. Covers supervised/unsupervised learning, neural networks, decision trees, XGBoost, and recommender systems in Python.",
        outcome: "You understand every core ML algorithm, can implement them in Python with NumPy and Scikit-Learn, and know when to use each."
      },
      {
        id: "s17", type: "COURSE", order: 17,
        title: "Practical Deep Learning for Coders",
        author: "Jeremy Howard & Sylvain Gugger – fast.ai",
        platform: "fast.ai (FREE)",
        url: "https://course.fast.ai/",
        duration: "~40 hrs (9 lessons × 90 min + projects)", cost: "FREE",
        mentorSays: "Fast.ai is unlike any other ML course. It starts by training state-of-the-art models on real data in Lesson 1 — then explains the theory. This top-down approach is perfect for your geology background. The satellite imagery chapter in Lesson 6 is directly relevant to your work.",
        why: "Practical, project-first deep learning with PyTorch and fastai. Covers CNNs, transfer learning, segmentation, and tabular ML. Satellite imagery chapter included.",
        outcome: "You can train a custom image classifier, fine-tune a pretrained model, and deploy a model as a web app — all in PyTorch."
      },
      {
        id: "s18", type: "BOOK", order: 18,
        title: "Deep Learning for the Earth Sciences",
        author: "Camps-Valls, Tuia, Zhu, Reichstein – Wiley (2021)",
        platform: "Wiley / Amazon (Paid ~$90)",
        url: "https://www.amazon.com/Deep-Learning-Earth-Sciences-Comprehensive/dp/1119646146",
        duration: "Read Chapters 1, 2, 3, 6, 7", cost: "~$90 USD",
        mentorSays: "This is THE reference book for your career. Written by four of the world's top Earth science AI researchers (professors at Valencia, EPFL, TU Munich, and MPI). Read Chapters 1–3 for theory, Chapter 6 for remote sensing classification, Chapter 7 for geophysics applications. Come back to it throughout your career.",
        why: "The most authoritative academic text connecting deep learning to earth sciences. Covers CNNs for remote sensing, RNNs for time-series geology, and physics-informed neural networks.",
        outcome: "You can read and implement research papers in GeoAI. You understand the theoretical basis for every major GeoAI application."
      },
      {
        id: "s19", type: "PROJECT", order: 19,
        title: "Phase 4 Project: Landslide Susceptibility with XGBoost",
        author: "Self-directed",
        platform: "Your GitHub + Kaggle",
        url: "https://doi.pangaea.de/10.1594/PANGAEA.892225",
        duration: "~2 weeks", cost: "FREE",
        mentorSays: "Apply your ML knowledge to geology. Download an open landslide inventory dataset. Engineer features from DEM, geological map, NDVI, and rainfall data. Train XGBoost. Evaluate with ROC-AUC. This is a publishable workflow — many papers use exactly this methodology.",
        why: "Real geological application of ML. Combines terrain analysis, satellite data, and supervised learning in a workflow used by geological surveys worldwide.",
        outcome: "A trained XGBoost landslide model with ROC-AUC > 0.85, published on GitHub with full reproducibility documentation."
      }
    ]
  },
  // ── PHASE 5 ──────────────────────────────────────────────────────────────
  {
    phase: 5, phaseTitle: "Deep Learning & GeoAI", months: "Months 7–10",
    color: "var(--amber)", icon: "⚡",
    mentorNote: "Now we go deep. You'll learn the architectures that power all modern GeoAI: CNNs, U-Net, and Vision Transformers. Then you'll apply them directly to satellite imagery. Andrew Ng's Deep Learning Specialization plus the Udemy GeoAI course will get you to a professional level.",
    steps: [
      {
        id: "s20", type: "COURSE", order: 20,
        title: "Deep Learning Specialization",
        author: "Prof. Andrew Ng – DeepLearning.AI",
        platform: "Coursera (Free Audit)",
        url: "https://www.coursera.org/specializations/deep-learning",
        duration: "~120 hrs (5 courses)", cost: "FREE (audit)",
        mentorSays: "Audit all 5 courses. Courses 1–4 give you CNNs, sequence models, hyperparameter tuning, and transfer learning. Course 4 (CNNs) is the most critical for GeoAI — object detection, semantic segmentation, and face recognition algorithms are the same architectures used in satellite image analysis.",
        why: "5-course deep dive into neural networks, CNNs, sequence models, and structured prediction. The industry standard deep learning education — taken by 1M+ professionals.",
        outcome: "You can design, train, and tune deep neural networks. You understand backpropagation, batch normalization, dropout, and transfer learning at a fundamental level."
      },
      {
        id: "s21", type: "COURSE", order: 21,
        title: "Geospatial AI: Deep Learning for Satellite Imagery",
        author: "Multiple Instructors",
        platform: "Udemy (Paid ~$20)",
        url: "https://www.udemy.com/course/geospatial-ai-deep-learning/",
        duration: "~30 hrs", cost: "~$20 USD",
        mentorSays: "This is the most directly relevant course for your career goal. It combines Sentinel-2 imagery + GEE + TensorFlow + PyTorch for land cover classification, crop health analysis, and plant counting. The capstone produces a portfolio-ready project. Buy during a Udemy sale.",
        why: "End-to-end GeoAI: satellite image preprocessing → CNN training → land cover classification → model evaluation. Uses real Sentinel-2 data via GEE.",
        outcome: "A trained CNN land cover classifier using real Sentinel-2 data. Portfolio-ready capstone project with documented methodology."
      },
      {
        id: "s22", type: "BOOK", order: 22,
        title: "Deep Learning with PyTorch",
        author: "Eli Stevens, Luca Antiga, Thomas Viehmann – Manning",
        platform: "Manning / Amazon (Paid ~$50) / Free PDF via GitHub",
        url: "https://www.manning.com/books/deep-learning-with-pytorch",
        duration: "Read Chapters 1–8, 13–14", cost: "~$50 USD",
        mentorSays: "PyTorch is the framework of choice for GeoAI research and production. This book teaches PyTorch properly — tensors, autograd, training loops, CNNs, and transfer learning. Chapters 13–14 on practical training and deployment are essential. The PDF is available on GitHub.",
        why: "The definitive PyTorch programming book. Teaches tensors, autograd, CNN implementation, transfer learning, and model deployment from first principles.",
        outcome: "You can implement any neural network architecture from scratch in PyTorch, build custom training loops, and understand what every line of code does."
      },
      {
        id: "s23", type: "PROJECT", order: 23,
        title: "Phase 5 Project: U-Net Flood Mapping from Sentinel-1 SAR",
        author: "Self-directed",
        platform: "Your GitHub + Kaggle",
        url: "https://emergency.copernicus.eu/mapping/",
        duration: "~4 weeks", cost: "FREE",
        mentorSays: "This is your most ambitious project yet. Use Copernicus Emergency Management Service flood polygons as ground truth. Download Sentinel-1 SAR imagery. Train a U-Net in PyTorch using segmentation_models_pytorch. This type of project gets you interviewed at NASA, ESA, and tech companies in this space.",
        why: "U-Net semantic segmentation is the most widely used deep learning architecture in geospatial applications. This project demonstrates production-level GeoAI skills.",
        outcome: "Trained U-Net model with IoU > 0.75, flood extent GeoTIFF outputs, and a technical blog post on GitHub explaining the methodology."
      }
    ]
  },
  // ── PHASE 6 ──────────────────────────────────────────────────────────────
  {
    phase: 6, phaseTitle: "Advanced GeoAI & Professional Launch", months: "Months 10–12",
    color: "var(--red)", icon: "🚀",
    mentorNote: "The final phase is about production, deployment, and becoming visible in the GeoAI community. You'll learn foundation models, MLOps, and build a full-stack GeoAI application that demonstrates every skill from the previous 10 months. By the end, you're not a learner — you're a GeoAI Specialist.",
    steps: [
      {
        id: "s24", type: "COURSE", order: 24,
        title: "Hugging Face NLP/Vision Course (Free)",
        author: "Hugging Face Team",
        platform: "Hugging Face (FREE)",
        url: "https://huggingface.co/learn/nlp-course/",
        duration: "~20 hrs", cost: "FREE",
        mentorSays: "Hugging Face is the GitHub of AI models. Learn to use the Transformers library — it hosts Prithvi (NASA's geospatial foundation model) and CLAY (geospatial ViT). You'll fine-tune these on geological data in your capstone. The ecosystem is growing exponentially.",
        why: "HuggingFace Transformers hosts geospatial foundation models like NASA's Prithvi and CLAY ViT. Learning this API is mandatory for advanced GeoAI work.",
        outcome: "You can load, fine-tune, and deploy any model from HuggingFace Hub, including geospatial foundation models."
      },
      {
        id: "s25", type: "COURSE", order: 25,
        title: "MLflow for ML Experiment Tracking (Free Docs + YouTube)",
        author: "Databricks / MLflow Community",
        platform: "MLflow Docs + YouTube (FREE)",
        url: "https://mlflow.org/docs/latest/tutorials-and-examples/tutorial.html",
        duration: "~8 hrs", cost: "FREE",
        mentorSays: "Every professional ML workflow uses experiment tracking. MLflow records your parameters, metrics, and model artifacts so you can reproduce results and compare experiments. This is the difference between a student project and production-grade research.",
        why: "MLOps fundamentals: experiment tracking, model registry, and reproducible ML pipelines. Required skill for any professional GeoAI role.",
        outcome: "Every ML experiment you run is logged, reproducible, and comparable. You can retrieve any previous model version with one command."
      },
      {
        id: "s26", type: "BOOK", order: 26,
        title: "Designing Machine Learning Systems",
        author: "Chip Huyen – O'Reilly",
        platform: "O'Reilly / Amazon (Paid ~$55)",
        url: "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/",
        duration: "Read Chapters 1–6", cost: "~$55 USD",
        mentorSays: "This book will change how you think about ML engineering. It teaches you to design systems, not just models — data pipelines, feature stores, model monitoring, deployment patterns. This is what separates a GeoAI Specialist from a hobbyist coder. Chapters 1–6 are essential.",
        why: "Production ML system design: data engineering, feature pipelines, model deployment, monitoring, and maintenance. The professional-grade complement to your model training skills.",
        outcome: "You can design, deploy, and maintain production GeoAI systems — not just train models in notebooks."
      },
      {
        id: "s27", type: "PROJECT", order: 27,
        title: "FINAL CAPSTONE: Full-Stack GeoAI Application",
        author: "Self-directed",
        platform: "GitHub + Deployed Cloud App",
        url: "https://github.com",
        duration: "~6 weeks", cost: "FREE",
        mentorSays: "This is your graduation project. Build a complete GeoAI web application: React frontend with Mapbox GL, FastAPI backend, PostGIS database, and a deployed PyTorch model. The topic is your choice — geological hazard prediction, mineral prospectivity, land cover monitoring. This is your job interview.",
        why: "Demonstrates the complete GeoAI stack: data engineering, ML model, REST API, spatial database, and interactive map in one deployed, production-grade application.",
        outcome: "A live, deployed GeoAI application at a public URL. Full GitHub repository. 1,500-word LinkedIn article. Conference-ready presentation. You are now a GeoAI Specialist."
      }
    ]
  }
];

// Storage key for progress
const PROGRESS_KEY = "geoai_curriculum_progress";

function CurriculumPage() {
  // Load progress from storage
  const [completed, setCompleted] = useState(() => {
    try {
      const stored = window._geoaiProgress;
      return stored ? new Set(stored) : new Set();
    } catch { return new Set(); }
  });
  const [activePhase, setActivePhase] = useState(1);
  const [expandedStep, setExpandedStep] = useState(null);

  const toggle = (id) => {
    setCompleted(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      window._geoaiProgress = Array.from(next);
      return next;
    });
  };

  const totalSteps = CURRICULUM.reduce((a, p) => a + p.steps.length, 0);
  const doneCount = CURRICULUM.reduce((a, p) => a + p.steps.filter(s => completed.has(s.id)).length, 0);
  const phaseDone = (phase) => phase.steps.filter(s => completed.has(s.id)).length;
  const phasePct = (phase) => Math.round((phaseDone(phase) / phase.steps.length) * 100);

  const typeIcon = { COURSE: "▶", BOOK: "📖", PROJECT: "🔨" };
  const typeColor = { COURSE: "var(--teal)", BOOK: "var(--earth)", PROJECT: "var(--amber)" };
  const typeTag = { COURSE: "tag-teal", BOOK: "tag-earth", PROJECT: "tag-amber" };
  const costColor = (cost) => cost === "FREE" || cost === "FREE (audit)" ? "var(--green)" : "var(--amber)";

  const phase = CURRICULUM.find(p => p.phase === activePhase);

  return (
    <div className="fade-in" style={{ padding: "28px 32px", display: "flex", flexDirection: "column", gap: 24 }}>

      {/* Master progress banner */}
      <div style={{
        background: "linear-gradient(135deg, #0f1b2d, #080c10)",
        border: "1px solid var(--border)", borderRadius: 16, padding: "22px 28px",
        display: "grid", gridTemplateColumns: "1fr auto", gap: 20, alignItems: "center"
      }}>
        <div>
          <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", letterSpacing: ".1em", marginBottom: 6 }}>
            🎓 MENTOR-GUIDED CURRICULUM · GEOLOGIST → GEOAI SPECIALIST
          </div>
          <div style={{ fontFamily: "var(--font-b)", fontStyle: "italic", fontSize: 17, color: "var(--text2)", marginBottom: 14, lineHeight: 1.5 }}>
            "Follow every step in order. Each resource was chosen for a specific reason. Trust the sequence — it has been designed so each step builds on the last."
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ flex: 1, background: "var(--bg3)", borderRadius: 6, height: 10, overflow: "hidden" }}>
              <div style={{
                width: `${Math.round((doneCount / totalSteps) * 100)}%`,
                height: "100%",
                background: "linear-gradient(90deg, var(--earth), var(--teal), var(--green))",
                borderRadius: 6, transition: "width .6s ease"
              }} />
            </div>
            <span style={{ fontFamily: "var(--font-d)", fontWeight: 800, fontSize: 18, color: "var(--teal)", flexShrink: 0 }}>
              {doneCount}/{totalSteps}
            </span>
            <span style={{ fontFamily: "var(--font-m)", fontSize: 12, color: "var(--text3)", flexShrink: 0 }}>steps complete</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 160 }}>
          {CURRICULUM.map(p => (
            <div key={p.phase} style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: 14 }}>{p.icon}</span>
              <div style={{ flex: 1, background: "var(--bg3)", borderRadius: 3, height: 5, overflow: "hidden" }}>
                <div style={{ width: `${phasePct(p)}%`, height: "100%", background: p.color, borderRadius: 3 }} />
              </div>
              <span style={{ fontFamily: "var(--font-m)", fontSize: 10, color: "var(--text3)", minWidth: 28, textAlign: "right" }}>
                {phaseDone(p)}/{p.steps.length}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Phase tabs */}
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {CURRICULUM.map(p => (
          <button key={p.phase}
            onClick={() => setActivePhase(p.phase)}
            style={{
              display: "flex", alignItems: "center", gap: 8, padding: "10px 16px",
              borderRadius: 10, border: `1px solid ${activePhase === p.phase ? p.color : "var(--border)"}`,
              background: activePhase === p.phase ? `${p.color}15` : "var(--bg3)",
              cursor: "pointer", transition: "all .18s",
              fontFamily: "var(--font-d)", fontSize: 13, fontWeight: activePhase === p.phase ? 700 : 500,
              color: activePhase === p.phase ? p.color : "var(--text2)"
            }}>
            <span>{p.icon}</span>
            <span>Phase {p.phase}</span>
            <span style={{
              background: phaseDone(p) === p.steps.length ? p.color : "var(--bg2)",
              color: phaseDone(p) === p.steps.length ? "#080c10" : "var(--text3)",
              borderRadius: 20, padding: "1px 7px",
              fontFamily: "var(--font-m)", fontSize: 10
            }}>{phaseDone(p)}/{p.steps.length}</span>
          </button>
        ))}
      </div>

      {/* Phase header */}
      {phase && (
        <div>
          <div style={{
            background: `${phase.color}0a`, border: `1px solid ${phase.color}30`,
            borderRadius: 12, padding: "18px 22px", marginBottom: 18
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
              <span style={{ fontSize: 28 }}>{phase.icon}</span>
              <div>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: phase.color, letterSpacing: ".08em" }}>
                  PHASE {phase.phase} · {phase.months}
                </div>
                <h2 style={{ fontFamily: "var(--font-d)", fontSize: 20, fontWeight: 800 }}>{phase.phaseTitle}</h2>
              </div>
              <div style={{ marginLeft: "auto" }}>
                <div style={{ background: "var(--bg3)", borderRadius: 6, height: 8, width: 140, overflow: "hidden" }}>
                  <div style={{ width: `${phasePct(phase)}%`, height: "100%", background: phase.color, borderRadius: 6 }} />
                </div>
                <div style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)", marginTop: 4, textAlign: "right" }}>
                  {phaseDone(phase)} of {phase.steps.length} steps complete
                </div>
              </div>
            </div>
            <div style={{
              display: "flex", gap: 10, alignItems: "flex-start",
              background: "var(--bg2)", borderRadius: 8, padding: "12px 16px", borderLeft: `3px solid ${phase.color}`
            }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>🎓</span>
              <p style={{ fontFamily: "var(--font-b)", fontStyle: "italic", fontSize: 15, color: "var(--text2)", lineHeight: 1.7 }}>
                {phase.mentorNote}
              </p>
            </div>
          </div>

          {/* Steps */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {phase.steps.map((step, idx) => {
              const done = completed.has(step.id);
              const isExpanded = expandedStep === step.id;
              return (
                <div key={step.id} style={{
                  background: done ? "#3ecf8e05" : "var(--panel)",
                  border: `1px solid ${done ? "#3ecf8e40" : isExpanded ? phase.color + "60" : "var(--border)"}`,
                  borderLeft: `3px solid ${done ? "var(--green)" : phase.color}`,
                  borderRadius: 12, overflow: "hidden",
                  transition: "border-color .2s"
                }}>
                  {/* Step header — always visible */}
                  <div style={{ padding: "16px 20px", cursor: "pointer", display: "flex", gap: 14, alignItems: "center" }}
                    onClick={() => setExpandedStep(isExpanded ? null : step.id)}>
                    {/* Step number / checkbox */}
                    <div
                      onClick={e => { e.stopPropagation(); toggle(step.id); }}
                      style={{
                        width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                        border: `2px solid ${done ? "var(--green)" : phase.color}`,
                        background: done ? "var(--green)" : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        cursor: "pointer", transition: "all .2s",
                        fontFamily: "var(--font-d)", fontWeight: 800, fontSize: 13,
                        color: done ? "#080c10" : phase.color
                      }}>
                      {done ? "✓" : step.order}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4, flexWrap: "wrap" }}>
                        <span className={`tag ${typeTag[step.type]}`} style={{ fontSize: 10 }}>
                          {typeIcon[step.type]} {step.type}
                        </span>
                        <span style={{
                          fontFamily: "var(--font-m)", fontSize: 11,
                          color: costColor(step.cost), background: `${costColor(step.cost)}15`,
                          border: `1px solid ${costColor(step.cost)}30`,
                          borderRadius: 20, padding: "1px 8px"
                        }}>{step.cost}</span>
                        <span style={{ fontFamily: "var(--font-m)", fontSize: 11, color: "var(--text3)" }}>⏱ {step.duration}</span>
                      </div>
                      <h3 style={{ fontFamily: "var(--font-d)", fontWeight: 700, fontSize: 16, color: done ? "var(--text3)" : "var(--text)", textDecoration: done ? "line-through" : "none", marginBottom: 2 }}>
                        {step.title}
                      </h3>
                      <div style={{ fontFamily: "var(--font-m)", fontSize: 12, color: "var(--text3)" }}>{step.author} · {step.platform}</div>
                    </div>

                    <div style={{ display: "flex", gap: 8, alignItems: "center", flexShrink: 0 }}>
                      <a href={step.url} target="_blank" rel="noreferrer"
                        onClick={e => e.stopPropagation()}
                        style={{
                          color: phase.color, fontFamily: "var(--font-m)", fontSize: 12,
                          textDecoration: "none", padding: "5px 12px",
                          border: `1px solid ${phase.color}40`, borderRadius: 6,
                          background: `${phase.color}0a`
                        }}>Open ↗</a>
                      <span style={{ color: "var(--text3)", fontSize: 18, transition: "transform .2s", transform: isExpanded ? "rotate(90deg)" : "none" }}>›</span>
                    </div>
                  </div>

                  {/* Expanded detail */}
                  {isExpanded && (
                    <div style={{ padding: "0 20px 20px 70px", animation: "fadeIn .25s ease" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        <div style={{
                          background: `${phase.color}0a`, border: `1px solid ${phase.color}25`,
                          borderRadius: 10, padding: "14px 16px"
                        }}>
                          <div style={{ fontFamily: "var(--font-m)", fontSize: 10, color: phase.color, letterSpacing: ".08em", marginBottom: 8 }}>
                            🎓 MENTOR SAYS
                          </div>
                          <p style={{ fontFamily: "var(--font-b)", fontStyle: "italic", fontSize: 14, lineHeight: 1.7, color: "var(--text)" }}>
                            "{step.mentorSays}"
                          </p>
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                          <div style={{ background: "var(--bg3)", borderRadius: 10, padding: "14px 16px" }}>
                            <div style={{ fontFamily: "var(--font-m)", fontSize: 10, color: "var(--text3)", letterSpacing: ".08em", marginBottom: 6 }}>
                              WHY THIS RESOURCE
                            </div>
                            <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text2)" }}>{step.why}</p>
                          </div>
                          <div style={{ background: "#3ecf8e08", border: "1px solid #3ecf8e25", borderRadius: 10, padding: "14px 16px" }}>
                            <div style={{ fontFamily: "var(--font-m)", fontSize: 10, color: "var(--green)", letterSpacing: ".08em", marginBottom: 6 }}>
                              ✓ WHAT YOU'LL BE ABLE TO DO
                            </div>
                            <p style={{ fontSize: 13, lineHeight: 1.6 }}>{step.outcome}</p>
                          </div>
                        </div>
                      </div>
                      <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
                        <button
                          onClick={() => toggle(step.id)}
                          className={`btn ${done ? "btn-secondary" : "btn-primary"}`}
                          style={{ fontSize: 13 }}>
                          {done ? "✓ Mark as Incomplete" : "✓ Mark as Complete"}
                        </button>
                        <a href={step.url} target="_blank" rel="noreferrer" className="btn btn-amber" style={{ fontSize: 13, textDecoration: "none" }}>
                          Open Resource ↗
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// ── App Shell ─────────────────────────────────────────────────────────────────
export default function GeoAIPlatform() {
  const [page, setPage] = useState("dashboard");
  const pages = { dashboard: DashboardPage, curriculum: CurriculumPage, roadmap: RoadmapPage, daily: DailyPage, qgis: QGISPage, resources: ResourcesPage, projects: ProjectsPage, progress: ProgressPage, portfolio: PortfolioPage, mentor: MentorPage };
  const PageComponent = pages[page] || DashboardPage;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      <Sidebar active={page} setActive={setPage} />
      <div style={{ marginLeft: 220, flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Header page={page} />
        <div style={{ flex: 1, overflowY: page === "mentor" ? "hidden" : "auto" }}>
          <PageComponent />
        </div>
      </div>
    </div>
  );
}
