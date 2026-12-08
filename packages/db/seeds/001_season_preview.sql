BEGIN;
INSERT INTO seasons(id,title,status) VALUES ('season-01','Mozambique','draft');
INSERT INTO episodes(id,season_id,position,title,description) VALUES
('ep01','season-01',1,'The Awakening','Compreender a própria realidade financeira.'),
('ep02','season-01',2,'The Rules','Descobrir como o dinheiro circula.'),
('ep03','season-01',3,'Hidden Opportunities','Identificar oportunidades económicas.'),
('ep04','season-01',4,'Starting From Zero','Explorar negócios com poucos recursos.'),
('ep05','season-01',5,'The Art of Selling','Vendas, negociação e relações.'),
('ep06','season-01',6,'The Digital Advantage','Tecnologia e inteligência artificial.'),
('ep07','season-01',7,'The Business World','Descobrir modelos de negócio.'),
('ep08','season-01',8,'The Money Mindset','Disciplina e pensamento económico.'),
('ep09','season-01',9,'Your Next Move','Escolher uma direcção e agir.');
COMMIT;
