# premier-tower (template)
This is a website template. The owner of this folder is a beginner: explain in simple words and make one change at a time.
- Preview it with a local web server (double-clicking index.html will not work: the 3D files are blocked).
- Almost every change is in site.js: project name, WhatsApp number, colours, sizes, prices, floor names, Sold / Reserved, room names, arrival names. Change that file first and only the line that was asked for.
- site.js must stay valid JavaScript: 16 names in Tower A, 20 in Tower B, quotes and commas kept. Check it with a syntax check after every edit.
- Page layout, menu words and the booking form are in index.html.
- assets/main.js is the 3D towers, camera and rooms, already built (large file). Never read it all; search inside it, and change it only when the owner asks for a change that site.js cannot make.
- The .bin and .webp files in assets/ are the 3D models and trees. Do not open or rename them.
- Rooms are 360-degree pictures in assets/pano/: twice as wide as high, .jpg. To change one, replace the file and keep the same name. Up to 4096 x 2048 is right. The living room has a second, sharper picture for laptops (living-xl.jpg): replace both, or delete living-xl.jpg.
- Each home type has its own 3D model: assets/home-1bhk, home-2bhk, home-3bhk, home-4bhk (.bin plus two .webp each). assets/residence and assets/penthouse are the older models, kept only as spares if one cannot load. The floor plans in plans.js match these models: change them together. The files that make them are in ../premier-tower-3d-source. Models and pictures load through grab() in assets/main.js, which tries again when a download fails.
- The number and shape of the floors is part of the 3D model. If a client needs another building shape, say honestly that this is a bigger job.
- The WhatsApp number is empty on purpose. Ask the owner for it before publishing.
- The project, sizes, statuses and names are made up. For a real client use the client's real details, keep "Demo project" until they are correct, and never invent prices, approvals or RERA numbers.
- Licences: keep LICENSES.md in the folder.
- Check at phone size (375px) and laptop size after every change.
