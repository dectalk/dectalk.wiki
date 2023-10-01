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
      >Sex, sx</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Male and female voices differ in many ways, including head size, pharynx
    length, larynx mass, and speaking habits such as degree of breathiness,
    liveliness of pitch, choice of articulatory target values, and speed of
    articulation. Some of these differences are under the control of a single
    option, sx, the sex of the speaker. Speakers Paul, Harry, Frank, and Dennis
    are male (sx = 1), while speakers Betty, Rita, Ursula, Wendy, and Kit are
    female (sx = 0). Actually, Kit can be male or female because children of
    both sexes younger than 10 years old have similar voices.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Changing the Sex (</font
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;HELVETICA&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >sx</font
    ></b
  ><font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >) option causes DECtalk Software to access a different (male or female)
    table of target values for formant frequencies, bandwidths, and source
    amplitudes. The male and female tables are patterned after two individuals
    who were judged to have pleasant, intelligible voices. DECtalk Software
    built-in voices are simply scaled transformations of Paul and Betty, the two
    basic voices.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >You can change the sex of any of DECtalk Software's voices by making the
    voice current and then modifying the sx option. For example, the following
    command gives Paul some of the speaking characteristics of a woman. (The sx
    option does not change the average pitch or breathiness, so a peculiar
    combination of simultaneous male and female traits results from this sx
    change.)</font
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
    >[:np][:dv sx 0] Am I a man or woman?</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >The sx option can also be specified as m or f with the commands [:dv sx m]
    or [:dv sx f].</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-right: 18pt;
    margin-top: 6pt;
    margin-bottom: 6pt;
    text-indent: 126pt;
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
  >
  <br />If you change the sex of the voice, some phonemes might cause DECtalk
  Software's filters to overload, producing a squawk. The modification of
  certain options such as f4, f5, and g1 can help to correct this problem.
</p>
