## Write-Up: Measurement Tool Implementation

### Challenges and how I tackled them:

1. Text Rotation for Angled Measurements:
   - I initially tried to make the text rotate properly for angled measurements, but it didn’t work as intended. Instead, I decided to keep the text permanently horizontal to ensure readability.

2. Snapping to Specific Increments:
   - Instead of snapping to specific increments like 0.5m or 0.1m, I found it more effective to snap to the grid. I added options to refine or coarsen the grid spacing, which gives users more control over precision. The snapping, however, could still be improved further.

3. Measurement Deletion:
   - I successfully implemented the ability to delete measurements. This was a key feature to ensure users could manage their measurements effectively.

### Quick Summary

This was my first time working on a project of this nature, and it was a great learning experience. Despite some challenges, the main tool works as expected:
- You can create measurements with start and end points.
- Distance labels are clear and properly formatted.
- Measurements can be deleted when no longer needed.

There’s still room for improvement, especially with text rotation and additional snapping options, but I’m proud of what I accomplished.