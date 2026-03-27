$PG_BIN  = "C:\Program Files\PostgreSQL\18\bin"
$PG_DATA = "C:\Program Files\PostgreSQL\18\data"
$HBA     = "$PG_DATA\pg_hba.conf"
$HBA_BAK = "$PG_DATA\pg_hba.conf.bak"
$SCHEMA  = "C:\Users\HP\Documents\digital\schema.sql"
$NEW_PASS = "9390310322"

Write-Host "[1/7] Backing up pg_hba.conf..." -ForegroundColor Cyan
Copy-Item $HBA $HBA_BAK -Force

Write-Host "[2/7] Setting auth to TRUST..." -ForegroundColor Cyan
(Get-Content $HBA) -replace "scram-sha-256", "trust" | Set-Content $HBA

Write-Host "[3/7] Restarting PostgreSQL service..." -ForegroundColor Cyan
Restart-Service -Name "postgresql-x64-18" -Force
Start-Sleep -Seconds 3

Write-Host "[4/7] Resetting postgres password..." -ForegroundColor Cyan
& "$PG_BIN\psql.exe" -U postgres -c "ALTER USER postgres WITH PASSWORD '$NEW_PASS';"

Write-Host "[5/7] Creating database crop_yield_db..." -ForegroundColor Cyan
& "$PG_BIN\psql.exe" -U postgres -c "CREATE DATABASE crop_yield_db;" 2>&1

Write-Host "[6/7] Restoring secure auth (scram-sha-256)..." -ForegroundColor Cyan
Copy-Item $HBA_BAK $HBA -Force

Write-Host "[7/7] Restarting PostgreSQL service again..." -ForegroundColor Cyan
Restart-Service -Name "postgresql-x64-18" -Force
Start-Sleep -Seconds 3

Write-Host "[DONE] Applying schema..." -ForegroundColor Green
$env:PGPASSWORD = $NEW_PASS
& "$PG_BIN\psql.exe" -U postgres -d crop_yield_db -f $SCHEMA

Write-Host ""
Write-Host "All done! Database is ready." -ForegroundColor Green
Write-Host "  Host    : localhost:5432"
Write-Host "  Database: crop_yield_db"
Write-Host "  User    : postgres"
Write-Host "  Password: $NEW_PASS"
