export const ricard = (plate: string, pdfPage: number) => ({
  source: `Prosper Ricard, Tapis marocains (1952), plate ${plate}`,
  sourceUrl: `https://cinumedpub.mmsh.fr/Prosper-Ricard/Tapis%20marocains.pdf#page=${pdfPage}`,
})

export const naji = (page: number, figure: string) => ({
  source: `Salima Naji, An Aesthetics of Protection, Cahiers du Musée Berbère I (2012), p. ${page}, fig. ${figure}`,
  sourceUrl: `https://www.jardinmajorelle.com/wp-content/uploads/2022/04/mpbab_cahiers_berberes_vol_1_2012.pdf#page=${page - 3}`,
})

export const burillo = (page: string, pdfPage: number) => ({
  source: `José A. Ramón Burillo, La alfarería del Rif (1987), ${page}`,
  sourceUrl: `https://www.tifraznarif.net/pdf/livres/Livres%20esp/LA%20ALFARERA%20DEL%20RIF.pdf#page=${pdfPage}`,
})
