Add-Type -AssemblyName System.Drawing

$ErrorActionPreference = "Stop"

$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$outDir = Join-Path $root "images"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

$C = @{
  Teal = [System.Drawing.ColorTranslator]::FromHtml("#0d9488")
  Teal2 = [System.Drawing.ColorTranslator]::FromHtml("#5eead4")
  TealLight = [System.Drawing.ColorTranslator]::FromHtml("#e6f7f5")
  Amber = [System.Drawing.ColorTranslator]::FromHtml("#f59e0b")
  Amber2 = [System.Drawing.ColorTranslator]::FromHtml("#fde68a")
  AmberLight = [System.Drawing.ColorTranslator]::FromHtml("#fef3e0")
  Coral = [System.Drawing.ColorTranslator]::FromHtml("#ef6a53")
  Coral2 = [System.Drawing.ColorTranslator]::FromHtml("#fbc7ba")
  CoralLight = [System.Drawing.ColorTranslator]::FromHtml("#fdece6")
  Sky = [System.Drawing.ColorTranslator]::FromHtml("#3b7cf6")
  Sky2 = [System.Drawing.ColorTranslator]::FromHtml("#c6dcfe")
  SkyLight = [System.Drawing.ColorTranslator]::FromHtml("#eaf1ff")
  Navy = [System.Drawing.ColorTranslator]::FromHtml("#1a2233")
  Bg = [System.Drawing.ColorTranslator]::FromHtml("#f5f7fb")
  White = [System.Drawing.Color]::White
}

function New-Canvas($w, $h, $path) {
  $bmp = [System.Drawing.Bitmap]::new($w, $h)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $rect = [System.Drawing.Rectangle]::new(0, 0, $w, $h)
  $brush = [System.Drawing.Drawing2D.LinearGradientBrush]::new($rect, $C.TealLight, $C.White, 0)
  $g.FillRectangle($brush, $rect)
  $brush.Dispose()
  [pscustomobject]@{ Bmp = $bmp; G = $g; W = $w; H = $h; Path = $path }
}

function Save-Canvas($canvas) {
  $canvas.Bmp.Save($canvas.Path, [System.Drawing.Imaging.ImageFormat]::Png)
  $canvas.G.Dispose()
  $canvas.Bmp.Dispose()
}

function Brush($color) { [System.Drawing.SolidBrush]::new($color) }
function PenC($color, $width = 6) {
  $p = [System.Drawing.Pen]::new($color, $width)
  $p.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
  $p.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
  $p.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
  $p
}

function Add-RoundedRectPath($x, $y, $w, $h, $r) {
  $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
  $d = $r * 2
  $path.AddArc($x, $y, $d, $d, 180, 90)
  $path.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $path.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $path.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $path.CloseFigure()
  $path
}

function Fill-RoundedRect($g, $x, $y, $w, $h, $r, $color) {
  $path = Add-RoundedRectPath $x $y $w $h $r
  $b = Brush $color
  $g.FillPath($b, $path)
  $b.Dispose(); $path.Dispose()
}

function Stroke-RoundedRect($g, $x, $y, $w, $h, $r, $color, $sw = 6) {
  $path = Add-RoundedRectPath $x $y $w $h $r
  $p = PenC $color $sw
  $g.DrawPath($p, $path)
  $p.Dispose(); $path.Dispose()
}

function Ellipse($g, $x, $y, $w, $h, $color) {
  $b = Brush $color
  $g.FillEllipse($b, $x, $y, $w, $h)
  $b.Dispose()
}

function Line($g, $x1, $y1, $x2, $y2, $color, $sw = 7) {
  $p = PenC $color $sw
  $g.DrawLine($p, $x1, $y1, $x2, $y2)
  $p.Dispose()
}

function Arc($g, $x, $y, $w, $h, $start, $sweep, $color, $sw = 7) {
  $p = PenC $color $sw
  $g.DrawArc($p, $x, $y, $w, $h, $start, $sweep)
  $p.Dispose()
}

function Poly($g, $points, $color) {
  $pts = @($points | ForEach-Object { [System.Drawing.PointF]::new($_[0], $_[1]) })
  $b = Brush $color
  $g.FillPolygon($b, $pts)
  $b.Dispose()
}

function CheckMark($g, $x, $y, $s, $color) {
  $p = PenC $color ([Math]::Max(6, $s * 0.12))
  $g.DrawLines($p, @(
    [System.Drawing.PointF]::new($x, $y + $s * 0.45),
    [System.Drawing.PointF]::new($x + $s * 0.32, $y + $s * 0.75),
    [System.Drawing.PointF]::new($x + $s, $y)
  ))
  $p.Dispose()
}

function Arrow($g, $x1, $y1, $x2, $y2, $color, $sw = 7) {
  Line $g $x1 $y1 $x2 $y2 $color $sw
  $angle = [Math]::Atan2($y2 - $y1, $x2 - $x1)
  $len = 24
  $a1 = $angle + [Math]::PI * 0.82
  $a2 = $angle - [Math]::PI * 0.82
  Line $g $x2 $y2 ($x2 + [Math]::Cos($a1) * $len) ($y2 + [Math]::Sin($a1) * $len) $color $sw
  Line $g $x2 $y2 ($x2 + [Math]::Cos($a2) * $len) ($y2 + [Math]::Sin($a2) * $len) $color $sw
}

function Blob($g, $cx, $cy, $rx, $ry, $color) {
  $path = [System.Drawing.Drawing2D.GraphicsPath]::new()
  $pts = @(
    [System.Drawing.PointF]::new($cx - $rx, $cy),
    [System.Drawing.PointF]::new($cx - $rx * 0.75, $cy - $ry * 0.7),
    [System.Drawing.PointF]::new($cx, $cy - $ry),
    [System.Drawing.PointF]::new($cx + $rx * 0.8, $cy - $ry * 0.55),
    [System.Drawing.PointF]::new($cx + $rx, $cy),
    [System.Drawing.PointF]::new($cx + $rx * 0.65, $cy + $ry * 0.75),
    [System.Drawing.PointF]::new($cx, $cy + $ry),
    [System.Drawing.PointF]::new($cx - $rx * 0.7, $cy + $ry * 0.65)
  )
  $path.AddClosedCurve($pts, 0.45)
  $b = Brush $color
  $g.FillPath($b, $path)
  $b.Dispose(); $path.Dispose()
}

function Device($g, $x, $y, $w, $h, $kind, $accent) {
  if ($kind -eq "phone") {
    Fill-RoundedRect $g $x $y $w $h 22 $C.White
    Stroke-RoundedRect $g $x $y $w $h 22 $C.Teal 6
    Ellipse $g ($x + $w * 0.45) ($y + $h - 24) 12 12 $accent
  } elseif ($kind -eq "laptop") {
    Fill-RoundedRect $g $x $y $w ($h * 0.72) 18 $C.White
    Stroke-RoundedRect $g $x $y $w ($h * 0.72) 18 $C.Teal 6
    Fill-RoundedRect $g ($x - 26) ($y + $h * 0.72) ($w + 52) 24 12 $C.Teal2
  } elseif ($kind -eq "server") {
    Fill-RoundedRect $g $x $y $w $h 18 $C.White
    Stroke-RoundedRect $g $x $y $w $h 18 $C.Teal 6
    for ($i = 0; $i -lt 3; $i++) {
      Fill-RoundedRect $g ($x + 20) ($y + 24 + $i * (($h - 48) / 3)) ($w - 40) 24 8 $C.TealLight
      Ellipse $g ($x + $w - 46) ($y + 31 + $i * (($h - 48) / 3)) 10 10 $accent
    }
  } elseif ($kind -eq "tablet") {
    Fill-RoundedRect $g $x $y $w $h 24 $C.White
    Stroke-RoundedRect $g $x $y $w $h 24 $C.Teal 6
    Fill-RoundedRect $g ($x + 20) ($y + 24) ($w - 40) ($h - 52) 12 $C.SkyLight
  } elseif ($kind -eq "watch") {
    Fill-RoundedRect $g ($x + $w * 0.28) ($y - 40) ($w * 0.44) 48 14 $C.Teal2
    Fill-RoundedRect $g $x $y $w $h 24 $C.White
    Stroke-RoundedRect $g $x $y $w $h 24 $C.Teal 6
    Fill-RoundedRect $g ($x + $w * 0.28) ($y + $h - 8) ($w * 0.44) 48 14 $C.Teal2
  } else {
    Fill-RoundedRect $g $x $y $w $h 16 $C.White
    Stroke-RoundedRect $g $x $y $w $h 16 $C.Teal 6
  }
}

function Icon-Bulb($g, $x, $y, $s, $accent) {
  Ellipse $g $x $y $s $s $accent
  Fill-RoundedRect $g ($x + $s * 0.34) ($y + $s * 0.82) ($s * 0.32) ($s * 0.24) 8 $C.Teal
}

function Icon-Book($g, $x, $y, $w, $h, $accent) {
  Fill-RoundedRect $g $x $y ($w / 2) $h 14 $C.White
  Fill-RoundedRect $g ($x + $w / 2) $y ($w / 2) $h 14 $C.AmberLight
  Line $g ($x + $w / 2) ($y + 10) ($x + $w / 2) ($y + $h - 10) $C.Teal 4
  Stroke-RoundedRect $g $x $y $w $h 14 $accent 5
}

function Person($g, $cx, $cy, $scale, $accent) {
  Ellipse $g ($cx - 24 * $scale) ($cy - 112 * $scale) (48 * $scale) (48 * $scale) $C.Coral2
  Fill-RoundedRect $g ($cx - 42 * $scale) ($cy - 62 * $scale) (84 * $scale) (88 * $scale) (28 * $scale) $C.Teal
  Line $g ($cx - 30 * $scale) ($cy + 24 * $scale) ($cx - 92 * $scale) ($cy + 80 * $scale) $accent (12 * $scale)
  Line $g ($cx + 30 * $scale) ($cy + 24 * $scale) ($cx + 92 * $scale) ($cy + 80 * $scale) $accent (12 * $scale)
  Line $g ($cx - 26 * $scale) ($cy - 30 * $scale) ($cx - 86 * $scale) ($cy + 12 * $scale) $C.Teal (11 * $scale)
  Line $g ($cx + 26 * $scale) ($cy - 30 * $scale) ($cx + 86 * $scale) ($cy + 10 * $scale) $C.Teal (11 * $scale)
}

function BaseDecor($g, $w, $h, $accent) {
  Blob $g ($w * 0.18) ($h * 0.78) ($w * 0.13) ($h * 0.12) $C.AmberLight
  Blob $g ($w * 0.82) ($h * 0.24) ($w * 0.12) ($h * 0.11) $C.SkyLight
  Ellipse $g ($w * 0.10) ($h * 0.18) 26 26 $accent
  Ellipse $g ($w * 0.88) ($h * 0.72) 32 32 $C.Teal2
}

function New-Banner($name, $draw) {
  $path = Join-Path $outDir $name
  $cv = New-Canvas 1600 500 $path
  BaseDecor $cv.G $cv.W $cv.H $C.Coral2
  & $draw $cv.G
  Save-Canvas $cv
}

function Draw-Hero {
  $path = Join-Path $outDir "hero-illustration.png"
  $cv = New-Canvas 1600 440 $path
  $g = $cv.G
  BaseDecor $g 1600 440 $C.Amber2
  Person $g 800 288 1.15 $C.Amber
  Icon-Book $g 520 136 130 90 $C.Teal
  Icon-Bulb $g 980 118 78 $C.Amber
  Fill-RoundedRect $g 1050 265 88 88 24 $C.White
  CheckMark $g 1071 290 45 $C.Teal
  $nodes = @(@(618,310),@(680,250),@(734,318),@(704,376))
  foreach ($a in 0..2) { Line $g $nodes[$a][0] $nodes[$a][1] $nodes[$a+1][0] $nodes[$a+1][1] $C.Teal2 5 }
  foreach ($n in $nodes) { Ellipse $g ($n[0]-13) ($n[1]-13) 26 26 $C.Sky }
  Save-Canvas $cv
}

function Draw-Empty {
  $path = Join-Path $outDir "empty-state.png"
  $cv = New-Canvas 700 560 $path
  $g = $cv.G
  Blob $g 350 390 220 80 $C.AmberLight
  Person $g 292 345 0.86 $C.Amber
  Fill-RoundedRect $g 404 300 138 30 12 $C.Teal
  Fill-RoundedRect $g 422 260 138 30 12 $C.Coral
  Fill-RoundedRect $g 390 220 138 30 12 $C.Sky
  Fill-RoundedRect $g 508 166 82 82 24 $C.White
  CheckMark $g 529 192 38 $C.Teal
  Ellipse $g 132 112 16 16 $C.Amber
  Ellipse $g 562 92 18 18 $C.Coral2
  Ellipse $g 586 338 14 14 $C.Teal2
  Save-Canvas $cv
}

function Lecture01($g) {
  $pts = @(@(420,160,"laptop"),@(675,115,"phone"),@(930,155,"server"),@(555,330,"cloud"),@(815,342,"tablet"),@(1135,282,"server"))
  foreach ($a in 0..($pts.Count-2)) { Line $g $pts[$a][0] $pts[$a][1] $pts[$a+1][0] $pts[$a+1][1] $C.Teal2 6 }
  Device $g 340 120 170 112 "laptop" $C.Amber
  Device $g 650 88 70 130 "phone" $C.Coral
  Device $g 888 104 120 160 "server" $C.Amber
  Blob $g 555 330 92 54 $C.White; Stroke-RoundedRect $g 505 310 100 42 20 $C.Teal 5
  Device $g 758 288 140 104 "tablet" $C.Sky
  Device $g 1090 226 110 150 "server" $C.Coral
  foreach ($p in $pts) { Ellipse $g ($p[0]-12) ($p[1]-12) 24 24 $C.Sky }
}

function Lecture02($g) {
  $steps = @(@(420,332,190,78,$C.TealLight),@(585,272,190,78,$C.SkyLight),@(750,212,190,78,$C.AmberLight),@(915,152,190,78,$C.CoralLight))
  foreach ($s in $steps) { Fill-RoundedRect $g $s[0] $s[1] $s[2] $s[3] 18 $s[4] }
  for ($i=0; $i -lt 9; $i++) { Ellipse $g (465 + ($i%3)*34) (354 + [Math]::Floor($i/3)*18) 12 12 $C.Teal }
  for ($i=0; $i -lt 4; $i++) { Fill-RoundedRect $g (635 + $i*30) (320 - $i*12) 18 (30 + $i*12) 5 $C.Sky }
  Icon-Book $g 790 226 108 48 $C.Amber
  Icon-Bulb $g 970 156 58 $C.Coral
  Arrow $g 512 410 1090 145 $C.Teal 8
}

function Lecture03($g) {
  Fill-RoundedRect $g 360 132 210 252 18 $C.White
  Poly $g @(@(520,132),@(570,182),@(520,182)) $C.TealLight
  for ($i=0; $i -lt 4; $i++) { Fill-RoundedRect $g (395+$i*8) (205+$i*34) (120-$i*4) 12 6 $C.TealLight }
  Arrow $g 630 250 760 250 $C.Amber 8
  Arrow $g 805 250 935 250 $C.Coral 8
  Fill-RoundedRect $g 1010 118 250 270 30 $C.White
  Stroke-RoundedRect $g 1010 118 250 270 30 $C.Teal 8
  Fill-RoundedRect $g 1042 154 186 172 16 $C.SkyLight
  Ellipse $g 1128 344 18 18 $C.Amber
}

function Lecture04($g) {
  $base = 358
  Device $g 270 120 150 250 "server" $C.Amber
  Device $g 480 170 135 190 "desktop" $C.Coral
  Device $g 670 220 160 110 "laptop" $C.Amber
  Device $g 890 225 112 126 "tablet" $C.Sky
  Device $g 1060 222 66 126 "phone" $C.Coral
  Device $g 1190 258 62 62 "watch" $C.Amber
  Line $g 250 $base 1290 $base $C.Teal2 5
}

function Lecture05($g) {
  Fill-RoundedRect $g 540 122 260 270 24 $C.White
  Stroke-RoundedRect $g 540 122 260 270 24 $C.Teal 7
  Fill-RoundedRect $g 612 190 96 96 14 $C.TealLight
  Stroke-RoundedRect $g 612 190 96 96 14 $C.Teal 5
  Ellipse $g 720 304 58 58 $C.Coral2
  Fill-RoundedRect $g 830 152 150 52 12 $C.Amber2
  Fill-RoundedRect $g 875 250 142 74 16 $C.Sky2
  foreach ($p in @(@(830,178,707,226),@(875,286,708,250),@(722,333,668,286))) { Line $g $p[0] $p[1] $p[2] $p[3] $C.Teal2 4 }
  Device $g 370 205 112 120 "server" $C.Amber
}

function Lecture06($g) {
  Fill-RoundedRect $g 720 105 430 190 28 $C.SkyLight
  Fill-RoundedRect $g 620 160 430 190 28 $C.AmberLight
  Fill-RoundedRect $g 510 220 430 190 28 $C.TealLight
  for ($i=0; $i -lt 3; $i++) { Fill-RoundedRect $g (768+$i*82) 152 58 48 10 $C.White }
  Ellipse $g 778 250 70 70 $C.Amber
  Stroke-RoundedRect $g 880 246 86 86 14 $C.Teal 6
  Person $g 675 380 0.55 $C.Coral
}

function Lecture07($g) {
  Device $g 735 202 130 112 "server" $C.Amber
  Arc $g 690 152 220 170 205 130 $C.Teal 7
  Arc $g 655 110 290 240 207 126 $C.Teal2 6
  Device $g 390 195 155 102 "laptop" $C.Coral
  Device $g 1030 170 72 134 "phone" $C.Amber
  Device $g 935 330 142 86 "tablet" $C.Sky
  Line $g 545 245 735 250 $C.Teal2 6
  Line $g 865 250 1030 235 $C.Teal2 6
  Line $g 825 300 935 350 $C.Teal2 6
  Line $g 1135 255 1232 150 $C.Coral 8
  Arc $g 1204 116 84 78 215 110 $C.Coral 6
}

function Lecture08($g) {
  Ellipse $g 680 320 240 92 $C.TealLight
  Fill-RoundedRect $g 650 254 300 72 22 $C.SkyLight
  Device $g 700 176 200 94 "server" $C.Amber
  Blob $g 800 143 150 58 $C.White
  Fill-RoundedRect $g 710 76 180 78 18 $C.CoralLight
  Fill-RoundedRect $g 756 42 86 46 10 $C.CoralLight
  Line $g 800 78 800 366 $C.Teal 8
  Ellipse $g 782 348 36 36 $C.Amber
}

function Lecture09($g) {
  Poly $g @(@(800,86),@(1000,158),@(970,332),@(800,418),@(630,332),@(600,158)) $C.Teal
  Poly $g @(@(800,130),@(940,180),@(916,310),@(800,372),@(684,310),@(660,180)) $C.TealLight
  Fill-RoundedRect $g 740 238 120 94 18 $C.Amber
  Arc $g 758 174 84 104 190 160 $C.Navy 8
  foreach ($p in @(@(520,200),@(1090,202),@(556,344),@(1046,352))) {
    Fill-RoundedRect $g $p[0] $p[1] 78 58 12 $C.White
    Line $g ($p[0]+18) ($p[1]+22) ($p[0]+60) ($p[1]+22) $C.Teal2 4
  }
}

function Lecture10($g) {
  Line $g 800 134 800 372 $C.Teal 10
  Line $g 650 176 950 176 $C.Teal 9
  Fill-RoundedRect $g 735 370 130 34 16 $C.Teal
  Line $g 684 176 602 304 $C.Amber 5
  Line $g 684 176 766 304 $C.Amber 5
  Arc $g 596 280 176 92 0 180 $C.Amber 8
  Fill-RoundedRect $g 640 260 88 64 16 $C.White
  Arc $g 660 225 48 60 190 160 $C.Teal 6
  Line $g 916 176 834 304 $C.Coral 5
  Line $g 916 176 998 304 $C.Coral 5
  Arc $g 828 280 176 92 0 180 $C.Coral 8
  Fill-RoundedRect $g 880 248 78 88 10 $C.White
  Poly $g @(@(936,248),@(958,270),@(936,270)) $C.CoralLight
}

function Lecture11($g) {
  Fill-RoundedRect $g 610 238 360 36 16 $C.Amber2
  Device $g 705 116 168 112 "laptop" $C.Sky
  Person $g 575 340 0.62 $C.Coral
  Line $g 608 302 705 274 $C.Teal 9
  Fill-RoundedRect $g 968 206 54 84 12 $C.Teal
  Poly $g @(@(996,190),@(1034,140),@(1048,198)) $C.Teal2
  Ellipse $g 1110 112 62 62 $C.Amber2
  Poly $g @(@(450,360),@(520,312),@(546,396)) $C.TealLight
}

function Lecture12($g) {
  Fill-RoundedRect $g 415 220 160 154 18 $C.SkyLight
  Fill-RoundedRect $g 445 174 100 50 14 $C.SkyLight
  for ($i=0; $i -lt 4; $i++) { Fill-RoundedRect $g (655+$i*70) (338-$i*42) 42 (42+$i*42) 10 $C.Teal }
  Arrow $g 642 330 980 142 $C.Amber 10
  Arc $g 1008 226 138 104 25 130 $C.Coral 8
  Arc $g 1090 226 138 104 25 130 $C.Coral 8
  Fill-RoundedRect $g 1052 306 92 34 16 $C.Coral2
}

function Lecture13($g) {
  $cx=800; $cy=250; $r=155
  Arc $g ($cx-$r) ($cy-$r) ($r*2) ($r*2) 30 285 $C.Teal 9
  Arrow $g 916 352 880 382 $C.Teal 9
  Icon-Bulb $g 752 82 72 $C.Amber
  Fill-RoundedRect $g 950 210 100 78 14 $C.White; Stroke-RoundedRect $g 950 210 100 78 14 $C.Sky 5
  Ellipse $g 765 346 78 78 $C.Coral2
  CheckMark $g 540 230 70 $C.Teal
  Fill-RoundedRect $g 590 118 92 56 12 $C.AmberLight
}

function Lecture14($g) {
  Blob $g 800 204 220 96 $C.White
  Stroke-RoundedRect $g 670 176 260 74 28 $C.Teal 6
  Device $g 520 304 148 86 "laptop" $C.Amber
  Device $g 930 292 122 116 "server" $C.Coral
  Device $g 1080 160 74 126 "phone" $C.Sky
  Fill-RoundedRect $g 578 120 150 100 18 $C.SkyLight
  foreach ($p in @(@(650,304,750,250),@(980,292,870,250),@(1080,220,930,220),@(650,170,700,190))) { Line $g $p[0] $p[1] $p[2] $p[3] $C.Teal2 5 }
}

function Lecture15($g) {
  Line $g 260 348 1340 348 $C.Teal2 8
  Person $g 520 342 0.72 $C.Coral
  Ellipse $g 890 246 72 72 $C.Amber
  Fill-RoundedRect $g 1000 202 92 92 16 $C.SkyLight
  Stroke-RoundedRect $g 1000 202 92 92 16 $C.Sky 5
  for ($i=0; $i -lt 3; $i++) { Line $g (1022+$i*24) 202 (1022+$i*24) 180 $C.Sky 4 }
  Ellipse $g 1160 228 94 94 $C.TealLight
  Arc $g 1176 244 62 62 0 360 $C.Teal 5
  Poly $g @(@(770,292),@(820,178),@(870,292)) $C.Coral
  Ellipse $g 800 160 40 40 $C.Amber2
  Arrow $g 675 342 1195 190 $C.Amber 7
}

Draw-Hero
Draw-Empty
New-Banner "lecture-01.png" ${function:Lecture01}
New-Banner "lecture-02.png" ${function:Lecture02}
New-Banner "lecture-03.png" ${function:Lecture03}
New-Banner "lecture-04.png" ${function:Lecture04}
New-Banner "lecture-05.png" ${function:Lecture05}
New-Banner "lecture-06.png" ${function:Lecture06}
New-Banner "lecture-07.png" ${function:Lecture07}
New-Banner "lecture-08.png" ${function:Lecture08}
New-Banner "lecture-09.png" ${function:Lecture09}
New-Banner "lecture-10.png" ${function:Lecture10}
New-Banner "lecture-11.png" ${function:Lecture11}
New-Banner "lecture-12.png" ${function:Lecture12}
New-Banner "lecture-13.png" ${function:Lecture13}
New-Banner "lecture-14.png" ${function:Lecture14}
New-Banner "lecture-15.png" ${function:Lecture15}

Get-ChildItem -LiteralPath $outDir -Filter *.png | Sort-Object Name | Select-Object Name, Length
