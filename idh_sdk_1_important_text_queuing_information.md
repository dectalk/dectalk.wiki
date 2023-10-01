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
      >Important Text-Queuing Information</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >It is important that all sentences are separated with a space, new line, or
    line feed character. To make sure of this, it is recommended that a space
    character is routinely included after the final punctuation in a sentence.
    An example of what happens without this is shown below:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >TextToSpeechSpeak( phTTS, "They are tired.", TTS_NORMAL );</font
  >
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
    >TextToSpeechSpeak( phTTS, "I am Cold.", TTS_NORMAL );</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Because there is no space, the text-to-speech system processes the
    following string:</font
  >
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
    >"They are tired.I am Cold."</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The string, </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >tired.I</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >, is pronounced incorrectly because the system treats it as one item
    instead of two words.</font
  >
</p>
