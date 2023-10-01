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
      >Cascade Vocal Tract Gains, g1, g2, g3, and g4</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Changes in head size or other options can sometimes produce overloads in
    the synthesizer circuits. If this occurs, make sure that the f4 and f5
    options are set to reasonable values. If the squawk remains, you can adjust
    several gain controls in the cascade of formant resonators of the
    synthesizer to attenuate the signal at critical points. These gain controls
    are the Gain of cascade formant resonator (</font
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;HELVETICA&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >g1</font
    ></b
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt">
    through </font
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;HELVETICA&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >g4</font
    ></b
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >) options. These gains can then be amplified back to desired output levels
    later in the synthesis.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Use the following procedure to correct an overload (typically indicated by
    a squawk during part of a word):</font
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
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >1.</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Synthesize the word or phrase several times to make sure the squawk occurs
    consistently. Use the same test word each time a change to a gain is
    made.</font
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
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >2.</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Determine the default values for the g1 through g4 options for the speaker
    that overloads.</font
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
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >3.</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Reduce the g1 option by increments of three until the squawk goes away.
    When the squawk goes away, note the reduction that was needed. If more than
    a 10 dB decrement is required, some other option has probably been changed
    too much. If the squawk does not go away at all, then you may need to reduce
    the gv option instead of the g1 option.</font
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
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >4.</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Increase the g5 option to return the output to its original level. For
    example, if the g1 option was reduced by 6 dB, add 6 dB to the g5 option (or
    to the g4 option if the g5 option is already at a maximum). If incrementing
    the g5 option causes the squawk to return, then decrease the g5 option
    slowly until the squawk goes away.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >This procedure works in most cases, but using the g2 option rather than the
    g1 option can work better. If you can return the g1 option to its
    factory-preset value and reduce the g2 option instead to make the squawk go
    away, then the signal-to-quantization-noise level in the g1 option remains
    maximized. If you can eliminate the squawk by using the g3 or g4 option
    rather than the g2 option, more of the cascaded resonator system can be made
    immune to quantization noise accumulation.</font
  >
</p>
