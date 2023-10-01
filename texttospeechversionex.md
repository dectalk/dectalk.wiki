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
      >TextToSpeechVersionEx</font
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
      >TextToSpeechVersionEx
    </font></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >call returns information about the currently running version of DECtalk
    Software.</font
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
      <td width="43.37%">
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
            >ULONG </font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >TextToSpeechVersionEx</font
            ></b
          >
        </p>
      </td>
      <td width="37.35%">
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
              >(LPVERSION_INFO *ver)</font
            ></i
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
              >Parameters</font
            ></b
          >
        </h3>
      </td>
      <td width="39.85%">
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
              >LPVERSION_INFO *ver</font
            ></i
          >
        </p>
      </td>
      <td width="40.87%">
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
            >The address of a pointer to an array of characters with version
            information. The VERSION_INFO structure is as follows:</font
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
            >&nbsp;DWORD&nbsp;StructSize;</font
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
            >&nbsp;DWORD&nbsp;StructVersion;</font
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
            >&nbsp;WORD&nbsp;DLLVersion;</font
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
            >&nbsp;WORD&nbsp;DTalkVersion;</font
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
            >&nbsp;LPSTR&nbsp;VerString;</font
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
            >&nbsp;LPSTR&nbsp;Language;</font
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
            >&nbsp;DWORD&nbsp;Features;</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="19.28%">
        <p
          align="left"
          style="margin-top: 3pt; margin-bottom: 3pt; text-align: left"
        >
          &nbsp;
        </p>
      </td>
      <td width="39.85%">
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
      <td width="40.87%">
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
              >Return Value</font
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
            >This call returns an unsigned long integer (ULONG) with the size of
            the VERSION_INFO structure. The return value is zero if the call is
            NOT successful. No other error information is available.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="19.28%"></td>
      <td width="39.76%">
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
      <td width="40.96%">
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
              >Example</font
            ></b
          >
        </h3>
      </td>
      <td width="80.72%" colspan="2">
        <p
          align="left"
          style="margin-top: 2pt; margin-bottom: 2.5pt; text-align: left"
        >
          &nbsp;
        </p>
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 1pt; text-align: left"
        >
          <font
            size="1"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >BOOL IsDECtalkMLInstalled(void) {</font
          >
        </p>
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 1pt; text-align: left"
        >
          <font
            size="1"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >&nbsp;LPVERSION_INFO verinfo;</font
          >
        </p>
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 1pt; text-align: left"
        >
          &nbsp;
        </p>
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 1pt; text-align: left"
        >
          <font
            size="1"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >&nbsp;TextToSpeechVersionEx(&amp;verinfo);</font
          >
        </p>
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 1pt; text-align: left"
        >
          <font
            size="1"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >&nbsp;if (ver-&gt;Features &amp; TTS_FEATS_MULTILANG) return
            TRUE;</font
          >
        </p>
        <p
          align="left"
          style="margin-top: 0pt; margin-bottom: 1pt; text-align: left"
        >
          <font
            size="1"
            style="
              font-family: &quot;Courier New&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >&nbsp;return FALSE;</font
          >
        </p>
        <p
          align="left"
          style="
            margin-right: 5.05pt;
            margin-top: 3pt;
            margin-bottom: 3pt;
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
            >}</font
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
