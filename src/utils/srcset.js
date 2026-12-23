/** /images/projects/x.webp uchun 480px variant bilan srcset (boshqa rasmlarga — yo'q). */
export const projectSrcSet = (src) =>
  src?.startsWith("/images/projects/")
    ? `${src.replace(/\.webp$/, "-480.webp")} 480w, ${src.replace(/\.webp$/, "-720.webp")} 720w, ${src} 960w`
    : undefined;
