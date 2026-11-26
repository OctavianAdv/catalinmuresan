-- Schema MySQL 5.7+ / 8.x (sau MariaDB 10.4+). Rulată automat de `npm run db:migrate`.

CREATE TABLE IF NOT EXISTS projects (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug           VARCHAR(120) NOT NULL,
  sort           INT NOT NULL DEFAULT 0,
  featured       TINYINT(1) NOT NULL DEFAULT 0,
  published      TINYINT(1) NOT NULL DEFAULT 1,
  period         VARCHAR(80)  NOT NULL DEFAULT '',
  link_url       VARCHAR(255) NOT NULL DEFAULT '',
  repo_url       VARCHAR(255) NOT NULL DEFAULT '',
  image_desktop  VARCHAR(255) NOT NULL DEFAULT '',
  image_mobile   VARCHAR(255) NOT NULL DEFAULT '',
  gallery        TEXT NULL,
  stack          TEXT NULL,
  title_ro       VARCHAR(160) NOT NULL,
  title_en       VARCHAR(160) NOT NULL DEFAULT '',
  category_ro    VARCHAR(160) NOT NULL DEFAULT '',
  category_en    VARCHAR(160) NOT NULL DEFAULT '',
  role_ro        VARCHAR(160) NOT NULL DEFAULT '',
  role_en        VARCHAR(160) NOT NULL DEFAULT '',
  summary_ro     TEXT NULL,
  summary_en     TEXT NULL,
  description_ro MEDIUMTEXT NULL,
  description_en MEDIUMTEXT NULL,
  highlights_ro  TEXT NULL,
  highlights_en  TEXT NULL,
  created_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_projects_slug (slug),
  KEY ix_projects_sort (published, sort)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS messages (
  id          INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name        VARCHAR(120) NOT NULL,
  email       VARCHAR(190) NOT NULL,
  topic       VARCHAR(80)  NOT NULL DEFAULT '',
  message     TEXT NOT NULL,
  lang        CHAR(2) NOT NULL DEFAULT 'ro',
  status      ENUM('nou','citit','raspuns','arhivat') NOT NULL DEFAULT 'nou',
  ip          VARCHAR(64) NOT NULL DEFAULT '',
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY ix_messages_status (status, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
