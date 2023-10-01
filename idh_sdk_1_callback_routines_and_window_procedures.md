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
      >Callback Routines and Window Procedures</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >After TextToSpeechSpeak</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    is called, the text-to-speech system can notify the calling application in
    one of two ways. On UNIX, the information can be sent back through the
    callback routine defined in the startup function. On Windows, the
    information is passed back through window messages or callback routines,
    depending on which startup function was called. See the </font
  ><a href="idh_sdk_2_dectalk_software_api_function_calls.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >DECtalk Software API Calls</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    for more information on startup functions.
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Callback routines should not call TextToSpeech calls. If callback routines
    call TextToSpeech calls, an application crash may occur in the application
    calling DECtalk Software.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Both the </font
  ><a href="idh_sdk_1_window_procedure_example.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >window procedures</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    and the </font
  ><a href="idh_sdk_1_callback_routine_example.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >callback routines</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    have a message type and the WPARAM and the LPARM parameters. Three message
    types are defined:
  </font>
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
    >one for </font
  ><a href="idh_sdk_1_error_messages.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >error and status messages</font
    ></a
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
    >one for </font
  ><a href="idh_sdk_1_index_mark_messages.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >index marks</font
    ></a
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
    >one to return </font
  ><a href="idh_sdk_1_buffer_messages.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >memory buffers</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    when using the TextToSpeechOpenInMemory call
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Based on the message type, the WPARAM and the LPARAM parameters contain
    specific information.</font
  >
</p>
