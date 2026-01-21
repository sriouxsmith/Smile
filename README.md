# Smile

An Evade-and-Collect game where the player collects tokens while evading smiley faces chasing them.

## Notes

The renderer uses SVG elements to render walls with a 3D raycaster; &lt;canvas&gt; is not used. It may perform
poorly on slower hardware compared to a canvas-based renderer.

**NOTE**: This implementation uses timeout instead of requestAnimationFrame. On Firefox, this results
in the internal time drifting slightly behind real time.

## To-do

This demo is based on a prototype developed in March 2025. Due to time constraints, some features are missing
which will be implemented in future versions of this public release:

- Responsive SVG scaling
- Better option menu
- Refactoring
