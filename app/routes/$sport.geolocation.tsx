import { redirect, type LoaderFunctionArgs } from "@remix-run/node";
import invariant from "tiny-invariant";
import { coordLocations } from "~/openweathermap/openweathermap-utils.server";

// If a the user used geolocation, we don't have a location name.
// Fetch it and redirect to $sport.$location route.

export const loader = async ({ params, request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  const sport = params.sport;

  // Only redirect to known sports, params are user input and could otherwise
  // send the user to another site, e.g. "/%2Fexample.com/geolocation".
  if (sport !== "cycling" && sport !== "running") {
    throw new Response(null, { status: 404, statusText: "Not Found" });
  }

  const lat = url.searchParams.get("lat");
  const lon = url.searchParams.get("lon");

  invariant(lat, "Latitude not found");
  invariant(lon, "Logitude not found");

  const locations = await coordLocations({ lat, lon });

  if ("cod" in locations) throw new Error(locations.message);

  const name = encodeURIComponent(locations[0].name);
  const search = new URLSearchParams({ lat, lon });

  return redirect(`/${sport}/${name}?${search}`);
};
