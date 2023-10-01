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
      >Return of Memory Buffers</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >When the memory buffer is completed, the memory buffer is returned to the
    calling application. A memory buffer is considered completed when any one of
    the following occur:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The memory buffer, which is pointed to by the lpData field, is
    filled.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The phoneme array is filled.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 33.85pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -15.85pt;
    text-align: left;
  "
>
  <a href="idh_ref_3_phonemic_symbols.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    Click </font
  ><a href="idh_ref_3_phonemic_symbols.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >here</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to go to the help on Phonemic Symbols for more information on the phoneme
    codes.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The index mark array is filled.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 33.85pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -15.85pt;
    text-align: left;
  "
>
  <a href="idh_ref_2_index_marks_for_speech_status.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    Click </font
  ><a href="idh_ref_2_index_marks_for_speech_status.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >here</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to go to the Index Mark for Speech Status help for more information on using
    index marks.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >A TTS_FORCE argument is used in the call to TextToSpeechSpeak.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The application must not modify any buffer passed to the text-to-speech
    system by the TextToSpeechAddBuffer call until the buffer is returned from
    the text-to-speech system to the calling application. The application then
    owns the buffer. If no buffers are available, the system blocks. If the
    application is processing relatively long passages of text, it is
    recommended that the application queues several buffers and then requeues
    each buffer after finishing with it so that the system is not idle.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >A call to TextToSpeechReset returns all buffers to the application. The
    TextToSpeechReturnBuffer call is supplied to force the return of the current
    memory buffer, whether it is filled or not. This call might not be required
    by most applications. It is includes so an application can obtain the last
    buffer without forcing that buffer to be sent with the TTS_FORCE command in
    the TextToSpeechSpeak call. This might be required if the application
    performs its own buffer management.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >When the memory buffer, a </font
  ><a href="idh_sdk_1_tts_buffer_t_structure_ttsapi_h.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TTS_BUFFER_T</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    structure, is returned to the calling application, it contains the following
    return values:</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <i
    ><font
      size="2"
      color="black"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        color: black;
        font-style: italic;
      "
      >Memory Buffer Return Values</font
    ></i
  >
</p>
<table width="432" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="47.22%">
        <p
          align="left"
          style="
            margin-right: 7.2pt;
            margin-top: 2.05pt;
            margin-bottom: 3.95pt;
            text-align: left;
            line-height: 11.05pt;
          "
        >
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
              "
              >Parameter</font
            ></b
          >
        </p>
      </td>
      <td width="52.78%">
        <p
          align="left"
          style="
            margin-right: 7.2pt;
            margin-top: 2.05pt;
            margin-bottom: 3.95pt;
            text-align: left;
            line-height: 11.05pt;
          "
        >
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
              "
              >Value</font
            ></b
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="47.22%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          <font
            size="1"
            style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
            >dwBufferLength</font
          >
        </p>
      </td>
      <td width="52.78%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          <font
            size="1"
            style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
            >Number of bytes of audio samples.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="47.22%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          <font
            size="1"
            style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
            >lpData</font
          >
        </p>
      </td>
      <td width="52.78%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          <font
            size="1"
            style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
            >Pointer to the audio sample data.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="47.22%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          <font
            size="1"
            style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
            >dwNumberOfPhonemeChanges</font
          >
        </p>
      </td>
      <td width="52.78%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          <font
            size="1"
            style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
            >Number of phoneme changes.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="47.22%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          <font
            size="1"
            style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
            >lpPhonemeArray</font
          >
        </p>
      </td>
      <td width="52.78%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          <font
            size="1"
            style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
            >Pointer to the phoneme information.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="47.22%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          <font
            size="1"
            style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
            >dwNumberOfIndexMarks</font
          >
        </p>
      </td>
      <td width="52.78%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          <font
            size="1"
            style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
            >Number of index marks.
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="47.22%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          <font
            size="1"
            style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
            >lpIndexArray</font
          >
        </p>
      </td>
      <td width="52.78%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          <font
            size="1"
            style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
            >Pointer to the index mark information.</font
          >
        </p>
      </td>
    </tr>
  </tbody>
</table>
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
    >The index and phoneme arrays each contain a time stamp in the form of a
    sample number. This sample number is initialized at zero at startup and
    after each call to TextToSpeechReset. The phoneme array also contains the
    current phoneme duration in frames. Each frame is approximately 6.4
    milliseconds.</font
  >
</p>
<p
  align="left"
  style="
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-align: left;
    border-top: 0.75pt solid black;
  "
>
  <a
    href="#"
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Initialization of Memory Buffers','idh_sdk_1_initialization_of_memory_buffers.htm','TTS_BUFFER_T Structure (ttsapi.h)','idh_sdk_1_tts_buffer_t_structure_ttsapi_h.htm');return false;"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a
    href="#"
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Initialization of Memory Buffers','idh_sdk_1_initialization_of_memory_buffers.htm','TTS_BUFFER_T Structure (ttsapi.h)','idh_sdk_1_tts_buffer_t_structure_ttsapi_h.htm');return false;"
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        color: black;
        text-decoration: none;
      "
      >Related topics</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
