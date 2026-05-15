-- phpMyAdmin SQL Dump
-- version 4.9.2
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 15, 2026 at 07:48 AM
-- Server version: 10.4.10-MariaDB
-- PHP Version: 7.1.33

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET AUTOCOMMIT = 0;
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `papa`
--

-- --------------------------------------------------------

--
-- Table structure for table `operator`
--

CREATE TABLE `operator` (
  `id` int(11) NOT NULL,
  `code` varchar(5) NOT NULL,
  `name` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `operator`
--

INSERT INTO `operator` (`id`, `code`, `name`) VALUES
(1, 'TTT', 'Travel Trout Tours'),
(2, 'GNA', 'Gurth National Airlines'),
(3, 'STE', 'Starlight Express'),
(4, 'PIT', 'Papa Intercity Transport'),
(5, 'GQS', 'Gigaloaf Quickskip');

-- --------------------------------------------------------

--
-- Table structure for table `tickets`
--

CREATE TABLE `tickets` (
  `id` int(11) NOT NULL,
  `operator` varchar(5) NOT NULL,
  `from_town` varchar(5) NOT NULL,
  `to_town` varchar(5) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `travel_type` varchar(10) NOT NULL,
  `depart_time` datetime NOT NULL,
  `est_hrs` int(11) NOT NULL,
  `est_mins` int(11) NOT NULL,
  `available_seats` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `tickets`
--

INSERT INTO `tickets` (`id`, `operator`, `from_town`, `to_town`, `price`, `travel_type`, `depart_time`, `est_hrs`, `est_mins`, `available_seats`) VALUES
(1, 'TTT', 'BGB', 'TSV', '5.00', 'BUS', '2026-05-15 12:00:00', 0, 55, 36),
(2, 'PIT', 'BGB', 'STC', '35.50', 'BUS', '2026-05-15 00:40:00', 5, 45, 36),
(4, 'TTT', 'NPT', 'WSV', '15.00', 'BUS', '2026-05-15 10:15:00', 1, 50, 32),
(5, 'STE', 'STC', 'ONT', '40.50', 'BUS', '2026-05-15 15:00:00', 3, 45, 36),
(6, 'GQS', 'BGB', 'SKB', '550.00', 'QST', '2026-05-15 14:10:00', 0, 10, 300),
(7, 'GNA', 'BGB', 'FRF', '200.00', 'FLI', '2026-05-15 14:30:00', 2, 10, 120),
(8, 'TTT', 'STC', 'CAL', '67.00', 'FLI', '2026-05-15 16:30:00', 0, 50, 120),
(9, 'PIT', 'ONT', 'PTL', '80.00', 'BUS', '2026-05-15 09:30:00', 7, 30, 36),
(10, 'GNA', 'BGB', 'CAL', '150.00', 'FLI', '2026-05-15 12:00:00', 1, 55, 120),
(11, 'PIT', 'BGB', 'WSV', '35.00', 'BUS', '2026-05-15 16:30:00', 4, 0, 36),
(12, 'PIT', 'BGB', 'SFR', '22.00', 'BUS', '2026-05-15 15:40:00', 2, 0, 36),
(13, 'TTT', 'WSV', 'MAP', '18.00', 'BUS', '2026-05-15 05:30:00', 2, 0, 36),
(14, 'GQS', 'SFR', 'FRF', '200.00', 'QST', '2026-05-15 12:00:00', 0, 5, 300),
(15, 'TTT', 'ONT', 'CAL', '100.00', 'FLI', '2026-05-15 06:40:00', 1, 8, 120),
(16, 'TTT', 'TSW', 'CAL', '80.00', 'FLI', '2026-05-15 07:00:00', 1, 0, 120),
(17, 'STE', 'STC', 'TSW', '20.00', 'BUS', '2026-05-15 14:40:00', 1, 50, 36),
(18, 'GQS', 'WSV', 'ONT', '150.00', 'QST', '2026-05-15 16:00:00', 0, 3, 300),
(19, 'PIT', 'WSV', 'ONT', '30.00', 'BUS', '2026-05-15 20:00:00', 3, 0, 36);

-- --------------------------------------------------------

--
-- Table structure for table `town`
--

CREATE TABLE `town` (
  `id` int(11) NOT NULL,
  `code` varchar(5) NOT NULL,
  `name` varchar(100) NOT NULL,
  `province` varchar(100) NOT NULL,
  `population` int(11) NOT NULL,
  `x_coords` int(11) DEFAULT NULL,
  `y_coords` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `town`
--

INSERT INTO `town` (`id`, `code`, `name`, `province`, `population`, `x_coords`, `y_coords`) VALUES
(1, 'STC', 'Starlight City', 'BD', 250000, 570, 652),
(2, 'TAC', 'Tacodale', 'BD', 1800000, 429, 636),
(3, 'MAP', 'Maple Mountain', 'BF', 1000, 595, 380),
(4, 'TRI', 'Tricksylvania', 'BF', 200, 487, 460),
(5, 'CAL', 'Calypso Island', 'CI', 12, 694, 752),
(6, 'PWP', 'Powder Point', 'CL', 20000, 475, 339),
(7, 'SCH', 'Scrapple Hill', 'CL', 8000, 382, 394),
(8, 'NPL', 'North Pole', 'FZ', 10, NULL, NULL),
(9, 'BGB', 'Burgerburgh', 'HN', 400000, 789, 381),
(10, 'TSV', 'Tastyville', 'HN', 620000, 792, 434),
(11, 'PHH', 'Philly Heights', 'HW', 20000, 212, 199),
(12, 'SKB', 'Sakura Bay', 'HW', 5000, 150, 335),
(13, 'THI', 'Tarataho Island', 'HW', 500, 72, 322),
(14, 'PTL', 'Portallini', 'JT', 40000, 295, 550),
(15, 'FRF', 'Frostfield', 'NN', 210000, 399, 200),
(16, 'NPT', 'New Pepperton', 'RS', 60000, 516, 585),
(17, 'WSV', 'Whiskview', 'RS', 350000, 583, 501),
(18, 'KTB', 'Ketona Beach', 'SH', 10000, 440, 828),
(19, 'TSW', 'Toastwood', 'SH', 30000, 501, 739),
(20, 'OIS', 'Oilseed Springs', 'SO', 2000, 224, 421),
(21, 'CHK', 'Chokecherry', 'UNK', 0, NULL, NULL),
(22, 'IOI', 'Isle of Ital', 'UNK', 5000, NULL, NULL),
(23, 'ONT', 'Oniontown', 'TR', 12000000, 746, 531),
(24, 'SFR', 'San Fresco', 'UNK', 50000, 731, 275),
(25, 'THH', 'Thrasher\'s Heap', 'TR', 0, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `travel_type`
--

CREATE TABLE `travel_type` (
  `id` int(11) NOT NULL,
  `code` varchar(5) NOT NULL,
  `travel_type` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `travel_type`
--

INSERT INTO `travel_type` (`id`, `code`, `travel_type`) VALUES
(1, 'BUS', 'Bus'),
(2, 'QST', 'Quickskip Tunnel'),
(3, 'FLI', 'Flight');

-- --------------------------------------------------------

--
-- Table structure for table `user`
--

CREATE TABLE `user` (
  `id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `password` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--
-- Dumping data for table `user`
--

INSERT INTO `user` (`id`, `username`, `password`) VALUES
(1, 'admin', '7676aaafb027c825bd9abab78b234070e702752f625b752e55e55b48e607e358');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `operator`
--
ALTER TABLE `operator`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `code` (`code`);

--
-- Indexes for table `tickets`
--
ALTER TABLE `tickets`
  ADD PRIMARY KEY (`id`),
  ADD KEY `operator` (`operator`),
  ADD KEY `from_town` (`from_town`),
  ADD KEY `to_town` (`to_town`),
  ADD KEY `type` (`travel_type`);

--
-- Indexes for table `town`
--
ALTER TABLE `town`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `code` (`code`);

--
-- Indexes for table `travel_type`
--
ALTER TABLE `travel_type`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `code` (`code`);

--
-- Indexes for table `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `operator`
--
ALTER TABLE `operator`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `tickets`
--
ALTER TABLE `tickets`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `town`
--
ALTER TABLE `town`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `travel_type`
--
ALTER TABLE `travel_type`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `tickets`
--
ALTER TABLE `tickets`
  ADD CONSTRAINT `tickets_ibfk_1` FOREIGN KEY (`from_town`) REFERENCES `town` (`code`) ON DELETE CASCADE,
  ADD CONSTRAINT `tickets_ibfk_2` FOREIGN KEY (`to_town`) REFERENCES `town` (`code`) ON DELETE CASCADE,
  ADD CONSTRAINT `tickets_ibfk_3` FOREIGN KEY (`operator`) REFERENCES `operator` (`code`) ON DELETE CASCADE,
  ADD CONSTRAINT `tickets_ibfk_4` FOREIGN KEY (`travel_type`) REFERENCES `travel_type` (`code`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
