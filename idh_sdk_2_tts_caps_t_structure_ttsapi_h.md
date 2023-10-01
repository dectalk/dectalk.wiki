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
    margin-left: 5.75pt;
    margin-right: 6.5pt;
    margin-top: 0pt;
    margin-bottom: 2.4pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >typedef struct TTS_CAPS_TAG</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    {
  </font>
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    DWORD dwNumberOfLanguages;</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    LPLANGUAGE_PARAMS_T lpLanguageParamsArray;</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    DWORD dwSampleRate;</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    DWORD dwMinimumSpeakingRate;</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    DWORD dwMaximumSpeakingRate;</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    DWORD dwNumberOfPredefinedSpeakers;</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    DWORD dwCharacterSet;</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    DWORD Version;</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    } TTS_CAPS_T;</font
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
    margin-left: 5.75pt;
    margin-right: 6.5pt;
    margin-top: 0pt;
    margin-bottom: 2.4pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    typedef TTS_CAPS_T * LPTTS_CAPS_T;</font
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
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The *lpLanguageParamsArray element is a pointer to an array of structures
    of type </font
  ><a
    href="javascript:BSSCPopup('idh_sdk_2_the_langauge_params_t_structure_ttsapi_h.md');"
    onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >LANGUAGE_PARAMS_T</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >. The "dwNumberOfLanguages" element contains the number of elements in this
    array. The dwLanguage element of each structure in this array equals one of
    the supported languages. Currently only the following value will be returned
    in the dwLanguage element.</font
  >
</p>
<p
  align="left"
  style="
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: 36pt;
    text-align: left;
  "
>
  <a
    href="javascript:BSSCPopup('idh_sdk_2_tts_american_english_1_ttsapi_h.md');"
    onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TTS_AMERICAN_ENGLISH</font
    ></a
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The dwLanguageAttributes element of each structure can contain the
    following constants defined in include file ttsapi.h:</font
  >
</p>
<p
  align="left"
  style="
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: 36pt;
    text-align: left;
  "
>
  <a
    href="javascript:BSSCPopup('idh_sdk_2_proper_name_pronunciation_0x00000001_ttsapi_h.md');"
    onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >PROPER_NAME_PRONUNCIATION</font
    ></a
  >
</p>
