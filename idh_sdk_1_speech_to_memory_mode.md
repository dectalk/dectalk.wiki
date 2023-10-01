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
      >Speech-To-Memory Mode</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >After calling the startup function, an application can call </font
  ><a href="idh_sdk_2_texttospeechopeninmemory.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechOpenInMemory</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >. This call blocks until all previously queued text is processed. After the
    call returns, all text subsequently queued by the </font
  ><a href="idh_sdk_2_texttospeechspeak.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechSpeak</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call is converted to speech and stored in the memory buffers supplied by the
    TextToSpeechAddBuffer call.
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The </font
  ><a href="idh_sdk_2_texttospeechcloseinmemory.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechCloseInMemory</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call blocks until the speech from all previously queued text is
    processed.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >When a </font
  ><a href="idh_sdk_1_initialization_of_memory_buffers.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >memory buffer</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    is completed, the </font
  ><a href="idh_sdk_1_return_of_memory_buffers.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >buffer is returned</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to the </font
  ><a href="idh_sdk_1_callback_routines_and_window_procedures.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >calling application</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    .
  </font>
</p>
