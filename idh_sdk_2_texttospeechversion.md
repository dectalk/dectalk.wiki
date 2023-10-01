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
      >TextToSpeechVersion</font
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
      >TextToSpeechVersion</font
    ></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call requests version information from DECtalk Software and enables an
    application to thest for DAPI compatability. Upon return, a text buffer may
    be set. A numerically encoded version number is returned as an unsigned long
    integer.</font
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
      <td width="36.14%">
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
            >DWORD </font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >TexttoSpeechVersion</font
            ></b
          >
        </p>
      </td>
      <td width="44.58%">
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
              >(LPSTR *VersionStr)</font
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
      <td width="36.14%">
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
              >LPSTR *VersionStr</font
            ></i
          >
        </p>
      </td>
      <td width="44.58%">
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
            >The address of a pointer to an array of chars, or null for no text
            information</font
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
            >This call returns an unsigned long integer (DWORD) encoded with
            both DAPI build version and the DECtalk Software version number. The
            encoding is as follows:</font
          >
        </p>
        <p
          align="left"
          style="
            margin-left: 36pt;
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
            >DECtalk Major Version&nbsp;Bits 31-24</font
          >
        </p>
        <p
          align="left"
          style="
            margin-left: 36pt;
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
            >DECtalk Minor Version&nbsp;Bits 23-16</font
          >
        </p>
        <p
          align="left"
          style="
            margin-left: 36pt;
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
            >DAPI Major Version&nbsp;&nbsp;Bits 15-8</font
          >
        </p>
        <p
          align="left"
          style="
            margin-left: 36pt;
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
            >DAPI Minor Version&nbsp;&nbsp;Bits 7-0</font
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
            >If the DAPI Major Version is not the same as the DAPI Major Version
            the application was compiled with, the DAPI is no longer compatible
            and the application may easily crash during further calls into the
            DAPI.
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
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >If the DAPI Minor Version is lower than the version of the DAPI the
            application was compiled with, some features which are expected may
            not be callal or present in the DAPI.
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
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >For safety, users should do the following check:</font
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
          &nbsp;if (DAPI_Major_Version!=Build_Majot_Version) Error();<br />&nbsp;if
          (DAPI_Minor_Version&lt;Build_Minor_Version) Error();<br />&nbsp;success();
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
            >This allows your application to catch a majority of incompatability
            bugs that could arise from DECtalk Software version
            mismatching.</font
          >
        </p>
      </td>
    </tr>
  </tbody>
</table>
