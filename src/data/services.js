/**
 * services.js — Studio 2020 Architects service offerings
 *
 * Fields per entry:
 *   id            — unique integer
 *   title         — short service name
 *   description   — one-line summary (shown in collapsed state)
 *   expandedText  — 2-3 sentence elaboration (shown when card is expanded)
 *   image         — supporting photo shown in expanded panel
 *
 * TODO (client): Replace all `expandedText` strings and `image` paths with
 * real studio content and photography before go-live. Titles and order are
 * also adjustable. Placeholder image paths follow /images/services/<slug>.jpg
 */
export const services = [
  {
    id: 1,
    title: 'Architectural Design',
    description:
      'Concept-to-completion architectural design for spaces that are both functional and refined.',
    expandedText:
      'We guide each project from initial brief through to construction-ready documentation, ensuring every design decision serves both function and beauty. Our process is deeply collaborative — working closely with clients at every stage to translate vision into built form. The result is architecture that feels inevitable: as if it could not have been any other way.',
    image: '/images/services/architectural-design.png',
  },
  {
    id: 2,
    title: 'Interior Architecture',
    description:
      'Considered interior spatial design that shapes how a space feels, not just how it looks.',
    expandedText:
      'Interior architecture goes beyond decoration — it is the art of shaping proportion, light, circulation, and material into a cohesive spatial experience. We resolve the boundary between architecture and interior design, treating the two disciplines as inseparable. Every surface, threshold, and detail is considered in relation to the whole.',
    image: '/images/services/interior-architecture.png',
  },
  {
    id: 3,
    title: 'Residential Design',
    description:
      'Custom homes and private residences designed around how you actually live.',
    expandedText:
      'Each home we design is a portrait of the family that will inhabit it — its rituals, relationships, and aspirations. We begin by listening carefully, then translate that understanding into a spatial narrative that unfolds naturally as you move through the house. From the entry threshold to the quietest private corner, every space is given equal care.',
    image: '/images/services/residential-design.png',
  },
  {
    id: 4,
    title: 'Commercial Buildings',
    description:
      'Functional, brand-aligned design for offices, retail, and commercial spaces.',
    expandedText:
      'Commercial architecture must perform on multiple levels simultaneously — as a working environment, a brand statement, and a civic presence. We approach each commercial project by understanding the organisation behind it: its culture, its workflow, and the impression it wishes to make. The buildings we design earn their place on the street.',
    image: '/images/services/commercial-buildings.png',
  },
  {
    id: 5,
    title: 'Hospitality Design',
    description:
      'Guest-focused design for hotels, restaurants, and hospitality spaces.',
    expandedText:
      'Hospitality design is the craft of curating experience — every arrival, every threshold, every view is choreographed to create a sense of welcome and wonder. We have designed across the full hospitality spectrum, from intimate boutique hotels to resort masterplans, always with an acute sensitivity to context and guest journey. The finest hospitality spaces feel effortless because the design has done its work invisibly.',
    image: '/images/services/hospitality-design.png',
  },
  {
    id: 6,
    title: 'Master Planning',
    description:
      'Large-scale site and land-use planning for multi-building or phased developments.',
    expandedText:
      'A masterplan sets the framework within which all future decisions are made — get it wrong and every subsequent layer compounds the error. We bring rigorous analytical thinking and long-term vision to complex sites, establishing principles for density, movement, public space, and phasing that remain coherent across decades of development. Our masterplans are living documents, designed to guide and adapt.',
    image: '/images/services/master-planning.png',
  },
  {
    id: 7,
    title: 'Renovations',
    description:
      'Sensitive modernization of existing spaces without losing their original character.',
    expandedText:
      'Renovation demands a particular kind of attention: the ability to read what a building is trying to say, and to respond in a way that enhances rather than erases its history. We approach every existing building as a collaboration with the architects who came before, adding a new layer of quality while preserving the integrity of what remains. The outcome is a space that feels simultaneously new and timeless.',
    image: '/images/services/renovations.png',
  },
  {
    id: 8,
    title: 'Construction Documentation',
    description:
      'Detailed technical drawings and specifications ready for construction.',
    expandedText:
      'The quality of a building is ultimately determined by the quality of its documentation. Our construction drawing packages are exhaustive, coordinated, and buildable — leaving no ambiguity on site. We take pride in producing technical documents that contractors trust and that translate design intention faithfully into the finished work.',
    image: '/images/services/construction-documentation.png',
  },
  {
    id: 9,
    title: 'BIM & Revit Services',
    description:
      '3D building information modeling for precision and coordinated project delivery.',
    expandedText:
      'Building Information Modeling transforms the design process by embedding real-world data — structure, services, materials, quantities — directly into the architectural model. We work natively in Revit across all project stages, enabling a level of coordination and clash-detection that reduces costly surprises on site. Our BIM models serve as a single source of truth from design through to handover.',
    image: '/images/services/bim-revit-services.png',
  },
  {
    id: 10,
    title: 'Authority Approvals',
    description:
      'Handling regulatory submissions and approvals with local planning authorities.',
    expandedText:
      'Navigating the regulatory landscape requires deep familiarity with local planning frameworks, submission requirements, and the unwritten conventions that determine how applications are received. Our team manages the entire approvals process — preparing compliant drawings, writing planning statements, and liaising directly with authorities to achieve timely consent. We remove this burden from our clients entirely.',
    image: '/images/services/authority-approvals.png',
  },
  {
    id: 11,
    title: 'Construction Administration',
    description:
      'On-site oversight to ensure the build matches the design intent.',
    expandedText:
      'The gap between drawing and building is where design intent is most at risk. Our construction administration service keeps us present throughout the build — reviewing shop drawings, responding to RFIs, visiting site at critical milestones, and ensuring that the craft of the finished building matches the ambition of the design. We consider construction administration not a service add-on but an essential part of architectural authorship.',
    image: '/images/services/construction-administration.png',
  },
  {
    id: 12,
    title: '3D Visualization',
    description:
      'Photorealistic renders that bring a design to life before construction begins.',
    expandedText:
      'Visualization is how we make the unbuilt tangible — enabling clients to inhabit a design emotionally before a single brick is laid. We produce high-resolution photorealistic renders and animated walkthroughs that communicate not just form, but atmosphere, material, light, and scale. These images are also powerful tools for planning submissions, investor presentations, and pre-sales marketing.',
    image: '/images/services/3d-visualization.png',
  },
]

