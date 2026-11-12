CREATE DATABASE teologia
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE teologia;

-- Tablas

-- Tipos
CREATE TABLE tea_types (
  id   INT          AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50)  NOT NULL UNIQUE
);

-- Tés
CREATE TABLE teas (
  id          INT           AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100)  NOT NULL,
  type_id     INT           NOT NULL,
  description TEXT          NOT NULL,
  image       VARCHAR(255),
  FOREIGN KEY (type_id) REFERENCES tea_types(id)
);

-- Beneficios para la salud
CREATE TABLE symptoms (
  id    INT         AUTO_INCREMENT PRIMARY KEY,
  key_name  VARCHAR(50)  NOT NULL UNIQUE,   
  label     VARCHAR(100) NOT NULL            
);

-- Notas de cata
CREATE TABLE flavors (
  id        INT         AUTO_INCREMENT PRIMARY KEY,
  key_name  VARCHAR(50)  NOT NULL UNIQUE,
  label     VARCHAR(100) NOT NULL
);

CREATE TABLE tea_symptoms (
  tea_id     INT NOT NULL,
  symptom_id INT NOT NULL,
  PRIMARY KEY (tea_id, symptom_id),
  FOREIGN KEY (tea_id)     REFERENCES teas(id)     ON DELETE CASCADE,
  FOREIGN KEY (symptom_id) REFERENCES symptoms(id) ON DELETE CASCADE
);

CREATE TABLE tea_flavors (
  tea_id    INT NOT NULL,
  flavor_id INT NOT NULL,
  PRIMARY KEY (tea_id, flavor_id),
  FOREIGN KEY (tea_id)   REFERENCES teas(id)    ON DELETE CASCADE,
  FOREIGN KEY (flavor_id) REFERENCES flavors(id) ON DELETE CASCADE
);

-- Preparación
CREATE TABLE preparations (
  id           INT          AUTO_INCREMENT PRIMARY KEY,
  tea_id       INT          NOT NULL,
  method_name  VARCHAR(100),               
  temperature  VARCHAR(50)  NOT NULL,
  brew_time    VARCHAR(50)  NOT NULL,
  amount       VARCHAR(50)  NOT NULL,
  FOREIGN KEY (tea_id) REFERENCES teas(id) ON DELETE CASCADE
);

-- Herramientas
CREATE TABLE tools (
  id          INT          AUTO_INCREMENT PRIMARY KEY,
  tea_id      INT          NOT NULL,
  description VARCHAR(255) NOT NULL,       
  FOREIGN KEY (tea_id) REFERENCES teas(id) ON DELETE CASCADE
);

-- Datos

-- Tipos de té
INSERT INTO tea_types (name) VALUES
  ('Té Verde'),
  ('Té Blanco'),
  ('Té Amarillo'),
  ('Té Oolong'),
  ('Té Negro'),
  ('Té Oscuro'),
  ('Té Pu-Erh');
 
 -- Sintomas
INSERT INTO symptoms (key_name, label) VALUES
  ('animo',        'Estado de Ánimo'),
  ('mental',       'Claridad Mental'),
  ('gripe',        'Resfriado y Gripe'),
  ('circulacion',  'Circulación'),
  ('antioxidante', 'Antioxidante'),
  ('digestivo',    'Digestivo'),
  ('articular',    'Salud Articular'),
  ('energia',      'Energía'),
  ('inmune',       'Sistema Inmune'),
  ('detox',        'Detox'),
  ('peso',         'Control de Peso');
 
 
-- Notas de cata
INSERT INTO flavors (key_name, label) VALUES
  ('hyf',      'Herbáceo y Floral'),
  ('dulce',    'Dulce'),
  ('umami',    'Umami'),
  ('fresco',   'Fresco'),
  ('terroso',  'Terroso'),
  ('afrutado', 'Afrutado'),
  ('robusto',  'Robusto'),
  ('madera',   'Amaderado'),
  ('secos',    'Frutos Secos'),
  ('lacteo',   'Lácteo');
 

-- Té verde
INSERT INTO teas (name, type_id, description, image) VALUES
  ('Té Sencha',     1, 'Es el té verde más producido en Japón, contiene gran cantidad de antioxidantes con notas herbales, frescas y marinas.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Long Jing',  1, 'También conocido como "pozo del dragón", es una variedad muy apreciada que se cosecha de las 3 primeras hojas de la planta.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Gyokuro',    1, 'Considerado una joya en el mundo del té, el Gyokuro goza de refinamiento y prestigio en Japón y en el mundo. Significa "joya cubierta de rocío".', '../src/assets/ORN_Verde_osc.png'),
  ('Té Gunpowder',  1, 'Su nombre se debe a que las hojas de té se enrollan en bolas similares a la pólvora. Es el ingrediente principal para elaborar el té de menta marroquí.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Bi lo Chung',1, 'Se traduce como "Caracol verde en primavera", las hojas de té se enrollan a mano, lo que le da su característica forma de espiral.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Genmaicha',  1, 'Es una mezcla de té verde Sencha o Bancha y arroz integral tostado, es digestivo, antioxidante y bajo en cafeína.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Matcha',     1, 'El término japonés Matcha significa "polvo de té", protagonista de la ceremonia japonesa del té, el Chanoyu o Sado.', '../src/assets/ORN_Verde_osc.png');
 
INSERT INTO preparations (tea_id, method_name, temperature, brew_time, amount) VALUES
  (1, NULL,                         '75 - 80 °C', '1 - 2,5 minutos', '5 - 6 gramos'),
  (2, 'Grandpa Style',              '70-80 °C',   '2 - 3 minutos',   '2 - 3 gramos'),
  (2, 'Estilo Tradicional Gong Fu Cha', '70 - 75 °C', '1 - 2,5 minutos', '3 gramos'),
  (3, 'Estilo Tradicional Gong Fu Cha', '70-80 °C',   '2 - 3 minutos',   '2 - 3 gramos'),
  (4, 'Estilo Tradicional Gong Fu Cha', '80 °C',      '1 - 2,5 minutos', '6 gramos'),
  (4, 'Té Menta Marroquí',          '80 °C',      '2 - 3 minutos',   '5 - 6 gramos'),
  (5, 'Grandpa Style',              '70-80 °C',   '1,5 - 2 minutos', '3 gramos'),
  (6, 'Estilo Tradicional Gong Fu Cha', '80 °C',  '2 - 3 minutos',   '2 - 3 gramos'),
  (7, NULL,                         '80 - 90 °C', '1 minuto',        '1 gramo');
 
INSERT INTO tools (tea_id, description) VALUES
  (7, 'Chawan: Cuenco para la preparación'),
  (7, 'Chakasu: Cuchara para agregar el matcha'),
  (7, 'Chasen: Batidor de bambú para mezclar'),
  (7, 'Chakin: Paño de algodón para secar el chawan');
 
INSERT INTO tea_symptoms (tea_id, symptom_id)
SELECT t.id, s.id FROM teas t, symptoms s WHERE
  (t.name = 'Té Sencha'      AND s.key_name IN ('animo','mental','gripe','circulacion','antioxidante','digestivo','articular','energia','inmune')) OR
  (t.name = 'Té Long Jing'   AND s.key_name IN ('animo','mental','circulacion','antioxidante','peso','articular','inmune')) OR
  (t.name = 'Té Gyokuro'     AND s.key_name IN ('animo','mental','circulacion','detox','antioxidante','articular','inmune')) OR
  (t.name = 'Té Gunpowder'   AND s.key_name IN ('animo','mental','antioxidante','peso','inmune')) OR
  (t.name = 'Té Bi lo Chung' AND s.key_name IN ('animo','mental','circulacion','detox','antioxidante','digestivo','inmune')) OR
  (t.name = 'Té Genmaicha'   AND s.key_name IN ('animo','antioxidante','digestivo','energia','articular','inmune')) OR
  (t.name = 'Té Matcha'      AND s.key_name IN ('animo','mental','circulacion','detox','antioxidante','peso','articular','inmune'));
 
INSERT INTO tea_flavors (tea_id, flavor_id)
SELECT t.id, f.id FROM teas t, flavors f WHERE
  (t.name = 'Té Sencha'      AND f.key_name IN ('hyf','dulce','umami','fresco')) OR
  (t.name = 'Té Long Jing'   AND f.key_name IN ('fresco','terroso')) OR
  (t.name = 'Té Gyokuro'     AND f.key_name IN ('hyf','dulce','umami')) OR
  (t.name = 'Té Gunpowder'   AND f.key_name IN ('hyf','fresco','terroso','robusto','madera')) OR
  (t.name = 'Té Bi lo Chung' AND f.key_name IN ('hyf','dulce','afrutado','fresco')) OR
  (t.name = 'Té Genmaicha'   AND f.key_name IN ('secos','umami','fresco')) OR
  (t.name = 'Té Matcha'      AND f.key_name IN ('hyf','umami','fresco'));
 
 
-- Té blanco 
INSERT INTO teas (name, type_id, description, image) VALUES
  ('Té Bai Hao Yin Zhen', 2, 'Su cosecha solo se compone de brotes jóvenes de la planta, cubiertos de una fina capa de pelusa blanca que brillan como plata bajo la luz.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Bai Mu Dan',        2, 'Se traduce como Peonía Blanca. Se compone del brote y las 2 primeras hojas de la planta, que recuerda a una flor de peonía, de allí su romántico nombre.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Shou Mei',          2, 'La "Ceja de longevidad", se cosecha en verano tomando el brote y hasta las primeras 5 hojas de la planta.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Gong Mei',          2, 'Significa "Ceja Tributo", y proviene de la tradición china de ofrecer los tés de mejor calidad como tributo a la corte imperial.', '../src/assets/ORN_Verde_osc.png');
 
INSERT INTO preparations (tea_id, method_name, temperature, brew_time, amount) VALUES
  (8,  'Estilo Tradicional Gong Fu Cha', '95 - 100 °C', '20 - 30 segundos', '5 - 6 gramos'),
  (9,  'Estilo Tradicional Gong Fu Cha', '95 - 100 °C', '20 - 30 segundos', '5 - 6 gramos'),
  (10, 'Estilo Tradicional Gong Fu Cha', '95 - 100 °C', '20 - 30 segundos', '5 - 6 gramos'),
  (11, 'Estilo Tradicional Gong Fu Cha', '95 - 100 °C', '20 - 30 segundos', '5 - 6 gramos');
 
INSERT INTO tea_symptoms (tea_id, symptom_id)
SELECT t.id, s.id FROM teas t, symptoms s WHERE
  (t.name = 'Té Bai Hao Yin Zhen' AND s.key_name IN ('inmune','digestivo','detox','antioxidante')) OR
  (t.name = 'Té Bai Mu Dan'       AND s.key_name IN ('inmune','digestivo','detox','circulacion','antioxidante')) OR
  (t.name = 'Té Shou Mei'         AND s.key_name IN ('antioxidante')) OR
  (t.name = 'Té Gong Mei'         AND s.key_name IN ('antioxidante','circulacion','digestivo','inmune'));
 
INSERT INTO tea_flavors (tea_id, flavor_id)
SELECT t.id, f.id FROM teas t, flavors f WHERE
  (t.name = 'Té Bai Hao Yin Zhen' AND f.key_name IN ('hyf','dulce','fresco')) OR
  (t.name = 'Té Bai Mu Dan'       AND f.key_name IN ('hyf','dulce','secos')) OR
  (t.name = 'Té Shou Mei'         AND f.key_name IN ('hyf','dulce','afrutado','terroso','robusto')) OR
  (t.name = 'Té Gong Mei'         AND f.key_name IN ('hyf','dulce','secos','madera'));
 
 
-- Té amarillo 
INSERT INTO teas (name, type_id, description, image) VALUES
  ('Té Jun Shan Yin Zhen',  3, 'Elaborado exclusivamente con brotes tiernos. Se traduce como "Agujas Plateadas de la Montaña Jun".', '../src/assets/ORN_Verde_osc.png'),
  ('Té Huo Shan Huang Ya',  3, 'Se traduce como "Brote Amarillo del monte Huo", su cosecha se compone del brote y una o máximo dos hojas de la planta.', '../src/assets/ORN_Verde_osc.png');
 
INSERT INTO preparations (tea_id, method_name, temperature, brew_time, amount) VALUES
  (12, 'Estilo Tradicional Gong Fu Cha', '70 - 75 °C', '20 - 30 segundos', '5 - 6 gramos'),
  (13, 'Estilo Tradicional Gong Fu Cha', '70 - 75 °C', '20 - 30 segundos', '5 - 6 gramos');
 
INSERT INTO tea_symptoms (tea_id, symptom_id)
SELECT t.id, s.id FROM teas t, symptoms s WHERE
  (t.name = 'Té Jun Shan Yin Zhen' AND s.key_name IN ('animo','circulacion','antioxidante','digestivo','articular','inmune')) OR
  (t.name = 'Té Huo Shan Huang Ya' AND s.key_name IN ('circulacion','antioxidante','peso','digestivo','inmune'));
 
INSERT INTO tea_flavors (tea_id, flavor_id)
SELECT t.id, f.id FROM teas t, flavors f WHERE
  (t.name = 'Té Jun Shan Yin Zhen' AND f.key_name IN ('hyf','dulce','secos')) OR
  (t.name = 'Té Huo Shan Huang Ya' AND f.key_name IN ('hyf','dulce','secos','umami','fresco'));


-- Té oolong 
INSERT INTO teas (name, type_id, description, image) VALUES
  ('Té Tie Guan Yin',         4, 'Conocido como "Diosa de Hierro de la Misericordia", té de baja oxidación, por lo que soporta alta temperatura de infusión.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Bai Hao Oolong',       4, 'Té taiwanés producido en climas cálidos y húmedos, ideal para este té y las cigarras verdes, las cuales potencian esta rica variedad.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Baozhong Oolong',      4, 'Significa literalmente "té envuelto", ya que antiguamente, para acelerar su proceso de secado, las hojas se envolvían en papel.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Shan Lin Xi',          4, 'Significa "Río del Bosque de Cedros", producido en altitudes que oscilan sobre 1200 msnm, conocidos como tés de alta montaña.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Da Hong Pao Oolong',   4, 'El "Gran túnica roja" pertenece a los llamados Yan Cha, o tés de roca, por lo que presenta notas minerales bien marcadas.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Feng Huang Dan Cong',  4, 'Té de la montaña del fénix, es una de las pocas variedades que crece de un solo árbol y no de cultivos masivos.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Jin Xuan Oolong',      4, 'La "Flor Dorada", goza de delicado aroma floral y dulzura natural. Con un sabor lácteo de perfil natural que no requiere aditivos.', '../src/assets/ORN_Verde_osc.png');
 
INSERT INTO preparations (tea_id, method_name, temperature, brew_time, amount) VALUES
  (14, 'Estilo Tradicional Gong Fu Cha', '90 °C',      '25 - 30 segundos', '3 gramos'),
  (15, 'Estilo Tradicional Gong Fu Cha', '90 °C',      '25 - 30 segundos', '3 gramos'),
  (16, 'Estilo Tradicional Gong Fu Cha', '80 - 85 °C', '2 minutos',        '3 - 4 gramos'),
  (17, 'Estilo Tradicional Gong Fu Cha', '80 - 85 °C', '20 - 30 segundos', '6 - 8 gramos'),
  (18, 'Estilo Tradicional Gong Fu Cha', '90 °C',      '20 - 30 segundos', '6 - 8 gramos'),
  (19, 'Estilo Tradicional Gong Fu Cha', '90 °C',      '15 - 20 segundos', '6 - 8 gramos'),
  (20, 'Estilo Tradicional Gong Fu Cha', '90 °C',      '15 - 20 segundos', '6 - 8 gramos');
 
INSERT INTO tea_symptoms (tea_id, symptom_id)
SELECT t.id, s.id FROM teas t, symptoms s WHERE
  (t.name = 'Té Tie Guan Yin'        AND s.key_name IN ('animo','mental','gripe','antioxidante','energia','articular','inmune')) OR
  (t.name = 'Té Bai Hao Oolong'      AND s.key_name IN ('gripe','antioxidante','digestivo','energia','inmune')) OR
  (t.name = 'Té Baozhong Oolong'     AND s.key_name IN ('digestivo','mental','gripe','antioxidante')) OR
  (t.name = 'Té Shan Lin Xi'         AND s.key_name IN ('antioxidante','mental','gripe','energia','articular','inmune')) OR
  (t.name = 'Té Da Hong Pao Oolong'  AND s.key_name IN ('animo','antioxidante','peso','digestivo','energia','articular')) OR
  (t.name = 'Té Feng Huang Dan Cong' AND s.key_name IN ('antioxidante','digestivo','energia','articular')) OR
  (t.name = 'Té Jin Xuan Oolong'     AND s.key_name IN ('antioxidante','energia','articular','inmune'));
 
INSERT INTO tea_flavors (tea_id, flavor_id)
SELECT t.id, f.id FROM teas t, flavors f WHERE
  (t.name = 'Té Tie Guan Yin'        AND f.key_name IN ('hyf','secos','fresco')) OR
  (t.name = 'Té Bai Hao Oolong'      AND f.key_name IN ('dulce','afrutado','umami')) OR
  (t.name = 'Té Baozhong Oolong'     AND f.key_name IN ('hyf','dulce','afrutado','fresco')) OR
  (t.name = 'Té Shan Lin Xi'         AND f.key_name IN ('dulce','afrutado','umami','fresco','lacteo','madera')) OR
  (t.name = 'Té Da Hong Pao Oolong'  AND f.key_name IN ('dulce','terroso')) OR
  (t.name = 'Té Feng Huang Dan Cong' AND f.key_name IN ('dulce','afrutado')) OR
  (t.name = 'Té Jin Xuan Oolong'     AND f.key_name IN ('hyf','dulce','lacteo'));
 
 
-- Té negro
INSERT INTO teas (name, type_id, description, image) VALUES
  ('Té Earl Grey',          5, 'Se compone de hojas de té negro mezcladas con aceite de bergamota, un cítrico producido con limón y naranja amarga.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Assam',              5, 'Es un té de cuerpo robusto y maltoso, con toques dulces y especiados. Es la base del English Breakfast y el Masala Chai.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Darjeeling',         5, 'Se le conoce mundialmente como el "Champán de los tés", y en 2004 recibió la denominación de origen protegida (PDO).', '../src/assets/ORN_Verde_osc.png'),
  ('Té Ceilán',             5, 'Desarrollado por los británicos en el siglo XIX, es un té robusto, propio de los Hong Cha o té rojo.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Keemun',             5, 'Conocido en chino como Qimen Hong Cha, también cuenta con la denominación de origen protegida (PDO), realzando su autenticidad y calidad.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Lapsang Souchong',   5, 'Es una variedad de té única, su mayor distinción radica en ser un té ahumado. Se dice que es el primer té negro del mundo.', '../src/assets/ORN_Verde_osc.png'),
  ('Té English Breakfast',  5, 'English Breakfast es más bien una mezcla o blend. Con sabor robusto, es una bebida icónica en el Reino Unido.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Masala Chai',        5, 'El Masala Chai combina té negro con especias como canela, cardamomo, jengibre y clavo, lo que le otorga potentes propiedades antioxidantes.', '../src/assets/ORN_Verde_osc.png');
 
INSERT INTO preparations (tea_id, method_name, temperature, brew_time, amount) VALUES
  (21, NULL, '95 - 100 °C', '3 - 5 minutos', '3 - 4 gramos'),
  (22, NULL, '95 - 100 °C', '3 - 5 minutos', '3 - 4 gramos'),
  (23, NULL, '95 - 100 °C', '3 - 5 minutos', '3 - 4 gramos'),
  (24, NULL, '95 - 100 °C', '3 - 5 minutos', '3 - 4 gramos'),
  (25, 'Estilo Tradicional Gong Fu Cha', '85 - 90 °C', '50 segundos',   '3 gramos'),
  (26, 'Estilo Tradicional Gong Fu Cha', '85 - 90 °C', '2 - 3 minutos', '3 gramos'),
  (27, NULL,                             '90 °C',       '3 - 5 minutos', '3 gramos'),
  (28, 'Para 2 personas',                '90 °C',       '3 - 5 minutos', '6 gramos');
 
INSERT INTO tea_symptoms (tea_id, symptom_id)
SELECT t.id, s.id FROM teas t, symptoms s WHERE
  (t.name = 'Té Earl Grey'         AND s.key_name IN ('antioxidante','gripe','peso','digestivo','inmune')) OR
  (t.name = 'Té Assam'             AND s.key_name IN ('antioxidante','mental','circulacion','peso','energia')) OR
  (t.name = 'Té Darjeeling'        AND s.key_name IN ('antioxidante','articular','inmune')) OR
  (t.name = 'Té Ceilán'            AND s.key_name IN ('animo','antioxidante','peso','articular','inmune')) OR
  (t.name = 'Té Keemun'            AND s.key_name IN ('antioxidante','mental','circulacion','energia','articular','inmune')) OR
  (t.name = 'Té Lapsang Souchong'  AND s.key_name IN ('antioxidante','digestivo','energia')) OR
  (t.name = 'Té English Breakfast' AND s.key_name IN ('antioxidante','mental','circulacion','peso','energia','articular','inmune')) OR
  (t.name = 'Té Masala Chai'       AND s.key_name IN ('animo','mental','antioxidante','digestivo','energia','articular'));
 
INSERT INTO tea_flavors (tea_id, flavor_id)
SELECT t.id, f.id FROM teas t, flavors f WHERE
  (t.name = 'Té Earl Grey'         AND f.key_name IN ('hyf','fresco','robusto')) OR
  (t.name = 'Té Assam'             AND f.key_name IN ('hyf','dulce','terroso','robusto')) OR
  (t.name = 'Té Darjeeling'        AND f.key_name IN ('hyf','dulce','fresco')) OR
  (t.name = 'Té Ceilán'            AND f.key_name IN ('secos','fresco','madera')) OR
  (t.name = 'Té Keemun'            AND f.key_name IN ('dulce','afrutado')) OR
  (t.name = 'Té Lapsang Souchong'  AND f.key_name IN ('terroso','robusto','madera')) OR
  (t.name = 'Té English Breakfast' AND f.key_name IN ('secos','lacteo','robusto')) OR
  (t.name = 'Té Masala Chai'       AND f.key_name IN ('dulce','lacteo','robusto'));
 
 
-- Té oscuro
INSERT INTO teas (name, type_id, description, image) VALUES
  ('Té Fu Zhuan Cha', 6, 'Es un té post-fermentado prensado en forma de ladrillo, con grandes propiedades probióticas.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Liu Bao',      6, 'Té oscuro famoso por su perfil suave y añejo, así como por sus propiedades medicinales y digestivas.', '../src/assets/ORN_Verde_osc.png');
 
INSERT INTO preparations (tea_id, method_name, temperature, brew_time, amount) VALUES
  (29, 'Estilo Tradicional Gong Fu Cha', '95 - 100 °C', '10 - 20 segundos', '5 - 7 gramos'),
  (30, 'Estilo Tradicional Gong Fu Cha', '95 - 100 °C', '10 - 20 segundos', '5 - 7 gramos');
 
INSERT INTO tea_symptoms (tea_id, symptom_id)
SELECT t.id, s.id FROM teas t, symptoms s WHERE
  (t.name = 'Té Fu Zhuan Cha' AND s.key_name IN ('antioxidante','detox','peso','digestivo')) OR
  (t.name = 'Té Liu Bao'      AND s.key_name IN ('circulacion','gripe','antioxidante','peso','digestivo','energia','inmune'));
 
INSERT INTO tea_flavors (tea_id, flavor_id)
SELECT t.id, f.id FROM teas t, flavors f WHERE
  (t.name = 'Té Fu Zhuan Cha' AND f.key_name IN ('terroso','robusto','madera')) OR
  (t.name = 'Té Liu Bao'      AND f.key_name IN ('secos','terroso'));
 
 
--Té pu-erh
INSERT INTO teas (name, type_id, description, image) VALUES
  ('Té Sheng Pu-Erh', 7, 'Conocido como Pu-Erh crudo. Es un té post-fermentado, lo que indica que no se le aplica fermentación en fábrica.', '../src/assets/ORN_Verde_osc.png'),
  ('Té Shu Pu-Erh',   7, 'Es un té fermentado en fábrica. Se le aplica la técnica de wo dui, apilar y humedecer las hojas para imitar el envejecimiento natural del Sheng Pu-Erh.', '../src/assets/ORN_Verde_osc.png');
 
INSERT INTO preparations (tea_id, method_name, temperature, brew_time, amount) VALUES
  (31, 'Grandpa Style',                  '90 - 100 °C', '1 minuto',          '5 gramos'),
  (31, 'Estilo Tradicional Gong Fu Cha', '95 - 100 °C', '25 - 30 segundos',  '5 - 6 gramos'),
  (32, 'Grandpa Style',                  '90 - 100 °C', '1 minuto',          '5 gramos'),
  (32, 'Estilo Tradicional Gong Fu Cha', '95 - 100 °C', '25 - 30 segundos',  '5 - 6 gramos');
 
INSERT INTO tea_symptoms (tea_id, symptom_id)
SELECT t.id, s.id FROM teas t, symptoms s WHERE
  (t.name = 'Té Sheng Pu-Erh' AND s.key_name IN ('detox','circulacion','antioxidante','digestivo')) OR
  (t.name = 'Té Shu Pu-Erh'   AND s.key_name IN ('detox','circulacion','antioxidante','digestivo','inmune'));
 
INSERT INTO tea_flavors (tea_id, flavor_id)
SELECT t.id, f.id FROM teas t, flavors f WHERE
  (t.name = 'Té Sheng Pu-Erh' AND f.key_name IN ('terroso','madera')) OR
  (t.name = 'Té Shu Pu-Erh'   AND f.key_name IN ('dulce','madera'));
