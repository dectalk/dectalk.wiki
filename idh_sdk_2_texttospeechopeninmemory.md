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
      >TextToSpeechOpenInMemory</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The </font
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >TextToSpeechOpenInMemory</font
    ></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call causes the text-to-speech system to enter into the speech-to-memory
    mode. This mode indicates that the speech samples are to be written into
    memory buffers rather than sent to an audio device each time
    TextToSpeechSpeak is called. The TextToSpeechAddBuffer call supplies the
    text-to-speech system with the memory buffers that it needs. The
    text-to-speech system remains in the speech-to-memory mode until
    TextToSpeechCloseInMemory is called.</font
  >
</p>
<table width="492" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="19.51%">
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
              >Syntax</font
            ></b
          >
        </p>
      </td>
      <td width="47.56%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >MMRESULT </font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechOpenInMemory</font
            ></b
          >
        </p>
      </td>
      <td width="32.93%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <i>(LPTTS_HANDLE_T phTTS, <br />DWORD dwFormat)</i>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="19.51%">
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
              >Parameters</font
            ></b
          >
        </p>
      </td>
      <td width="39.02%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <i
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-style: italic;
                letter-spacing: -0.25pt;
              "
              >LPTTS_HANDLE_T phTTS</font
            ></i
          >
        </p>
      </td>
      <td width="41.46%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Specifies a text-to-speech handle.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="19.51%">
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
          &nbsp;
        </p>
      </td>
      <td width="39.02%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <i
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-style: italic;
                letter-spacing: -0.25pt;
              "
              >DWORD dwFormat</font
            ></i
          >
        </p>
      </td>
      <td width="41.46%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Specifies an identifier that determines the audio sample format. It
            is one of the following constants defined in the include files
            mmsystem.h and ttsapi.h.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="58.54%" colspan="4">
        <p
          align="center"
          style="margin-top: 2.05pt; margin-bottom: 3.95pt; text-align: center"
        >
          <b
            ><font
              size="1"
              color="black"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Constant</font
            ></b
          >
        </p>
      </td>
      <td width="41.46%">
        <p
          align="center"
          style="margin-top: 2.05pt; margin-bottom: 3.95pt; text-align: center"
        >
          <b
            ><font
              size="1"
              color="black"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Description</font
            ></b
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="58.54%" colspan="4">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a
            href="javascript:BSSCPopup('idh_wave_format_1m08_0x00000001_mmsystem_h.md');"
            onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >WAVE_FORMAT_1M08</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
      <td width="41.46%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Mono, 8-bit 11.025 kHz sample rate</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="58.54%" colspan="4">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a
            href="javascript:BSSCPopup('idh_wave_format_1m16_0x00000004_mmsystem.md');"
            onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >WAVE_FORMAT_1M16</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
      <td width="41.46%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Mono, 16-bit 11.025 kHz sample rate</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="58.54%" colspan="4">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a
            href="javascript:BSSCPopup('idh_wave_format_08m08_0x00001000_ttsapi_h.md');"
            onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >WAVE_FORMAT_08M08</font
            ></a
          >
        </p>
      </td>
      <td width="41.46%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Mono, 8-bit </font
          ><font
            size="1"
            style="
              font-family: &quot;Symbol&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >m</font
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >-law, 8 kHz sample rate</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="58.54%" colspan="4">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="41.46%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          &nbsp;
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="19.51%">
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
              >Return Value</font
            ></b
          >
        </p>
      </td>
      <td width="80.49%" colspan="2">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >This call returns a value of type MMRESULT. The return value is
            zero if the call is successful. The return value is one of the
            following constants:</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="58.54%" colspan="4">
        <p
          align="center"
          style="margin-top: 2.05pt; margin-bottom: 3.95pt; text-align: center"
        >
          <b
            ><font
              size="1"
              color="black"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Constant</font
            ></b
          >
        </p>
      </td>
      <td width="41.46%">
        <p
          align="center"
          style="margin-top: 2.05pt; margin-bottom: 3.95pt; text-align: center"
        >
          <b
            ><font
              size="1"
              color="black"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Description</font
            ></b
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="58.54%" colspan="4">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >MMSYSERR_NOERROR</font
          >
        </p>
      </td>
      <td width="41.46%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Normal successful completion (zero).</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="58.54%" colspan="4">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >MMSYSERR_INVALPARAM</font
          >
        </p>
      </td>
      <td width="41.46%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >An invalid parameter or illegal wave output format was
            passed.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="58.54%" colspan="4">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >MMSYSERR_NOMEM
          </font>
        </p>
      </td>
      <td width="41.46%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Unable to allocate memory.
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="58.54%" colspan="4">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >MMSYSERR_ERROR
          </font>
        </p>
      </td>
      <td width="41.46%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Illegal output state.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="58.54%" colspan="4">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >MMSYSERR_INVALHANDLE</font
          >
        </p>
      </td>
      <td width="41.46%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >The text-to-speech handle was invalid.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="58.54%" colspan="4">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="41.46%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          &nbsp;
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="19.51%">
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
              >Comment</font
            ></b
          >
        </p>
      </td>
      <td width="80.49%" colspan="2">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >The text-to-speech system is in the speech-to-memory mode after
            successfully invoking this call. The memory buffer is passed using
            the structure </font
          ><a
            href="javascript:BSSCPopup('idh_sdk_1_tts_buffer_t_structure_ttsapi_h.md');"
            onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >TTS_BUFFER_T</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >. The user must allocate the structure and its associated elements
            (memory buffer, phoneme array and index mark array).
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-indent: -12.95pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_1_speech_to_memory_mode.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            Click </font
          ><a href="idh_sdk_1_speech_to_memory_mode.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >here</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            to see the Speech-To-Memory Mode help for more information on the
            TTS_BUFFER_T structure and its elements.</font
          >
        </p>
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >The text-to-speech system returns the buffer to the application
            when the memory buffer, phoneme array, or index mark array is full
            or when a TTS_FORCE flag was used in the TextToSpeechSpeak call.
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 18pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-indent: -12.95pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_1_callback_routines_and_window_procedures.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            Click </font
          ><a href="idh_sdk_1_callback_routines_and_window_procedures.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >here</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            to see the Callback Routines and Window Procedures help for detailed
            information on passing information back to the calling application.
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 4.5pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >The startup function must be called to start the text-to-speech
            system before calling this function.</font
          >
        </p>
        <p
          align="left"
          style="
            margin-left: 4.5pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >TextToSpeechOpenInMemory automatically resumes audio output if the
            text-to-speech system is in a paused state by a previously issued
            TextToSpeechPause call.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="19.51%">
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
              >See Also</font
            ></b
          >
        </p>
      </td>
      <td width="80.49%" colspan="2">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_1_callback_routines_and_window_procedures.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_sdk_1_callback_routines_and_window_procedures.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >Callback Routines and Window Procedures</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_1_speech_to_memory_mode.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_sdk_1_speech_to_memory_mode.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >Speech-To-Memory Mode</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_2_texttospeechaddbuffer.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_sdk_2_texttospeechaddbuffer.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechAddBuffer</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_2_texttospeechcloseinmemory.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_sdk_2_texttospeechcloseinmemory.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechCloseInMemory</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_2_texttospeechpause.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_sdk_2_texttospeechpause.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechPause</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_2_texttospeechreset.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_sdk_2_texttospeechreset.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechReset</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_2_texttospeechreturnbuffer.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_sdk_2_texttospeechreturnbuffer.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechReturnBuffer</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_2_texttospeechspeak.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_sdk_2_texttospeechspeak.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechSpeak</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_2_texttospeechstartup_unix_only.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_sdk_2_texttospeechstartup_unix_only.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechStartup (UNIX)</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_2_texttospeechstartup_windows_only.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_sdk_2_texttospeechstartup_windows_only.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechStartup (Windows only)</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <a href="idh_sdk_2_texttospeechstartupex.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_sdk_2_texttospeechstartupex.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechStartupEx</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
  </tbody>
</table>
