import { list } from "../list.ts";

// "straight" and "four" are about flat shapes, so solids are left out, and a tetrahedron's four faces get a "?".
// "more" counts the edges of a flat shape's outline: a star has 10 and a plus sign has 12.
// Trapezoid and trapezium swap meanings between American and British English, so each is there on its own.
// "smooth" means no point or corner anywhere. A cylinder has edges but no corner, and people argue, so it is marked "?".
export default list({
	id: "shapes",
	one: "shape",
	source: [
		"https://en.wikipedia.org/wiki/List_of_two-dimensional_geometric_shapes",
		"https://en.wikipedia.org/wiki/List_of_mathematical_shapes",
		"https://en.wikipedia.org/wiki/Glossary_of_shapes_with_metaphorical_names",
		"https://en.wikipedia.org/wiki/Archimedean_solid",
	],
	checked: "2026-12-22",
	facts: {
		solid: { ask: "shape that is solid, not flat", miss: "That one is flat." },
		straight: { ask: "shape that is flat, with only straight sides", miss: "That one isn't flat with only straight sides." },
		four: { ask: "shape with exactly four sides", miss: "That one doesn't have four sides." },
		more: { ask: "shape that is flat, with more than four sides", miss: "That one isn't flat with more than four sides." },
		curve: { ask: "shape with a curve in it", miss: "That one has no curves." },
		smooth: { ask: "shape with no corners", miss: "That one has a corner." },
	},
	filler: ["shape", "shaped"],
	names: `
		*Triangle = Trigon | straight
		*Equilateral triangle = Equilateral, Equiangular triangle, Regular triangle | straight
		*Isosceles triangle = Isosceles | straight
		*Scalene triangle = Scalene | straight
		*Right triangle = *Right-angled triangle, Right angle triangle, Rectangular triangle | straight
		Isosceles right triangle = Right isosceles triangle | straight
		Acute triangle = Acute-angled triangle | straight
		Obtuse triangle = Obtuse-angled triangle | straight
		Oblique triangle | straight
		30-60-90 triangle | straight
		Golden triangle | straight
		Pythagorean triangle | straight
		Reuleaux triangle = Rounded triangle | curve
		Sierpinski triangle = Sierpinski gasket | straight?

		*Square | straight four
		*Rectangle = *Oblong | straight four
		Golden rectangle | straight four
		Rounded rectangle = Round rectangle, Roundrect | four? curve smooth?
		Rounded square = Squircle | four? curve smooth
		*Rhombus = Rhomb | straight four
		Rhomboid | straight four
		*Diamond | straight four
		Lozenge | straight four
		*Parallelogram | straight four
		*Trapezoid | straight four
		*Trapezium | straight four
		Isosceles trapezoid = Isosceles trapezium | straight four
		Right trapezoid = Right trapezium, Right-angled trapezium | straight four
		*Kite | straight four
		*Quadrilateral = Quadrangle, Tetragon | straight four
		Cyclic quadrilateral | straight four

		*Polygon | straight more?
		Regular polygon | straight more?
		Irregular polygon | straight more?
		Convex polygon | straight more?
		Concave polygon | straight more?
		Star polygon | straight more
		*Pentagon | straight more
		Regular pentagon | straight more
		Irregular pentagon | straight more
		*Hexagon = Sexagon | straight more
		Regular hexagon | straight more
		Irregular hexagon | straight more
		*Heptagon = *Septagon | straight more
		*Octagon | straight more
		Regular octagon | straight more
		*Nonagon = Enneagon | straight more
		*Decagon | straight more
		Hendecagon = Undecagon, Unodecagon, Endecagon | straight more
		*Dodecagon | straight more
		Tridecagon = Triskaidecagon | straight more
		Tetradecagon = Quadrodecagon, Tetrakaidecagon | straight more
		Pentadecagon = Quindecagon | straight more
		Hexadecagon = Hexakaidecagon | straight more
		Heptadecagon = Septadecagon, Heptakaidecagon | straight more
		Octadecagon = Octakaidecagon | straight more
		Enneadecagon = Nonadecagon, Enneakaidecagon | straight more
		Icosagon | straight more
		Icositetragon | straight more
		Triacontagon | straight more
		Tetracontagon | straight more
		Pentacontagon | straight more
		Hexacontagon | straight more
		Heptacontagon | straight more
		Octacontagon | straight more
		Enneacontagon | straight more
		Hectogon = Hecatontagon, Centagon | straight more
		Chiliagon | straight more
		Myriagon | straight more
		Megagon | straight more
		Apeirogon | straight? more
		Monogon = Henagon | curve?
		Digon = Bigon | curve?

		*Star = *Five-pointed star, 5-pointed star | straight more
		Pentagram = Pentacle, Pentangle | straight more
		Hexagram = *Star of David, *Six-pointed star | straight more
		Heptagram = Septagram, Seven-pointed star | straight more
		Octagram = Eight-pointed star | straight more
		Enneagram = Nonagram, Nine-pointed star | straight more
		Decagram = Ten-pointed star | straight more
		Hendecagram | straight more
		Dodecagram = Twelve-pointed star | straight more
		Four-pointed star | straight? more?
		Starburst = Sunburst | straight? more
		*Cross = Plus, *Plus sign | straight more
		Greek cross | straight more
		Latin cross | straight more
		Maltese cross | straight more
		Celtic cross | more? curve
		*Arrow | straight more
		Double arrow = Double-headed arrow | straight more
		Arrowhead | straight four?
		Dart = Concave kite | straight four
		Chevron | straight more
		*Zigzag = Zig-zag line | straight? more?
		Lightning bolt = Lightning, Bolt | straight more
		L-shape = Gnomon | straight more
		T-shape | straight more
		U-shape | straight? more? curve? smooth?
		V-shape | straight? more?
		S-shape | curve smooth?
		C-shape | curve smooth?
		H-shape | straight more
		X-shape | straight more
		Y-shape | straight more
		Snowflake = Koch snowflake | straight more
		Hexaflake | straight more
		Bow tie | straight? four? more?
		House shape = House | straight more
		Tetromino | straight four? more?
		Pentomino | straight more?
		Fractal | straight? curve?
		Line = Straight line, Line segment | straight? smooth?
		Angle | straight?

		*Circle | curve smooth
		*Semicircle = *Half circle, Half-moon | curve
		Quarter circle = Quadrant | curve
		*Oval | curve smooth
		*Ellipse | curve smooth
		Stadium = Pill, Capsule, Obround, Discorectangle | solid? curve smooth
		*Crescent = *Crescent moon, Moon, Lune | curve
		*Heart = *Love heart | curve
		Cardioid | curve
		*Teardrop = Raindrop, Drop | solid? curve
		*Ring = Annulus | solid? curve smooth
		*Disc = *Disk | solid? curve smooth
		Sector = Pie slice, Pie wedge, Circular sector, Pizza slice | curve
		Segment = Circular segment | curve
		Arc = Circular arc | curve smooth?
		Arch | solid? curve
		Bell | solid? curve
		Bean = Kidney, Kidney bean | solid? curve smooth
		Pear | solid? curve smooth?
		Almond = Mandorla, Vesica piscis | solid? curve
		Lens | solid? curve
		*Leaf | curve
		*Cloud | curve
		*Flower | curve
		Petal | curve
		*Clover = Four-leaf clover, Shamrock | curve
		Trefoil = Three-leaf clover | curve
		Quatrefoil | curve
		Cinquefoil | curve
		Club | curve
		Spade | curve
		Fleur-de-lis | curve
		Triquetra = Trinity knot | curve
		*Yin-yang = Yin and yang, Taijitu | curve
		Comma = Magatama, Tomoe | curve
		Paisley = Boteh | curve
		Scallop | curve
		Fan | curve
		Shield | curve
		Horseshoe | curve
		Gear = Cog | straight? more? curve?
		Crown | straight? more? curve?
		Sun | curve?
		Tree = Christmas tree | curve? straight?
		Shell = Seashell | curve
		Puzzle piece = Jigsaw piece | curve
		Check mark = Tick, Tick mark | straight? curve?
		Keyhole | curve
		Mushroom | solid? curve
		Butterfly | curve
		Speech bubble | curve
		Squiggle = Squiggly line | curve smooth?
		Blob | solid? curve smooth
		Wave = Wavy line | curve smooth?
		Sine wave = Sinusoid | curve smooth?
		Curve = Curved line | curve smooth?
		*Spiral | curve smooth?
		Swirl = Whorl | curve smooth?
		Loop | curve smooth
		*Figure eight = *Figure of eight, Figure 8, Infinity symbol, Infinity sign, *Infinity, Lemniscate | curve smooth
		Parabola | curve smooth
		Hyperbola | curve smooth
		Catenary | curve smooth?
		Cycloid | curve
		Astroid | more? curve
		Nephroid | curve
		Deltoid | straight? curve?
		Limaçon | curve
		Arbelos | curve
		Superellipse | curve smooth
		Lissajous curve = Lissajous figure | curve smooth?
		Ogive | solid? curve

		*Cube = Hexahedron | solid
		*Sphere = *Ball, Orb, Globe | solid curve smooth
		*Hemisphere = Half sphere, Semisphere | solid curve smooth?
		*Cone | solid curve
		*Cylinder = Tube, Pipe | solid curve smooth?
		*Pyramid | solid
		*Square pyramid = *Square-based pyramid | solid
		Triangular pyramid = Triangle-based pyramid | solid four?
		*Tetrahedron | solid four?
		Rectangular pyramid = Rectangle-based pyramid | solid
		Pentagonal pyramid | solid
		Hexagonal pyramid | solid
		Octagonal pyramid | solid
		Obelisk | solid
		Stepped pyramid = Step pyramid, Ziggurat | solid
		*Cuboid = *Rectangular prism, Box, Rectangular box, Rectangular cuboid, Block, Brick | solid
		Square prism | solid
		*Prism | solid
		*Triangular prism | solid
		Pentagonal prism | solid
		*Hexagonal prism | solid
		Heptagonal prism | solid
		Octagonal prism | solid
		Trapezoidal prism = Trapezium prism | solid
		Antiprism | solid
		Parallelepiped | solid
		Rhombohedron | solid
		Trapezohedron | solid
		Bipyramid = Dipyramid, Triangular bipyramid | solid
		Wedge | solid
		Frustum = Truncated pyramid | solid curve?
		Truncated cone = Conical frustum | solid curve smooth?
		Double cone = Bicone | solid curve
		*Polyhedron | solid
		Platonic solid | solid
		Archimedean solid | solid
		*Octahedron | solid
		*Dodecahedron | solid
		*Icosahedron | solid
		Pentahedron | solid
		Heptahedron | solid
		Decahedron | solid
		Rhombic dodecahedron | solid
		Rhombic triacontahedron | solid
		Truncated tetrahedron | solid
		Truncated cube | solid
		Truncated octahedron | solid
		Truncated dodecahedron | solid
		Truncated icosahedron = Buckyball, Soccer ball | solid curve?
		Cuboctahedron | solid
		Rhombicuboctahedron | solid
		Truncated cuboctahedron | solid
		Snub cube | solid
		Icosidodecahedron | solid
		Rhombicosidodecahedron | solid
		Truncated icosidodecahedron | solid
		Snub dodecahedron | solid
		Stellated octahedron = Stella octangula | solid
		Small stellated dodecahedron | solid
		Great stellated dodecahedron | solid
		Great dodecahedron | solid
		Great icosahedron | solid
		*Donut = *Doughnut, Torus | solid curve smooth
		*Egg = Ovoid | solid? curve smooth
		Ellipsoid | solid curve smooth
		Spheroid = Oblate spheroid, Prolate spheroid | solid curve smooth
		Paraboloid | solid curve smooth
		Hyperboloid | solid curve smooth
		Saddle = Hyperbolic paraboloid | solid? curve smooth?
		Dome | solid curve smooth?
		*Hourglass | solid? straight? curve?
		Barrel | solid curve smooth?
		Bullet | solid curve
		Bowl | solid curve smooth?
		Helix = Corkscrew, Coil | solid curve smooth?
		Double helix | solid curve smooth?
		Möbius strip = Moebius strip, Mobius band | solid? curve smooth?
		Klein bottle | solid? curve smooth
		Tesseract = Hypercube | solid
		Oloid | solid curve smooth?
		Sphericon | solid curve
		Gömböc | solid curve smooth?
		Spherical cap | solid curve smooth?
		Star prism | solid
		Menger sponge | solid
		Mandelbrot set | curve
	`,
	wrong: [
		{ say: ["Side", "Edge", "Corner", "Vertex", "Face", "Diagonal", "Radius", "Diameter", "Circumference", "Hypotenuse"], why: "That's a part of a shape." },
		{ say: ["Right angle", "Acute angle", "Obtuse angle", "Reflex angle"], why: "That's a kind of angle, not a shape." },
		{ say: ["2D", "3D", "2D shape", "3D shape", "Flat", "Solid", "Big", "Small", "Tall", "Pointy"], why: "That describes a shape. Name one." },
		{ say: ["Area", "Volume", "Perimeter", "Length", "Width"], why: "That's something you measure, not a shape." },
		{ say: ["Geometry", "Trigonometry"], why: "That's a kind of math." },
		{ say: ["Stop sign"], why: "A stop sign is an octagon." },
		{ say: ["Red", "Blue", "Green"], why: "That's a color." },
	],
});
