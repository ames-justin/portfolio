export type Project = {
  stage?: 'early';
  story?: string[];
  inquiryTag: string; inquirySubject: string;
  id: string; title: string; category: string; status: string; description: string;
  image: string; caption: string; role: string; tools: string[];
  cardImage?: { src: string; alt: string };
  problem: string; constraints: string; approach: string; results: string; lessons: string;
  gallery: { image: string; caption: string; portrait?: boolean; fullWidth?: boolean }[]; source: string;
}
export const projects: Project[] = [
  {
    id: 'mars-rover', inquiryTag: 'capstone', inquirySubject: 'Capstone project inquiry', title: 'Mars Rover Challenge', category: 'Senior capstone design', status: 'Ongoing · preliminary design · 2026–27',
    description: 'Our four-person capstone team is designing a rocket, telemetry container, and rover for GW Rocket’s entry in the Battle of the Rockets Mars Rover Challenge.',
    image: 'rover-isometric', caption: 'Preliminary CAD of the team’s rover concept with rear-wheel drive, front-wheel steering, and a servo-actuated collection arm.',
    role: 'As Rover Design Lead, I led the mechanical design presented at the Preliminary Design Review, including the rover architecture, packaging, drivetrain, steering linkage, wheels, and collection arm. I also worked on the rover power trade and coordinate the rover’s mechanical interfaces with the container and team electronics.',
    tools: ['CAD', 'Mechanical design', 'Design trade studies', 'Power budgeting', 'System integration'],
    problem: 'Design a rover that can pack inside a rocket payload container, withstand flight and recovery, and then operate on uneven terrain. After recovery and inspection, the team must assemble and remotely operate the rover to retrieve and carry an instrument package without directly viewing the field.',
    constraints: 'The rover must fit inside the telemetry container with its wheels removed, be assembled with basic hand tools within the competition time limit, share the payload mass allowance, provide remote video, and maneuver precisely enough to collect the instrument package.',
    approach: 'I compared a tracked skid-steer concept with a compact wheeled layout. The team selected rear-wheel drive and servo-controlled front steering for lower motor count, more precise control, easier sourcing, and simpler flight packaging. The preliminary CAD uses a perpendicular geared drivetrain, removable wheels that nest for storage, a retractable collection arm, and bolted interfaces to the container.',
    results: 'At our Preliminary Design Review, we presented the rover layout, packaging plan, component choices, battery comparison, and estimated power budget. We plan to build the rover, run assembly trials, and test steering, terrain handling, and package retrieval.',
    lessons: 'The rules give us five minutes to assemble the rover. That time limit and the space inside the container shaped the layout of the wheels, steering, and arm as much as driving performance did.',
    gallery: [
      { image: 'rover-top-view', caption: 'Top view of the preliminary rover CAD, showing the rear drivetrain, front steering linkage, battery, and collection arm.', fullWidth: true },
      { image: 'rover-drivetrain', caption: 'The preliminary perpendicular drivetrain transfers power from one geared DC motor to the rear axle through bevel gears.' },
      { image: 'rover-steering', caption: 'Servo-driven front steering linkage designed for roughly 25–30° of wheel angle; physical clearance testing is still planned.' },
      { image: 'rover-arm-lift', caption: 'Collection-arm CAD illustrating the planned package-lifting motion.' },
      { image: 'rover-stowed', caption: 'Packaging study with the wheels removed and nested beside the rover chassis inside the container.', portrait: true }
    ],
    source: 'Role and preliminary design evidence: Robot_1205_PDR.pptx. Slides 31–42 identify Justin with Mars Rover Design and document the mechanical architecture, trade studies, drivetrain, wheels, steering, collection arm, and storage plan. Justin confirmed that he worked on the rover power trade shown on slide 51. The power budget and remaining electronics work are attributed to the team. CAD screenshots were supplied in the same private project folder.'

  },
  {
    id: 'oscillating-fan', inquiryTag: 'fan', inquirySubject: 'Fan project inquiry', title: 'Oscillating Fan Design', category: 'Mechanical design', status: 'Completed coursework',
    description: 'I designed the gear train that makes our desktop fan oscillate and led the SolidWorks assembly work.',
    image: 'fan', caption: 'The complete oscillating fan assembly in SolidWorks, integrating the team’s component designs.',
    role: 'I combined my teammates’ parts with my gear train in SolidWorks and ran motion studies and finite element analyses. I also analyzed fatigue in the shaft connecting the gear train to the oscillation linkage.',
    tools: ['SolidWorks', 'CAD assembly', 'Gear-train design', 'Motion studies & analysis', 'Finite element analysis (FEA)', 'Component failure analysis'],
    problem: 'Develop a complete design for a desktop oscillating fan, with in-depth failure analysis of each component and engineering justification for part selection.',
    constraints: 'The motor, gear train, shafts, and linkage had to work together as one mechanism. Components designed separately by team members needed to fit and move correctly in the final assembly. Our component analyses also had to account for the expected loads and potential failure conditions.',
    approach: 'I resolved fit issues where the separately modeled parts came together, then ran motion studies to check how the gear train drove the linkage. I used FEA on the assembly and individual parts to check our calculations.',
    results: 'Assuming the linkage jammed, I calculated a von Mises stress of 130.67 kPa in the shaft. Our team calculated a bending stress of 20.86 MPa for Gear 4. Its bending factor of safety of 1.189 left little margin for additional load.',
    lessons: 'The tricky part of the assembly was getting parts we’d modeled separately to move together. Motion studies let me check the gear train and linkage through the oscillation cycle.',
    gallery: [{ image: 'fan-gears', caption: 'The worm and spur gear train I designed in SolidWorks to drive the oscillation linkage.' }, { image: 'fan-fea', caption: 'Shaft analysis for the fan’s oscillation mechanism.' }, { image: 'fan-drawing', caption: 'Technical assembly drawing of the oscillating fan, with component callouts and two views.', fullWidth: true }],
    source: 'Justin’s cover-letter excerpt and clarification of CAD assembly, gear-train design, motion studies, and FEA responsibilities; Mechanical Design — Fan Project / Final Report.docx: Shaft Analysis — Justin Ames (130.67 kPa); Gear Analysis — Anya Spevacek (bending stress 20.86 MPa, bending factor of safety 1.189). CAD images and drawing.png supplied in the same folder.'

  },
  {
    id: 'grabber', inquiryTag: 'grabber', inquirySubject: 'Grabber project inquiry', title: 'Mechanical Grabber', category: 'Manufacturing', status: 'Completed · Fall 2024',
    description: 'Our four-person team planned the machining operations, cut the aluminum parts, and assembled a working grabber.',
    image: 'grabber', caption: 'Our assembled aluminum grabber.',
    role: 'I led and organized our four-student team, designed the shaft and handle-housing backings in CAD, and shared the machining work. I also presented the claw NC program and manufacturing process.',
    tools: ['SolidWorks', 'Turning & milling', 'NC programming', '3D printing', 'Tolerancing'],
    problem: 'Design and manufacture a working trash-grabber mechanism while learning how process planning and real machine-shop constraints influence the final design.',
    constraints: 'Component fit, tool access, workholding, surface finish, available shop equipment, and the semester schedule. A 3D-printed handle and machined housing required fit adjustments during assembly.',
    approach: 'The team modeled components and checked their assembly, developed process plans, and shared machining. We used a bolted fixture to hold the two claw blanks, adjusted interference fits, and reduced chatter through smaller cuts and better support.',
    results: 'We fitted the printed handle to the machined housing and assembled a working grabber with a cable linkage and return springs. I’d pay closer attention to tolerances and surface finish on the next build.',
    lessons: 'Plan surface finishing early, start simple parts while complex ones are still being designed, and communicate every dimension and process change. Shop feedback and hands-on iteration changed the original CAD design.',
    gallery: [{ image: 'grabber-machining', caption: 'Machining the claw geometry using the team’s workholding setup.' }, { image: 'grabber-fixture', caption: 'Workholding diagram: two claw blanks bolted to a mounting piece to provide parallel vise surfaces.' }],
    source: 'Manufacturing Processes and Design — Grabber Project Report and Presentation; Resume.md.'
  },
  {
    id: 'food-flow', inquiryTag: 'hollandaise', inquirySubject: 'Hollandaise project inquiry', title: 'A little fluid mechanics. A better brunch.', category: 'Experiment & photography', status: 'Completed · Fall 2025',
    description: 'I made three batches of hollandaise and photographed each one dripping from a spoon to see how butter temperature changed the flow.',
    image: 'food', caption: 'My final photograph: Hollandaise made with butter at 27°C, 50°C, and 85°C, left to right.',
    role: 'Individual project. I designed the experiment, prepared the sauces, photographed their flow, edited the images, and composed the exhibition poster.',
    tools: ['Experimental design', 'Canon EOS Rebel T3i', 'Lightroom Classic', 'Canva'],
    problem: 'Explore how the temperature of clarified butter affects the visible flow and texture of Hollandaise sauce.',
    constraints: 'Compare three butter temperatures while controlling ingredient proportions and the egg-yolk mixture temperature. Evaluate flow qualitatively through photographs, without a viscometer.',
    approach: 'I made each batch with butter at a different temperature (27°C, 50°C, or 85°C). I photographed the sauce falling from a spoon against a black background with controlled lighting and a prefocused camera.',
    results: 'The 50°C batch dripped smoothly from the spoon. The 27°C batch fell in clumps, and the 85°C batch was so sticky it barely flowed. My final poster was on display at the project showcase.',
    lessons: 'Photographing the sauces against a black background made the differences in flow easy to see. I’d use a viscometer to measure how much the batches differed.',
    gallery: [{ image: 'food-showcase-2', caption: 'Discussing my hollandaise experiment at the project showcase.' }, { image: 'food-setup', caption: 'Original photography setup with a black backdrop and camera.' }],
    source: 'Food Flow and Photography — Fluid Mechanics of Hollandaise Sauce; Final Photo Description; supplied photographs.'
  },
  {
    id: 'tap-mount', inquiryTag: 'tap-mount', inquirySubject: 'Tap mount project inquiry', title: 'Duct tape had a good run.', category: 'Personal project', status: 'Completed',
    description: 'My roommate’s kegerator tap was held in place with duct tape. I modeled a new mount in SolidWorks and 3D printed it to fit the replacement stem.',
    image: 'tap-comparison', caption: 'My blue 3D-printed replacement beside the original black mount. The wider flange adapts the mounting interface while retaining the hollow center and locating tabs.',
    role: 'I reverse engineered the existing mount, developed the replacement in SolidWorks, worked through design iterations, and 3D printed and installed the finished part.',
    tools: ['SolidWorks', 'Reverse engineering', '3D printing', 'Fit checks & iteration'],
    problem: 'My roommate’s replacement tap stem did not fit the kegerator’s existing mount, so the tower was held in place with duct tape. I wanted a fitted mechanical connection that would secure the replacement stem.',
    constraints: 'The new mount had to connect the replacement tap stem to the existing kegerator. That meant preserving the features that locate the mount in the base while adapting the flange and fastening layout to the new stem.',
    approach: 'I kept the hollow center, raised collar, and locating tabs from the original mount. I widened the flange and moved the screw holes to match the new stem. After two CAD versions, I printed the mount and checked the fit before installing it.',
    results: 'The printed mount fit the replacement stem and held the tap tower securely without duct tape.',
    lessons: 'The original tabs still fit the kegerator, so I could keep that end of the mount and redesign just the flange that meets the stem.',
    gallery: [
      { image: 'tap-before', portrait: true, caption: 'Before: duct tape held the replacement tap tower against the kegerator.' },
      { image: 'tap-v1', caption: 'First SolidWorks concept: developing the replacement mount geometry.' },
      { image: 'tap-v2', caption: 'Version 2 in SolidWorks: the revised flange, central opening, and mounting holes.' },
      { image: 'tap-printed', portrait: true, caption: 'The completed 3D print, showing the mounting flange, four screw holes, and central passage.' },
      { image: 'tap-stem-fit', portrait: true, caption: 'Fit and assembly: the blue printed mount fastened to the bottom of the replacement tap stem.' },
      { image: 'tap-installed', portrait: true, caption: 'Successful installation: the tap tower seated on the new mount, with the blue base visible beneath the metal trim.' }
    ],
    source: 'Personal tap mount project description, version 1 and version 2 SolidWorks images, and five build and installation photographs. Design software, 3D printing, and successful installation confirmed by Justin.'

  },
  {
    id: 'sailboat-belt', inquiryTag: 'sailboat', inquirySubject: 'Sailboat story inquiry', title: 'Engineering at sea', category: 'Personal project', status: 'Personal project',
    description: 'A tape measure left in the engine bay interrupted our Father’s Day boat trip. We worked with the tools on board and made it back to shore.',
    image: 'sailboat', caption: 'The engine bay, with the forgotten tape measure beside the drive belt.',
    story: [
      'What happens when you mix a nice, relaxing Father’s Day boat excursion with a forgetful boat mechanic (said in the kindest possible way)? In our case, a plume of smoke and soot rising from the engine bay, and a disengaged engine belt.',
      'The culprit was a tape measure. The mechanic had left it extended in the engine compartment after using it to check the belt tension. Not the best place to leave a tool.',
      'We had to make do with the tools on board. In the end, we made it back to shore safely, with just one casualty: the tape measure.'
    ],
    role: '', tools: [], problem: '', constraints: '', approach: '', results: '', lessons: '',
    gallery: [{ image: 'sailboat-belt-closeup', portrait: true, caption: 'The tape measure, still extended beside the belt. Mystery solved.' }],
    source: 'Personal Projects / Sailboat Engine Drive Belt / sailboat engine belt description.md and supplied HEIC photographs.'
  },
  {
    id: 'prosthetic-leg', inquiryTag: 'prosthetic', inquirySubject: 'Prosthetic project inquiry', stage: 'early', title: 'Prosthetic Leg Design', category: 'Advanced mechanical design', status: 'In progress',
    description: 'For this coursework project, I plan to model an above-knee prosthesis with a seven-bar knee linkage in SolidWorks.',
    image: 'prosthetic-reference', caption: 'Seven-bar knee linkage reference based on the Össur TOTAL KNEE 2000.',
    role: 'I plan to develop the prosthetic leg in SolidWorks, incorporating a seven-bar knee linkage based on the Össur TOTAL KNEE 2000, and analyze each component to assess whether the design can meet the project requirements.',
    tools: ['SolidWorks (planned)', 'Linkage design', 'Component analysis (planned)'],
    problem: 'Design an above-knee prosthesis for everyday use by a person who is 6 ft tall and weighs 200 lb. The design should support a normal walking pattern.',
    constraints: 'Coursework design brief: a 200 lb, 6 ft user, with the design extending from the femur down. The project covers CAD modeling and component analysis.',
    approach: 'Explore a seven-bar knee linkage using the commercial mechanism as a reference, then model and analyze the components in SolidWorks.',
    results: 'I’m working from the course brief and a reference mechanism. Next I’ll model the leg in SolidWorks and analyze each component.',
    lessons: 'I want to understand how the lengths and positions of the seven links affect the way the knee moves during a step.',
    gallery: [], source: 'Advanced Mechanical Engineering Design — Prosthetic Leg / project description and sample seven-bar linkage image.'
  },
  {
    id: 'heat-sink', inquiryTag: 'heat-sink', inquirySubject: 'Heat sink project inquiry', title: 'Finding a path for 650 watts.', category: 'Thermal systems', status: 'Completed coursework',
    description: 'Comparing fin geometries and materials for the cooling of an enclosed data-acquisition system.',
    image: 'heat-sink', caption: 'Our team’s sketches of the rectangular-fin concept.',
    role: 'I designed and analyzed Concept 3 (rectangular diamond fins) for our three-person team. I also compared the designs and took meeting notes. A teammate designed the brass fins we selected.',
    tools: ['Python', 'Thermal analysis', 'Concept comparison'],
    problem: 'Transfer a 650 W electronics load from an external brass block to the surrounding air while keeping the block at or below 65°C.',
    constraints: 'A 120 × 120 mm mounting surface, 25°C ambient air, and a specified 2 m/s forced-convection velocity; balance thermal performance with cost, size, and manufacturability.',
    approach: 'We compared aluminum plate fins, brass parabolic fins, and diamond plate fins for heat dissipation, cost, and ease of manufacturing.',
    results: 'We chose a modified brass parabolic-fin design. Our calculations predict it can dissipate about 660 W against a target of 650 W.',
    lessons: 'Comparing the three designs taught me how much fin shape affects heat transfer and why we had to weigh conductivity against ease of manufacturing.',
    gallery: [{ image: 'heat-analysis', caption: 'Parabolic-fin concept developed by another member of our team.' }],
    source: 'Thermal Systems Design — Heat Sink Project, particularly “Team member contributions” and final design selection.'
  },
  {
    id: 'tensile-testing', inquiryTag: 'tensile', inquirySubject: 'Tensile testing inquiry', title: 'What happens before a material breaks?', category: 'Solid mechanics', status: 'Completed lab',
    description: 'Our lab team tested four metal specimens to compare how much they stretched and when they began to yield.',
    image: 'tensile', caption: 'Results from our tensile-testing lab.',
    role: 'On our four-person lab team, I wrote the yield-strength discussion and contributed to the interpretation of elastic modulus, ultimate strength, ductility, and reduction of area versus elongation. I also prepared the appendix and helped format our findings.',
    tools: ['Tensile testing', 'Stress–strain analysis'],
    problem: 'Characterize material behavior under tensile loading and relate experimental observations to solid-mechanics concepts.',
    constraints: 'One trial per specimen: 6061 aluminum, 7075 aluminum, 1075 steel, and tempered martensite. Possible specimen misalignment and extensometer slippage were sources of uncertainty.',
    approach: 'The team used tensile-machine load and deformation measurements to construct stress–strain curves and estimate stiffness, strength, and ductility. I contributed to the interpretation and discussion of those material properties.',
    results: 'In one trial per specimen, we measured yield strengths of 316 MPa for 6061 aluminum, 598 MPa for 7075 aluminum, 404 MPa for 1075 steel, and 856 MPa for tempered martensite.',
    lessons: 'Stiffness, yield strength, and ductility describe different behaviors. Repeating trials and improving specimen alignment would help reduce uncertainty. I also examined the limitations of percent elongation.',
    gallery: [], source: 'Solid Mechanics — Tensile Testing Lab Report.pdf.'
  },
  {
    id: 'electric-fields', inquiryTag: 'e-fields', inquirySubject: 'Electric fields project inquiry', title: 'Making invisible fields visible.', category: 'Physics II', status: 'Completed lab',
    description: 'Using charge simulations and measurements to connect electric fields, potential, and superposition.',
    image: 'electric-field', caption: 'Charge-distribution simulation from my electric-field study.',
    role: 'I completed the simulation measurements, calculations, plots, and interpretation for this individual lab project.',
    tools: ['Simulation', 'Data analysis', 'Electric-field visualization'],
    problem: 'Investigate how charge and distance affect electric field and potential, and estimate Coulomb’s constant from simulation measurements.',
    constraints: 'Sensor and charge positions were set within the simulation; placement precision was a source of discrepancy.',
    approach: 'I simulated point charges, dipoles, line charges, and more complex arrangements. I plotted the readings and compared them with the predicted values.',
    results: 'My estimate of Coulomb’s constant from the simulation had a 2.002% error.',
    lessons: 'Electric fields can cancel at a point where the potential is still nonzero. I also found that small changes in sensor position affected my readings.',
    gallery: [{ image: 'electric-plot', caption: 'My plot of measured electric field versus q/r².' }],
    source: 'Physics II — Electric Field and Potential Lab.docx.'
  }
]
