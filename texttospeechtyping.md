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
      >TextToSpeechTyping</font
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
      >TextToSpeechTyping
    </font></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >call speaks a single letter as quickly as possible, aborting any previously
    queued speech. This will be somewhat slower if TextToSpeechSpeak has been
    called since the last TextToSpeechTyping or TextToSpeechReset call.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >This call is primarily useful with the Access32 versions of DECtalk
    Software. This calls exists in non-Access32 versions, but is not
    particularly fast.</font
  >
</p>
<table width="498" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="19.28%">
        <h3
          align="left"
          style="
            font-size: 12pt;
            margin-top: 2pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <b
            ><font
              size="2"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 10pt;
                font-weight: bold;
              "
              >Syntax</font
            ></b
          >
        </h3>
      </td>
      <td width="34.94%">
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
            >void </font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechTyping</font
            ></b
          >
        </p>
      </td>
      <td width="45.78%">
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
              >(LPTTS_HANDLE_T phTTS, char cLetter)</font
            ></i
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="19.28%">
        <h3
          align="left"
          style="
            font-size: 12pt;
            margin-top: 2pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <b
            ><font
              size="2"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 10pt;
                font-weight: bold;
              "
              >Parameters</font
            ></b
          >
        </h3>
      </td>
      <td width="34.94%">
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
      <td width="45.78%">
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
      <td width="19.28%">
        <p
          align="right"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: right"
        >
          &nbsp;
        </p>
      </td>
      <td width="34.94%">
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
              >char cletter</font
            ></i
          >
        </p>
      </td>
      <td width="45.78%">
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
            >The letter to speak.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="19.28%">
        <h3
          align="left"
          style="
            font-size: 12pt;
            margin-top: 2pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <b
            ><font
              size="2"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 10pt;
                font-weight: bold;
              "
              >Return Value</font
            ></b
          >
        </h3>
      </td>
      <td width="34.94%">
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
            >None.</font
          >
        </p>
      </td>
      <td width="45.78%">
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
      <td width="19.28%"></td>
      <td width="34.94%">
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
      <td width="45.78%">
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
      <td width="19.28%">
        <h3
          align="left"
          style="
            font-size: 12pt;
            margin-top: 2pt;
            margin-bottom: 3pt;
            text-align: left;
          "
        >
          <b
            ><font
              size="2"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 10pt;
                font-weight: bold;
              "
              >Comments</font
            ></b
          >
        </h3>
      </td>
      <td width="80.72%" colspan="2">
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
            >This function should only be called only when the application is
            synthesizing directly to an audio device (not to memory or to a
            file).</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="19.28%"></td>
      <td width="80.72%" colspan="2">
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
  </tbody>
</table>
