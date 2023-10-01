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
      >Wave-File Mode</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >After calling the startup function, an application can call the </font
  ><a href="idh_sdk_2_texttospeechopenwaveoutfile.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechOpenWaveOutFile</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call. This call blocks until all previously queued text is processed.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >After the call returns, all text subsequently queued by the </font
  ><a href="idh_sdk_2_texttospeechspeak.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechSpeak</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call is converted to speech samples and written into a wave file.
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The </font
  ><a href="idh_sdk_2_texttospeechclosewaveoutfile.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechCloseWaveOutFile</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call blocks until the speech from all previously queued text is written to
    the file.</font
  >
</p>
