import React, { useMemo } from "react";
import { MapContainer, TileLayer, Marker, Tooltip, LayersControl } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import locationImage from "../location.png";

const customIcon = L.icon({
  iconUrl: locationImage,
  iconSize: [40, 41],
  iconAnchor: [12, 41],
  popupAnchor: [0, -41],
});

const redIcon = L.icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const MapInfo = (props) => {
  const { data = [] } = props;

  const locations = useMemo(() => {
    return data.map((item) => {
      return {
        ...item,
        position: [item.location?.latitude, item.location?.longitude],
      };
    });
  }, [data]);

  return (
    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={5}
      style={{ height: "100%", width: "100%" }}
    >
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="Standard">
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="CyclOSM">
            <TileLayer
              url="https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.cyclosm.org">CyclOSM</a> contributors'
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="Cycle Map">
            <TileLayer
              url="https://{s}.tile.thunderforest.com/cycle/{z}/{x}/{y}.png?apikey=d9b3454960b544f4810c453a2c73c07e"
              attribution='&copy; <a href="https://www.thunderforest.com/maps/cycle-map/">Thunderforest</a> contributors'
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="Transport Map">
            <TileLayer
              url="https://{s}.tile.thunderforest.com/transport/{z}/{x}/{y}.png?apikey=d9b3454960b544f4810c453a2c73c07e"
              attribution='&copy; <a href="https://www.thunderforest.com/maps/transport-map/">Thunderforest</a> contributors'
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="OpenTopoMap">
            <TileLayer
              url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
              attribution='Map data: &copy; <a href="https://www.opentopomap.org">OpenTopoMap</a> contributors'
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="Humanitarian">
            <TileLayer
              url="https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.hotosm.org">Humanitarian OSM Team</a> contributors'
            />
          </LayersControl.BaseLayer>
        </LayersControl>

      {locations
        ?.filter((l) => l?.position?.every((c) => typeof c === "number"))
        .map((location) => {
          const isActive =
            location?.status === "ACTIVE" ||
            location?.active === true ||
            location?.isActive === true ||
            (location?.user_details && location.user_details?.status === "ACTIVE");

          return (
            <Marker
              key={location?._id}
              position={location?.position}
              icon={isActive ? redIcon : customIcon}
            >
              <Tooltip>
                <p>{location?.name}</p>
                <p>{location?.mobile}</p>
              </Tooltip>
            </Marker>
          );
        })}
    </MapContainer>
  );
};

export default MapInfo;

