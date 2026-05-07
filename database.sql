CREATE DATABASE parking;
USE parking;
CREATE TABLE parking_spots (
  id INT AUTO_INCREMENT PRIMARY KEY,
  lat DOUBLE,
  lng DOUBLE,
  occupied BOOLEAN
);

INSERT INTO parking_spots (lat, lng, occupied) VALUES
(43.210865, 27.917840, false),
(43.210875, 27.917868, false),
(43.210885, 27.917896, false),
(43.210895, 27.917924, false),
(43.210905, 27.917952, false),
(43.210915, 27.917980, false),
(43.210925, 27.918008, false),
(43.210935, 27.918036, false),
(43.210945, 27.918064, false),
(43.210955, 27.918092, false);