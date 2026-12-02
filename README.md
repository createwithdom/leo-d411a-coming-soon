# Leo District 411A: Coming Soon (Phase 1)

Project of the Leo Club of Nairobi Trailblazers Lumina for Leo District 411A.
Phase 1 only. Phase 2 needs explicit owner approval.

## Run locally
    cd src && python3 -m http.server 8411
    Open http://localhost:8411

## Structure
- src/     the website; text and links live in src/js/content.js
- server/  form handler (pending hosting decision)
- docs/    design, technical, QA and Phase 2 notes
- .github/workflows/deploy.yml  FTP deploy (manual, dry-run for now)

Never commit .env or credentials. Never deploy over production without a verified backup.
