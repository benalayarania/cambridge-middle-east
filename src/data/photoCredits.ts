/**
 * Photographs added in Dec 2026 for the city cards that had no photo in the Figma design.
 * All from Wikimedia Commons; licence, author and source re-checked on download. The images were cropped to 16:9 and resized;
 * adaptations of CC BY-SA photos are shared under the same licence. Attribution is shown on the pages that display them.
 */
export interface PhotoCredit { city: string; subject: string; author: string; license: string; licenseUrl: string; source: string; shareAlike: boolean }

export const cityPhotoCredits: Record<string, PhotoCredit> = {
  hamm: { city: "Hamm", subject: "Marktplatz with the Pauluskirche", author: "Greeny69", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Marktplatz_Hamm.jpg", shareAlike: true },
  heide: { city: "Heide", subject: "Georgsbrunnen and St. J\u00fcrgen church on the market square", author: "RaumplanungTV", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Georgsbrunnen_mit_J%C3%BCrgenkirche_in_Heide.jpg", shareAlike: false },
  heidelberg: { city: "Heidelberg", subject: "Old Bridge over the Neckar", author: "BishkekRocks", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Alte_Br%C3%BCcke_Heidelberg.JPG", shareAlike: true },
  karlsruhe: { city: "Karlsruhe", subject: "Karlsruhe Palace (aerial view)", author: "Carsten Steger", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Aerial_image_of_the_Karlsruhe_Palace_(view_from_the_southwest).jpg", shareAlike: true },
  leipzig: { city: "Leipzig", subject: "Augustusplatz with the university's Paulinum", author: "Whgler", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Leipzig_Augustusplatz_2019.jpg", shareAlike: true },
  leverkusen: { city: "Leverkusen", subject: "Schloss Morsbroich", author: "Emanuel13", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0", source: "https://commons.wikimedia.org/wiki/File:Schloss_Morsborich_Panorama.jpg", shareAlike: false },
  munich: { city: "Munich", subject: "Main building of Ludwig-Maximilians-Universit\u00e4t", author: "Wzwz (German Wikipedia)", license: "Public domain", licenseUrl: "", source: "https://commons.wikimedia.org/wiki/File:Ludwig-Maximilians-Universit%C3%A4t_M%C3%BCnchen.jpg", shareAlike: false },
  stuttgart: { city: "Stuttgart", subject: "Neues Schloss and Schlossplatz", author: "Julian Herzog", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Neues_Schloss_Schlossplatzspringbrunnen_Jubil%C3%A4umss%C3%A4ule_Schlossplatz_Stuttgart_2015_02.jpg", shareAlike: false },
  tubingen: { city: "Tübingen", subject: "Neckarfront old town from the Neckar island", author: "Roman Eisele", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:T%C3%BCbingen_-_Altstadt_-_Neckarfront_-_Ansicht_von_Neckarinsel_mit_Stocherkahn.jpg", shareAlike: true },
};
