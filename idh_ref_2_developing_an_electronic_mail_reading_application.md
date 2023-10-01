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
      >Developing an Electronic Mail-Reading Application
    </font></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >DECtalk Software supplies an e-mail parser for Windows and for Tru64 UNIX
    (not for MS DOS). See the email option of the </font
  ><a href="idh_ref_1_mode_mode.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Mode command</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    for additional information.
  </font>
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >If you wish to write your own electronic mail preprocessor, you can
    implement the following text conversions before sending the text to DECtalk
    Software:</font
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
    >Parse the header boilerplate to remove extraneous information.</font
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
    >Add the new paragraph symbol [+] to each blank line between paragraphs if
    DECtalk Software is speaking paragraphs of text.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 30.95pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -12.95pt;
    text-align: left;
  "
>
  <a href="idh_ref_3_syntactic_symbols.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    Click </font
  ><a href="idh_ref_3_syntactic_symbols.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >here</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to see the complete list of syntactic symbols.</font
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
    >Create your own application-specific, user dictionary, for words that have
    an application specific pronunciation.
  </font>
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
    >If DECtalk Software is connected to a database containing names, consider
    one of the following options:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 36pt;
    margin-top: 0pt;
    margin-bottom: 6pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >-</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Add the </font
  ><a href="idh_ref_1_pronounce_pron.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Pronounce command</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    before the database word to force the language specific rules on the name.
    For example:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 72pt;
    margin-top: 0pt;
    margin-bottom: 6pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >[:pronounce name] name</font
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
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >-</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Replace the database word with its phoneme text. You must use the </font
  ><a href="idh_ref_1_phoneme_interpretation_phoneme.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Phoneme Interpretation command</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to turn on phoneme interpretation
  </font>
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
    >Scan the text for strings of numbers in a format understandable to your
    application but not to DECtalk Software. For example, if you can extract the
    time format from an electronic mail message, you can add code to your
    application to expand it to its "oclock" form.</font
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
    >In many applications, the listener might want to write down number strings
    (such as prices or telephone numbers). Your application can scan the text
    for strings of numbers and, when found, send them to DECtalk Software in a
    way that includes pauses at critical locations.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 30.95pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -12.95pt;
    text-align: left;
  "
>
  <a href="idh_ref_3_phonemic_symbols_2.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    Click </font
  ><a href="idh_ref_3_phonemic_symbols_2.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >here</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    for a complete list of phoneme symbols, including the silent underscore ( _
    ) symbol.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 30.95pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -12.95pt;
    text-align: left;
  "
>
  <a href="idh_ref_3_tone_table.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    Click </font
  ><a href="idh_ref_3_tone_table.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >here</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to see the Tone Table help for the syntax to add duration and pitch to
    phoneme text.</font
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
  <a
    href="javascript:BSSCPopup('idh_ref_2_example_of_the_use_of_pauses_in_numerical_strings.md');"
    onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
    ><b
      ><font
        size="2"
        style="
          font-family: &quot;Helvetica&quot;;
          font-size: 10pt;
          font-weight: bold;
        "
        >Example</font
      ></b
    ></a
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
    >When spelling an item, your application might need to distinguish the case
    of letters. Consider using different voices to distinguish between uppercase
    and lowercase letters. For example:</font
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
  <b
    ><font
      size="1"
      style="
        font-family: &quot;Courier&quot;;
        font-size: 9pt;
        font-weight: bold;
        letter-spacing: -0.25pt;
      "
      >[:nf]</font
    ></b
  ><font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >Maynard </font
  ><b
    ><font
      size="1"
      style="
        font-family: &quot;Courier&quot;;
        font-size: 9pt;
        font-weight: bold;
        letter-spacing: -0.25pt;
      "
      >[:nf]</font
    ></b
  ><font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >M</font
  ><b
    ><font
      size="1"
      style="
        font-family: &quot;Courier&quot;;
        font-size: 9pt;
        font-weight: bold;
        letter-spacing: -0.25pt;
      "
      >[:nb]</font
    ></b
  ><font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >a y n a r d </font
  ><b
    ><font
      size="1"
      style="
        font-family: &quot;Courier&quot;;
        font-size: 9pt;
        font-weight: bold;
        letter-spacing: -0.25pt;
      "
      >[:nf]</font
    ></b
  ><font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >Maynard.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 5.75pt;
    margin-right: 6.5pt;
    margin-top: 0pt;
    margin-bottom: 2.4pt;
    text-align: left;
  "
>
  &nbsp;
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Phonemic Symbols - U.S. English','idh_ref_3_phonemic_symbols_2.htm','Phonemic Symbols Listed By Language','idh_ref_3_phonemic_symbols.htm','Stress and Syntactic Symbols','idh_ref_3_stress_and_syntactic_symbols.htm','Stress Symbols','idh_ref_3_stress_symbols.htm','Syntactic Symbols','idh_ref_3_syntactic_symbols.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Phonemic Symbols - U.S. English','idh_ref_3_phonemic_symbols_2.htm','Phonemic Symbols Listed By Language','idh_ref_3_phonemic_symbols.htm','Stress and Syntactic Symbols','idh_ref_3_stress_and_syntactic_symbols.htm','Stress Symbols','idh_ref_3_stress_symbols.htm','Syntactic Symbols','idh_ref_3_syntactic_symbols.htm');return false;"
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
