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
      >startup state</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 5pt; margin-bottom: 4.5pt; text-align: left">
  <font
    size="2"
    color="black"
    style="font-family: &quot;Helvetica&quot;; font-size: 10pt; color: black"
    >Startup state indicates that the </font
  ><b
    ><font
      size="2"
      color="black"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        color: black;
        font-weight: bold;
      "
      >TextToSpeechStartup</font
    ></b
  ><font
    size="2"
    color="black"
    style="font-family: &quot;Helvetica&quot;; font-size: 10pt; color: black"
  >
    or </font
  ><b
    ><font
      size="2"
      color="black"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        color: black;
        font-weight: bold;
      "
      >TextToSpeechStartupEx</font
    ></b
  ><font
    size="2"
    color="black"
    style="font-family: &quot;Helvetica&quot;; font-size: 10pt; color: black"
  >
    function has been successfully called and the text-to-speech system is </font
  ><i
    ><font
      size="2"
      color="black"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        color: black;
        font-style: italic;
      "
      >not</font
    ></i
  ><font
    size="2"
    color="black"
    style="font-family: &quot;Helvetica&quot;; font-size: 10pt; color: black"
  >
    in one of the three special modes; wave-file, log-file, or speech-to-memory
    mode. While DECtalk Software is in the startup state, speech samples are
    sent to an audio device or ignored, depending on whether the </font
  ><b
    ><font
      size="2"
      color="black"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        color: black;
        font-weight: bold;
      "
      >DO_NOT_USE_AUDIO_DEVICE</font
    ></b
  ><font
    size="2"
    color="black"
    style="font-family: &quot;Helvetica&quot;; font-size: 10pt; color: black"
  >
    flag is set in the </font
  ><b
    ><font
      size="2"
      color="black"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        color: black;
        font-weight: bold;
      "
      >dwDeviceOptions</font
    ></b
  ><font
    size="2"
    color="black"
    style="font-family: &quot;Helvetica&quot;; font-size: 10pt; color: black"
  >
    parameter of the startup function. If the text-to-speech system is in one of
    its special modes, the speech samples are handled accordingly.</font
  >
</p>
