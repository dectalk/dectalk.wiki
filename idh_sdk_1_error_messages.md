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
      >Error Messages</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The message type for error and status messages is defined as:</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >For Callback Routine:</font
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
    >uiID_Error_Message = TTS_MSG_STATUS;</font
  >
</p>
<p
  align="left"
  style="
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  &nbsp;
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >For Window Messages:</font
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
    >uiID_Error_Message =
  </font>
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
    >&nbsp;RegisterWindowMessage("DECtalkErrorMessage");
  </font>
</p>
<p
  align="left"
  style="
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  &nbsp;
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >One of the error codes listed below, defined in the ttsapi.h file, is
    contained in the WPARAM parameter. The LPARAM parameter contains a value of
    type MMRESULT. The values can be found in the ttsapi.h file.</font
  >
</p>
<table width="390" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="center"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: center;
            line-height: 10.5pt;
          "
        >
          <b
            ><font
              size="2"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 10pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Parameter</font
            ></b
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define ERROR_IN_AUDIO_WRITE</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define ERROR_OPENING_WAVE_OUTPUT_FILE</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define ERROR_GETTING_DEVICE_CAPABILITIES</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define ERROR_READING_DICTIONARY</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define ERROR_WRITING_FILE</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define ERROR_ALLOCATING_INDEX_MARK_MEMORY</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define ERROR_OPENING_WAVE_FILE</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define ERROR_BAD_WAVE_FILE_FORMAT</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define ERROR_UNSUPPORTED_WAVE_FILE_FORMAT</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define ERROR_UNSUPPORTED_WAVE_AUDIO_FORMAT</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define ERROR_READING_WAVE_FILE</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define TTS_AUDIO_START</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="100.00%">
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-top: 0pt;
            margin-bottom: 5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="2"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 10pt;
              letter-spacing: -0.25pt;
            "
            >#define TTS_AUDIO_STOP</font
          >
        </p>
      </td>
    </tr>
  </tbody>
</table>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  &nbsp;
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Callback Routine Example','idh_sdk_1_callback_routine_example.htm','Callback Routines and Window Procedures','idh_sdk_1_callback_routines_and_window_procedures.htm','Window Procedure Example','idh_sdk_1_window_procedure_example.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Callback Routine Example','idh_sdk_1_callback_routine_example.htm','Callback Routines and Window Procedures','idh_sdk_1_callback_routines_and_window_procedures.htm','Window Procedure Example','idh_sdk_1_window_procedure_example.htm');return false;"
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
  </font
  ><a
    href="#"
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'');return false;"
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
