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
      >Starting a Language</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >To start a DECtalk language, use the </font
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >TextToSpeechStartLang</font
    ></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call to pass the call the two-letter name of the language you want to load.
    After the language is loaded, you receive a handle to that language. If the
    language is already loaded, you get the previously loaded handle to that
    language as the return value. The same handle is used for all instances of a
    language per run. On failure, you receive a handle with the TTS_LANG_ERROR
    bit set as defined in TTSFEAT.H.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <b
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >Example:</font
    ></b
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >TextToSpeechStartLang("uk")</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  &nbsp;
</p>
<p
  align="left"
  style="
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-align: left;
    border-top: 0.75pt solid black;
  "
>
  <a
    href="#"
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Closing a Language','closing_a_language.htm','How to do Multi-Language Programming','how_to_do_multi_language_programming.htm','Multi-Language Programming Example','multi_language_programming_example.htm','Selecting a Language','selecting_a_language.htm','TextToSpeechCloseLang','texttospeechcloselang.htm','TextToSpeechEnumLangs','texttospeechenumlangs.htm','TextToSpeechSelectLang','texttospeechselectlang.htm','TextToSpeechStartLang','texttospeechstartlang.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Closing a Language','closing_a_language.htm','How to do Multi-Language Programming','how_to_do_multi_language_programming.htm','Multi-Language Programming Example','multi_language_programming_example.htm','Selecting a Language','selecting_a_language.htm','TextToSpeechCloseLang','texttospeechcloselang.htm','TextToSpeechEnumLangs','texttospeechenumlangs.htm','TextToSpeechSelectLang','texttospeechselectlang.htm','TextToSpeechStartLang','texttospeechstartlang.htm');return false;"
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        color: black;
        text-decoration: none;
      "
      >Related Topics</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
