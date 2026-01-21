const WIDTH = 1260;
const HEIGHT = 540;

const MS_PER_S = 1000;
const FPS = 60;

const MAP_WIDTH = 29;
const MAP_HEIGHT = 29;
const MAP = [
    3, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 
    3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 2, 2, 2, 0, 2, 2, 2, 0, 0, 0, 
    3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 
    3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 
    3, 3, 3, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 2, 0, 0, 2, 0, 4, 4, 4, 0, 0, 0, 0, 0, 
    3, 3, 3, 0, 2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 2, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 
    3, 3, 3, 0, 2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 2, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 
    3, 3, 3, 0, 2, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 2, 0, 0, 2, 0, 2, 2, 2, 0, 0, 
    3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 2, 0, 0, 2, 0, 0, 0, 0, 0, 0, 
    3, 3, 3, 0, 3, 3, 3, 3, 3, 0, 2, 2, 2, 0, 0, 0, 0, 0, 0, 2, 0, 2, 2, 2, 0, 0, 0, 0, 0, 
    3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 
    3, 3, 3, 0, 0, 0, 0, 0, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 
    3, 3, 3, 0, 0, 4, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0, 
    3, 3, 3, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 
    3, 3, 3, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 4, 0, 4, 4, 4, 4, 0, 
    3, 3, 3, 3, 3, 3, 3, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 4, 0, 0, 0, 0, 
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 0, 0, 0, 0, 
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 
    0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 4, 4, 4, 4, 4, 4, 4, 0, 3, 3, 3, 3, 3, 0, 3, 
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 4, 0, 0, 0, 0, 0, 4, 0, 3, 0, 0, 0, 0, 0, 3, 
    0, 0, 0, 2, 0, 0, 0, 0, 4, 0, 0, 2, 4, 4, 4, 0, 4, 4, 4, 0, 4, 0, 3, 0, 0, 0, 0, 0, 3, 
    2, 2, 2, 2, 2, 2, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 4, 0, 4, 0, 4, 0, 3, 0, 0, 4, 0, 0, 3, 
    2, 2, 2, 2, 0, 0, 0, 0, 4, 0, 0, 2, 4, 4, 4, 4, 4, 0, 4, 0, 4, 0, 3, 0, 0, 0, 0, 0, 3, 
    2, 2, 2, 4, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 4, 0, 4, 0, 3, 0, 0, 0, 0, 0, 3, 
    2, 2, 2, 4, 0, 2, 2, 2, 0, 2, 2, 2, 4, 4, 4, 0, 4, 4, 4, 0, 4, 0, 3, 0, 3, 3, 3, 3, 3, 
    2, 2, 2, 4, 0, 2, 2, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 
    2, 2, 2, 4, 0, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0, 4, 0, 4, 4, 4, 0, 0, 0, 0, 
    2, 2, 2, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 4, 0, 0, 0, 0, 
    2, 2, 2, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0, 0, 0, 0, 
];

const MINIMAP_WIDTH = 200;
const MINIMAP_HEIGHT = 200;
const MINIMAP_MARGIN = 10;
const MINIMAP_OFFSET_X = WIDTH - MINIMAP_MARGIN - MINIMAP_WIDTH;
const MINIMAP_OFFSET_Y = MINIMAP_MARGIN;

/************************************************************************************************
 ************************************************************************************************
 **                                                                                            **
 **                                  R E N D E R I N G   M O D U L E                           **
 **                                                                                            **
 ************************************************************************************************
 ************************************************************************************************/

/**
 * Get an opacity value from a function.
 *
 * @param {function(number) => number} fogFunc - A function which takes a distance and returns a number
 * @param {number} z - a distance value
 */
const getOpacity = (fogFunc, z) => Math.min(Math.max(0, fogFunc(z)), 1);

/**
 * Create a new svg display which has convenient rendering functions.
 *
 * @param {number} width  - width of the svg element
 * @param {number} height - height of the svg element
 *
 * @returns {Object} the display object
 */
function newDisplay(width, height) {
    const svgNS = "http://www.w3.org/2000/svg"; // static constant

    const display = {};

    // the size of the display element itself
    display.width = width;
    display.height = height;

    // create an <svg>
    display.svgElement = document.createElementNS(svgNS, "svg");
    display.svgElement.style.display = "block";
    display.svgElement.style.background = "linear-gradient(to bottom, #000000 0%, #404040 100%)";
    display.svgElement.setAttribute("width", width);
    display.svgElement.setAttribute("height", height);

    // references to elements added to the DOM
    display.children = [];

    /**
     * Add the SVG element to the DOM as a child of a parent element.
     *
     * @param {string} selector - the selector of the parent container
     */
    display.addTo = function (selector) {
        const element = document.querySelector(selector);
        element.appendChild(this.svgElement);
    };

    /**
     * Add an element as a child of the SVG and save it to the list of children.
     *
     * @param {Element} element - the element to add
     */
    display.put = function (element) {
        this.children.push(element);
        this.svgElement.appendChild(element);
    };

    /**
     * Create a rectangle and append it to the SVG.
     *
     * @param {number} x      - the top-left X position
     * @param {number} y      - the top-left Y position
     * @param {number} width  - the width of the rectangle (X2 - X1)
     * @param {number} height - the height of the rectangle (Y2 - Y1)
     * @param {string} fill   - the colour of the rectangle
     */
    display.putRect = function(x, y, width, height, fill) {
        const rect = document.createElementNS(svgNS, "rect");

        rect.setAttribute("x", x);
        rect.setAttribute("y", y);
        rect.setAttribute("width", width);
        rect.setAttribute("height", height);
        rect.setAttribute("fill", fill);

        this.put(rect);
    };

    /**
     * Create a circle and append it to the SVG.
     *
     * @param {number} radius - the distance from the centre of the circle to the edge
     * @param {number} x      - the central X position
     * @param {number} y      - the central Y position
     * @param {string} fill   - the colour of the circle
     *
     * @param {string=} stroke      - the stroke colour
     * @param {number=} strokeWidth - the width of the stroke
     * @param {number=} opacity     - the opacity (0 <= x <= 1)
     */
    display.putCircle = function(radius, x, y, fill, stroke, strokeWidth, opacity) {
        const circle = document.createElementNS(svgNS, "circle");

        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);
        circle.setAttribute("r", radius);
        circle.setAttribute("fill", fill);

        // kludge: add some extra parameters
        if (stroke !== undefined) circle.setAttribute("stroke", stroke);
        if (strokeWidth !== undefined) circle.setAttribute("stroke-width", strokeWidth);
        if (opacity !== undefined) circle.setAttribute("opacity", opacity);

        this.put(circle);
    };

    /**
     * Create a line and append it to the SVG.
     *
     * @param {number} x1    - starting X location of the line
     * @param {number} y1    - starting Y location of the line
     * @param {number} x2    - ending X location of the line
     * @param {number} y2    - ending Y location of the line
     * @param {string} style - CSS style for the line
     */
    display.putLine = function(x1, y1, x2, y2, style) {
        const line = document.createElementNS(svgNS, "line");

        line.setAttribute("x1", x1);
        line.setAttribute("y1", y1);
        line.setAttribute("x2", x2);
        line.setAttribute("y2", y2);
        line.setAttribute("style", style)

        this.put(line);
    };

    /**
     * Create a text snippet and append it to the SVG.
     *
     * @param {string} text - the text to draw
     * @param {number} x    - the top-left X position of the text
     * @param {number} y    - the top-left Y position of the text
     * @param {number} fill - the colour of the text
     */
    display.putText = function(text, x, y, fill) {
        const textElement = document.createElementNS(svgNS, "text");

        textElement.style.fontFamily = "monospace";
        textElement.setAttribute("x", x)
        textElement.setAttribute("y", y);
        textElement.setAttribute("fill", fill);
        textElement.setAttribute("dominant-baseline", "hanging")

        textElement.innerHTML = text;

        this.put(textElement);
    }

    /**
     * Create a large text snippet and append it to the SVG.
     *
     * @param {string}  text    - the text to draw
     * @param {number}  x       - the top-left X position of the text
     * @param {number}  y       - the top-left Y position of the text
     * @param {number}  fill    - the colour of the text
     * @param {boolean} centred - true if text should be vertically and horizontally centred
     */
    display.putBigText = function(text, x, y, fill, centred) {
        const textElement = document.createElementNS(svgNS, "text");

        textElement.style.fontSize = "1.25em";
        textElement.style.fontWeight = "bold";
        textElement.style.fontFamily = "monospace";

        textElement.setAttribute("x", x)
        textElement.setAttribute("y", y);
        textElement.setAttribute("fill", fill);
        if (centred) {
            textElement.setAttribute("dominant-baseline", "middle");
            textElement.setAttribute("text-anchor", "middle");
        } else textElement.setAttribute("dominant-baseline", "text-after-edge");

        // set the text
        textElement.innerHTML = text;

        this.put(textElement);
    }

    /**
     * Create an arbitrary path and append it to the SVG.
     *
     * @param {string} d     - the path commands to draw
     * @param {string} style - the CSS style to apply to it
     */
    display.putPath = function (d, style) {
        const path = document.createElementNS(svgNS, "path");

        path.setAttribute("d", d);
        path.setAttribute("style", style);

        this.put(path);
    };

    /**
     * Draw a smiley face and fade it according to the fog function.
     *
     * @param {Object} pos         - an object containing the screen x, size,
     *                               and distance in screen coordinates
     * @param {number} fogDistance - the distance from the player in world units
     *                               at which an object is no longer visible
     *
     * @param {function(number) => number} fogFunc - a function which returns an opacity given a distance
     */
    display.putSmiley = function(pos, fogDistance, fogFunc) {
        if (pos.z >= fogDistance) return; // too far away
        const opacity = getOpacity(fogFunc, pos.z);

        // draw the circle
        this.putCircle(pos.size, pos.x, HEIGHT / 2, "yellow", "maroon", 3, opacity);

        // eyes
        const leftLine = pos.x - pos.size * .5;
        const rightLine = pos.x + pos.size * .5;
        const lineTop = HEIGHT / 2 - pos.size * .5;
        const lineBottom = HEIGHT / 2 + pos.size * .17;
        const lineStyle = `stroke: maroon; stroke-width: 6; opacity: ${opacity};`;

        this.putLine(leftLine, lineTop, leftLine, lineBottom, lineStyle);
        this.putLine(rightLine, lineTop, rightLine, lineBottom, lineStyle);

        // smile
        const curveTop = HEIGHT / 2 + pos.size * .25;
        const curveLeft = pos.x - pos.size * .75;
        const curveRight = pos.x + pos.size * .75;
        this.putPath( // quadratic Bezier curve
            `M ${curveLeft} ${curveTop} Q ${pos.x} ${HEIGHT / 2 + pos.size} ${curveRight} ${curveTop}`,
            lineStyle + "fill: none;"
        );
    };

    /**
     * Draw a "star" and fade it according to the fog function.
     *
     * @param {Object} pos         - an object containing the screen x, size,
     *                               and distance in screen coordinates
     * @param {number} fogDistance - the distance from the player in world units
     *                               at which an object is no longer visible
     *
     * @param {function(number) => number} fogFunc - a function which returns an opacity given a distance
     */
    display.putStar = function(pos, fogDistance, fogFunc) {
        if (pos.z >= fogDistance) return; // too far away
        const opacity = getOpacity(fogFunc, pos.z);

        // diamond coordinates
        const mid = HEIGHT / 2;
        const top = mid - pos.size * .125;
        const bottom = mid + pos.size * .125;
        const left = pos.x - pos.size * .125;
        const right = pos.x + pos.size * .125;

        display.putPath(
            `M ${pos.x} ${top} L ${right} ${mid} L ${pos.x} ${bottom} L ${left} ${mid} Z`,
            `stroke: black; stroke-width: 3; fill: white; opacity: ${opacity};`
        );
    }

    /**
     * Clear all elements from the display and from the list of children.
     */
    display.clear = function() {
        this.children.forEach((e) => this.svgElement.removeChild(e));
        this.children = [];
    };

    return display;
}

/**
 * Create a new Renderer, which does all of the drawing for the game.
 *
 * The rendering follows a procedural approach, rather than an object-oriented one. The
 * render functions process the state and draw the SVG elements using the display object rather
 * than calling a "render" function on the components. Due to the shared state which must be
 * passed around to do it that way, I decided that for both performance and reducing boilerplate
 * code, this was the best approach.
 *
 * @param {Object} display - the display object containing the SVG
 */
function newRenderer(display) {
    const TILE_COLOUR = [ // fixed tile colours by tile ID - 1
        [255, 32, 64, 1],
        [32, 255, 64, 1],
        [32, 64, 255, 1],
        [255, 224, 32, 1]
    ];

    const renderer = {};

    renderer.display = display;

    /**
     * Get a CSS rgba string representing the colour components.
     *
     * @param {number[]} c - the red, green, blue, and alpha channels respectively
     *
     * @returns {string} a formatted colour string
     */
    const formatRGBA = (c) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${c[3]})`;

    /**
     * Render the minimap to the screen.
     *
     * @param {Object} player          - the player object
     * @param {Object} map             - the map object
     * @param {Object[]} tokens        - the list of current tokens on the map
     * @param {Boolean} isDrawTokens   - true if tokens should be drawn
     * @param {Boolean} isDrawEntities - true if entities should be drawn
     */
    renderer.drawMinimap = function (player, map, tokens, isDrawTokens, entities, isDrawEntities) {
        this.display.putRect( // draw the square
            MINIMAP_OFFSET_X,
            MINIMAP_OFFSET_Y,
            MINIMAP_WIDTH,
            MINIMAP_HEIGHT,
            "rgba(0, 0, 0, 0.5)"
        );

        // first, draw the tiles
        const tileWidth = MINIMAP_WIDTH / MAP_WIDTH;
        const tileHeight = MINIMAP_HEIGHT / MAP_HEIGHT;
        for (let x = 0; x < map.width; ++x) { // column
            for (let y = 0; y < map.height; ++y) { // row
                const tile = map.getVoxel(x, y);

                if (tile === 0) continue; // blank space

                // draw the tile rectangle at the appropriate offset
                this.display.putRect(MINIMAP_OFFSET_X + x * tileWidth, MINIMAP_OFFSET_Y + y * tileHeight,
                    tileWidth, tileHeight, formatRGBA(TILE_COLOUR[tile - 1]));
            }
        }

        // now, draw the player
        const playerPos = player.getPosition();
        this.display.putCircle(3, MINIMAP_OFFSET_X + playerPos.x * tileWidth,
            MINIMAP_OFFSET_Y + playerPos.y * tileHeight, "white");

        // cast a ray to visualize the player's facing direction
        const facingRay = this.castRay(playerPos, map);
        const facingScaledAmplitude = facingRay.distance * tileWidth;
        this.display.putLine(MINIMAP_OFFSET_X + playerPos.x * tileWidth, MINIMAP_OFFSET_Y + playerPos.y * tileHeight,
            MINIMAP_OFFSET_X + playerPos.x * tileWidth + facingScaledAmplitude * Math.cos(playerPos.theta),
            MINIMAP_OFFSET_Y + playerPos.y * tileHeight + facingScaledAmplitude * Math.sin(playerPos.theta),
            "stroke:white; stroke-width: 2");

        // draw all tokens if needed
        if (isDrawTokens) {
            tokens.forEach((t) => {
                this.display.putCircle(3, MINIMAP_OFFSET_X + t.pos.x * tileWidth,
                    MINIMAP_OFFSET_Y + t.pos.y * tileHeight, "yellow");
            });
        }

        // and then the entities
        if (isDrawEntities) {
            entities.forEach((e) => {
                this.display.putCircle(3, MINIMAP_OFFSET_X + e.pos.x * tileWidth,
                    MINIMAP_OFFSET_Y + e.pos.y * tileHeight, "red");
            });
        }
    };

    /**
     * Cast a ray from the given point and direction.
     *
     * @param {Object} pos - the position of the point in world-space and its theta (0 degrees = east)
     * @param {Object} map - the map object
     */
    renderer.castRay = function (pos, map) {
        // which direction on the grid are we travelling?
        const stepCalculate = (func, theta) => {
            if (func(theta) > 0) return 1;
            else if (func(theta) < 0) return -1;
            else return 0;
        };

        // for our purposes, the reciprocal of 0 is infinity
        const deltaCalculate = (func, theta) => {
            const funcTheta = func(theta);
            return funcTheta === 0 ? Infinity : 1/Math.abs(funcTheta);
        };

        // get the first delta to an integer grid offset for the given component values
        const firstDeltaToGrid = (voxelComponent, playerComponent, deltaComponent, stepComponent) => {
            if (stepComponent === 1) return (voxelComponent + 1 - playerComponent) * deltaComponent;
            else if (stepComponent === -1) return (playerComponent - voxelComponent) * deltaComponent;
            else return Infinity;
        };

        // distance required to reach to the next grid boundary (dx on horizontal, dy on vertical)
        const delta = { x: deltaCalculate(Math.cos, pos.theta), y: deltaCalculate(Math.sin, pos.theta) };

        // are we moving 1 voxel in the positive direction, negative direction, or not at all?
        const step = { x: stepCalculate(Math.cos, pos.theta), y: stepCalculate(Math.sin, pos.theta) };

        // get the space the ray is occupying right now (probably the player's position)
        const voxel = { x: Math.floor(pos.x), y: Math.floor(pos.y) };

        // initialize the delta to the distance to the next grid line in the appropriate direction
        const deltaToGrid = {
            x: firstDeltaToGrid(voxel.x, pos.x, delta.x, step.x),
            y: firstDeltaToGrid(voxel.y, pos.y, delta.y, step.y)
        };

        return (() => {
            let collisionValue; // the "tile ID" of the voxel

            while (true) {
                if (deltaToGrid.x < deltaToGrid.y) {
                    voxel.x += step.x; // go onto next voxel (rough map coordinate)

                    // return right away if collision is detected
                    if ((collisionValue = map.getVoxel(voxel.x, voxel.y)) !== 0)
                        return { value: collisionValue, distance: deltaToGrid.x };
                    deltaToGrid.x += delta.x;
                } else {
                    voxel.y += step.y;
                    if ((collisionValue = map.getVoxel(voxel.x, voxel.y)) !== 0)
                        return { value: collisionValue, distance: deltaToGrid.y };
                    deltaToGrid.y += delta.y;
                }
            }
        })(); // call
    };

    /**
     * Draw all map walls at the right position and opacity with fog.
     *
     * @param {Object} player        - the player object (for the camera's position)
     * @param {Object} map           - the map object (to retrieve tile IDs)
     * @param {number} renderColumns - the number of columns to render across the screen
     * @param {number} fov           - the field of view in radians
     * @param {number} fogDistance   - the distance at which a wall is no longer visible
     * @param {function} fogFunc     - a function which takes a distance and returns an opacity
     */
    renderer.drawWalls = function (player, map, renderColumns, fov, fogDistance, fogFunc) {
        const wallHeight = 1;
        const projPlaneDistance = this.display.width / (2 * Math.tan(fov / 2));
        const rayWidth = this.display.width / renderColumns;

        for (let i = 0; i < renderColumns; ++i) {
            // cast a ray from the given column (offset by half to cast from the centre instead of the left edge)
            const rayTheta = player.pos.renderTheta + fov * ((i + 0.5)/renderColumns - 0.5);
            const collision = this.castRay({x: player.pos.x, y: player.pos.y, theta: rayTheta}, map);
            const correctedDistance = collision.distance * Math.cos(rayTheta - player.pos.renderTheta);
            if (correctedDistance >= fogDistance) continue; // skip if the wall is invisible

            const projHeight = wallHeight * projPlaneDistance / correctedDistance; // height of the wall slice

            const colour = TILE_COLOUR[collision.value - 1]; // choose base colour from tile ID
            const newColour = colour.slice(); // copy array

            newColour[3] = getOpacity(fogFunc, correctedDistance);
            this.display.putRect(i * rayWidth, (this.display.height - projHeight) / 2,
                rayWidth, projHeight, formatRGBA(newColour));
        }
    };

    /**
     * Project a point from world space into camera (player) space.
     *
     * @param {Object} - the player object
     * @param {Object} - the x and y coordinate of point in world space
     * @param {number} - the field of view in radians
     *
     * @returns {Object} an X coordinate, depth in world units, and vertical size.
     */
    renderer.projectPointToCamera = function(player, point, fov) {
        const playerPos = player.getPosition();

        // the vector between the points
        const delta = { x: point.x - playerPos.x, y: point.y - playerPos.y };

        // precompute the trigonometric functions (-90 degrees, since 0 is east [???])
        const cosTheta = Math.cos(playerPos.renderTheta - Math.PI/2);
        const sinTheta = Math.sin(playerPos.renderTheta - Math.PI/2);

        const cameraSpace = { // perform a matrix multiplication to rotate the point
            x: -delta.x * cosTheta - delta.y * sinTheta,
            y: -delta.x * sinTheta + delta.y * cosTheta
        };

        if (cameraSpace.y <= 0) return; // behind the player

        const normalizedX = cameraSpace.x/(cameraSpace.y * Math.tan(fov / 2));
        const screenX = (normalizedX + 1) * this.display.width / 2; // in pixels
        const size = (this.display.width / 2) / cameraSpace.y; // vertical size

        return { x: screenX, z: cameraSpace.y, size: size }; // confusingly, z is now depth
    };

    /**
     * Draw the world, including the map and any objects that currently exist.
     *
     * @param {Object}   player   - the player object for camera location
     * @param {Object}   map      - the map object for tiles
     * @param {Object[]} tokens   - all currently spawned token objects
     * @param {Object[]} entities - all currently spawned entity objects
     * @param {Object}   config   - the configuration manager for FOV, fog, render columns
     */
    renderer.drawEnvironment = function (player, map, tokens, entities, config) {
        const fov = config.getProperty("fov") * Math.PI / 180; // degrees -> radians
        const fogDistance = config.getProperty("fogDistance");
        const aCoefficient = 1/Math.pow(-fogDistance, 2); // linear regression for fog interpolation
        const fogFunc = (x) => Math.pow(x - fogDistance, 2) * aCoefficient;

        this.drawWalls(player, map, config.getProperty("renderColumns"), fov, fogDistance, fogFunc);

        const sprites = []; // ALL sprites

        // FIXME: make less redundant
        entities.forEach((e) => {
            const pos = this.projectPointToCamera(player, e.getPosition(), fov);

            if (pos !== undefined) // if nothing is returned, this entity won't be drawn
                sprites.push({ drawFunction: this.display.putSmiley.bind(this.display), pos: pos });
        });

        tokens.forEach((t) => {
            const pos = this.projectPointToCamera(player, t.getPosition(), fov);

            if (pos !== undefined)
                sprites.push({ drawFunction: this.display.putStar.bind(this.display), pos: pos });
        });

        sprites.sort((a, b) => a.pos.z - b.pos.z);
        sprites.forEach((spr) => spr.drawFunction(spr.pos, fogDistance, fogFunc));
    };

    /**
     * Draw the tokens collected text in the bottom left corner of the display.
     *
     * @param {number} tokensCollected - the number of collected tokens
     */
    renderer.drawTokensCollected = function (tokensCollected) {
        this.display.putBigText(`Tokens Collected: ${tokensCollected}`, 5, 530, "gold" );
    };

    /**
     * Draw the death screen over whatever happens to be on screen already.
     *
     * @param {number} updateCount - the number of updates since game reset (frames)
     */
    renderer.drawDeathOverlay = function (updateCount) {
        // make everything red
        this.display.putRect(0, 0, this.display.width, this.display.height, "rgba(255, 0, 0, 0.5)");

        this.display.putBigText( // draw text (seconds only)
            `Game over! You lasted ${Math.round(updateCount / 60)} seconds. Press R to restart.`,
            this.display.width / 2, this.display.height / 2, "white", true);
    };

    /**
     * Draw the debug information.
     *
     * @param {Object} the entire game object (bad)
     */
    renderer.drawDebug = function (g) {
        const getCardinalDirection = (theta) => {
            return ["E", "SE", "S", "SW", "W", "NW", "N", "NE"][Math.floor((theta + Math.PI/8) / (Math.PI/4)) % 8];
        }

        // used for all debug text
        const dbgTextColour = "rgba(255, 255, 255, 0.75)";

        // timer
        this.display.putText(`${String(Math.trunc(g.updateCount / 3600)).padStart(2, "0")}` +
            `:${String(Math.trunc((g.updateCount / 60) % 60)).padStart(2, "0")}` +
            `;${String(g.updateCount % 60).padStart(2, "0")} @ 60 FPS` + ` (${g.updateCount})`,
            5, 5, dbgTextColour);

        // keys
        this.display.putText((g.keyboardManager.keyStates["w"].isDown() ? "W" : " ") +
            (g.keyboardManager.keyStates["a"].isDown() ? "A" : " ") +
            (g.keyboardManager.keyStates["s"].isDown() ? "S" : " ") +
            (g.keyboardManager.keyStates["d"].isDown() ? "D" : " "),
            5, 20, dbgTextColour);

        // player
        this.display.putText(`X: ${g.player.getPosition().x.toFixed(2)} ` +
            `Y: ${g.player.getPosition().y.toFixed(2)} ` +
            `T: ${(g.player.getPosition().theta * 180 / Math.PI).toFixed(2)} ` +
            getCardinalDirection(g.player.getPosition().theta),
            5, 35, dbgTextColour);

        // tokens
        this.display.putText(`${g.tokens.length}/5 tokens ${g.timers.tokenSpawn} -> spawn`,
            5, 65, dbgTextColour);

        let tokenPosStr = ``; // build a string of all token positions
        g.tokens.forEach((t) => {
            const pos = t.getPosition();
            tokenPosStr += `(${Math.trunc(pos.x)}, ${Math.trunc(pos.y)}) `;
        });

        this.display.putText(tokenPosStr, 5, 80, dbgTextColour);

        // redundant (now for entities)
        this.display.putText(`${g.entities.length} entities ${g.timers.entitySpawn} -> spawn opportunity`,
            5, 110, dbgTextColour);

        let entityPosStr = ``;
        g.entities.forEach((e) => {
            const pos = e.getPosition();
            entityPosStr += `(${pos.x.toFixed(1)}, ${pos.y.toFixed(1)}) `
        });

        this.display.putText(entityPosStr, 5, 125, dbgTextColour);
    }

    return renderer;
}

/************************************************************************************************
 ************************************************************************************************
 **                                                                                            **
 **                          C O N F I G U R A T I O N   M O D U L E                           **
 **                                                                                            **
 ************************************************************************************************
 ************************************************************************************************/

/**
 * Create a new configuration property with the given bounds and a form input.
 *
 * @param {string}           selector     - the selector of the input element being monitored
 * @param {(number|boolean)} defaultValue - default value for the parameter
 * @param {Object}           range        - possible range of values (min, max)
 * @param {boolean}          integer      - is the value an integer?
 */
function newConfigProperty(selector, defaultValue, { min = -Infinity, max = Infinity } = {}, integer) {
    const config = {};

    config.element = document.querySelector(selector);
    config.type = config.element.type; // checkbox, range, number
    config.defaultValue = defaultValue;

    /**
     * Set the default value of the configuration.
     */
    config.setDefault = function() {
        this.value = this.defaultValue;

        // same thing, but checkboxes don't have a "value"
        if (this.type !== "checkbox") this.element.value = this.defaultValue;
        else this.element.checked = this.defaultValue;
    };

    /**
     * Get the configuration value.
     *
     * @returns {(number|boolean)} the value of the configuration
     */
    config.get = function() { return this.value; };

    /**
     * Set the configuration value.
     *
     * @param {(number|boolean)} value - the value to set (internally and in the HTML)
     */
    config.set = function(value) {
        this.value = value;

        if (this.type !== "checkbox") this.element.value = value;
        else this.element.checked = value;
    };

    config.setDefault();

    // cache values on change
    config.element.addEventListener("change", () => {
        if (config.type === "checkbox") { // checkbox, set boolean value directly
            config.value = config.element.checked;
            return;
        }

        const raw = integer ? parseInt(config.element.value) : parseFloat(config.element.value);

        // if the value is valid, set the internal value, otherwise, set the EXTERNAL value to whatever was last valid
        if (!isNaN(raw) && min <= raw && raw <= max)
            config.value = raw;
        else config.element.value = config.value;
    });

    return config;
}

/**
 * Create a new configuration monitor, which adds event listeners to all input elements
 * and caches their values when changed.
 *
 * @returns {Object} the configuration manager
 */
function newConfig() {
    const config = {};
    config.property = {};

    // create configuration map
    config.property.sensitivity = newConfigProperty("#ctrl-sensitivity", 0.5, { min: 0, max: 1 });
    config.property.tokenSpawnTimeout = newConfigProperty("#ctrl-token-spawn-timeout", 15, { min: 0 });
    config.property.entitySpawnTimeout = newConfigProperty("#ctrl-entity-spawn-timeout", 15, { min: 0 });
    config.property.entitySpawnChance = newConfigProperty("#ctrl-entity-spawn-chance", 0.5, { min: 0, max: 1 });
    config.property.renderColumns = newConfigProperty("#ctrl-render-columns", 420, { min: 20, max: 1260 }, true);
    config.property.fov = newConfigProperty("#ctrl-fov", 80, { min: 45, max: 120 });
    config.property.fogDistance = newConfigProperty("#ctrl-fog-distance", 8, { min: 1 });
    config.property.drawMinimap = newConfigProperty("#ctrl-minimap", false);
    config.property.drawMinimapEntities = newConfigProperty("#ctrl-minimap-entities", false);
    config.property.drawMinimapTokens = newConfigProperty("#ctrl-minimap-tokens", false);
    config.property.drawDebug = newConfigProperty("#ctrl-show-debug", false);

    /**
     * Iterate over all properties and set their default values
     */
    const setDefaults = function () { Object.values(config.property).forEach((p) => p.setDefault()); };

    /**
     * Set the "extra" config flags for a convenient debug mode.
     */
    const setEverything = function () {
        config.property.drawMinimap.set(true);
        config.property.drawMinimapEntities.set(true);
        config.property.drawMinimapTokens.set(true);
        config.property.drawDebug.set(true);
    };

    /**
     * Get the value of the given config property.
     *
     * @param {string} property - the name of the property in the map (see config.property initialization)
     */
    config.getProperty = function (property) {
        return this.property[property].get();
    };

    setDefaults();

    document.querySelector("#btn-default").addEventListener("click", setDefaults);
    document.querySelector("#btn-everything").addEventListener("click", setEverything);

    return config;
}

/************************************************************************************************
 ************************************************************************************************
 **                                                                                            **
 **                                     I N P U T   M O D U L E                                **
 **                                                                                            **
 ************************************************************************************************
 ************************************************************************************************/


/**
 * Create a new state for a single key.
 *
 * @returns {Object} a key state
 */
function newKeyState() {
    const keyState = {};

    keyState.currentFrame = false; // is the key down this frame?

    /**
     * Acknowledge the "keydown" event for this key.
     */
    keyState.press = function () { this.currentFrame = true; }

    /**
     * Acknowledge the "keyup" event for this key.
     */
    keyState.release = function () { this.currentFrame = false; }

    /**
     * Check if the key is currently pressed.
     *
     * @returns {boolean} true if down, false if up.
     */
    keyState.isDown = function () { return this.currentFrame; }

    return keyState;
}

/**
 * Create a new keyboard manager which holds the state of all used keys.
 *
 * @param {string[]} keyCodes - a list of strings to which to assign key states
 *
 * @returns {Object} a keyboard manager
 */
function newKeyboardManager(keyCodes) {
    const keyboardManager = {};

    keyboardManager.keyStates = {};

    /**
     * Modify the keystate to reflect the keydown event.
     *
     * @param {Event} e - the keydown event
     */
    keyboardManager.handleKeyDown = function (e) {
        if (e.repeat) return; // ignore the awful key repetition
        if (e.key in this.keyStates) this.keyStates[e.key].press();
    };

    /**
     * Modify the keystate to reflect the keyup event.
     *
     * @param {Event} e - the keyup event
     */
    keyboardManager.handleKeyUp = function (e) {
        if (e.repeat) return; // ignore the awful key repetition
        if (e.key in this.keyStates) this.keyStates[e.key].release();
    };

    /**
     * Register the keyboard manager with the window to acknowledge events.
     */
    keyboardManager.register = function () {
        window.addEventListener("keydown", this.handleKeyDown.bind(this));
        window.addEventListener("keyup", this.handleKeyUp.bind(this));
    };

    // assign a new key state to each key code given
    keyCodes.forEach((kc) => keyboardManager.keyStates[kc] = newKeyState());

    return keyboardManager;
}

/**
 * Create a new mouse manager which keeps track of X movement.
 */
function newMouseManager() {
    const mouseManager = {};

    mouseManager.deltaAccum = 0; // the delta accumulator (between all events)
    mouseManager.delta = 0; // the delta accumulated since last frame

    /**
     * Set the current delta to all of the deltas from the events between frames.
     */
    mouseManager.update = function () {
        this.delta = this.deltaAccum;

        this.deltaAccum = 0;
    };

    /**
     * Apply the mouse event listeners to the given element.
     *
     * @param {Element} element - the element
     */
    mouseManager.register = (element) => {
        element.addEventListener("pointerdown", () => element.requestPointerLock());
        element.addEventListener("mousemove", (e) => {
            mouseManager.deltaAccum += e.movementX;
        });
    };

    /**
     * Get the mouse delta X.
     *
     * @returns {number} the number of pixels moved in the X direction since last frame
     */
    mouseManager.getDelta = function () {
        return this.delta;
    }

    return mouseManager;
}

/************************************************************************************************
 ************************************************************************************************
 **                                                                                            **
 **                                     G A M E   M O D U L E                                  **
 **                                                                                            **
 ************************************************************************************************
 ************************************************************************************************/

/**
 * Create a new map with the given map data and size.
 *
 * @param {number[]} data   - The map data as a 1D array
 * @param {number}   width  - The width of the map in units
 * @param {number}   height - The height of the map in units
 *
 * @returns {Object} the map object
 */
function newMap(data, width, height) {
    const DIST_THRESHOLD = 5; // how close is "too close" for an entity to spawn

    map = {};

    map.mapData = data;
    map.width = width;
    map.height = height;

    map.emptySpaceCache = [];

    /**
     * Is this voxel in bounds on the map?
     *
     * @param {number} x - the x position of the voxel
     * @param {number} y - the y position of the voxel
     *
     * @returns {boolean} true if in bounds, false otherwise
     */
    map.isInBounds = function (x, y) { return 0 <= x && x < this.width && 0 <= y && y < this.height; }

    /**
     * If the voxel is in bounds, get the ID of the tile at this voxel. Otherwise, get
     * a 1 corresponding to the "out of bounds" border tile.
     *
     * @param {number} x - the x position of the voxel
     * @param {number} y - the y position of the voxel
     *
     * @returns {number} 0 for an empty space, 1 for an out of bounds tile, or 2, 3, 4 for a colour
     */
    map.getVoxel = function (x, y) { return this.isInBounds(x, y) ? this.mapData[y * this.width + x] : 1; }

    /**
     * Get a random empty space. If the player is given as an argument, find a spot which is
     * "comfortably" far away from the player. Otherwise, return any random space.
     *
     * CAVEAT: If the value to be returned is invalid (for whatever reason), this falls back to returning
     * any random spot. There is thus an infinitesimal chance that an entity will spawn on top of the player.
     *
     * @param {Object} [player] - if given, this is used to track the distance from the player
     *
     * @returns {Object} an x, y coordinate of an in-bounds space on the map
     */
    map.getRandomEmptySpace = function (player) {
        let spaceCache = [];

        if (player === undefined) { // use default
            spaceCache = this.emptySpaceCache; // this is built on map creation
        } else {
            map.mapData.forEach((voxel, i) => { // otherwise, calculate it on the fly
                if (voxel !== 0) return; // != 0, this space isn't empty

                const cell = { // cell location from index into 1D array
                    x: Math.trunc(i % this.width),
                    y: Math.trunc(i / this.width)
                };

                // make sure there is a fair distance between the player and the cell
                const playerPos = player.getPosition();
                if (Math.abs(cell.x - playerPos.x) > DIST_THRESHOLD
                    && Math.abs(cell.x - playerPos.y) > DIST_THRESHOLD) {
                    spaceCache.push(cell);
                }
            });
        }

        const val = spaceCache[Math.trunc(Math.random() * spaceCache.length)];
        if (val === undefined) val = map.getRandomEmptySpace(); // mysterious edge case
        return val;
    };

    // build an empty space cache for easy retrieval by tokens
    map.mapData.forEach((voxel, i) => {
        if (voxel === 0) {
            map.emptySpaceCache.push({
                x: Math.trunc(i % map.width),
                y: Math.trunc(i / map.width)
            })
        };
    });

    return map;
}

/**
 * Create a new player object.
 *
 * @param {Object} map - the map object from which to get an empty space
 *
 * @returns {Object} the player object
 */
function newPlayer(map) {
    const MOUSE_SCALE = Math.PI/2000; // arbitrary
    const WALKING_SPEED = 0.025; // also arbitrary (units per frame)

    const player = {};

    /**
     * Reset the player to a random starting point.
     *
     * @param {Object} map - map to check for empty spawn spaces
     */
    player.reset = function (map) {
        const spawnSpace = map.getRandomEmptySpace();

        this.pos = {
            x: spawnSpace.x + 0.5, // +0.5 to centre on the voxel
            y: spawnSpace.y + 0.5,
            theta: 0,
            renderTheta: 0 // this is the theta updated with the look back function
        }

        this.dead = false;
    };

    /**
     * Move the player according to the input and map collision data (if needed).
     *
     * FEATURE: Player moves sqrt(2) times faster on diagonals.
     *
     * @param {Object} mouseMovement - the mouse X delta (for rotation)
     * @param {Object} keyStates     - all keyboard button states
     * @param {Object} map           - the map to check for collisions
     */
    player.move = function (mouseMovement, keyStates, map) {
        capTheta = (theta) => { // make theta 0...359
            if (theta >= 2*Math.PI) return theta - 2*Math.PI;
            else if (theta < 0) return theta + 2*Math.PI;
            return theta;
        };

        this.pos.theta = capTheta(this.pos.theta + mouseMovement * MOUSE_SCALE);

        // rotate theta by 180 degrees if the space bar is held
        this.pos.renderTheta = keyStates["r"].isDown() ? capTheta(this.pos.theta + Math.PI) : this.pos.theta;

        const expectedPos = { x: this.pos.x, y: this.pos.y };

        if (keyStates["w"].isDown()) { // forward
            expectedPos.x += Math.cos(this.pos.theta) * WALKING_SPEED;
            expectedPos.y += Math.sin(this.pos.theta) * WALKING_SPEED;
        } else if (keyStates["s"].isDown()) { // backward
            expectedPos.x -= Math.cos(this.pos.theta) * WALKING_SPEED;
            expectedPos.y -= Math.sin(this.pos.theta) * WALKING_SPEED;
        }

        if (keyStates["a"].isDown()) { // strafe left
            expectedPos.x += Math.cos(this.pos.theta - Math.PI/2) * WALKING_SPEED;
            expectedPos.y += Math.sin(this.pos.theta - Math.PI/2) * WALKING_SPEED;
        } else if (keyStates["d"].isDown()) { // strafe right
            expectedPos.x += Math.cos(this.pos.theta + Math.PI/2) * WALKING_SPEED;
            expectedPos.y += Math.sin(this.pos.theta + Math.PI/2) * WALKING_SPEED;
        }

        // reject the X component of the movement if a collision occurs
        if (map.getVoxel(Math.floor(expectedPos.x), Math.floor(this.pos.y)) > 0)
            expectedPos.x = this.pos.x;

        // ditto, with the Y coordinate
        if (map.getVoxel(Math.floor(this.pos.x), Math.floor(expectedPos.y)) > 0)
            expectedPos.y = this.pos.y;

        this.pos.x = expectedPos.x;
        this.pos.y = expectedPos.y;
    };

    /**
     * Get the current position of the player.
     *
     * @returns {Object} the x, y, and theta components of the player's position
     */
    player.getPosition = function () { return this.pos; };

    /**
     * Is the player dead?
     *
     * @returns {boolean} true if the player is dead, false if alive
     */
    player.isDead = function () { return this.dead; };

    /**
     * Kill the player and trigger the death screen.
     */
    player.kill = function() { this.dead = true; };

    player.reset(map);

    return player;
}

/**
 * Create a new token with a random position.
 *
 * @param {Object} map - the map on which to find an empty space
 */
function newToken(map) {
    const token = {};

    token.pos = map.getRandomEmptySpace(); // it doesn't matter if the player is near the space

    // offset vector to be centred on the voxel
    token.pos.x += 0.5;
    token.pos.y += 0.5;

    /**
     * Get the current position of the token.
     *
     * @returns {Object} the x, y coordinate of the token
     */
    token.getPosition = function () { return this.pos };

    /**
     * Check for a collision with the player, and if found, delete itself.
     *
     * @param {Object}   player - the player object
     * @param {Object[]} tokens - the full list of tokens
     *
     * @returns {boolean} true if a collision occurred, false otherwise
     */
    token.checkCollision = function (player, tokens) {
        const playerPos = player.getPosition();

        // collision needn't be too granular; by voxel should be fine.
        if (Math.trunc(playerPos.x) === Math.trunc(this.pos.x)
            && Math.trunc(playerPos.y) === Math.trunc(this.pos.y)) {
            tokens.splice(tokens.indexOf(this), 1); // remove this from the tokens list
            return true;
        }

        return false;
    };

    return token;
}

/**
 * Create a new entity (the enemy) with a random position, speed, and offset.
 *
 * @param {Object} map    - the map object
 * @param {Object} player - the player object (both necessary to find a spawn space)
 */
function newEntity(map, player) {
    const COLLISION_THRESHOLD = 1/3; // fraction of a world unit
    const MIN_MOVE_SPEED = 0.0050; // units per frame
    const MAX_MOVE_SPEED = 0.0175;

    const entity = {};

    entity.pos = map.getRandomEmptySpace(player); // find a space which is suitably far from the player

    entity.movementSpeed = Math.random() * (MAX_MOVE_SPEED - MIN_MOVE_SPEED) + MIN_MOVE_SPEED;
    entity.targetXOffset = Math.random() * 1 - 0.5; // so that they diverge a little bit
    entity.targetYOffset = Math.random() * 1 - 0.5;

    /**
     * Get the current position of the entity.
     *
     * @returns {Object} the x and y position of the entity
     */
    entity.getPosition = function () { return this.pos };

    /**
     * Check for a collision with the player.
     *
     * @param {Object} player - the player object
     *
     * @returns {boolean} true if a collision is found, false otherwise
     */
    entity.checkCollision = function (player) {
        const playerPos = player.getPosition();

        return Math.abs(playerPos.x - this.pos.x) < COLLISION_THRESHOLD // check against threshold
            && Math.abs(playerPos.y - this.pos.y) < COLLISION_THRESHOLD;
    };

    /**
     * Move towards the player (that's it).
     *
     * @param {Object} player - the player object
     */
    entity.update = function (player) {
        const playerPos = player.getPosition();

        const vec = { // compute vector between the points
            x: playerPos.x + this.targetXOffset - this.pos.x,
            y: playerPos.y + this.targetYOffset - this.pos.y
        };

        // find the Euclidean distance
        const distance = Math.sqrt(Math.pow(vec.x, 2) + Math.pow(vec.y, 2))

        // normalize the vector
        vec.x /= distance;
        vec.y /= distance;

        // move as far along the vector as the movement speed allows
        this.pos.x += vec.x * this.movementSpeed;
        this.pos.y += vec.y * this.movementSpeed;
    }

    return entity;
}

/**
 * Create a game Object, which includes creating the input managers, the display element, the
 * renderer, the configuration reader, the map, the player, the entities, and the tokens. All the
 * magic happens here.
 *
 * @param {number} width             - width of the svg display
 * @param {number} height            - height of the svg display
 * @param {string} containerSelector - selector of the container which is to be the immediate parent of the svg
 *
 * @returns {Object} the game object
 */
function newGame(width, height, containerSelector) {
    const MAX_TOKENS = 5;
    const MAX_ENTITIES = 10;

    const g = {};

    g.timers = { // decremented every normal game frame
        tokenSpawn: 0,
        entitySpawn: 0
    };

    g.keyboardManager = newKeyboardManager(["w", "a", "s", "d", "r"]);
    g.keyboardManager.register();

    g.display = newDisplay(width, height);
    g.display.addTo(containerSelector);

    g.renderer = newRenderer(g.display);

    g.mouseManager = newMouseManager();
    g.mouseManager.register(g.display.svgElement);

    g.config = newConfig();

    g.map = newMap(MAP, MAP_WIDTH, MAP_HEIGHT);

    g.updateInProgress = false;

    /**
     * Spawn a token if the maximum has not been hit yet.
     */
    g.spawnToken = function () {
        if (this.tokens.length != MAX_TOKENS)
            this.tokens.push(newToken(this.map));
    };

    /**
     * Reset the given timer to its maximum.
     *
     * @param {string} timer    - the name of the timer in g.timers
     * @param {string} property - the name of the relevant configuration property
     */
    g.resetTimer = function (timer, property) {
        this.timers[timer] = this.config.getProperty(property) * FPS;
    };

    /**
     * Reset the game to the beginning.
     */
    g.reset = function () {
        this.updateCount = 0;
        this.tokensCollected = 0;
        this.player = newPlayer(g.map);

        this.tokens = [];
        this.entities = [];

        this.spawnToken();
        this.resetTimer("tokenSpawn", "tokenSpawnTimeout");
        this.resetTimer("entitySpawn", "entitySpawnTimeout");
    };

    /**
     * Run all the rendering subroutines (depending on the mode and the config).
     */
    g.mainRender = function () {
        this.display.clear();
        this.renderer.drawEnvironment(this.player, this.map, this.tokens, this.entities, this.config);
        this.renderer.drawTokensCollected(this.tokensCollected);
        if (this.config.getProperty("drawMinimap")) { // only if minimap is enabled
            this.renderer.drawMinimap(this.player, this.map,
                this.tokens, this.config.getProperty("drawMinimapTokens"),
                this.entities, this.config.getProperty("drawMinimapEntities")
            );
        }

        // give it "this" so it can monitor the entire game state
        if (this.config.getProperty("drawDebug")) this.renderer.drawDebug(this);
    }

    /**
     * Update the game (normal mode, i.e. player is walking around).
     */
    g.mainGameUpdate = function () {
        // 1. process player movement
        this.player.move(this.mouseManager.getDelta() * this.config.getProperty("sensitivity"),
            this.keyboardManager.keyStates, this.map);

        // 2. update timers
        if (--this.timers.tokenSpawn <= 0) {
            this.resetTimer("tokenSpawn", "tokenSpawnTimeout");
            this.spawnToken();
        }

        if (--this.timers.entitySpawn <= 0) {
            this.resetTimer("entitySpawn", "entitySpawnTimeout");
            if (this.entities.length != MAX_ENTITIES) { // not too many entities
                if (Math.random() < this.config.getProperty("entitySpawnChance")) {
                    this.entities.push(newEntity(this.map, this.player));
                }
            }
        }

        // 3. update (if needed) and check collisions
        this.tokens.forEach((t, _, arr) => { // JavaScript's functional stuff is pretty neat...
            if (t.checkCollision(this.player, arr)) ++this.tokensCollected;
        });

        this.entities.forEach((e) => {
            e.update(this.player); // before checking, move towards the player

            if (e.checkCollision(this.player)) this.player.kill();
        });
    }

    /**
     * Run a single frame, updating input, calling the relevant logic update, and rendering.
     */
    g.update = function() {
        if (this.updateInProgress) return; // likely not necessary
        this.updateInProgress = true;

        if (!this.player.isDead()) { // normal game update
            this.mouseManager.update(); // update deltas
            this.mainGameUpdate();      // do magic
            this.mainRender();          // render the scene

            ++this.updateCount;
        } else { // player is dead
            // space to exit the death screen
            if (this.keyboardManager.keyStates["r"].isDown()) this.reset();

            this.mainRender();
            // this just draws the overlay over everything (including the minimap, debug, etc.)
            this.renderer.drawDeathOverlay(this.updateCount, this.tokensCollected);
        }

        this.updateInProgress = false;
    };

    /**
     * Start the frame interval with the update function.
     */
    g.run = function () {
        this.intervalID = setInterval(this.update.bind(this), MS_PER_S/FPS);
    }

    g.reset();

    return g;
}

/**
 * Create the game object and run it.
 */
function main() {
    const game = newGame(WIDTH, HEIGHT, "#game-container");

    game.run();
}

window.addEventListener("load", main);
