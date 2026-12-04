/* ------------------------------------------------------------------
   All the content for the Team Projects, Personal Projects and CAD
   pages lives in this file. Edit the text here; the pages update.

   TO ADD A NEW CAD PART:
   1. Save the image into images/cad/ (any size or shape is fine,
      the gallery fits every image into the same 4:3 frame).
   2. Copy one of the { ... } blocks in CAD below and change the text.
      "category" must be "Team" , "Personal" or "Training".
      Optional: "project" (e.g. "lapdesk") puts the part on that project's page;
      "projectOnly: true" keeps it off the CAD gallery, "galleryOnly: true" off the project page.
------------------------------------------------------------------ */

// The order project cards appear in on the home page. A project's "home" block can give its
// home card its own image, alt text, name or label without changing the project's other pages.
const HOME_ORDER = ["aerospace", "lapdesk", "tbwc", "rocketry", "liquid", "cubics"];
// The first ones in that order are shown as larger cards.
const HOME_LARGE = 2;

const TEAM = [
  {
    id: "tbwc",
    club: "ENGG*1100",
    name: "Teddy Bear Wheelchair Challenge",
    short: "TBWC",
    org: "ENGG*1100 Engineering and Design I, University of Guelph",
    role: "Project Manager",
    when: "October to November 2026",
    status: "Completed: 3rd in section",
    summary:
      "Section 19, Team 07: an autonomous, Arduino-controlled wheelchair styled as the \"Teddy's Honey\" pickup truck. It carried a teddy bear through a timed ramp course, launched a yogurt cup into a bin, and placed 3rd in our section.",
    // Card picture on the Team Projects page.
    image: "images/tbwc/team.jpg",
    home: { image: "images/tbwc/truck.jpg", alt: "The finished wheelchair, built as a yellow Teddy's Honey pickup truck" },
    blurb: "Autonomous Arduino wheelchair built with a five-person team. I was the project manager.",
    chips: ["9.22 s speed run", "1200 g total mass"],
    // Shown first, beside the title on the project page.
    lead: { image: "images/tbwc/team.jpg", caption: "Section 19, Team 07 with the finished TBWC" },
    video: "images/tbwc/truck-360.mp4",
    poster: "images/tbwc/truck-360-poster.jpg",
    videoCaption: "360° view of the finished \"Teddy's Honey\" TBWC, S19-07",
    gallery: [
      { image: "images/tbwc/truck.jpg", caption: "The finished TBWC: \"Teddy's Honey\" pickup truck" },
      { image: "images/tbwc/view-angle.jpg", caption: "Angled view with the catapult raised" },
      { image: "images/tbwc/view-side.jpg", caption: "Side view: honey jar and berry artwork" },
      { image: "images/tbwc/view-top.jpg", caption: "Top view: electronics, seat and catapult" },
      { image: "images/tbwc/view-front.jpg", caption: "Front view with the S19-07 plate" },
      { image: "images/tbwc/open-bed.jpg", caption: "Open bed: Arduino, motor controller, catapult" }
    ],
    facts: [
      ["3rd", "in Section 19"],
      ["9.22 s", "Accessibility Speed Run, 26/30"],
      ["26/30", "Recycling Delivery Mission"],
      ["1200 g", "total mass, full marks (20/20)"]
    ],
    roleText:
      "Project manager and team member of a five-person team. I scheduled and ran our meetings, kept the team logbook, and tracked deadlines and design changes from concept to Challenge Day.",
    steps: [
      {
        title: "Problem",
        text: [
          "The Teddy Bear Wheelchair Challenge is the first-year design project in ENGG*1100 at the University of Guelph. Each team designs and builds an autonomous, Arduino-controlled wheelchair that carries a teddy bear through a timed ramp course (the Accessibility Speed Run) and delivers a recyclable item over a 32 cm rim into a bin (the Recycling Delivery Mission).",
          "It also had to stay light, since mass was worth 20 of the 80 performance points, pass a static tipping test on a 30° slope, and pass every teddy bear security and comfort check. As project manager, I had to keep five first-years working to one schedule while all of it came together."
        ]
      },
      {
        title: "Process",
        list: [
          "Picked the layout with weighted decision matrices: rear-wheel drive scored 7.70 against 6.90 for front-wheel drive, and a rubber-band catapult scored 7.95 against 6.80 for a tilting tray, mostly on mass and ease of building.",
          "The build fought back. The wheels kept slipping off and only one axle was long enough for the planned width, so we reworked the chassis and wedged rubber bands into the wheel and pulley holes to take up the play.",
          "The servo horn holes were too small for Meccano bolts. We tried a Meccano strip linkage, a twist tie and a string pull to connect it.",
          "We switched from the tilting tray to the catapult, reconsidered the tray, and kept the catapult once it fired reliably.",
          "After a slow start we moved from online meetings to in-person build sessions in the engineering building. The prototype was finished the night before the demo, with a fix made seconds before it ran.",
          "The ultrasonic sensor gave inaccurate readings and part of the Arduino appeared to be damaged. We replaced the Arduino, but a second ultrasonic sensor failed too, so we switched to an IR sensor that detects a black tape line and fires the servo after a timed delay.",
          "Kept the tested L298N motor controller instead of building a custom circuit for a 1.1 times score bonus, because one loose wire could have stopped the TBWC on Challenge Day.",
          "When the TBWC reversed, its wheels briefly locked up and it drifted left. A pause before reversing, belt and wheel adjustments and code changes didn't fix it, so we lowered the motor speed to stay on the course. We never found the root cause.",
          "The whole drivetrain ran on a single rubber band with no spare, and the right band was only found the night before the challenge."
        ]
      },
      {
        title: "Solution",
        list: [
          "A four-wheel Meccano chassis with rear-wheel drive: one DC motor drives the rear axle through a pulley and rubber-band belt, controlled by an Arduino Uno and an L298N motor controller.",
          "A servo-released rubber-band catapult: rubber bands pre-tension the arm, a single band hooked to an SG90 micro servo holds it back, and when the servo turns, the arm fires a yogurt cup toward the bin.",
          "An IR sensor that spots a black tape line and triggers the launch after a timed delay.",
          "A seat cut from half a tissue box with side rests, which passed every safety check without a seatbelt.",
          "The \"Teddy's Honey\" pickup truck shell: bright yellow body, light blue windows, honey and berry artwork, and an S19-07 plate. The panels are foam board, sized from a dimensioned paper template."
        ]
      },
      {
        title: "Results (Challenge Day, Nov 27, 2026)",
        list: [
          "3rd place in Section 19.",
          "Accessibility Speed Run: 9.22 s on the first attempt, 26/30, just 0.22 s outside the 28-point band.",
          "Recycling Delivery Mission: 26/30. The yogurt cup landed in the bin on the third attempt, minus a 4-point contact penalty, after scores of 18 and 14. Between attempts we adjusted the code, and for the third we raised the motor speed setting from 150 to 200 and drove forward for longer.",
          "Mass: 1200 g, full marks (20/20), against the team's calculated 1179 g. The 21 g gap came mainly from small parts left out of the calculation, such as fasteners, wires and rubber bands.",
          "Safety: passed the 30° static tipping test and every teddy bear check. The team's calculated tipping angles were 61° to 67°, about double the test slope.",
          "Aesthetics: 16/20. Rough foam board edges and accessibility features that weren't clearly shown likely cost marks.",
          "Final production cost: $156.54, from the team's cost analysis."
        ]
      },
      {
        title: "What I did",
        list: [
          "Project manager: scheduled and ran team meetings, kept the team logbook, and tracked deadlines and design changes.",
          "Built the WBS, RACI role chart, Gantt chart and a risk register of 8 risks with mitigations and outcomes.",
          "Built the front axle and front wheels of the chassis.",
          "Helped brainstorm and sketch the delivery concepts (tilting tray, trapdoor, sliding pusher) and built the weighted decision matrices for the chassis and delivery mechanism.",
          "Designed the dimensioned cutout template for the pickup truck shell and helped cut the body panels.",
          "Ran the static tipping test, and reviewed the Arduino code during sensor troubleshooting.",
          "Wrote the Design Summary and Project Management sections of the team reports."
        ]
      },
      {
        title: "What I learned",
        list: [
          "Test sensors early and keep a fallback: the ultrasonic sensor failed twice before IR line detection worked.",
          "Keep spares of critical parts: one rubber band was a single point of failure for the whole drivetrain.",
          "Decision matrices help, but test results make the final call: we only settled on the catapult once it fired reliably.",
          "Timing-based triggers depend on speed: the TBWC ran slower on Challenge Day, so the release had to be tuned live between attempts. Next time, we'd use a trigger based on the TBWC's actual position.",
          "Leave a margin: 1200 g was right at the limit. Next time, we'd aim for about 1100 g and weigh it after every major change.",
          "Test at full speed on the real course early, and check one possible cause at a time. That would have left time to track down the wheel lock-up.",
          "Double-check the wiring before powering it. Replacing the damaged Arduino added $50 to the development cost."
        ]
      },
      {
        title: "Status",
        list: [
          "The challenge is complete and the final design report is submitted."
        ]
      }
    ],
    // Shown in its own section on the project page. No teammate names in here.
    planning: {
      intro: "From the team's final design report. As project manager, I built the WBS, risk register and both decision matrices. The design decisions were made as a team.",
      image: { src: "images/tbwc/wbs.png", width: 1486, height: 986, title: "Work breakdown structure",
        alt: "Work breakdown structure for the TBWC project, with five branches: design and planning, build and test, engineering analysis, reports, and project management." },
      tables: [
        {
          title: "Chassis decision matrix",
          note: "Each option is rated from 0 to 10. The total is each rating times its weight, added up.",
          head: ["Criterion", "Weight", "Rear-wheel drive (selected)", "Front-wheel drive", "Narrow front track"],
          rows: [
            ["Stability (tipping resistance)", "25%", "8", "8", "5"],
            ["Ramp climbing traction", "20%", "8", "6", "8"],
            ["Straight-line tracking", "15%", "7", "7", "6"],
            ["Mass", "15%", "7", "7", "8"],
            ["Ease of construction", "15%", "8", "6", "6"],
            ["Space for components", "10%", "8", "7", "6"]
          ],
          total: ["Weighted total", "100%", "7.70", "6.90", "6.45"],
          numeric: true
        },
        {
          title: "Delivery mechanism decision matrix",
          note: "Scored the same way. The tilting tray rated higher for reliability, so we reconsidered it, then kept the catapult once testing showed it fired reliably.",
          head: ["Criterion", "Weight", "Tilting tray", "Trapdoor", "Sliding pusher", "Catapult (selected)"],
          rows: [
            ["Functionality", "25%", "7", "5", "5", "8"],
            ["Reliability", "20%", "8", "6", "6", "6"],
            ["Ease of construction", "20%", "6", "5", "4", "9"],
            ["Mass", "15%", "5", "6", "6", "9"],
            ["Integration with electronics", "10%", "8", "7", "6", "8"],
            ["Ease of modification", "10%", "7", "5", "6", "8"]
          ],
          total: ["Weighted total", "100%", "6.80", "5.55", "5.35", "7.95"],
          numeric: true
        },
        {
          title: "Risk register",
          head: ["Risk", "Likelihood", "Impact", "What we did", "Outcome"],
          rows: [
            ["Trigger sensor gives inaccurate readings, so the catapult fires at the wrong point", "High", "High", "Tested a replacement ultrasonic sensor, then switched to IR line detection with a timed delay", "IR detection worked on Challenge Day, but the delay needed tuning between attempts"],
            ["Arduino damage causes inputs or outputs to fail", "Medium", "High", "Replaced the damaged Arduino before the challenge", "The replacement worked for all attempts"],
            ["The single drive belt slips, is the wrong size, or snaps", "High", "High", "Tested several rubber band sizes and found a suitable one before the challenge", "It held for all attempts, but with no spare it was still a single point of failure"],
            ["Catapult is inconsistent and misses the bin", "High", "High", "Tested repeatedly with the yogurt cup, used all three attempts, and adjusted the code between them", "18 and 14 points, then 26 with the cup in the bin"],
            ["TBWC runs slower than expected, changing the release point", "Medium", "Medium", "Used fresh batteries for every attempt and adjusted the speed in the code", "The speed change improved the third attempt"],
            ["Prohibited materials are used, such as structural glue or Styrofoam", "Medium", "High", "Checked the rules, emailed the TA, and rebuilt the catapult's item holder from cardboard", "No structural adhesives; foam board was used only for decorative panels"],
            ["TBWC tips or the teddy bear falls out", "Low", "High", "Used a wide base and a seat with side rests, and ran the tipping test early", "Passed the tipping test and all safety tests"],
            ["Mass goes over 1200 g", "Medium", "Medium", "Used light materials for the shell, seat and item holder", "1200 g, full marks"]
          ]
        },
        {
          title: "Timeline (2026)",
          head: ["Date", "Phase", "What happened"],
          rows: [
            ["Oct 6", "Define", "First team meeting: reviewed the requirements and agreed on a team contract"],
            ["Oct 15", "Define", "Split up the early chassis and delivery work, and chose a yogurt cup as the leading recyclable item"],
            ["Oct 20", "Prototype", "Built the four-wheel chassis, stopped the wheels sliding off, and made the front and rear widths equal"],
            ["Oct 21", "Ideate", "Compared a tilting tray, trapdoor and sliding pusher, and selected the tray"],
            ["Oct 27", "Ideate", "Switched to a servo-triggered rubber-band catapult because it was lighter and simpler to build"],
            ["Oct 30", "Test", "Prototype demo: drove forward and in reverse under Arduino control, with the catapult fired by hand"],
            ["Nov 3", "Test", "Reconsidered the tilting tray, then kept the catapult once a working version was built"],
            ["Nov 12 to 13", "Prototype", "Chose the honey truck theme, made a paper template of the body, and cut the foam board panels"],
            ["Nov 20", "Test", "Passed the tipping test, but the ultrasonic sensor was inaccurate and part of the Arduino appeared damaged"],
            ["Before the challenge", "Prototype", "Replaced the Arduino, switched to IR line detection, rebuilt the item holder, and found the right drive belt"],
            ["Nov 27", "Test", "Challenge Day"]
          ]
        }
      ]
    },
    tools: ["Project management (WBS, RACI, Gantt, risk register)", "Decision matrices", "Prototyping and testing", "Arduino and sensors", "Mechanical assembly", "Technical writing"]
  },
  {
    id: "aerospace",
    club: "Gryphon Aerospace",
    // Club logo, shown beside the title on the project page.
    logo: "images/logos/gryphon-aerospace-small.png",
    image: "images/cad/gimbal-assembly.png",
    home: { image: "images/home/gimbal-wide.jpg", alt: "SOLIDWORKS model of the gimbal, with its top plate, L-bracket and camera cradle" },
    blurb: "Pitch and yaw gimbal for the UAV's search and 10x zoom cameras, designed start to finish.",
    chips: ["−12.7% modelled mass", "90° pitch, 180° yaw"],
    name: "Two-axis Camera Gimbal",
    short: "UAV camera and gimbal system",
    org: "Gryphon Aerospace Club, Flight Systems Team, University of Guelph",
    role: "Camera Systems Lead",
    video: "images/video/gimbal.mp4",
    poster: "images/video/gimbal-poster.jpg",
    videoCaption: "Two-axis camera gimbal: explode, pitch 0–90°, yaw ±90°",
    facts: [
      ["−12.7%", "modelled mass in 7075-T6, 469 g to 410 g"],
      ["90° / 180°", "pitch and yaw range"],
      ["18", "items in the bill of materials"],
      ["4 screws", "to swap either servo"]
    ],
    when: "Fall 2026 to present",
    status: "In progress",
    summary:
      "Leading the camera system on the club's UAV for the 2027 AEAC student competition, from camera selection to a two-axis gimbal.",
    roleText:
      "Camera Systems Lead. I am responsible for the camera system from requirements and hardware selection through integration, I run the camera work day to day, and I delegate tasks within it.",
    steps: [
      {
        title: "Problem",
        text: [
          "The Flight Systems team is building a UAV for the 2027 AEAC student competition. The mission: the drone must find deer from the air and read their small ear tags.",
          "That needs a camera system that can search a wide area and also read a small tag up close, on a mount that can point the cameras and still be taken apart for servicing."
        ]
      },
      {
        title: "Process",
        list: [
          "Compared several camera architectures, worked out how far away each camera can read a tag, and checked that both work with the onboard Raspberry Pi.",
          "When purchasing rules ruled out the original overseas supplier, found a replacement camera from a US distributor and updated the mount design to suit it.",
          "Prepared a nine-sheet drawing set with an assembly sheet and bill of materials, and modelled every gimbal part in SOLIDWORKS.",
          "Measured the servo and horn, found the horn face sat 2.3 mm higher than assumed, and corrected the servo mounts before any parts were printed.",
          "Took the design through design review and reworked it on the feedback."
        ]
      },
      {
        title: "Solution",
        list: [
          "A two-camera system: a wide-angle camera for search and a 10x optical zoom camera for reading tags.",
          "A two-axis, servo-driven gimbal carrying both cameras, with both rotation axes through the wide lens's no-parallax point.",
          "After review: detachable servo mounts so either servo comes out with four screws, flush horn recesses, reachable M3 screws, and the modelled mass in 7075-T6 aluminium cut from 469 g to 410 g (12.7%).",
          "The updated drawing set GMB-000 (assembly with an 18-item BOM, and an exploded view with a nine-step assembly sequence), short narrated videos, and a 34 second animation of how it assembles and moves."
        ]
      },
      {
        title: "Status and next steps",
        list: [
          "The parts went to print in PETG for fit and motion testing.",
          "Researching a passive vibration isolation mount so motor vibration does not blur the images."
        ]
      }
    ],
    tools: ["SOLIDWORKS", "Engineering drawings", "3D printing", "Raspberry Pi", "Component selection"]
  },
  {
    id: "rocketry",
    club: "Gryphon Rocketry",
    image: "images/cad/airframe-coupler.png",
    home: { image: "images/home/coupler-wide.jpg", alt: "SOLIDWORKS model of the airframe coupler tube",
      name: "Recovery and Airframe", label: "Solid Rocket Team · Gryphon Rocketry" },
    blurb: "Recovery hardware and airframe CAD for a high-power solid rocket at Launch Canada 2027.",
    chips: ["3600 lb shock cords", "SOLIDWORKS"],
    name: "Solid Rocket Team",
    short: "Gryphon Rocketry solid rocket team",
    org: "Gryphon Rocketry, University of Guelph",
    role: "Member, Solid Rocket Team",
    when: "Fall 2026 to present",
    status: "In progress",
    summary:
      "Member of Gryphon Rocketry's solid rocket team. On the rocket for Launch Canada 2027, I select recovery hardware and model the airframe.",
    roleText:
      "Member of the solid rocket team. I completed three component selection tasks and then moved on to airframe and recovery CAD in SOLIDWORKS.",
    steps: [
      {
        title: "Problem",
        text: [
          "Gryphon Rocketry's solid rocket team is building a high-power rocket to compete at Launch Canada 2027.",
          "My part is the recovery system, which brings the rocket down safely under drogue and main parachutes. Its hardware has to survive the shock of each parachute opening and fit inside the 4 inch airframe."
        ]
      },
      {
        title: "Process",
        list: [
          "Recovery linkage: compared quick links, swivels, eyebolts and threaded rod, keeping working load, shock load and breaking strength separate.",
          "Compared parachutes and shock cords against the loads the rocket's recovery has to take.",
          "Modelled the airframe tubes and coupler in SOLIDWORKS, driven by a shared variables file, and checked the model's mass against the team's OpenRocket simulation.",
          "Modelled the packed parachutes, shock cords and line cutter to check that the full recovery system fits inside the airframe, and proposed how to split that task between three members."
        ]
      },
      {
        title: "Solution",
        list: [
          "A costed recovery linkage component list in Canadian dollars.",
          "Drogue and main parachutes, and tubular Kevlar shock cords rated 3600 lb against a 1500 lb requirement.",
          "Flagged that the main parachute's packed diameter may be too large for the 4 inch airframe, so the team can check it before ordering."
        ]
      },
      {
        title: "Status and next steps",
        list: [
          "The recovery fit check in the airframe CAD is in progress."
        ]
      }
    ],
    tools: ["SOLIDWORKS", "OpenRocket", "Load ratings", "Component selection"]
  },
  {
    // The team is researching; the prototype is a goal, not built yet. Add "steps" once there is work to show.
    id: "liquid",
    club: "Gryphon Rocketry",
    image: "images/logos/gryphon-rocketry-small.webp",
    home: { alt: "Rocketry club logo: a gryphon riding a rocket" },
    name: "Liquid Rocket Team",
    short: "Gryphon Rocketry liquid rocket team",
    org: "Gryphon Rocketry, University of Guelph",
    role: "Member, Liquid Rocket Team",
    when: "Fall 2026 to present",
    status: "Research stage",
    blurb: "We're researching a liquid rocket engine and hope to prototype one in winter 2027.",
    summary: "I'm a member of Gryphon Rocketry's liquid rocket team. We're researching a liquid rocket engine and hope to prototype one in winter 2027.",
    roleText: "Member of the liquid rocket team."
  },
  {
    id: "cubics",
    club: "Gryphon Rocketry CubeSat",
    image: "images/cubics/fit-model.png",
    home: { alt: "The team's rough 3U fit model, not a final design" },
    gallery: [
      { image: "images/cubics/fit-model.png", caption: "The team's rough 3U fit model, not a final design" }
    ],
    blurb: "Named as Mechanisms and CAD Engineer on Gryphon Rocketry's CubeSat application to the Canadian Space Agency (CSA).",
    chips: ["3U CubeSat", "Drag sail"],
    name: "CUBICS CubeSat",
    short: "Gryphon Rocketry CubeSat team",
    org: "Gryphon Rocketry CubeSat team, Mechanical and Thermal sub-team, University of Guelph",
    role: "Mechanisms and CAD Engineer (proposed)",
    when: "Fall 2026",
    status: "Application submitted, awaiting CSA decision",
    summary:
      "A student team applying to the Canadian Space Agency's Canadian CubeSat Project with a 3U satellite that would study how leaves lose heat in orbit.",
    roleText:
      "I'm named in the submitted application as Mechanisms and CAD Engineer on the Mechanical and Thermal sub-team, and my narrative CV is part of the submission.",
    steps: [
      {
        title: "Problem",
        text: [
          "CUBICS is the CubeSat team within Gryphon Rocketry, the University of Guelph's rocketry club. It applied to the Canadian Space Agency's Canadian CubeSat Project with a 3U satellite that would measure how model leaves lose heat in the still air of orbit, research that supports growing plants in space.",
          "If selected, the satellite has to bring itself down within five years, generate its own power, and fit everything inside a 3U frame."
        ]
      },
      {
        title: "Process, if selected",
        list: [
          "The project would start in 2027, with launch planned for 2030–2031.",
          "A sail deployment prototype and a cold deployment of one solar wing by the preliminary design review (2028).",
          "Vibration testing of the mechanisms before the critical design review (2029)."
        ]
      },
      {
        title: "Planned solution, if selected",
        list: [
          "A team-built drag sail of about 1 m² that deorbits the satellite within five years.",
          "Two deployable solar wings, built with the power sub-team.",
          "Layout CAD that fits the payload, bus and boards inside the 3U frame."
        ]
      }
    ]
  }
];

const PERSONAL = [
  {
    id: "lapdesk",
    home: { alt: "Lap desk model standing on its legs, set to 280 mm high" },
    blurb: "Height-adjustable desk that folds flat, designed so every structural part can be printed at home.",
    chips: ["240–320 mm high", "48.5 mm thick folded"],
    name: "3D-Printed Folding Lap Desk",
    status: "Designed, ready to print",
    when: "Fall 2026",
    image: "images/lapdesk/parts/assembly-iso.png",
    summary:
      "A height-adjustable lap desk that folds flat, designed so every structural part prints on a home 3D printer and the only bought parts are about $19 of bolts and nuts.",
    facts: [
      ["240–320 mm", "height, five settings"],
      ["48.5 mm", "thick when folded"],
      ["11", "printed part designs"],
      ["~$19", "of bought hardware"]
    ],
    steps: [
      {
        title: "Problem",
        text: [
          "I wanted a desk for working on my lap or a bed that adjusts in height and folds flat to store, and I wanted to make it myself instead of buying one.",
          "The catch: a 500 × 320 mm top is too big to print in one piece, plastic legs have to lock solidly at each height, and the whole thing had to print without support material and use only cheap hardware-store parts."
        ]
      },
      {
        title: "Process",
        list: [
          "My first version joined the tiles with dovetails and tapered wedge keys. I reworked the joint into the spline design, so both tiles share one seam profile with no tails or key pockets.",
          "Modelled the tiles, splines and end plug in SOLIDWORKS and produced a 10-sheet drawing set: an assembly sheet with a 15-line bill of materials and assembly notes, plus a dimensioned drawing for every printed part.",
          "Planned the build order on the drawings, from joining the top to fitting the hinges, collars and twist rings, and the folding sequence.",
          "Kept the bought parts to standard M5 bolts, lock nuts and washers from Canadian Tire, about $19 CAD, with the rest printed in PETG."
        ]
      },
      {
        title: "Solution",
        list: [
          "Top: four 250 × 160 mm tiles. Every seam edge has the same V-shaped socket groove, and printed splines slide into the grooves to lock the tiles together: long splines in from each end until they meet in the middle, short splines in from the front and back, then four end plugs close off the grooves. A 3 mm skin over a rib grid keeps the top stiff and light at 16 mm thick.",
          "Two tile designs: Tile S is a mirror of Tile T, and two of each are printed.",
          "Height: each leg is a Ø20 inner leg sliding in a Ø25 sleeve. A twist ring carries a peg that runs up a groove, then turns 90° into one of five notches, giving 240 to 320 mm in 20 mm steps.",
          "Folding: the legs pivot on M5 bolts through hinge stubs under the top. A sliding collar locks each hinge upright and rests on a bump band on the sleeve; push it down past the band, fold the leg in, and it clips under the top. Folded, the desk is 48.5 mm thick.",
          "Designed for printing: 0.3 mm clearance between the splines and grooves, a 0.5 mm chamfer on the seam faces to allow for elephant's foot, no support material, and print settings on every drawing."
        ]
      },
      {
        title: "Status and next steps",
        list: [
          "The design and drawings are complete.",
          "Next: print a 50 mm seam slice and a spline offcut to check the 0.3 mm fit, then print the full set, assemble, and test the height lock and folding."
        ]
      }
    ],
    gallery: [
      { image: "images/lapdesk/parts/assembly-iso.png", caption: "In use, set to 280 mm" },
      { image: "images/lapdesk/parts/assembly-folded.png", caption: "Folded to 240 mm, seen from below" },
      { image: "images/lapdesk/parts/sw-tile-t.png", caption: "Tile T in SOLIDWORKS" }
    ],
    // Parts that are not in the CAD gallery yet (3D views from the drawing set)
    parts: [
      { name: "Leg Sleeve", partNo: "LD-04", image: "images/lapdesk/parts/leg-sleeve.png" }
    ],
    drawings: [
      { name: "Lap Desk Assembly", partNo: "LD-00", image: "images/lapdesk/LD-00-Assembly.png" },
      { name: "Tile T (right-hand)", partNo: "LD-01", image: "images/lapdesk/LD-01-Tile-T.png" },
      { name: "Tile S (left-hand)", partNo: "LD-02", image: "images/lapdesk/LD-02-Tile-S.png" },
      { name: "Splines and End Plug", partNo: "LD-03", image: "images/lapdesk/LD-03-Splines.png" },
      { name: "Leg Sleeve", partNo: "LD-04", image: "images/lapdesk/LD-04-Leg-Sleeve.png" },
      { name: "Inner Leg", partNo: "LD-05", image: "images/lapdesk/LD-05-Inner-Leg.png" },
      { name: "Foot Bar", partNo: "LD-06", image: "images/lapdesk/LD-06-Foot-Bar.png" },
      { name: "Sliding Collar", partNo: "LD-07", image: "images/lapdesk/LD-07-Sliding-Collar.png" },
      { name: "Twist Ring", partNo: "LD-08", image: "images/lapdesk/LD-08-Twist-Ring.png" },
      { name: "Lock Peg", partNo: "LD-09", image: "images/lapdesk/LD-09-Lock-Peg.png" }
    ],
    tools: ["SOLIDWORKS", "Engineering drawings", "Design for 3D printing", "Mechanism design", "PETG"]
  },
  {
    id: "hairpick",
    home: { alt: "The printed purple hair pick lying flat on a red table" },
    blurb: "A hair pick I designed for fun, redesigned after my first version and printed.",
    chips: ["12 teeth", "Printed"],
    name: "3D-Printed Hair Pick",
    status: "Printed",
    when: "Fall 2026",
    image: "images/hairpick/printed.jpg",
    summary:
      "A hair pick I designed in SOLIDWORKS and 3D printed, just for fun. My first version didn't work well, so I redesigned it.",
    facts: [
      ["12", "long, thin round teeth"],
      ["2", "design versions"],
      ["1", "printed part"]
    ],
    steps: [
      {
        title: "Problem",
        text: [
          "I wanted to make my own hair pick, as a quick personal project to design something and print it."
        ]
      },
      {
        title: "Process",
        list: [
          "Modelled a first version in SOLIDWORKS. It didn't work well, so I redesigned it.",
          "The final design has a row of 12 long, thin round teeth and a curved handle with a cutout for grip.",
          "Added raised text on the face: \"Camera Systems Lead, Gryphon Aerospace, 2026-27\"."
        ]
      },
      {
        title: "Result",
        list: [
          "Printed the final design as one part."
        ]
      }
    ],
    gallery: [
      { image: "images/hairpick/printed.jpg", caption: "The printed hair pick" },
      { image: "images/cad/hair-pick.png", caption: "Final design in SOLIDWORKS" }
    ],
    tools: ["SOLIDWORKS", "3D printing"]
  },
  {
    name: "Quadcopter",
    status: "Planned",
    summary:
      "A quadcopter with a 3D-printed frame, to learn how drone structures, propulsion and electronics fit together outside of a club setting."
  },
  {
    name: "RC Plane",
    status: "Planned",
    summary:
      "A radio-controlled plane I plan to design and build myself, to put wing design, weight and balance, and control surfaces into practice on something that has to fly."
  },
  {
    name: "This portfolio website",
    status: "In progress",
    summary:
      "A site that documents my club and personal projects, with my individual work kept separate from team work."
  }
];

const CAD = [
  {
    name: "Gimbal Assembly",
    image: "images/cad/gimbal-assembly.png",
    category: "Team",
    madeFor: "Gryphon Aerospace Club, two-axis camera gimbal (drawing GMB-000)",
    purpose:
      "The full two-axis gimbal: a yaw stage hanging from the top plate on a 6806 bearing, and an L-bracket carrying the pitch shaft on two 608 bearings, both driven by FrSky servos. The redesign makes both servos removable with four screws each, sets the servo horns into recesses so the screws don't carry the torque, and moves to M3 hardware throughout. Printed mass dropped from 469 g to 410 g (12.7% lighter), and the parts went to the printer in PETG for test fitting.",
    software: "SOLIDWORKS"
  },
  {
    name: "Camera Cradle",
    image: "images/cad/camera-cradle-v2.png",
    category: "Team",
    madeFor: "Gryphon Aerospace Club, two-axis camera gimbal (part GIM-CRADLE-02)",
    purpose:
      "Carries both cameras on the gimbal. The wide-angle camera bolts to the raised pad, whose slots give 5 mm of travel either way to set the lens on the no-parallax point. The 10x zoom camera bolts to the floor, and the boss on the wall has a D-shaped bore for the pitch shaft. The current version has cutouts in the wall and floor.",
    software: "SOLIDWORKS"
  },
  {
    name: "Gimbal L-Bracket",
    image: "images/cad/gimbal-l-bracket-v2.png",
    category: "Team",
    madeFor: "Gryphon Aerospace Club, two-axis camera gimbal (part GIM-L-BRK-01)",
    purpose:
      "The main structure of the gimbal. The crossbar hangs from the yaw hub and has a centre hole for the camera cables, the arm holds two 608 bearings for the pitch shaft, and the removable end plate that holds the pitch servo screws to the side of the bracket. The current version has an open arm with a diagonal brace.",
    software: "SOLIDWORKS"
  },
  {
    name: "Pitch Servo End Plate",
    image: "images/cad/pitch-servo-end-plate.png",
    category: "Team",
    madeFor: "Gryphon Aerospace Club, two-axis camera gimbal (part GIM-PIT-PLATE-01)",
    purpose:
      "Holds the pitch servo on the end of the L-bracket. Four screws hold the plate in place, so the servo can come out without taking the rest of the gimbal apart.",
    software: "SOLIDWORKS"
  },
  {
    name: "Pitch Coupler Hub",
    image: "images/cad/pitch-coupler.png",
    category: "Team",
    madeFor: "Gryphon Aerospace Club, two-axis camera gimbal (part GIM-PIT-CPL-01)",
    purpose:
      "Joins the pitch servo horn to the 8 mm D-shaft outside the L-bracket arm. The D-shaped bore stops the shaft from slipping and the side hole takes an M3 set screw onto the shaft flat.",
    software: "SOLIDWORKS"
  },
  {
    name: "Top Plate",
    image: "images/cad/top-plate.png",
    category: "Team",
    madeFor: "Gryphon Aerospace Club, two-axis camera gimbal (part GIM-TOP-PLT-01)",
    purpose:
      "The plate the whole gimbal hangs from. The 6806 yaw bearing drops into a pocket in the raised boss and rests on a 1 mm lip, and the hole pattern carries the cap ring, the yaw servo bracket and the future vibration isolation mount.",
    software: "SOLIDWORKS"
  },
  {
    name: "Bearing Cap Ring",
    image: "images/cad/bearing-cap-ring.png",
    category: "Team",
    madeFor: "Gryphon Aerospace Club, two-axis camera gimbal (part GIM-CAP-RNG-01)",
    purpose:
      "Screws onto the top plate boss with three M3 screws and stops the yaw bearing from lifting out. It presses on the bearing's outer race only, and its bore clears the inner race and hub.",
    software: "SOLIDWORKS"
  },
  {
    name: "Yaw Hub",
    image: "images/cad/yaw-hub.png",
    category: "Team",
    madeFor: "Gryphon Aerospace Club, two-axis camera gimbal (part GIM-YAW-HUB-01)",
    purpose:
      "The rotating centre of the yaw axis. Its journal runs in the 6806 bearing, the servo horn screws to the bridge on top, the flange bolts to the L-bracket crossbar, and the two slots pass the camera cables through the middle.",
    software: "SOLIDWORKS"
  },
  {
    name: "Hub Clamp Collar",
    image: "images/cad/hub-clamp-collar.png",
    category: "Team",
    madeFor: "Gryphon Aerospace Club, two-axis camera gimbal (part GIM-HUB-COL-01)",
    purpose:
      "Clamps onto the yaw hub above the bearing and holds the gimbal's weight. The slit and M3 pinch screw let the ring squeeze the hub, and a small step on the bottom rests on the bearing's inner race only.",
    software: "SOLIDWORKS"
  },
  {
    name: "Yaw Servo Bracket",
    image: "images/cad/yaw-servo-bracket.png",
    category: "Team",
    madeFor: "Gryphon Aerospace Club, two-axis camera gimbal (part GIM-YAW-BRK-01)",
    purpose:
      "Holds the yaw servo above the top plate with its output shaft pointing down the yaw axis. The legs clear the cap ring and collar, and the open sides let the USB cables leave the hub.",
    software: "SOLIDWORKS"
  },
  {
    name: "Airframe Tube",
    image: "images/cad/airframe-tube.png",
    category: "Team",
    madeFor: "Gryphon Rocketry, solid rocket for Launch Canada 2027",
    purpose:
      "A body tube of the rocket's airframe. Its dimensions are driven by a shared variables file, so the whole airframe can change in one place, and I assigned its material to check the model's mass against the team's OpenRocket simulation.",
    software: "SOLIDWORKS"
  },
  {
    name: "Airframe Coupler",
    image: "images/cad/airframe-coupler.png",
    category: "Team",
    madeFor: "Gryphon Rocketry, solid rocket for Launch Canada 2027",
    purpose:
      "The coupler that slides inside two airframe tubes to join them. It is driven by the same shared variables file as the tubes, so the fit updates when the airframe dimensions change.",
    software: "SOLIDWORKS"
  },
  {
    // One gallery tile for the five recovery stand-in models; each one is shown on the Solid Rocket Team page.
    name: "Recovery Fit-Check Models",
    image: "images/cad/main-iris60-packed.png",
    white: true,
    category: "Team",
    galleryOnly: true,
    project: "rocketry",
    madeFor: "Gryphon Rocketry, recovery hardware fit check",
    purpose:
      "Five simplified models of the recovery hardware at its packed size: the 24 inch drogue and 60 inch main parachutes, both Kevlar shock cords, and the Piranha line cutter. They stand in for the real parts in the airframe assembly to check that the whole recovery system fits, including the main parachute I flagged as possibly too wide for the 4 inch airframe.",
    software: "SOLIDWORKS"
  },
  {
    name: "Drogue Parachute, Packed",
    image: "images/cad/drogue-24-packed.png",
    white: true,
    category: "Team",
    projectOnly: true,
    madeFor: "Gryphon Rocketry, recovery hardware fit check",
    purpose:
      "A simplified model of the 24 inch drogue parachute at its packed size. It stands in for the real parachute in the assembly, to check that the recovery system fits inside the airframe.",
    software: "SOLIDWORKS"
  },
  {
    name: "Drogue Shock Cord, Packed",
    image: "images/cad/drogue-cord-packed.png",
    white: true,
    category: "Team",
    projectOnly: true,
    madeFor: "Gryphon Rocketry, recovery hardware fit check",
    purpose:
      "A simplified model of the drogue shock cord at its packed size, used to reserve its space inside the airframe during the recovery fit check.",
    software: "SOLIDWORKS"
  },
  {
    name: "Main Parachute, Packed",
    image: "images/cad/main-iris60-packed.png",
    white: true,
    category: "Team",
    projectOnly: true,
    madeFor: "Gryphon Rocketry, recovery hardware fit check",
    purpose:
      "A simplified model of the 60 inch main parachute at its packed size. This is the part I flagged as possibly too large in diameter for the 4 inch airframe, so the model lets the team check it before ordering.",
    software: "SOLIDWORKS"
  },
  {
    name: "Main Shock Cord, Packed",
    image: "images/cad/main-cord-packed.png",
    white: true,
    category: "Team",
    projectOnly: true,
    madeFor: "Gryphon Rocketry, recovery hardware fit check",
    purpose:
      "A simplified model of the main shock cord at its packed size, used to reserve its space inside the airframe during the recovery fit check.",
    software: "SOLIDWORKS"
  },
  {
    name: "Piranha Line Cutter",
    image: "images/cad/piranha-cutter.png",
    white: true,
    category: "Team",
    projectOnly: true,
    madeFor: "Gryphon Rocketry, recovery hardware fit check",
    purpose:
      "A simplified model of the Piranha line cutter, sized to the real part so it can be placed in the recovery assembly and checked for fit.",
    software: "SOLIDWORKS"
  },
  {
    name: "Lap Desk Tile T",
    image: "images/lapdesk/parts/sw-tile-t.png",
    category: "Personal",
    project: "lapdesk",
    madeFor: "3D-printed folding lap desk, personal project (part LD-01)",
    purpose:
      "One quarter of the lap desk top, 250 × 160 mm. Both seam edges carry the V-shaped socket groove that the splines lock into, a 3 mm skin over a rib grid keeps it stiff and light, and the hinge stub and snap clip carry the folding leg. Two are printed.",
    software: "SOLIDWORKS"
  },
  {
    name: "Lap Desk Tile S",
    image: "images/lapdesk/parts/sw-tile-s.png",
    category: "Personal",
    project: "lapdesk",
    madeFor: "3D-printed folding lap desk, personal project (part LD-02)",
    purpose:
      "The mirror image of Tile T, so the hinge stub and clip land on the other side of the desk. Two are printed, and the four tiles together make the 500 × 320 mm top.",
    software: "SOLIDWORKS"
  },
  {
    name: "Lap Desk Long Spline",
    image: "images/lapdesk/parts/sw-spline-l.png",
    category: "Personal",
    project: "lapdesk",
    madeFor: "3D-printed folding lap desk, personal project (part LD-03A)",
    purpose:
      "A 229.5 mm V-profile key that slides into the long seam from each end until the two meet in the middle, locking the tile pairs together with 0.3 mm clearance.",
    software: "SOLIDWORKS"
  },
  {
    name: "Lap Desk Short Spline",
    image: "images/lapdesk/parts/sw-spline-s.png",
    category: "Personal",
    project: "lapdesk",
    madeFor: "3D-printed folding lap desk, personal project (part LD-03B)",
    purpose:
      "A 134.5 mm version of the spline that slides in from the front and back edges until it stops against the long splines, locking the short seam.",
    software: "SOLIDWORKS"
  },
  {
    name: "Lap Desk End Plug",
    image: "images/lapdesk/parts/sw-end-plug.png",
    category: "Personal",
    project: "lapdesk",
    madeFor: "3D-printed folding lap desk, personal project (part LD-03C)",
    purpose:
      "A 20 mm plug pushed into the outer end of each of the four grooves to hold the splines in. It is 0.1 mm oversize for a snug push fit.",
    software: "SOLIDWORKS"
  },
  {
    name: "Lap Desk Inner Leg",
    image: "images/lapdesk/parts/sw-inner-leg.png",
    category: "Personal",
    project: "lapdesk",
    madeFor: "3D-printed folding lap desk, personal project (part LD-05)",
    purpose:
      "The Ø20 tube that slides inside each leg sleeve to set the desk height. A twist-ring peg runs up the vertical groove, then turns 90° into one of the five notches to lock the desk at 240 to 320 mm in 20 mm steps. The bottom is glued into the foot bar.",
    software: "SOLIDWORKS"
  },
  {
    name: "Lap Desk Foot Bar",
    image: "images/lapdesk/parts/sw-foot-bar.png",
    category: "Personal",
    project: "lapdesk",
    madeFor: "3D-printed folding lap desk, personal project (part LD-06)",
    purpose:
      "Joins the bottoms of a pair of inner legs so each side of the desk stands as one frame. The two sockets take the legs, glued with their grooves facing the same way so both height locks line up.",
    software: "SOLIDWORKS"
  },
  {
    name: "Lap Desk Sliding Collar",
    image: "images/lapdesk/parts/sw-sliding-collar.png",
    category: "Personal",
    project: "lapdesk",
    madeFor: "3D-printed folding lap desk, personal project (part LD-07)",
    purpose:
      "The fold lock. It slides over the hinge stub and the top of the leg sleeve and rests on the sleeve's bump band: pushed up, it holds the leg upright; pushed down past the band, the leg can fold. Both inside edges are chamfered so it slides on smoothly.",
    software: "SOLIDWORKS"
  },
  {
    name: "Lap Desk Twist Ring",
    image: "images/lapdesk/parts/sw-twist-ring.png",
    category: "Personal",
    project: "lapdesk",
    madeFor: "3D-printed folding lap desk, personal project (part LD-08)",
    purpose:
      "The height lock. It sits on the bottom of the leg sleeve and carries the lock peg through the sleeve's window into the inner leg. Turning it 90° moves the peg from the groove into a notch to lock the height, and the tab shows which way it is set.",
    software: "SOLIDWORKS"
  },
  {
    name: "Lap Desk Lock Peg",
    image: "images/lapdesk/parts/sw-lock-peg.png",
    category: "Personal",
    project: "lapdesk",
    madeFor: "3D-printed folding lap desk, personal project (part LD-09)",
    purpose:
      "A Ø6 × 7.2 mm peg pressed into the twist ring's hole so it sits flush. Its chamfered tip runs in the inner leg's groove and drops into a notch to hold the desk height, stopping just short of the notch floor so it doesn't rub.",
    software: "SOLIDWORKS"
  },
  {
    name: "Hair Pick",
    image: "images/cad/hair-pick.png",
    category: "Personal",
    project: "hairpick",
    madeFor: "Personal design",
    purpose:
      "Final design of my hair pick, redesigned after the first version did not work well. It has a row of long, thin round teeth and a curved handle with a cutout for grip, and \"Camera Systems Lead, Gryphon Aerospace, 2026-27\" is raised on the face. This is the version I am 3D printing.",
    software: "SOLIDWORKS"
  },
  {
    name: "Wing",
    image: "images/cad/wing.png",
    category: "Training",
    madeFor: "SOLIDWORKS training",
    purpose:
      "A wing section recreated from an engineering drawing, to practise reading drawings and building a part from an airfoil profile.",
    software: "SOLIDWORKS"
  },
  {
    name: "Vase",
    image: "images/cad/vase.png",
    category: "Training",
    madeFor: "SOLIDWORKS training",
    purpose:
      "A hollow vase modelled as a training exercise in revolved and shelled geometry, designed to be 3D printed.",
    software: "SOLIDWORKS"
  },
  {
    name: "Counterbored Mounting Block",
    image: "images/cad/counterbored-block.png",
    category: "Training",
    madeFor: "SOLIDWORKS practice",
    purpose:
      "A practice part: a filleted block with two counterbored holes, to practise hole features and edge fillets.",
    software: "SOLIDWORKS"
  }
];

/* ------------------------------------------------------------------
   Orthographic drawings for the gimbal. Save each drawing image into
   images/Drawings/ using the file name shown in "image" below
   (.png, .webp or .jpg all work, leave the extension off here).
------------------------------------------------------------------ */

const DRAWINGS = [
  {
    name: "Gimbal Assembly",
    partNo: "GMB-000 Sheet 1",
    image: "images/Drawings/GMB-000-Sheet1-Assembly-v2",
    purpose:
      "The assembly sheet: front, top and right views of the finished gimbal with an 18-item bill of materials. This version came out of design review feedback: detachable servo mounts, horn recesses so the horns sit flush, reachable screws and M3 hardware throughout."
  },
  {
    name: "Gimbal Assembly, Exploded",
    partNo: "GMB-000 Sheet 2",
    image: "images/Drawings/GMB-000-Sheet2-Exploded-v2",
    purpose:
      "The exploded view along the yaw and pitch axes with the nine-step assembly sequence, from melting in the 20 heat-set inserts to fitting the camera cradle. Either servo can be taken out by removing one plate held by four screws."
  },
  {
    name: "Gimbal Assembly, First Version",
    partNo: "GIM-ASSY-01",
    image: "images/Drawings/00-Gimbal-Assembly",
    purpose:
      "The assembly sheet for the whole gimbal: front and right views, the full parts list of 19 items, and the nine-step assembly order. The origin is the wide lens's no-parallax point, where the yaw and pitch axes meet, and the sheet checks that the pitch swing clears the crossbar with about 6 mm to spare."
  },
  {
    name: "Top Plate",
    partNo: "GIM-TOP-PLT-01",
    image: "images/Drawings/02-Top-Plate",
    purpose:
      "The plate the gimbal hangs from. The 6806 yaw bearing drops into a pocket and rests on a 1 mm lip, and the plate carries the cap ring, the yaw servo bracket and placeholder holes for the vibration isolation mount."
  },
  {
    name: "Bearing Cap Ring",
    partNo: "GIM-CAP-RNG-01",
    image: "images/Drawings/03-Bearing-Cap-Ring",
    purpose:
      "Screws onto the top plate boss and stops the 6806 bearing from lifting out. It touches the outer race only, and its bore clears the inner race and hub."
  },
  {
    name: "Yaw Servo Bracket",
    partNo: "GIM-YAW-BRK-01",
    image: "images/Drawings/05-Yaw-Servo-Bracket",
    purpose:
      "Holds the yaw servo above the top plate with its output shaft pointing down the yaw axis. Open sides let the USB cables leave the hub."
  },
  {
    name: "Yaw Hub",
    partNo: "GIM-YAW-HUB-01",
    image: "images/Drawings/01-Yaw-Hub",
    purpose:
      "The rotating centre of the yaw axis. Its journal runs in the 6806 bearing, the servo horn screws to the bridge on top, the flange bolts to the L-bracket crossbar, and the slots pass the camera cables through the middle."
  },
  {
    name: "Hub Clamp Collar",
    partNo: "GIM-HUB-COL-01",
    image: "images/Drawings/04-Hub-Clamp-Collar",
    purpose:
      "Clamps onto the yaw hub above the bearing and holds the gimbal's weight. A slit and an M3 pinch screw let the ring squeeze the hub, and a small step makes it rest on the bearing's inner race only."
  },
  {
    name: "L-Bracket",
    partNo: "GIM-L-BRK-01",
    image: "images/Drawings/06-L-Bracket",
    purpose:
      "The main structure. The crossbar hangs from the yaw hub, the arm holds two 608 bearings on the pitch axis, and the cage holds the pitch servo. The crossbar sits 77 mm above the pitch axis so the cradle can swing underneath."
  },
  {
    name: "Pitch Coupler Hub",
    partNo: "GIM-PIT-CPL-01",
    image: "images/Drawings/07-Pitch-Coupler-Hub",
    purpose:
      "Joins the pitch servo horn to the 8 mm D-shaft, locked with an M3 set screw on the flat. The D-bore is 0.4 mm over the shaft, to be test-printed and adjusted."
  },
  {
    name: "Camera Cradle",
    partNo: "GIM-CRADLE-02",
    image: "images/Drawings/08-Camera-Cradle",
    purpose:
      "Revision 2 of the cradle, updated for the replacement wide camera. The slotted pad sets the wide lens on the no-parallax point, the zoom camera bolts to the floor, and the pitch axis runs through the D-bore."
  }
];
