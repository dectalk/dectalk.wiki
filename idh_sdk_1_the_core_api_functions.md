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
      >The Core API Calls</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The core DECtalk Software API calls are :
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
    >The TextToSpeechStartup and TextToSpeechStartupEx calls are known as the
    startup functions and allocate system resources.</font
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
    >The TextToSpeechStartup call, which is operating system dependent, has
    different calling parameters.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 36pt;
    margin-top: 1pt;
    margin-bottom: 1pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >-</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >With the </font
  ><a href="idh_sdk_2_texttospeechstartup_unix_only.md"
    ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
      >TextToSpeechStartup call on UNIX</font
    ></a
  ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >, a callback routine may be defined.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 36pt;
    margin-top: 1pt;
    margin-bottom: 1pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >-</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >With the </font
  ><a href="idh_sdk_2_texttospeechstartup_windows_only.md"
    ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
      >TextToSpeechStartup call on Windows</font
    ></a
  ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >, a window handle can be passed to the TextToSpeechStartup call.</font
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
    >The </font
  ><a href="idh_sdk_2_texttospeechstartupex.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechStartupEx</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call works the same way on both the UNIX and Windows platforms and allows a
    callback routine to be passed.</font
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
  ><a href="idh_sdk_2_texttospeechspeak.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechSpeak</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    queues text to the system.</font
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
    >For more information about how theTextToSpeechSpeak call queues text,
    see:</font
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
  <a href="idh_sdk_1_controlling_queuing_with_flags.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a href="idh_sdk_1_controlling_queuing_with_flags.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Controlling queuing with flags</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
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
  <a href="idh_sdk_1_important_text_queuing_information.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a href="idh_sdk_1_important_text_queuing_information.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Important text queuing information</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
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
  <a href="idh_sdk_1_clause_based_synthesis.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a href="idh_sdk_1_clause_based_synthesis.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Clause-based synthesis</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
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
  ><a href="idh_sdk_2_texttospeechshutdown.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TextToSpeechShutdown</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    returns all system resources allocated by the startup functions.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The simplest application might only use these calls.</font
  >
</p>
