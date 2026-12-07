/**
 * Country / album order follows the actual overland itineraries from the
 * PHP backup diary + route docs — not alphabetical.
 *
 * Dublin → Sydney (2002–03), from Route + Diary/DublinToSydney:
 *   Ireland → Wales → England → France → Germany → Poland → Ukraine →
 *   Russia → Kazakhstan → China → Laos → Thailand → Malaysia →
 *   Singapore → Indonesia → Australia
 *
 * Between trips (Australia albums), rough chronology from Diary/Australia:
 *   Sydney life → housewarming → Christmas → NYE → NZ → Melbourne GP →
 *   road trip → Annesley’s last night
 *
 * Sydney → Dublin (2004), from Route/SydneyToDublin planning notes:
 *   Australia → San Francisco → Netherlands → Belgium → France →
 *   Switzerland → Germany → Austria → Slovenia → Croatia → Bosnia →
 *   Yugoslavia → Macedonia → Greece → Italy → England → Ireland
 */

export const JOURNEY_ORDER = [
  "PlanningTheTrips",
  "DublinToSydney",
  "Australia",
  "SydneyToDublin",
] as const;

/** Dublin → Sydney country order (folder / diary slug stems). */
export const DUBLIN_TO_SYDNEY_ORDER = [
  "Introduction",
  "Ireland",
  "Wales",
  "England",
  "France",
  "Germany",
  "Poland",
  "Ukraine",
  "Russia",
  "Kazakhstan",
  "China",
  "Laos",
  "Thailand",
  "Malaysia",
  "Singapore",
  "Indonesia",
  "Australia",
  "Conclusion",
] as const;

/** Time in Australia between the two overland legs. */
export const AUSTRALIA_ALBUM_ORDER = [
  "Sydney",
  "Australia",
  "House_Warming",
  "Christmas_2003",
  "NYE2003",
  "New_Zealand",
  "NewZealand",
  "MelbourneGP",
  "MarkOzRoadTrip",
  "Annesleys_Last_Night_in_Sydney",
] as const;

/** Sydney → Dublin country order. */
export const SYDNEY_TO_DUBLIN_ORDER = [
  "Australia",
  "SanFrancisco",
  "TheNetherlands",
  "Belgium",
  "France",
  "Switzerland",
  "Germany",
  "Austria",
  "Slovenia",
  "Croatia",
  "Bosnia",
  "Yugoslavia",
  "Macedonia",
  "Greece",
  "Italy",
  "England",
  "Wales",
  "Ireland",
] as const;

const ORDER_BY_JOURNEY: Record<string, readonly string[]> = {
  DublinToSydney: DUBLIN_TO_SYDNEY_ORDER,
  SydneyToDublin: SYDNEY_TO_DUBLIN_ORDER,
  Australia: AUSTRALIA_ALBUM_ORDER,
  PlanningTheTrips: [
    "PlanningTheTrip_DublinToSydney",
    "PlanningTheTrip_SydneyToDublin",
  ],
};

function normalizeKey(value: string) {
  return value.replace(/[\s_-]+/g, "").toLowerCase();
}

function rankIn(order: readonly string[], key: string) {
  const n = normalizeKey(key);
  const idx = order.findIndex((item) => normalizeKey(item) === n);
  return idx === -1 ? Number.MAX_SAFE_INTEGER : idx;
}

export function sortJourneys(journeys: string[]) {
  return [...journeys].sort((a, b) => {
    const ra = rankIn(JOURNEY_ORDER, a);
    const rb = rankIn(JOURNEY_ORDER, b);
    if (ra !== rb) return ra - rb;
    return a.localeCompare(b);
  });
}

/** Sort albums/entries within a journey by trip geography / chronology. */
export function sortWithinJourney<T>(
  journey: string,
  items: T[],
  getKey: (item: T) => string,
) {
  const order = ORDER_BY_JOURNEY[journey] || [];
  return [...items].sort((a, b) => {
    const ra = rankIn(order, getKey(a));
    const rb = rankIn(order, getKey(b));
    if (ra !== rb) return ra - rb;
    return getKey(a).localeCompare(getKey(b));
  });
}
