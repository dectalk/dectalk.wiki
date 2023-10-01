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
      >Loudness, g5</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >The Loudness of voice (</font
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;HELVETICA&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >g5</font
    ></b
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >) option is set to about the same perceived loudness for each of the
    predefined voices. The values chosen are optimal for telephone conversation
    and are near the maximum value beyond which some phonemes would probably
    cause an overload squawk. A near-maximum value was selected to maximize the
    signal-to-noise level of DECtalk Software.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >If you want to decrease the loudness of a voice or temporarily increase a
    phrase that is known not to overload, determine the g5 option value in dB
    for the voice in question. Then adjust the voice by using the following
    commands:</font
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
    >[:np][:dv g5 76] I am speaking at about half my normal level.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Because the g5 option value for Paul is 86, this command reduces loudness
    by 10 dB. Perceived loudness approximately doubles (or halves) for each 10
    dB increment (or decrement) in the g5 option.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Software control over loudness is useful in a loudspeaker application where
    the background noise level in the room might change. For example, a vocally
    handicapped, wheelchair-bound person does not want to appear to be shouting
    in a quiet interpersonal conversation, but he or she may want to be able to
    converse in a noisy room as well.</font
  >
</p>
<p
  align="left"
  style="
    margin-right: 18pt;
    margin-top: 6pt;
    margin-bottom: 6pt;
    text-indent: 144pt;
    text-align: left;
    border-top: 0.75pt solid black;
    border-bottom: 0.75pt solid black;
    border-left: 0.75pt solid black;
    border-right: 0.75pt solid black;
  "
>
  <b
    ><font
      size="1"
      style="
        font-family: &quot;HELVETICA&quot;;
        font-size: 9pt;
        font-weight: bold;
      "
      >Note</font
    ></b
  ><br />
  DECtalk Software comes with volume control so that modification of the g5
  option should not be necessary. Using the
  <a href="idh_ref_1_volume_volume.md"
    ><font size="1" style="font-family: &quot;HELVETICA&quot;; font-size: 9pt"
      >Volume command</font
    ></a
  ><font size="1" style="font-family: &quot;HELVETICA&quot;; font-size: 9pt">
    or the volume control knob on the external loudspeaker is recommended.</font
  >
</p>
