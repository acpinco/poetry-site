-- Old poem ids that now live at another id. The public poem page answers an old id
-- with a 301 to the poem it moved to, so links and search results keep working.
CREATE TABLE poem_redirect (
    old_poem_id uuid PRIMARY KEY,
    poem_id uuid NOT NULL REFERENCES poem(id) ON DELETE CASCADE,
    created_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT ck_poem_redirect_not_self CHECK (old_poem_id <> poem_id)
);
CREATE INDEX ix_poem_redirect_poem ON poem_redirect (poem_id);

-- Five 1999 poems were imported twice: identical title, text and poet under two ids.
-- Google indexed one copy of each and reported the other as a duplicate. Remove the
-- copy Google rejected and redirect it to the one Google kept. Each pair is only
-- touched when both rows exist and really match, so other databases are unaffected.
INSERT INTO poem_redirect (old_poem_id, poem_id)
WITH duplicate_poem (old_poem_id, poem_id) AS (VALUES
    ('01a0a649-3e6c-727e-a785-b5839145f535'::uuid, '01a0a649-3e68-73cd-97e6-f84f0849e417'::uuid), -- I Am
    ('01a0a649-3d83-7360-b2b8-3dc4ff58b65c'::uuid, '01a0a649-3d74-7063-a909-2c3c740bb7b5'::uuid), -- Never Me
    ('01a0a649-413e-740c-9cfa-2aae1c607edc'::uuid, '01a0a649-4141-7429-856a-a87f644d0834'::uuid), -- The Blue Moon
    ('01a0a649-44d1-769d-a493-f49801093392'::uuid, '01a0a649-44ce-72cb-8ead-2a848cd2994b'::uuid), -- Sleepless
    ('01a0a649-4542-73e5-a3fd-408652973aa9'::uuid, '01a0a649-4548-7e9a-8a00-4cbd072bd202'::uuid)  -- Prick Tease
)
SELECT d.old_poem_id, d.poem_id
FROM duplicate_poem d
JOIN poem_listing old ON old.poem_id = d.old_poem_id
JOIN poem_listing kept ON kept.poem_id = d.poem_id
WHERE old.title = kept.title
  AND old.poet_display_name = kept.poet_display_name
  AND btrim(regexp_replace(old.body, '\s+', ' ', 'g')) = btrim(regexp_replace(kept.body, '\s+', ' ', 'g'));

DELETE FROM poem WHERE id IN (SELECT old_poem_id FROM poem_redirect);
