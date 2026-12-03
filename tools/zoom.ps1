# Bir sayfa PNG'sinden bölge kırpar (görünüm 827x1170 koordinatı) — sadece inceleme için
param([string]$Page, [string]$Rect, [string]$Out)
Add-Type -AssemblyName System.Drawing
$b = [System.Drawing.Bitmap]::FromFile($Page); $sx = $b.Width / 827; $sy = $b.Height / 1170
$v = $Rect.Split(',') | % { [double]$_ }
$r = New-Object System.Drawing.Rectangle ([int]($v[0]*$sx)), ([int]($v[1]*$sy)), ([int](($v[2]-$v[0])*$sx)), ([int](($v[3]-$v[1])*$sy))
$o = $b.Clone($r, $b.PixelFormat); $o.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png); $o.Dispose(); $b.Dispose()
