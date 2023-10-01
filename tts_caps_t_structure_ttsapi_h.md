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
      >TTS_CAPS_T Structure (ttsapi.h)</font
    ></b
  >
</h1>
<p
  align="left"
  style="
    margin-left: 4.5pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >This structure is used by the TextToSpeechGetCaps call to store language
    and proper name support, the sample rate, the minimum and maximum speaking
    rates, the number of predefined speaking voices, the character-set
    supported, and the version number.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 4.5pt;
    margin-top: 0pt;
    margin-bottom: 10pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  typedef struct TTS_CAPS_TAG<br />
  { <br />
  DWORD dwNumberOfLanguages;<br />
  LPLANGUAGE_PARAMS_T lpLanguageParamsArray;<br />
  DWORD dwSampleRate;<br />
  DWORD dwMinimumSpeakingRate;<br />
  DWORD dwMaximumSpeakingRate;<br />
  DWORD dwNumberOfPredefinedSpeakers;<br />
  DWORD dwCharacterSet;<br />
  DWORD Version;<br />
  } TTS_CAPS_T;
</p>
<p
  align="left"
  style="
    margin-top: 0pt;
    margin-bottom: 10pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Helvetica&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
  >
    typedef TTS_CAPS_T * LPTTS_CAPS_T;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 4.5pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The *lpLanguageParamsArray element</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    is a pointer to an array of structures of type </font
  ><font
    size="2"
    color="black"
    style="font-family: &quot;Helvetica&quot;; font-size: 10pt; color: black"
    >LANGUAGE_PARAMS_T</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >. The "dwNumberOfLanguages" element contains the number of elements in this
    array. The dwLanguage element of each structure in this array equals one of
    the supported languages. Currently, only the following value will be
    returned in the dwLanguage element.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 4.5pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >TTS_AMERICAN_ENGLISH</font
  ><u
    ><font
      size="2"
      color="green"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        color: green;
        text-decoration: underline;
      "
    >
    </font
  ></u>
</p>
<p
  align="left"
  style="
    margin-left: 4.5pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The dwLanguageAttributes element</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    of each structure can contain the following constant, defined in include
    file ttsapi.h:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 4.5pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Times&quot;; font-size: 10pt"
    >PROPER_NAME_PRONUNCIATION</font
  ><u
    ><font
      size="2"
      color="green"
      style="
        font-family: &quot;Times&quot;;
        font-size: 10pt;
        color: green;
        text-decoration: underline;
      "
    >
    </font
  ></u>
</p>
