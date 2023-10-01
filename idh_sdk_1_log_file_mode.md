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
      >Log-File Mode</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >After calling the startup function, an application can call the </font
  ><a href="idh_sdk_2_texttospeechopenlogfile.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechOpenLogFile</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call.
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >This call blocks until all previously queued text has been processed. After
    the call returns, all text subsequently queued by the call is written to a
    log file as text, phonemes, or syllables.
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The phonemes and syllables are written using the arpabet phoneme alphabet.
    The </font
  ><a href="idh_sdk_2_texttospeechcloselogfile.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechCloseLogFile</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call terminates phoneme logging and blocks until the speech from all
    previously queued text is processed.</font
  >
</p>
