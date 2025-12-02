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
