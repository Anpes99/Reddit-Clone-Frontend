const getProfilePageBgImageUrl = (userDetails, username) =>
  userDetails.profilePageBackgroundImageUrl ||
  `https://api.dicebear.com/10.x/landscape/svg?orbProbability=0&seed=${username}`;

export default getProfilePageBgImageUrl;
