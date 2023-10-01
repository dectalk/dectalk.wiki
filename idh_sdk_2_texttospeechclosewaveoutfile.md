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
      >TextToSpeechCloseWaveOutFile</font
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
      >TextToSpeechCloseWaveOutFile</font
    ></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call closes a wave file opened by the TextToSpeechOpenWaveOutFile call and
    returns to the startup state. The speech samples are then ignored or sent to
    an audio device, depending on the setting of the dwDeviceOptions parameter
    in the startup function</font
  >
</p>
<table width="504" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="19.05%">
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
      <td width="50.00%">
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
              >TextToSpeechCloseWaveOutFile</font
            ></b
          >
        </p>
      </td>
      <td width="30.95%">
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
              >(LPTTS_HANDLE_T phTTS)</font
            ></i
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="19.05%">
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
      <td width="34.52%">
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
      <td width="46.43%">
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
      <td width="19.05%">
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
      <td width="80.95%" colspan="2">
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
          >
            This call returns a value of type MMRESULT. The value is zero if the
            call is successful. The return value is one of the following
            constants:</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="53.57%" colspan="4">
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
      <td width="46.43%">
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
      <td width="53.57%" colspan="4">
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
      <td width="46.43%">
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
      <td width="53.57%" colspan="4">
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
      <td width="46.43%">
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
            >Failure to wait for pending speech, unable to update wave file
            header, or unable to close the wave file.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="53.57%" colspan="4">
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
      <td width="46.43%">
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
      <td width="53.57%" colspan="4">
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
      <td width="46.43%">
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
      <td width="19.05%">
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
      <td width="80.95%" colspan="2">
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
            >The application must call TextToSpeechOpenWaveOutFile before
            calling TextToSpeechCloseWaveOutFile.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="19.05%">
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
      <td width="80.95%" colspan="2">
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
      </td>
    </tr>
  </tbody>
</table>
