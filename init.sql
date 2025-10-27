CREATE TABLE `attraction` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(191) NOT NULL,
  `detail` varchar(191) NOT NULL,
  `coverimage` varchar(191),
  `latitude` double NOT NULL,
  `longitude` double NOT NULL,
  PRIMARY KEY (`id`)
);

INSERT INTO `attraction` (`name`, `detail`, `coverimage`, `latitude`, `longitude`) VALUES
('ภูชี้ฟ้า', 'จุดชมทะเลหมอกยอดนิยมในจังหวัดเชียงราย มองเห็นวิวเทือกเขาและพระอาทิตย์ขึ้นได้สวยงามมาก', 'https://www.melivecode.com/attractions/th1.jpg', 19.850000, 100.450000),
('ดอยอินทนนท์', 'ยอดเขาที่สูงที่สุดในประเทศไทย อยู่ในอุทยานแห่งชาติดอยอินทนนท์ จังหวัดเชียงใหม่', 'https://www.melivecode.com/attractions/th2.jpg', 18.588333, 98.486111);
