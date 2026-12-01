import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@eurocep/saved-rates';

export async function getSavedRates() {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : [];
}

async function writeSavedRates(list) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export async function isRateSaved(code) {
  const list = await getSavedRates();
  return list.some((item) => item.code === code);
}

export async function addSavedRate(rateItem) {
  const list = await getSavedRates();
  if (list.some((item) => item.code === rateItem.code)) {
    return;
  }
  await writeSavedRates([...list, rateItem]);
}

export async function removeSavedRate(code) {
  const list = await getSavedRates();
  await writeSavedRates(list.filter((item) => item.code !== code));
}