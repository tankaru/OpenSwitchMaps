import _ from 'lodash';
import { reactive } from 'vue';
import { browser } from 'wxt/browser';
import { getAllMaps } from './maps';

const storage = browser.storage;
const storageArea = storage.sync || storage.local;

const mapNames = _.map(getAllMaps(), 'name');
const mapChecks = _.map(getAllMaps(), function (map){
	if ('default_check' in map) {
		return map['default_check'];
	} else {
		return false;
	};
});
const enabledMaps = reactive(_.zipObject(mapNames, mapChecks));
const preferences = reactive({
	'alwaysOpenInNewTab': false,
});

init();

export {
  init,
  enabledMaps as observableEnabledMaps,
  preferences as observablePreferences,
  setMapEnabled,
  setPreference,
};

function init() {
  storageArea.get('enabledMaps').then((stored) => {
    _.extend(enabledMaps, stored.enabledMaps);
  });
  storageArea.get('preferences').then((stored) => {
    _.extend(preferences, stored.preferences);
  });
  storage.onChanged.addListener(onChanged);
}

function setMapEnabled(map, enabled) {
  enabledMaps[map.name] = enabled;
  storageArea.set({enabledMaps: {...enabledMaps}});
}
function setPreference(item, preference) {
	preferences[item] = preference;
	storageArea.set({preferences: {...preferences}});
}

function onChanged(changes) {
  // Only one of the keys changes at a time, so guard against undefined.
  if (changes.enabledMaps) _.extend(enabledMaps, changes.enabledMaps.newValue);
  if (changes.preferences) _.extend(preferences, changes.preferences.newValue);
}
