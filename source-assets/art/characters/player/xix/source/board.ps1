# Windows PowerShell / PowerShell 7. Only the review sheet is typeset.
# Nearest-neighbour source rectangles preserve the exact exported pixels.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$draft = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../drafts'))
$original = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '../history/pre-v14/xix.png'))
$sheet = [Drawing.Bitmap]::new(1600,1056)
$gfx = [Drawing.Graphics]::FromImage($sheet)
$gfx.InterpolationMode = [Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
$gfx.PixelOffsetMode = [Drawing.Drawing2D.PixelOffsetMode]::Half
$gfx.TextRenderingHint = [Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$inks = @{}
function Get-ReviewBrush([string] $hex) {
    if (!$inks.ContainsKey($hex)) { $inks[$hex] = [Drawing.SolidBrush]::new([Drawing.ColorTranslator]::FromHtml("#$hex")) }
    return $inks[$hex]
}
function Add-ReviewBlock($color, $x, $y, $w, $h) {
    $gfx.FillRectangle((Get-ReviewBrush $color),[int]$x,[int]$y,[int]$w,[int]$h)
}
function Add-ReviewType($caption, $x, $y, $size, $hex, $weight='Regular', $align='Center', $family='Microsoft YaHei') {
    $font = [Drawing.Font]::new($family,[single]$size,[Drawing.FontStyle]$weight,[Drawing.GraphicsUnit]::Pixel)
    $fmt = [Drawing.StringFormat]::new()
    $fmt.Alignment = $align
    $fmt.LineAlignment = 'Center'
    $gfx.DrawString($caption,$font,(Get-ReviewBrush $hex),[Drawing.PointF]::new($x,$y),$fmt)
    $font.Dispose()
    $fmt.Dispose()
}
function Add-ReviewSprite($file, $x, $y, $factor, $u, $v, $w, $h) {
    $asset = [Drawing.Bitmap]::new($file)
    try {
        $dest = [Drawing.Rectangle]::new($x,$y,($w*$factor),($h*$factor))
        $gfx.DrawImage($asset,$dest,$u,$v,$w,$h,[Drawing.GraphicsUnit]::Pixel)
    } finally { $asset.Dispose() }
}
function Add-ReviewDiamond($x,$y,$color) {
    foreach ($i in -3..3) {
        $n=3-[Math]::Abs($i)
        Add-ReviewBlock $color ($x-2*$n-1) ($y+2*$i) (2+4*$n) 2
    }
}
$gold='E9BD79'
$ivory='F5E8CD'
try {
    Add-ReviewBlock '1D202A' 0 0 1600 1056
    Add-ReviewBlock '2B242D' 0 0 1600 101
    Add-ReviewBlock '745044' 34 99 1532 2
    Add-ReviewBlock 'CD985F' 34 99 296 2
    # Stepped sun and horizon mark from the vigil palette.
    foreach ($i in 0..7) {
        $a = [Math]::PI*$i/4
        foreach ($r in 18,21,24) {
            $x = [Math]::Round([Math]::Cos($a)*$r)
            $y = [Math]::Round([Math]::Sin($a)*$r)
            Add-ReviewBlock $gold (64+$x-2) (49+$y-2) 4 4
        }
    }
    foreach ($i in -6..6) {
        $n = [Math]::Round([Math]::Sqrt(40-$i*$i))
        Add-ReviewBlock $gold (64-2*$n) (48+$i*2) (4*$n) 2
    }
    Add-ReviewBlock '8C493B' 58 43 12 12
    Add-ReviewDiamond 64 48 'FFDF95'
    Add-ReviewType '十九' 114 49 43 $ivory Bold Near
    Add-ReviewBlock '826451' 232 35 2 32
    Add-ReviewType '守夜人  /  静立造型对照' 260 52 25 'E4C8A6' Regular Near
    Add-ReviewType '全身 ×5     /     面部 ×10' 1539 52 23 'DCC8AD' Regular Far
    Add-ReviewDiamond 1561 51 $gold
    $names = @('现用造型','沉默的守夜人','久经沙场的骑士','仍怀希望的骑士')
    $key = @('原','A','B','C')
    $shifts = @(-5,-6,-2,0)
    foreach ($i in 0..3) {
        $x = 32+386*$i
        $mid = $x+189
        $k = $key[$i].ToLowerInvariant()
        $tint = if ($i -eq 0) { '373945' } else { '523039' }
        $trim = if ($i -eq 0) { '9D9AA0' } else { 'C78C58' }
        Add-ReviewBlock $tint $x 126 378 66
        Add-ReviewBlock $trim $x 126 378 2
        Add-ReviewBlock '25232C' ($x+22) 140 43 39
        Add-ReviewType $key[$i] ($x+43) 159 25 $gold Bold
        Add-ReviewType $names[$i] ($x+209) 159 27 $ivory Bold
        Add-ReviewBlock '4B4A54' $x 192 378 463
        Add-ReviewBlock '44434D' $x 567 378 88
        Add-ReviewBlock '58545A' $x 567 378 2
        $foot = $mid+5*$shifts[$i]
        foreach ($j in -3..3) {
            $r = $(@(24,22,19,13)[[Math]::Abs($j)])
            Add-ReviewBlock '33323A' ($foot-5*$r) (612+$j*5) (10*$r) 5
        }
        $rearX = @(9,9,13,-9)[$i]
        $rearY = @(3,3,1,5)[$i]
        Add-ReviewBlock '33323A' ($foot+5*$rearX-39) (609-5*$rearY) 78 10
        Add-ReviewBlock '33323A' ($foot+5*$rearX-27) (619-5*$rearY) 54 9
        $leadX = @(-11,-11,-14,8)[$i]
        Add-ReviewBlock '292832' ($foot+5*$leadX-32) 612 65 5
        foreach ($j in 0..1) {
            Add-ReviewBlock 'B49D7A' ($x+12+340*$j) 615 14 2
            Add-ReviewBlock 'B49D7A' ($x+12+352*$j) 610 2 12
        }
        $file = if ($i -eq 0) {$original} else {Join-Path $draft "CHR_XIX_IDLE_v01_$k.png"}
        Add-ReviewSprite $file ($foot-200) 186 5 24 19 80 90
        Add-ReviewBlock '393841' $x 673 378 340
        Add-ReviewBlock '685548' $x 672 378 2
        if ($i -eq 0) {
            Add-ReviewSprite $original ($mid-180) 686 10 44 22 36 32
        } else {
            Add-ReviewSprite (Join-Path $draft "CHR_XIX_FACE_v01_$k.png") ($mid-180) 686 10 0 0 36 32
        }
    }
    Add-ReviewBlock '735545' 34 1033 1532 2
    Add-ReviewDiamond 800 1033 $gold
    $sheet.Save((Join-Path $draft 'CHR_XIX_IDLE_v01_compare.png'),[Drawing.Imaging.ImageFormat]::Png)
} finally {
    foreach ($item in $inks.Values) { $item.Dispose() }
    $gfx.Dispose()
    $sheet.Dispose()
}
