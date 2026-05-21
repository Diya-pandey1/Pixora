export const getUserStorageKey = (user) => {
  const identifier = user?.userId || user?.id || user?.email;
  return identifier ? String(identifier) : 'guest';
};

export const getInterestsStorageKey = (user) =>
  `userInterests:${getUserStorageKey(user)}`;

export const getOnboardingStorageKey = (user) =>
  `onboardingComplete:${getUserStorageKey(user)}`;

export const hasCompletedOnboarding = (user) =>
  localStorage.getItem(getOnboardingStorageKey(user)) === 'true';

export const saveUserInterests = (user, interests) => {
  localStorage.setItem(getInterestsStorageKey(user), JSON.stringify(interests));
};

export const getSavedUserInterests = (user) => {
  try {
    return JSON.parse(localStorage.getItem(getInterestsStorageKey(user)) || '[]');
  } catch {
    return [];
  }
};

export const markOnboardingComplete = (user) => {
  localStorage.setItem(getOnboardingStorageKey(user), 'true');
};
