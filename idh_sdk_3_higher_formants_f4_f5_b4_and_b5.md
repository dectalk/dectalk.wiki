<h1
  align="left"
  style="
    font-size: 12pt;
    margin-right: 6.5pt;
    margin-top: 4pt;
    margin-bottom: 6pt;
    text-align: left;
  "
>
  <b
    ><font
      size="2"
      style="font-family: &quot;Arial&quot;; font-size: 10pt; font-weight: bold"
      >Higher Formants, f4, f5, b4, and b5</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >A male voice typically has five prominent resonant peaks in the spectrum
    (over the range from 0 to 5 kHz), a female voice typically has only four
    (because of a smaller head size), and a child has three. If fourth and fifth
    formant resonances exist for a particular voice, they are fixed in frequency
    and bandwidth characteristics. These characteristics are specified in Hz by
    the options f4, f5, b4, and b5.
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >If a higher formant does not exist, the frequency and bandwidth of the
    speaker definition are set to special values that cause the resonance to
    disappear. To make a resonance disappear, the frequency is set to above 5500
    Hz and the bandwidth is set to 5500 Hz. (This disables the formant filter.)
    This is what has been done to the fourth and fifth formants for Kit.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >The permitted values for the f4 and f5 options have fairly complicated
    restrictions. Violating these restrictions can cause overloads and squawks.
    The following restrictions apply to cases where a higher formant
    exists:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >The f5 option must be at least 300 Hz higher than f4.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >If sx is 1 (male), f4 must be at least 3250 Hz.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >If sx is 0 (female), f4 must be at least 3700 Hz.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >If hs is not 100, the preceding values should be multiplied by (hs /
    100).</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >These higher formants produce peaks in the spectrum that become more
    prominent if the b4 and b5 options are smaller, and if the f4 and f5 options
    are closer together. The limits placed on the b4 and b5 options should
    ensure that no problems occur. However, smaller values for bandwidths may
    produce an overload in the synthesizer. You can correct these overloads by
    increasing the bandwidths or by changing the gain control, g1.</font
  >
</p>
