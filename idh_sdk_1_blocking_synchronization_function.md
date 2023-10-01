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
      >Blocking Synchronization Call</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The </font
  ><a href="idh_sdk_2_texttospeechsync.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechSync</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call blocks execution of the application until all text previously queued by
    the TextToSpeechSpeak call is spoken. After TextToSpeechSync is called,
    there is no way to abort until all text is processed. This could take hours
    if there is a great deal of text queued. Non-blocking synchronization can be
    provided using the </font
  ><a href="idh_ref_1_index_mark_index_mark.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Index Mark</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    command.</font
  >
</p>
