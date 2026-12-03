param([int]$Port = 8765, [string]$Root = (Split-Path $PSScriptRoot -Parent))
$l = New-Object System.Net.HttpListener; $l.Prefixes.Add("http://localhost:$Port/"); $l.Start()
$mime = @{ '.html' = 'text/html; charset=utf-8'; '.js' = 'application/javascript; charset=utf-8'; '.png' = 'image/png'; '.json' = 'application/json'; '.svg' = 'image/svg+xml'; '.webmanifest' = 'application/manifest+json' }
while ($l.IsListening) {
  $c = $l.GetContext(); $p = $c.Request.Url.LocalPath.TrimStart('/'); if (!$p) { $p = 'index.html' }
  $f = Join-Path $Root $p
  if (Test-Path $f -PathType Leaf) { $b = [IO.File]::ReadAllBytes($f); $c.Response.ContentType = $mime[[IO.Path]::GetExtension($f)]; $c.Response.Headers.Add('Cache-Control', 'no-store'); $c.Response.OutputStream.Write($b, 0, $b.Length) } else { $c.Response.StatusCode = 404 }
  $c.Response.Close()
}
