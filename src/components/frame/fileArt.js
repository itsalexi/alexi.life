// A file keeps its sticker when you open it from the drawer.
export const fileArt = {
  "/work/ode": "star",
  "/work/nextpay": "letter",
  "/work/ateneo-misa": "grade",
  "/projects/snowsy": "letter",
  "/projects/ateneo-qpi-calculator": "grade",
  "/projects/hati": "coffee",
  "/projects/one-big-match": "heart",
  "/projects/axie-ui": "arrow",
  "/hackathons/esalba": "cup",
  "/hackathons/hakot": "coffee",
  "/hackathons/salbar": "bolt",
  "/blog/start-now": "coffee",
  "/blog/nextpay-internship": "star",
  "/talks/you-can-just-do-things": "mic",
  "/talks/misa-python-workshop": "grade",
};

export function projectSticker(href) {
  return (
    fileArt[href] ||
    {
      "/projects/bluefolio": "star",
      "/projects/ateneo-enlistment-helper": "grade",
      "/projects/subtext": "letter",
      "/projects/tedx-admu": "mic",
      "/projects/portfolio-website": "sun",
      "/projects/pilot": "bolt",
    }[href] ||
    "arrow"
  );
}
