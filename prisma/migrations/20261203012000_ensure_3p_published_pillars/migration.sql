-- Ensure all 6 core services are PUBLISHED and assigned to their exact 3P pillars and pillarOrder
UPDATE "Service"
SET "status" = 'PUBLISHED', "pillarCategory" = 'PROTECT', "pillarOrder" = 1
WHERE "slug" = 'risk-management-insurance';

UPDATE "Service"
SET "status" = 'PUBLISHED', "pillarCategory" = 'PERFORM', "pillarOrder" = 1
WHERE "slug" = 'investment-solutions';

UPDATE "Service"
SET "status" = 'PUBLISHED', "pillarCategory" = 'PERFORM', "pillarOrder" = 2
WHERE "slug" = 'strategic-financing';

UPDATE "Service"
SET "status" = 'PUBLISHED', "pillarCategory" = 'PERFORM', "pillarOrder" = 3
WHERE "slug" = 'tax-advisory';

UPDATE "Service"
SET "status" = 'PUBLISHED', "pillarCategory" = 'PRESERVE', "pillarOrder" = 1
WHERE "slug" = 'retirement-planning';

UPDATE "Service"
SET "status" = 'PUBLISHED', "pillarCategory" = 'PRESERVE', "pillarOrder" = 2
WHERE "slug" = 'ongoing-portfolio-reviews';
