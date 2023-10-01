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
      >Controlling Queuing with Flags</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The </font
  ><a href="idh_sdk_2_texttospeechspeak.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechSpeak</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call passes a null terminated string of characters to the text-to-speech
    system. The system queues all characters up to the null character.
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The following three examples illustrate the use of the </font
  ><a
    href="javascript:BSSCPopup('idh_tts_normal_0x00000000_ttsapi_h.md');"
    onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TTS_NORMAL</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    flag:
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >TextToSpeechSpeak( phTTS, "This will be spoken. ", TTS_NORMAL );
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >This text is spoken immediately by the system because it is terminated by a
    period and a space. These last two characters are one way to create a clause
    boundary.
  </font>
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
    >TextToSpeechSpeak( phTTS, "This will be spok", TTS_NORMAL );</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >This produces output only after the following line of code executes to
    complete the phrase.
  </font>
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
    >TextToSpeechSpeak( phTTS, "en. ", TTS_NORMAL );</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >If the TTS_FORCE argument is not used in the call to TextToSpeechSpeak,
    then the queued characters are seamlessly concatenated with previously
    queued characters.
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The </font
  ><a
    href="javascript:BSSCPopup('idh_tts_force_0x00000001_ttsapi_h.md');"
    onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TTS_FORCE</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    argument forces a string of characters to be spoken even though the string
    might not complete a clause.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The following example shows how a nonphrase string can be forced to be
    spoken by using the TTS_FORCE argument.
  </font>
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
    >TextToSpeechSpeak( phTTS, "This will be spok", TTS_FORCE );</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Note that the word </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >spoken</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    is not pronounced correctly in this case even if the final characters, </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >en
    </font></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >are queued immediately afterward.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The TTS_FORCE argument causes the previous line to be spoken before taking
    any subsequently queued characters into account.
  </font>
</p>
