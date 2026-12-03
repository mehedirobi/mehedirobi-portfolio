import sharp from "sharp";

await Promise.all([
  sharp("assets-src/Mehedi_Robi_Professional_Photo.png")
    .resize({ width: 480, withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile("public/projects/optimized/mehedi-robi-professional-480.webp"),
  sharp("assets-src/Mehedi_Robi_Professional_Photo.png")
    .resize({ width: 800, withoutEnlargement: true })
    .webp({ quality: 82, effort: 6 })
    .toFile("public/projects/optimized/mehedi-robi-professional-800.webp"),
]);
