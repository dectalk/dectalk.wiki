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
      >Avoiding Common Errors</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >When using DECtalk Software, try to avoid making these common errors by
    doing the following:</font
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
    >When you make voice-selection changes, always return to the default voice
    you have chosen. If you forget to return DECtalk Software to the default
    voice after using one of the other voices, all future text uses the
    currently selected voice.</font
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
    >The default setting for the Error command is to have the speak option
    turned on. This means DECtalk Software reports any command errors that it
    can detect. You should always set the [:error ignore] command to avoid this
    action.</font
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
    >Enter a right bracket ( ] ) at the beginning of your text if you use the
    Phoneme Interpretation command.</font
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
    >If the [:phoneme arpabet speak on] command is entered to allow phonemic
    input, it is possible for DECtalk Software to enter phonemic mode
    unintentionally.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 36pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >-</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >If the text being spoken contains an unexpected left bracket ( [ ), then
    all text after the left bracket ( [ ) is interpreted as phoneme text. In the
    following example, apple, banana, strawberry is interpreted as phoneme
    text.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 36pt;
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >[:phoneme arpabet speak on] Here is the list [apple, banana,
    strawberry].</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 36pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >-</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >If you forget to enter a right ( ] ) bracket after a phonemic entry, then
    all text after the missing right bracket ( ] ) is interpreted as phoneme
    text. In the following example, Ladies and Gentlemen is interpreted as
    phoneme text.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 36pt;
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >[:phoneme arpabet speak on] [:rate 220 Ladies and Gentlemen</font
  >
</p>
<p
  align="left"
  style="
    margin-top: 0pt;
    margin-bottom: 6pt;
    text-align: left;
    border-top: 0.75pt solid black;
  "
>
  <a
    href="#"
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Error [:error]','idh_ref_1_error_error.htm','Phoneme Interpretation [:phoneme]','idh_ref_1_phoneme_interpretation_phoneme.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Error [:error]','idh_ref_1_error_error.htm','Phoneme Interpretation [:phoneme]','idh_ref_1_phoneme_interpretation_phoneme.htm');return false;"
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
