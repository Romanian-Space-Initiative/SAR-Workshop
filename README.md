# SAR-Workshop
# SAR – Satellite Data Processing Masterclass (ROSPIN)

This repository contains workshop materials, code examples, and hands-on exercises for the **SAR (Synthetic Aperture Radar)** module of the **ROSPIN Satellite Data Processing Masterclass**.

The purpose of this workshop is to introduce participants to practical SAR processing using **Sentinel-1** data in **Google Earth Engine (GEE)**. The exercises focus on real-world applications such as change detection, urban monitoring, and damage assessment.

---

## 📂 Repository Structure

```
SAR-Workshop/
│
├── README.md                       <-- General overview of the SAR workshop
│
└── mariupol-change-detection/      <-- Use Case #1
    ├── README.md                   <-- Detailed description of the Mariupol exercise
    └── main.js                     <-- Full GEE code for change detection
```

Each module folder includes:

- a dedicated README explaining the use case  
- runnable GEE JavaScript code  
- exercises for participants  

---

## 🎯 Workshop Goals

During this SAR workshop, participants learn how to:

- understand core SAR concepts (backscatter, VV/VH, dB, speckle)
- load and filter Sentinel-1 GRD data in GEE  
- visualize SAR imagery and interpret patterns  
- perform **before/after change detection**  
- apply smoothing, thresholding, and composites  
- identify and analyze damage hotspots  
- build practical SAR workflows for real applications

The workshop is designed for students, researchers, and anyone interested in satellite-based radar analysis.

---

## 🧪 Current Use Case Included

### **Use Case #1 — Mariupol Change Detection (2022)**  
📂 Located in: `mariupol-change-detection/`

This module walks participants through:

- selecting an area of interest  
- preparing Sentinel-1 collections  
- converting SAR data from linear to decibel scale  
- creating before/after backscatter composites  
- generating a pixel-wise **change detection map**  
- understanding positive/negative backscatter shifts  
- smoothing with focal filters  
- thresholding high-change areas  
- interpreting SAR-based damage indicators  

Exercises range from simple parameter adjustments to more advanced interpretation tasks.

---

## 📌 Requirements

To run the examples:

- A Google Earth Engine account (free)  
- Access to the online GEE Code Editor  
- Basic familiarity with JavaScript-like syntax (light guidance provided)

---

## 🙌 Acknowledgments

This repository is part of the **ROSPIN Satellite Data Processing Masterclass**, aimed at making Earth Observation education accessible and practical through hands-on, real-world satellite data exercises.
# Mariupol Change Detection – Sentinel‑1 SAR (ROSPIN Masterclass)

This module is part of the **ROSPIN Satellite Data Processing Masterclass – SAR Workshop** and demonstrates how to perform **before/after change detection** using **Sentinel‑1 synthetic aperture radar (SAR)** data in **Google Earth Engine (GEE)**.

The goal is to help participants understand how SAR backscatter changes can reflect real‑world structural changes, and to learn practical processing steps for urban damage assessment.

---

## 📘 What This Code Does

The script in `main.js` guides you through:

### **1. Defining an Area of Interest (AOI)**
A bounding box around **Mariupol, Ukraine** is created and used for all filtering and visualization.

### **2. Loading Sentinel‑1 SAR Data**
The script filters the SAR ImageCollection by:
- AOI  
- IW mode  
- descending orbit  
- VV polarization  
- two time periods: **Before** and **After** the 2022 strikes  

### **3. Converting SAR Values to Decibels (dB)**
Sentinel‑1 data is stored in **linear scale**, so the script converts the images to **dB** for interpretation.

### **4. Creating Before/After Composites**
The `median()` reducer combines multiple images in each period to reduce noise and improve consistency.

### **5. Performing Change Detection**
A simple pixel‑wise difference is computed:
```
Change = After(dB) – Before(dB)
```
Positive values → scene became *brighter* (often rougher, rubble).  
Negative values → scene became *darker* (loss of structure, cleared areas).

### **6. Applying Smoothing**
A `focal_mean()` filter reduces speckle (noise), with an adjustable kernel size for experimentation.

### **7. Optional Thresholding**
A binary high‑change mask highlights areas above a chosen threshold (e.g., +2 dB).

### **8. Optional RGB Composite**
A three‑band composite visualizes:
- R = After  
- G = Before  
- B = Change  

This helps interpret complex patterns.

---

## 🧪 Exercises & Challenges

These exercises are designed to reinforce SAR interpretation and GEE workflow skills during the workshop.

### **🟦 Level 1 – Basic Editing (Warm‑up)**

#### **1. Adjust the Before/After Dates**
Modify the period ranges and observe how the detected change varies.

#### **2. Experiment with Smoothing**
Change the `focal_mean()` radius (e.g., 1, 3, 5, 10) and observe:
- reduction of speckle  
- loss of detail at higher values  

---

### **🟩 Level 2 – SAR Interpretation**

#### **3. Switch to VH Polarization**
Update the script to load and process **VH** instead of VV.  
Compare how VV and VH respond to urban damaged areas.

#### **4. Test Different Thresholds**
Create masks using thresholds of +1 dB, +2 dB, +3 dB, etc.  
Discuss false positives/negatives.

---

### **🟧 Level 3 – Analytical Thinking**

#### **5. Identify Damage Hotspots**
Use the GEE point tool and `reduceRegion()` to measure the change in selected areas.

#### **6. Compare Before/After Manually**
Toggle layers on/off and describe:
- areas that brightened  
- areas that darkened  
- patterns that match damage indicators  

---

### **🟥 Level 4 – Team Challenge**

Work in groups to produce the **best possible damage map**.

Teams may adjust:
- date ranges  
- polarization (VV, VH)  
- smoothing parameters  
- thresholds & masks  
- visualization palettes  
- composite strategies  

Each group prepares a short summary:
1. their final map  
2. key processing steps  
3. explanation of 3 selected hotspots  

---

## 📌 Requirements

- Google Earth Engine account  
- Access to the GEE Code Editor  
- Basic understanding of SAR concepts from the workshop  

---

## 🙌 Part of ROSPIN Satellite Data Processing Masterclass

This exercise is one component of the broader Masterclass, focused on hands‑on learning with real SAR data.