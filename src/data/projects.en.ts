import type { Project } from "./projects";

type ProjectTranslation = Pick<
  Project,
  "title" | "role" | "description" | "alt" | "challenge" | "solution" | "result"
>;

export const projectsEn: Record<string, ProjectTranslation> = {
  sonda: {
    title: "Sonda",
    role: "Full Stack Developer",
    description:
      "Lightweight desktop application for testing and managing web services (APIs), designed as a faster, more intuitive alternative with extended features compared to traditional tools like Postman.",
    alt: "Screenshot of the Sonda project",
    challenge: [
      "When working with APIs day to day, traditional tools like Postman began to impose friction: charging for key features, depending on cloud accounts, and locking capabilities that used to be much more open to the developer's workflow. Faced with that, I set out to build Sonda: a local-first API client that requires no login, where requests live as readable files that can be versioned in Git, secrets are protected in the system keychain, and the developer keeps full control of their environment.",
      "The main challenge was going beyond replicating a basic HTTP request, building in from the design stage features that tend to be fragmented or locked behind paid plans—such as generating collections from Swagger/OpenAPI, automatically validating responses and bodies against the schema, mocking, load testing or fuzzing, and automated execution from both the interface and the terminal or a CI pipeline, all while keeping a clean, fast, well-tested architecture.",
    ],
    solution: [
      "To make it happen, I chose Electron together with React and TypeScript, delivering a cross-platform desktop app compatible with both Windows and macOS, with a local-first approach and no accounts or cloud telemetry. I structured the project by separating the React renderer, the main Node/Electron process for disk, network and system-keychain encryption access, a shared module with no Electron dependencies for pure logic, and a CLI to run collections in the terminal and in CI pipelines.",
      "On that foundation I built import from Swagger/OpenAPI (and other formats), automatic schema validation for requests and responses, pre-request and post-response scripts, monitoring, mocks, snapshots, performance testing and fuzzing, backing the critical logic with Vitest and a continuous integration workflow with GitHub Actions.",
    ],
    result: [
      "The project resulted in Sonda, a local-first, cross-platform desktop tool —with installers for Windows and macOS (both Apple Silicon and Intel)— that lets users test, validate and automate APIs without depending on cloud accounts or restrictive paid plans. Users can work with requests stored as readable, Git-versionable files, protect their credentials in the system keychain and take advantage of a broad set of capabilities ranging from HTTP, GraphQL, WebSocket and SSE requests, multiple authentication schemes and response inspection, to OpenAPI schema validation, mock servers, fuzzing, snapshots, performance testing and CLI execution in CI workflows.",
      "In terms of quality and reliability, the project is backed by more than 800 tests run with Vitest and automatic linting, type-checking and test verifications in GitHub Actions on every push and pull request. Altogether, the result is a solid, extensible alternative ready to fit into real development workflows, with clear documentation and open source code under the MIT license.",
    ],
  },

  "uruz-landingpage": {
    title: "Uruz Landing Page",
    role: "Full Stack Developer",
    description:
      "Main website of Uruz Envía y Recibe, designed so customers can get shipping quotes, track their packages instantly and learn about the company's services, with a secure internal panel to manage the information.",
    alt: "Screenshot of the Uruz Landing Page project",
    challenge: [
      "The main goal was to regain full control of the company's digital presence by building its own website from scratch, since the previous platform depended on third parties and we had no access to its source code. Working closely with the marketing team, the aim was to project a renewed image and give the team operational autonomy through its own admin panel, eliminating the need for developers for everyday content updates.",
      "On the operational and commercial side, the biggest technical challenge was drastically optimizing two critical tools —shipment tracking and the shipping quoter— without access to the external core system's code. To achieve this, the business requirements were gathered from scratch to structure new queries and coverage validations, cutting search times that previously exceeded 45 seconds and delivering a much faster and more reliable experience. Finally, the project included provisioning its own infrastructure, setting up the deployment server and its SSL certificate to ensure availability and trust end to end.",
    ],
    solution: [
      "To solve it, I started by analyzing different web framework alternatives and chose Next.js together with TypeScript, prioritizing performance, scalability and the key SEO advantages the project needed; I also implemented PostgreSQL as the database to securely store and manage the settings and content editable from the admin panel. In parallel, I worked hand in hand with the marketing team, starting by defining the site's architecture and structure. Once the foundation was set, we moved the design to Figma and held constant dailies to review progress, validate flows and propose visual and structural improvements on the fly.",
      "For queries and quotes, we analyzed and deciphered the existing views to understand how the data worked and, from there, build optimized queries and more precise validations that solved the problem at its root. Finally, we evaluated different server options for deployment and reviewed SSL certificate alternatives and costs to make sure the platform was ready, stable and protected for production.",
    ],
    result: [
      "The project resulted in a modern, fully responsive in-house web platform, adapted to the different devices users access it from and backed by a 99% SEO score. The visual and structural revamp projected a stronger, more attractive image to win customers, while the admin panel gave the marketing team the freedom to manage content without friction.",
      "On the operational side, optimizing queries and validations completely transformed the user experience: both shipment tracking and quote calculation now resolve in under a second, within a much more intuitive and agile interface. Finally, the site was deployed to production on a server with high security standards and protected with an SSL certificate, ensuring stability, confidentiality and continuous availability.",
    ],
  },

  "checador-de-asistencias": {
    title: "Attendance Tracker",
    role: "Full Stack Developer",
    description:
      "Mobile app for recording employee attendance, created in response to Mexico's new Federal Labor Law to make tracking check-ins and check-outs quick and orderly.",
    alt: "Screenshot of the Attendance Tracker project",
    challenge: [
      "As a result of Mexico's new Federal Labor Law, a reliable, clear attendance control adaptable to the company's real operation became necessary. One of the main technical challenges was developing the facial recognition algorithm to validate each employee's identity quickly and securely, preventing impersonation and working well in everyday usage scenarios.",
      "At the same time, the operational challenge was handling highly changing, rotating schedules, since very different profiles coexist —such as route drivers, on-site staff and administrative areas— with varying shifts, hours and movements that a rigid scheme could not handle without friction.",
    ],
    solution: [
      "To solve it, I analyzed different options for implementing facial recognition and ended up developing it in Python, adding a registration flow where the user is asked to complete liveness tests —such as turning their head from side to side following the app's instructions— to prevent identity spoofing, such as trying to clock in with a static photograph.",
      "To provide certainty about where each record is made and to validate whether the employee is at the company or at their assigned work location, we integrated location capture at each key event: check-in, lunch break and end of shift. We also designed flexible rules to adapt to rotating schedules, proposed timely notifications to remind employees to clock in on time, and centralized all the information —biometric profiles, records, locations and shifts— in PostgreSQL, ensuring integrity, traceability and reliable queries for the operation.",
    ],
    result: [
      "The project resulted in a robust, reliable attendance control app adapted to the company's legal and operational requirements. Thanks to the combination of facial recognition with liveness tests and reinforced security validations, identity spoofing was eradicated, blocking attempts to clock in using photographs or static images, as well as the use of apps to fake the GPS location or manual changes to the device's time.",
      "As a result, the company now has exact traceability of the location and the actual time of each record —adapting seamlessly to fixed and rotating shifts—, backed by a centralized PostgreSQL database and an agile flow that provides certainty to both the administrative area and employees in the field.",
    ],
  },

  "quimia-landingpage": {
    title: "Quimia Landing Page",
    role: "Full Stack Developer",
    description:
      "Corporate website of Grupo Quimia, an agricultural inputs company, revamped for its 30th anniversary to modernize its visual image and expand its reach to new customers.",
    alt: "Screenshot of the Quimia Landing Page project",
    challenge: [
      "On its 30th anniversary, Grupo Quimia sought to renew its digital presence to project a stronger image and reach new customers. The main challenge was to completely rethink the website's architecture and structure, since the previous version was limited to showing a basic product catalog without communicating the company's history, identity or reach.",
      "To cover this institutional and commercial evolution, it was necessary to bring together on a single platform its history and who they are as a company, their geographic coverage, a better-organized product catalog, a news blog about corporate events and an automated newsletter system. All of this had to be built on WordPress, ensuring the internal team could manage and update each section easily and autonomously.",
    ],
    solution: [
      "To solve it, I built the platform on WordPress with custom PHP plugins, opting for a deep, orderly structure given the large volume of content involved —both in number of sections and pages and in multimedia assets. I worked closely with the marketing team to define the organization of each section and bring the visual proposal to life in Figma, making sure navigation stayed clear and consistent despite the breadth of information.",
      "From that design, I built custom blocks and features to integrate the product catalog, the company's history and coverage, the events blog and automated newsletter sending, complemented with technical SEO and Google Analytics to measure reach and visitor behavior. This gave us a manageable, visually solid platform ready to accompany the company's 30th anniversary.",
    ],
    result: [
      "The project resulted in a well-structured web platform fitting the company's 30th anniversary, bringing together its institutional history, a product catalog organized by category, visual elements of its coverage and its suppliers' contact details in clear, accessible navigation.",
      "In addition, the combination of good content architecture, technical SEO optimization and Google Analytics tracking made it possible to reach a 90% SEO score, giving Grupo Quimia a solid, manageable digital presence prepared to attract more customers.",
    ],
  },

  "ruteo-inteligente-de-uruz": {
    title: "Uruz Smart Routing",
    role: "Full Stack Developer",
    description:
      "Smart routing system for Uruz, designed to route waybills and calculate the best delivery routes with Google Maps, optimizing travel times, diesel consumption and operational efficiency.",
    alt: "Screenshot of the Uruz Smart Routing project",
    challenge: [
      "Building a smart routing system meant first understanding in depth how logistics routing works in practice and how geocoding works to turn addresses into precise coordinates. One of the most sensitive points was dealing with the quality of the data the company handles —incomplete addresses, inconsistencies or varying formats—, which directly complicates efficiency and accuracy when converting them to map coordinates and can cause detours or misplaced points if not handled properly.",
      "On top of that came the operational complexity of supporting the entire field cycle on a single route: live tracking of units on active trips, home deliveries and pickups, waybill scanning, proof of delivery (POD), cash on delivery (COD), return waybills and other operational events without losing traceability or fluidity in daily execution.",
    ],
    solution: [
      "To address this scenario, I proposed developing a web platform in Next.js with TypeScript, backed by PostgreSQL as the central database to manage routes, waybills, units and operational events, with authenticated access for routing staff. The proposed design covers everything from loading pending waybills and pickups by city or branch, to generating a pre-route subject to prior authorization and assigning unit and driver through Google Routes, distributing large shipment volumes among multiple trucks through automatic clusters.",
      "As part of the operational proposal, a process that previously took around 8 steps to generate a home delivery or pickup trip was cut down to a few much more agile steps, incorporating waybill scanning before leaving on the route, geofences to automatically close trips when returning to the warehouse, a real-time map to monitor units and alerts within the web platform itself for the router.",
      "Complementarily, the architecture includes a mobile app for the driver where they receive their routed trips with the path ordered by address proximity, allowing them to scan waybills in the field, capture evidence photos (POD) and check cash-on-delivery (COD) amounts, as well as integrating automatic WhatsApp notifications to the end customer to let them know when their waybill is on its way.",
    ],
    result: [
      "The project resulted in a complete smart routing and field operations ecosystem that transformed Uruz's logistics planning and execution. From the Next.js web platform backed by PostgreSQL, coordinators can generate routes optimized with Google Routes, monitor units on the map in real time, automate trip closing through geofences and keep end customers informed through automatic WhatsApp notifications when their waybill is on its way, drastically reducing the time and steps needed to dispatch each day.",
      "For its part, the driver's mobile app integrates native Google Maps navigation within the same interface, including step-by-step voice assistance and dynamic route recalculation in response to traffic, accidents or detours. This way, the operator follows their waybills optimally ordered by proximity, performs scans and cash-on-delivery (COD) collections with full traceability and automatically backs up evidence photos (POD) to OneDrive, optimizing travel times, diesel consumption and operational control from start to finish.",
    ],
  },

  "rastreo-y-telemetria-de-unidades": {
    title: "Vehicle Tracking and Telemetry",
    role: "Full Stack Developer",
    description:
      "Web-based real-time vehicle tracking and telemetry system, designed to monitor the route of units on the road and automate the precise recording of arrival and departure times at each branch.",
    alt: "Screenshot of the Vehicle Tracking and Telemetry project",
    challenge: [
      "The project's main challenge was unifying information coming from two different GPS providers at the same time, under very different conditions. On one hand, the second provider already had an API ready to be consumed; but the first one offered no API of its own, so it was necessary to analyze the exact structure of the JSON their devices sent in order to design a schema and set up a receiving API exposed through a DDNS, capture that data in PostgreSQL and display it alongside the other source within a single platform.",
      "On top of this heterogeneous integration came the need to consolidate real-time tracking of the units and accurately record their arrivals and departures at each branch, avoiding information gaps or inconsistencies between both providers.",
    ],
    solution: [
      "After evaluating alternatives, it was decided to develop an API in Python with Flask, mounted on a DDNS to have a stable access point where the entire telemetry stream sent by the provider could be received —including coordinates, odometer, fuel level and other metrics— and to store the history and current state in PostgreSQL. On that foundation, a web platform was built with React and Node.js to visualize units on the road in real time and consolidate operational tracking.",
      "In addition, strategic geofences were configured at key points in the city where the branch operates to alert when a unit enters the perimeter and allow the warehouse team to anticipate and prepare for reception, reducing downtime. Geofences were also implemented at the warehouse to record arrival, along with validation logic to reliably detect when the unit leaves the geofence and mark its departure.",
    ],
    result: [
      "The project resulted in a centralized real-time monitoring platform that unified both GPS providers into a single operational view, eliminating the dependency on multiple external portals and ensuring continuous availability through the receiving API hosted on DDNS and backed by PostgreSQL. Additionally, from all the telemetry received from each vehicle, interactive dashboards with key KPIs were developed to analyze unit performance and support operational decision-making.",
      "With geofence automation at city entry points and warehouses, the operations team now has exact records, with no manual intervention, of arrival and departure times at each branch, plus early alerts that make it possible to prepare reception maneuvers in advance and reduce downtime in the yard.",
    ],
  },
};