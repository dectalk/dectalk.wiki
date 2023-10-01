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
      >Adjusting Period and Comma Pause Durations</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >At the default speaking rate of 180 WPM, DECtalk Software pauses about half
    a second after a period in the text and about a sixth of a second after a
    comma. When you change the speaking rate, the pause durations are
    automatically adjusted.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >In some situations, you might prefer to change the pause after a period or
    a comma without changing the speaking rate. For example, to get DECtalk
    Software to read a list of words with a longer pause after each (to allow
    the listener to write them down), use the Period Pause command or the Comma
    Pause command.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >[:pp 4500] apple. banana. strawberry.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >This command adds a period pause of 4,500 ms (4.5 seconds) to the standard
    half-second pause that occurs after a period in text. The total pause
    between words is about five seconds. The accepted range for the period pause
    parameter is -380 to 30,000 ms. A negative value shortens the standard
    period pause.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >[:cp 4800] apple, banana, strawberry,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >This command adds a comma pause of 4,800 ms (4.8 seconds) to the standard
    sixth of a second pause that occurs after a comma in the text at normal
    speaking rate. The total pause between words separated by a comma is about
    five seconds. The accepted range for the comma pause parameter is -40 to
    30,000 ms. Values specified outside this range are limited to the nearest
    legal value.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >[:pp 0][:cp 0]&nbsp;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >This command resets the period pause and comma pause to their normal
    default values.</font
  >
</p>
<p
  align="left"
  style="
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
    border-top: 0.75pt solid black;
  "
>
  <a
    href="#"
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Comma Pause [:comma]','idh_ref_1_comma_pause_comma.htm','Period Pause [:period]','idh_ref_1_period_pause_period.htm');return false;"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a
    href="#"
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Comma Pause [:comma]','idh_ref_1_comma_pause_comma.htm','Period Pause [:period]','idh_ref_1_period_pause_period.htm');return false;"
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        color: black;
        text-decoration: none;
      "
      >Related topics</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
