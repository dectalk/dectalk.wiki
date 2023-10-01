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
      >Index Marks for Speech Status</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >By imbedding an Index Mark command in text, you can provide non-blocking.
    DECtalk Software can use index marks to track exactly when the text was
    spoken. The index marks bind themselves to the next speech sound so you MUST
    always include a sound after the Index Mark command. Therefore, if you send,
    "Hello. [:index mark 5]", DECtalk Software waits until the next sound to
    send the mark to the application. Index marks cannot be put in the middle of
    a word.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Index Marks are handled differently depending on whether the text-to-speech
    system is in speech-to-memory mode. When an Index Mark command is
    encountered while not in this mode, then the index mark is returned to the
    calling application with a message type of TTS_MSG_INDEX_MARK.
  </font>
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >If the text-to-speech system is in the speech-to-memory mode, then the
    message type is TTS_MSG_BUFFER and the index marks are returned in the index
    mark array, if allocated, of the memory buffer structure. In addition to the
    index mark value, there is an index sample number also passed in the array,
    to allow the user to determine which sample in the memory buffer corresponds
    to that index mark.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 15.85pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -15.85pt;
    text-align: left;
    border-top: 0.75pt solid black;
  "
>
  <a href="idh_sdk_1_callback_routines_and_window_procedures.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    Click </font
  ><a href="idh_sdk_1_callback_routines_and_window_procedures.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >here</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to see help on the Callback Routines and Window Procedures for more
    information on returning index marks to the calling application.</font
  >
</p>
