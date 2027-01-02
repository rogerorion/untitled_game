# No switches reproduces the original review board. -Current uses the released pose.
param([switch]$Current,[switch]$Publish)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
if ($Publish -and !$Current) {throw 'Publish requires -Current'}
if ($Current) {
  node (Join-Path $PSScriptRoot 'compose.cjs')
  if ($LASTEXITCODE -ne 0) {throw 'Scene composition failed'}
  $base=Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '../../drafts/armor-v11')
} else {
  $base=Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '../../drafts/v11')
}
$iv=[System.Drawing.GraphicsUnit]::Pixel
$bmp=[System.Drawing.Bitmap]::new(1280,994)
$g=[System.Drawing.Graphics]::FromImage($bmp)
$g.Clear([System.Drawing.ColorTranslator]::FromHtml('#181823'))
$g.TextRenderingHint=[System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$head=[System.Drawing.Font]::new("Microsoft YaHei",25,[System.Drawing.FontStyle]::Bold,$iv)
$normal=[System.Drawing.Font]::new("Microsoft YaHei",19,[System.Drawing.FontStyle]::Regular,$iv)
$small=[System.Drawing.Font]::new("Microsoft YaHei",16,[System.Drawing.FontStyle]::Regular,$iv)
$gold=[System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#F5CB8A'))
$white=[System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#F2E5D4'))
$pale=[System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml('#B6AAB2'))
$line=[System.Drawing.Pen]::new([System.Drawing.ColorTranslator]::FromHtml('#48414B'))
$g.DrawString('雨后斜阳',$head,$white,24,16)
$g.DrawString('十九  /  人物受光对照',$normal,$gold,160,22)
$g.DrawString('v11    ·    3 ×',$small,$pale,1152,25)
$g.DrawLine($line,27,63,1256,63)
$titles=@('庭院斜阳','货堆旁的半影','树荫')
$files=@('open','wood','shade')
for ($i=0;$i -lt 3;$i++){
  $x=80+396*$i
  $w=$g.MeasureString($titles[$i],$normal).Width
  $g.DrawString($titles[$i],$normal,$white,($x+192-$w/2),74)
  foreach ($row in 0,1) {
     $name=$files[$i]
     if($row -eq 0){$name+='_raw'}
     $tile=[System.Drawing.Bitmap]::new((Join-Path $base ('work/board/'+$name+'.png')))
     $g.DrawImageUnscaled($tile,$x,(108+432*$row))
     $tile.Dispose()
  }
}
$g.DrawString('原',$normal,$pale,28,290)
$g.DrawString('色',$normal,$pale,28,317)
$g.DrawString('受',$normal,$gold,28,722)
$g.DrawString('光',$normal,$gold,28,749)
$g.Dispose()
$bmp.Save((Join-Path $base 'SC_SCENE_SAMPLE_v11_light.png'),[System.Drawing.Imaging.ImageFormat]::Png)
if ($Current) {
  $comparison=[System.Drawing.Bitmap]::new(1316,544)
  $g=[System.Drawing.Graphics]::FromImage($comparison)
  $g.Clear([System.Drawing.ColorTranslator]::FromHtml('#181823'))
  $g.TextRenderingHint=[System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $titles=@('静立 v14   ·   原站位 (631, 491)','开盔 v11   ·   同脚点 (631, 491)','开盔 v11   ·   下移 3 px (631, 494)')
  $tiles=@('before','same','adjusted')
  for ($i=0;$i -lt 3;$i++){
    $x=16+432*$i
    $w=$g.MeasureString($titles[$i],$normal).Width
    $brush=if($i -eq 2){$gold}else{$white}
    $g.DrawString($titles[$i],$normal,$brush,($x+210-$w/2),18)
    $tile=[System.Drawing.Bitmap]::new((Join-Path $base ('work/board/'+$tiles[$i]+'.png')))
    $g.DrawImageUnscaled($tile,$x,60)
    $tile.Dispose()
  }
  $g.Dispose()
  $comparison.Save((Join-Path $base 'SC_SCENE_SAMPLE_v11_armor.png'),[System.Drawing.Imaging.ImageFormat]::Png)
  $comparison.Dispose()
}
foreach($resource in @($head,$normal,$small,$gold,$white,$pale,$line,$bmp)){$resource.Dispose()}
$ErrorActionPreference="Stop"
Add-Type -AssemblyName System.Drawing

$iv=[System.Drawing.GraphicsUnit]::Pixel
$f1=[System.Drawing.Font]::new("Microsoft YaHei",21,[System.Drawing.FontStyle]::Regular,$iv)
$f2=[System.Drawing.Font]::new("Microsoft YaHei",17,[System.Drawing.FontStyle]::Regular,$iv)
$gold=[System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(236,198,134))
$white=[System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(250,236,208))
$panel=[System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(245,20,24,34))
$pen=[System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(170,139,88))
foreach($i in 'mouse','touch'){
 $b=[System.Drawing.Bitmap]::new((Join-Path $base 'SC_SCENE_SAMPLE_v11.png'))
 $g=[System.Drawing.Graphics]::FromImage($b)
 $g.TextRenderingHint=[System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
 $g.FillRectangle($panel,80,542,1120,148)
 $g.DrawRectangle($pen,84,546,1111,139)
 $g.DrawString('离线审看  /  长句与提示占位',$f2,$gold,113,561)
 $g.DrawString('从院子中央望向仓门，阶沿和门槛之间的路清晰可见。沿途的石砖从树荫里伸到阳光下，',$f1,$white,112,596)
 $g.DrawString('一直铺到右手边的木桶和粮袋旁。',$f1,$white,112,632)
 $g.FillRectangle($panel,1030,625,131,44)
 $g.DrawRectangle($pen,1030,625,131,44)
 $label=if($i -eq 'mouse'){'空格  继续'}else{'轻触  继续'}
 $g.DrawString($label,$f2,$gold,1054,634)
 $g.Dispose()
 $b.Save((Join-Path $base "checks/ui_$i.png"), [System.Drawing.Imaging.ImageFormat]::Png)
 $b.Dispose()
}
$f1.Dispose()
$f2.Dispose()
$gold.Dispose()
$white.Dispose()
$panel.Dispose()
$pen.Dispose()
if ($Publish) {
  $final=Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '../../final')
  foreach ($suffix in '','_raw','_light','_wood_4x','_wood_raw_4x','_steps_4x','_steps_raw_4x') {
    Copy-Item -LiteralPath (Join-Path $base "SC_SCENE_SAMPLE_v11$suffix.png") -Destination (Join-Path $final "SC_SCENE_SAMPLE$suffix.png")
  }
  Copy-Item -LiteralPath (Join-Path $base 'SC_SCENE_SAMPLE_v11_armor.png') -Destination (Join-Path $PSScriptRoot '../../history/v11/SC_SCENE_SAMPLE_v11_armor.png')
}
