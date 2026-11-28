/** GROQ queries. Field names match the Sanity schemas in /sanity/schemas. */

export const CATEGORIES_QUERY = `*[_type == "category" && defined(slug.current)] | order(coalesce(order, 999) asc) {
  "slug": slug.current,
  name,
  name_ur,
  intro,
  intro_ur,
  "image": image.asset->url,
  order
}`;

export const PRODUCTS_QUERY = `*[_type == "product" && defined(slug.current) && defined(category->slug.current) && coalesce(status, "published") != "draft"] | order(coalesce(sortOrder, 9999) asc, _createdAt asc) {
  "slug": slug.current,
  "category": category->slug.current,
  name,
  name_ur,
  short,
  short_ur,
  description,
  description_ur,
  features,
  features_ur,
  tags,
  "specs": specs[]{ label, value },
  "images": images[defined(asset)]{ "src": asset->url, "alt": coalesce(alt, ^.name), alt_ur },
  featured,
  customSize,
  priceNote,
  status
}`;

export const GALLERY_QUERY = `*[_type == "galleryItem" && defined(image.asset)] | order(coalesce(sortOrder, 9999) asc, _createdAt desc) {
  "id": _id,
  "title": coalesce(title, "Pakistan Iron Safe Works"),
  title_ur,
  "category": coalesce(category, "showroom"),
  "src": image.asset->url,
  "caption": coalesce(caption, "")
}`;

/** Single "Site settings" document: logo and main (hero) picture. */
export const SETTINGS_QUERY = `*[_id == "siteSettings"][0]{
  "logo": logo.asset->url,
  "heroImage": heroImage.asset->url
}`;

/** Single "Designer" document: colours, fonts, shape and brand images. */
export const BRAND_KIT_QUERY = `*[_id == "brandKit"][0]{
  preset,
  primaryColor,
  backgroundColor,
  accentColor,
  buttonColor,
  whatsappColor,
  headingFont,
  bodyFont,
  headingCase,
  corners,
  shadows,
  texture,
  rivets,
  accentRule,
  mode,
  "logo": logo.asset->url,
  "favicon": favicon.asset->url,
  "shareImage": shareImage.asset->url
}`;

/** Client logos for the strip under the home page hero (only visible ones, in order). */
export const CLIENT_LOGOS_QUERY = `*[_type == "clientLogo" && defined(logo.asset) && coalesce(visible, true) == true] | order(coalesce(sortOrder, 9999) asc, _createdAt asc) {
  "id": _id,
  name,
  url,
  "src": logo.asset->url,
  "width": logo.asset->metadata.dimensions.width,
  "height": logo.asset->metadata.dimensions.height
}`;
