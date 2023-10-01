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
      >Average Pitch, ap, and Pitch Range, pr</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >The Average pitch (</font
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;HELVETICA&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >ap</font
    ></b
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >) option (average pitch, in Hz) and the Pitch range (</font
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;HELVETICA&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >pr</font
    ></b
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >) option (pitch ranges in % of normal range) options modify the computed
    values of fundamental frequency, f0, according to the formula:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 2pt;
    margin-bottom: 2pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >f0' = ap + (((f0 - 120) * pr) / 100)</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >If the ap option is set to 120 Hz and the pr option to 100%, no change to
    the normal f0 contour is computed for a typical male voice. The effect of a
    change in the ap option is simply to raise or lower the entire pitch contour
    independently by a constant number of Hz, whereas the effect of the pr
    option is to expand or contract the swings in pitch about 120 Hz.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Normally, a smaller larynx simultaneously produces f0 values that are
    higher in average pitch and higher in pitch range by about the same factor
    (the whole f0 contour is multiplied by a constant factor). Observing the
    values assigned to the ap and pr options for each of the voices, you can see
    that the voices rank in average pitch from low (Harry) to high (Kit).
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Rankings for the pr option are similar, except that Frank has a flat,
    nonexpressive pitch range as compared with his average pitch.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >The best way to determine a good pitch range for a new voice is by trial
    and error. You can create a monotone or robotlike voice by setting the pitch
    range to 0. For example, to make Harry speak in a monotone at exactly 90 Hz,
    type the following command.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 2pt;
    margin-bottom: 2pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >[:nh][:dv ap 90 pr 0] I am a robot.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Reducing the pitch range reduces the dynamics of the voice, producing
    emotions such as sadness in the speaker. Increasing the pitch range while
    leaving the average pitch the same or setting it slightly higher suggests
    excitement.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Due to constraints involved in pitch-synchronous updating of other
    dynamically changing options, the fundamental frequency contour that is
    computed by the preceding formula is then checked for values that are
    outside the following limits.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 2pt;
    margin-bottom: 2pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >f0 maximum = 500 Hz</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 2pt;
    margin-bottom: 2pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >f0 minimum = 50 Hz</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Any value outside this range is limited to fall within the range.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >To keep you from exceeding reasonable limits on the options that control
    pitch, certain constraints apply to the values selected. If the Design Voice
    command specifies values outside these limits, the value is limited to the
    nearest listed value before execution.</font
  >
</p>
