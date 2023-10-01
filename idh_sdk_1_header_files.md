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
      >Header Files
    </font></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >DECtalk Software provides header files that contain all the public data
    structure definitions to which the DECtalk Software API refers. They are </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >ttsapi.h</font
    ></i
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >,</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
    >
      dtmmedefs.h</font
    ></i
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >,</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
    >
    </font></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >and</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
    >
    </font></i
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >L_xx_PH.H</font
    ></i
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >, where xx
    </font></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >is the language abbreviation for each of the supported languages. When
    DECtalk Software is installed, these files are in </font
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >/usr/include/dtk</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >.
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
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >ttsapi.h</font
    ></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    contains definitions of constants used in the DECtalk Software API calls,
    data structures that define the buffers that DECtalk Software returns, and
    the API call prototype definitions.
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
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >dtmmedefs.h</font
    ></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    contains the basic data structure definitions used by DECtalk Software. It
    also contains definitions of error codes and audio formats. This file
    enables you to compile, link, and run certain DECtalk Software programs even
    if </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >Multimedia Services for Tru64 UNIX</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    is not installed. Specifically, if you are writing an application program
    that does not use the audio drivers but you want to use DECtalk Software to
    produce synthesized speech buffers using the TextToSpeechOpenInMemory call,
    you can use </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >dtmmedefs.h</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to circumvent the requirement for </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >Multimedia Services for Tru64 UNIX.</font
    ></i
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
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >L_ALL_PH.H</font
    ></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    contains all phoneme codes for all supported languages. (Before DECtalk
    Version 4.61, a separate L_</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >XX</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >_PH.H file was provided per language.) Within L_ALL_PH.H, phonemes are
    listed with a language prefix, </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >XX</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >_, where </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >XX</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >_ is one of the following:</font
  >
</p>
<table width="496" cellspacing="0" cellpadding="1" style="margin-left: 120.6pt">
  <tbody>
    <tr valign="top">
      <td width="42.03%">
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 6pt; text-align: left"
        >
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >US_</font
          >
        </p>
      </td>
      <td width="57.97%">
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 6pt; text-align: left"
        >
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >English (United States)</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="42.03%">
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 6pt; text-align: left"
        >
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >GR_</font
          >
        </p>
      </td>
      <td width="57.97%">
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 6pt; text-align: left"
        >
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >German</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="42.03%">
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 6pt; text-align: left"
        >
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >SP_</font
          >
        </p>
      </td>
      <td width="57.97%">
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 6pt; text-align: left"
        >
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >Castilian Spanish</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="42.03%">
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 6pt; text-align: left"
        >
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >LA_</font
          >
        </p>
      </td>
      <td width="57.97%">
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 6pt; text-align: left"
        >
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >Latin American Spanish</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="42.03%">
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 6pt; text-align: left"
        >
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >UK_</font
          >
        </p>
      </td>
      <td width="57.97%">
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 6pt; text-align: left"
        >
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >English (United Kingdom)</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="42.03%">
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 6pt; text-align: left"
        >
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >FR_</font
          >
        </p>
      </td>
      <td width="57.97%">
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 6pt; text-align: left"
        >
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >French</font
          >
        </p>
      </td>
    </tr>
  </tbody>
</table>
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Avoiding Common Errors','idh_ref_2_avoiding_common_errors.htm','Building Sample Programs','idh_sdk_1_building_sample_programs.htm','Developing an Electronic Mail-Reading Application','idh_ref_2_developing_an_electronic_mail_reading_application.htm','Sample Programs (UNIX only)','idh_sdk_1_sample_programs_unix_only.htm','Sample Programs (Windows only)','idh_sdk_1_sample_programs_windows_only.htm','Using the TTS Server to Run DECtalk Software from Windows Applications','idh_nt_apps_running_dectalk_software_from_other_applications.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Avoiding Common Errors','idh_ref_2_avoiding_common_errors.htm','Building Sample Programs','idh_sdk_1_building_sample_programs.htm','Developing an Electronic Mail-Reading Application','idh_ref_2_developing_an_electronic_mail_reading_application.htm','Sample Programs (UNIX only)','idh_sdk_1_sample_programs_unix_only.htm','Sample Programs (Windows only)','idh_sdk_1_sample_programs_windows_only.htm','Using the TTS Server to Run DECtalk Software from Windows Applications','idh_nt_apps_running_dectalk_software_from_other_applications.htm');return false;"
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
