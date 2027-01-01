Add-Type -AssemblyName System.Drawing
$root=Join-Path $PSScriptRoot '../drafts'
$img=[Drawing.Image]::FromFile("$root/CHR_XIX_IDLE_v02_board.png")
$canvas=[Drawing.Bitmap]::new(1600,552)
$g=[Drawing.Graphics]::FromImage($canvas)
$g.Clear([Drawing.ColorTranslator]::FromHtml('#29242b'))
$g.DrawImageUnscaled($img,0,0)
$g.TextRenderingHint=[Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$font=[Drawing.Font]::new('Microsoft YaHei',27,[Drawing.FontStyle]::Bold,[Drawing.GraphicsUnit]::Pixel)
$num=[Drawing.Font]::new('Microsoft YaHei',24,[Drawing.FontStyle]::Bold,[Drawing.GraphicsUnit]::Pixel)
$ink=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#F7EDDF'))
$gold=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#E8BA7E'))
$dim=[Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml('#bdaea1'))
$fmt=[Drawing.StringFormat]::new()
$fmt.Alignment=[Drawing.StringAlignment]::Center
$fmt.LineAlignment=[Drawing.StringAlignment]::Center
$labels='原版 · 扶剑柄','自然垂臂','拇指勾腰带','轻扶剑鞘','双手背后'
foreach($i in 0..4){
  $offset=320*$i+160
  if($i -eq 0){ $g.DrawString($labels[0],$font,$dim,$offset,515,$fmt) }
  else {
    $w=$g.MeasureString($labels[$i],$font).Width
    $g.DrawString("0$i",$num,$gold,($offset-$w/2-10),516,$fmt)
    $g.DrawString($labels[$i],$font,$ink,($offset+21),515,$fmt)
  }
}
$canvas.Save("$root/CHR_XIX_IDLE_v02_pixels.png",[Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$img.Dispose()
$canvas.Dispose()
foreach ($resource in @($font, $num, $ink, $gold, $dim, $fmt)) { $resource.Dispose() }
