export const headerQuery = `*[_type == "headerSettings"][0]{
  logoTextMain,
  logoTextSub,
  // This line is the most important for the logo to show up:
  "logoImageUrl": logoImage.asset->url,
  
  menuItems[]{
    label,
    path,
    // Ensure subItems are fetched correctly
    subItems[]{ 
      label, 
      path, 
      description 
    }
  },
  ctaLabel,
  phoneNumber,
  ctaLink
}`;