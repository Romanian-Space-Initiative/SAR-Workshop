/************************************
 * SAR Change Detection - Mariupol
 * Sentinel-1 VV, Before vs After
 ************************************/

// 1. AREA OF INTEREST (Mariupol)
// Approx. center: 47.095 N, 37.541 E
var aoi = ee.Geometry.Rectangle([
  37.3,   // min lon
  46.9,   // min lat
  37.8,   // max lon
  47.25   // max lat
]);

Map.centerObject(aoi, 11);
Map.addLayer(aoi, {color: 'yellow'}, 'AOI - Mariupol');

// 2. LOAD SENTINEL-1 COLLECTION
// We use IW mode, VV polarization, descending orbit.

var s1 = ee.ImageCollection('COPERNICUS/S1_GRD')
  .filterBounds(aoi)
  .filter(ee.Filter.eq('instrumentMode', 'IW'))
  .filter(ee.Filter.eq('orbitProperties_pass', 'DESCENDING'))
  .filter(ee.Filter.listContains('transmitterReceiverPolarisation', 'VV'));

// 3. DEFINE BEFORE / AFTER PERIODS
// Adjust these dates as you wish during the workshop.

var beforeStart = '2022-02-01';
var beforeEnd   = '2022-02-20';

var afterStart  = '2022-03-20';
var afterEnd    = '2022-04-10';

var s1_before = s1.filterDate(beforeStart, beforeEnd).median();
var s1_after  = s1.filterDate(afterStart, afterEnd).median();

// 4. CONVERT TO DECIBELS (dB)

function toDB(img) {
  // Input: linear units -> Output: dB
  return ee.Image(10).multiply(img.log10());
}

var before_VV_dB = toDB(s1_before.select('VV')).rename('VV_before_dB');
var after_VV_dB  = toDB(s1_after.select('VV')).rename('VV_after_dB');

// Visualization parameters for VV in dB
var vvVis = {min: -22, max: -5};  // you can tweak in class

Map.addLayer(before_VV_dB, vvVis, 'Before VV (dB)');
Map.addLayer(after_VV_dB,  vvVis, 'After VV (dB)');

// 5. CHANGE DETECTION: AFTER - BEFORE (in dB)
// Positive = brighter after (often rubble/roughness).
// Negative = darker after.

var change_VV = after_VV_dB.subtract(before_VV_dB).rename('VV_change_dB');

// ----- SPECKLE REDUCTION (CHOOSE ONE) ------

// Option A: simple smoothing in PIXELS (easy for students)
var change_VV_smooth = change_VV.focal_mean(3); // 3-pixel radius

// Option B: smoothing in METERS (uncomment if you prefer)
// var change_VV_smooth = change_VV.focal_mean(50, 'square', 'meters');
// radius = 50 m, square kernel, units in meters

// Visualization for change: blue (decrease) to red (increase)
var changeVis = {
  min: -5,
  max: 5,
  palette: ['blue', 'white', 'red']
};

Map.addLayer(change_VV_smooth, changeVis, 'Change (After - Before, VV dB)');

// 6. HIGH CHANGE MASK (OPTIONAL)
// Highlights areas with strong positive change (> +2 dB).

var highChange = change_VV_smooth.gt(2);  // threshold in dB
Map.addLayer(
  highChange.updateMask(highChange),
  {palette: ['red']},
  'High positive change (> +2 dB)'
);

// 7. OPTIONAL: RGB CHANGE COMPOSITE
// R = After, G = Before, B = Change

var rgbChange = before_VV_dB.addBands(after_VV_dB).addBands(change_VV);
Map.addLayer(
  rgbChange,
  {min: -22, max: -5},
  'RGB composite (Before / After / Change)'
);

// 8. PRINT SOME INFO TO CONSOLE (FOR TEACHING)

print('Sentinel-1 collection (filtered):', s1);
print('Before image (VV dB):', before_VV_dB);
print('After image (VV dB):', after_VV_dB);
print('Change image (VV dB):', change_VV_smooth);