// Paths describe each checkpoint, viewed from the learner's side.
// Each layer is a separate polygon. Dashed segments mark creases.
const square = "50,10 190,10 190,150 50,150",
  diamond = "120,5 195,80 120,155 45,80",
  cross = "M120 10V150 M50 80H190",
  diagonals = "M50 10L190 150 M190 10L50 150";
const tent = "120,12 220,125 20,125";
const boat =
  "10,70 65,128 175,128 230,70|10,70 120,98 230,70 175,128 65,128|75,86 120,30 165,86 120,98|120,30 165,86 120,98";
const butterfly =
  "120,86 10,21 29,81 69,99 120,115|120,86 230,21 211,81 171,99 120,115|120,86 69,99 54,136 99,127 120,115|120,86 171,99 186,136 141,127 120,115|109,78 131,78 120,126";
const plane =
  "12,132 221,17 133,144 110,113|12,132 221,17 110,113|110,113 221,17 86,103|86,103 12,132 110,113";
const kite = "120,4 158,78 120,156 82,78",
  narrow = "120,4 157,78 139,155 120,87 101,155 83,78";
const models = [
  {
    title: "Paper boat",
    paper: "A4 or letter paper",
    skill: "Opening pockets",
    goal: "Turn a rectangle into a boat with a hollow hull. Keep the open edges facing you until you reach the first pocket.",
    steps: [
      [
        "Halve the sheet",
        "Start with the short edge at the top. Bring the top edge down to the bottom. Fold left to right and reopen just that second fold.",
        "The top edge is closed. The center crease divides the rectangle into equal halves.",
        "28,16 212,16 212,145 28,145",
        "M120 16V145",
      ],
      [
        "Make the roof",
        "Bring the two top corners down until the top edges touch the center line.",
        "A narrow band of paper should stick out below the triangle.",
        "120,14 212,106 212,144 28,144 28,106|28,106 120,14 120,106|212,106 120,14 120,106",
        "M28 106H212",
      ],
      [
        "Lift the brim",
        "Fold the front strip up over the triangle. Turn over and repeat on the back. Wrap the sticking-out ends around the sloping sides.",
        "You now have a paper hat. Find the opening between its two lower edges.",
        tent + "|20,125 54,87 186,87 220,125",
      ],
      [
        "Open the pocket",
        "Slip your thumbs inside the hat. Pull the front and back apart while bringing the left and right corners together. Flatten into a diamond.",
        "Overlap the loose brim ends. The new bottom point should open into two flaps.",
        diamond + "|45,80 120,5 120,155",
        "M45 80H195",
      ],
      [
        "Lift both flaps",
        "Bring the front bottom point to the top. Turn over and repeat with the other flap.",
        "Match the tips before pressing. You have a smaller triangular hat.",
        tent,
      ],
      [
        "Change direction",
        "Open the smaller hat from below. Bring its side corners together and flatten again.",
        "Look for two separate tips at the top. Hold one in each hand.",
        diamond + "|120,5 120,155 45,80|120,5 195,80 120,155",
      ],
      [
        "Spread the hull",
        "Pull those tips apart slowly. Open the bottom with your fingers and flatten the base so the boat can stand.",
        "The central point rises as the sides spread. If it tears at the ends, ease the pocket open first.",
        boat,
      ],
    ],
  },
  {
    title: "Butterfly",
    paper: "Thin square paper",
    skill: "Collapsing a base",
    goal: "Use a single crease pattern to make two pairs of wings. Leave room for the paper to curve.",
    steps: [
      [
        "Make a cross",
        "With the colored side facing you, fold in half both ways. Open after each fold.",
        "The two lines cross at the center.",
        square,
        cross,
      ],
      [
        "Reverse the sheet",
        "Turn the sheet over. Fold and unfold along each diagonal.",
        "The diagonals must bend in the opposite direction to the first two creases.",
        square,
        cross + " " + diagonals,
      ],
      [
        "Collapse the sides",
        "With the colored side up, push the left and right edge midpoints inward. Lower the top edge to meet the bottom edge.",
        "Let the center rise first. The side sections tuck between two triangles. This is the waterbomb base.",
        tent,
        "M120 12V125",
      ],
      [
        "Raise two corners",
        "With the long edge below, lift only the two front corners to the top point.",
        "The back triangle stays flat. The two front edges meet in the middle.",
        tent + "|70,68 120,12 120,125|120,125 120,12 170,68",
        "M120 12V125",
      ],
      [
        "Curve the wings",
        "Turn over and rotate so the single point faces down. Lift that point past the long top edge. Press only at the center.",
        "Let the sides curl up. Flattening the whole sheet here would take the spring out of the wings.",
        "18,48 222,48 120,141|18,48 120,141 85,61|222,48 120,141 155,61|85,61 120,23 155,61",
      ],
      [
        "Lock the tip",
        "Wrap the protruding tip over the edge to the other side. Turn the butterfly over.",
        "A tiny hooked triangle holds the body together.",
        "17,42 223,42 120,140|17,42 120,90 73,117|223,42 120,90 167,117|105,42 135,42 120,66",
      ],
      [
        "Shape the wings",
        "Pinch the center and angle the wings toward you. Release gently.",
        "The left and right wings should spring up evenly. Adjust the body pinch rather than adding creases across the wings.",
        butterfly,
      ],
    ],
  },
  {
    title: "Dart airplane",
    paper: "A4 or letter paper",
    skill: "Matching wing angles",
    goal: "Build a narrow dart. Use the first wing as a template for the second.",
    steps: [
      [
        "Mark the spine",
        "Hold the page upright. Fold the long edges together and reopen.",
        "This line is the axis of symmetry.",
        "69,6 171,6 171,154 69,154",
        "M120 6V154",
      ],
      [
        "Form the nose",
        "Fold both top corners into the center line.",
        "The folded edges should touch without crossing.",
        "120,6 171,57 171,154 69,154 69,57|69,57 120,6 120,57|120,6 171,57 120,57",
        "M120 57V154",
      ],
      [
        "Narrow the nose",
        "Bring each slanted edge to the center again. Keep the nose fixed.",
        "Bisecting each angle makes a sharper point. Keep the two new folds equally steep.",
        "120,6 171,129 171,154 69,154 69,129|69,129 120,6 120,150|120,6 171,129 120,150",
        "M120 6V154",
      ],
      [
        "Close the body",
        "Fold away from you along the spine so the flaps stay outside. Turn the nose to the left and the spine to the bottom.",
        "You should see two matching halves. The straight lower edge is the spine.",
        "14,125 222,39 222,125|14,125 190,53 214,125",
        "M14 125L222 108",
      ],
      [
        "Make matching wings",
        "Fold the upper layer down along a line from the nose to a point about a finger’s width above the rear of the spine. Turn over and repeat.",
        "Line up the second wing against the first before pressing the crease.",
        "14,89 222,70 222,89|14,89 222,70 216,139",
      ],
      [
        "Set the angle",
        "Open the wings and hold the narrow spine underneath. Raise both tips slightly above horizontal.",
        "Look from behind. A shallow V and matching trailing edges help keep the plane level.",
        plane,
      ],
    ],
  },
  {
    title: "Traditional crane",
    paper: "A 20 cm square",
    skill: "Petal and inside reverse folds",
    goal: "Build a bird base, then use two inside reverse folds to separate the neck and tail. A larger square makes the narrow folds easier.",
    steps: [
      [
        "Prepare the creases",
        "Colored side up, crease both diagonals. Turn over and crease both pairs of opposite edges. Open fully.",
        "The two sets of creases bend in opposite directions.",
        square,
        cross + " " + diagonals,
      ],
      [
        "Collapse a square base",
        "White side up, orient the sheet as a diamond. Bring the left, right and top corners down to the bottom corner. Flatten.",
        "Push the side corners inward along the existing folds. Keep the four loose points at the bottom.",
        diamond,
        "M120 5V155",
      ],
      [
        "Mark the kite",
        "Bring the two lower edges of the front layer to the center line.",
        "Leave the back layers alone. The bottom tip should narrow to a point.",
        "120,5 173,58 120,155 67,58|67,58 120,80 120,155|173,58 120,80 120,155",
        "M67 58H173",
      ],
      [
        "Set a hinge",
        "Fold the top triangle down across the shoulders. Undo that fold and both side folds.",
        "The short horizontal crease sets the limit for the next lift.",
        diamond,
        "M67 58H173 M67 58L120 155 173 58",
      ],
      [
        "Make a petal fold",
        "Lift the front bottom point up along the hinge. Guide the sides inward and flatten into a long diamond.",
        "The upper parts of the side creases reverse direction. If the paper resists, reopen and reinforce the hinge.",
        "120,42 175,97 120,152 65,97|120,5 149,79 120,152 91,79",
        "M120 5V152",
      ],
      [
        "Finish the bird base",
        "Turn over. Repeat the kite, hinge and petal fold on the other face.",
        "The long diamond now has two separate legs below and two broad wings above.",
        kite,
        "M120 78V156",
      ],
      [
        "Narrow both legs",
        "Fold the two lower outside edges to the center on the front. Repeat on the back.",
        "Leave a hairline gap at the center. The narrow points need space to turn inside out.",
        narrow,
      ],
      [
        "Set the neck and tail",
        "Fold each leg upward and outward at an angle to mark its position. Undo those two folds.",
        "Angle the future neck a little more upright than the tail.",
        narrow,
        "M85 85L117 99 M123 99L155 85",
      ],
      [
        "Reverse the legs",
        "Open the layers at the base of one leg. Push its center crease inward and swing the tip up between the layers. Close and repeat on the other side.",
        "Both points should emerge between the wings. This is an inside reverse fold.",
        "120,6 161,92 120,149 79,92|79,92 31,26 104,114|143,107 217,37 161,113",
      ],
      [
        "Shape the head",
        "Reverse a short section at the end of the neck to make a beak.",
        "Part the layers near the tip, tuck the point down between them, then pinch the new crease.",
        "120,6 161,92 120,149 79,92|79,92 43,33 105,116|43,33 15,57 58,49|143,107 217,37 161,113",
        "M79 92H161",
      ],
      [
        "Open the wings",
        "Fold one broad flap down on each side. Gently draw the wings apart and ease the body open.",
        "Hold near the roots of the wings. The body should rise while the neck and tail stay in place.",
        "crane",
      ],
    ],
  },
];
