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
      >TextToSpeechReset</font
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
      >TextToSpeechReset</font
    ></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call flushes all previously queued text from the text-to-speech system and
    stops any audio output.</font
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
      <td width="37.80%">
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
              >TextToSpeechReset</font
            ></b
          >
        </p>
      </td>
      <td width="42.68%">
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
          <i>(LPTTS_HANDLE_T phTTS, <br />BOOL bReset)</i>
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
      <td width="37.80%">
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
      <td width="42.68%">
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
      <td width="37.80%">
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
              >BOOL bReset</font
            ></i
          >
        </p>
      </td>
      <td width="42.68%">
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
            >Specifies one of the following Boolean values:</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="57.32%" colspan="2">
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
              >Value</font
            ></b
          >
        </p>
      </td>
      <td width="42.68%">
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
      <td width="57.32%" colspan="2">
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
            href="javascript:BSSCPopup('idh_false_0.md');"
            onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >FALSE</font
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
      <td width="42.68%">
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
            >Preserves the current mode of the text-to-speech system.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="57.32%" colspan="2">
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
            href="javascript:BSSCPopup('idh_true_1.md');"
            onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >TRUE</font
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
      <td width="42.68%">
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
            >The text-to-speech system is returned to the startup state and any
            open text-to-speech files are closed. The one exception is that this
            call will NOT resume the text-to-speech system if it has been paused
            by the TextToSpeechPause call.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="57.32%" colspan="2">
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
      <td width="42.68%">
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
            >The TextToSpeechReset call returns a value of type MMRESULT. The
            return value is zero if the call is successful. The return value is
            one of the following constants:</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="57.32%" colspan="2">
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
      <td width="42.68%">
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
      <td width="57.32%" colspan="2">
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
      <td width="42.68%">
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
      <td width="57.32%" colspan="2">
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
            >MMSYSERR_NOMEM</font
          >
        </p>
      </td>
      <td width="42.68%">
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
            >Unable to allocate memory.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="57.32%" colspan="2">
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
            >MMSYSERR_ERROR</font
          >
        </p>
      </td>
      <td width="42.68%">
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
            >Unable to flush the system.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="57.32%" colspan="2">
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
      <td width="42.68%">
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
      <td width="57.32%" colspan="2">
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
      <td width="42.68%">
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
              >Comments</font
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
            >The TextToSpeechReset() call flushes all previously queued text and
            stops all audio output. If the TextToSpeechOpenInMemory() call has
            enabled outputting the speech samples to memory, then all queued
            memory buffers will be returned to the calling application. If the
            bReset flag is on and the text-to-speech system is in one of its
            special modes (log-file, wave-file or speech-to-memory mode), then
            all files will be closed and the text-to-speech system is returned
            to the startup state.</font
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
            >TextToSpeechReset() should be called before
            TextToSpeechCloseInMemory(). Failing to do this in a situation where
            the synthesizer is busy may result in a deadlock.</font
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
          <a href="idh_sdk_1_special_text_to_speech_modes.md"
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
          ><a href="idh_sdk_1_special_text_to_speech_modes.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >Special Text-To-Speech Modes</font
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
          <a href="idh_sdk_2_texttospeechopeninmemory.md"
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
          ><a href="idh_sdk_2_texttospeechopeninmemory.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechOpenInMemory</font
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
          <a href="idh_sdk_2_texttospeechopenlogfile.md"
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
          ><a href="idh_sdk_2_texttospeechopenlogfile.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechOpenLogFile</font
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
          <a href="idh_sdk_2_texttospeechopenwaveoutfile.md"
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
          ><a href="idh_sdk_2_texttospeechopenwaveoutfile.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: black;
                text-decoration: none;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechOpenWaveOutFile</font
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
      </td>
    </tr>
  </tbody>
</table>
