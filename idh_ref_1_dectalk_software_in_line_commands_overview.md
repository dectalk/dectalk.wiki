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
      style="
        font-family: &quot;MS Sans Serif&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >DECtalk Software In-Line Commands: Overview</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >DECtalk Software includes in-line commands. In this documentation, DECtalk
    Software in-line commands are referred to as commands. You can use these
    commands to perform simple in-line operations, such as changing the speaking
    rate or speaking voice while DECtalk Software is speaking. Commands are
    inserted directly into the ASCII text that is sent to the synthesizer. The
    following table lists the DECtalk Software in-line commands and their
    associated functions.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >With phoneme interpretation, it is possible to control intonation and
    stress and to create special effects, such as singing. These symbols and
    special effects can be added into the ASCII text stream.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 15.85pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -15.85pt;
    text-align: left;
  "
>
  <a href="idh_ref_1_phoneme_interpretation_phoneme.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    For more information, click </font
  ><a href="idh_ref_1_phoneme_interpretation_phoneme.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >here</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to see the Phoneme Interpretation command.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >When you use several commands together, they might interact with each other
    and affect the output. If incorrect syntax is used in a command, the right
    bracket ( ] ) is ignored because it might be considered part of the illegal
    string. To avoid this situation, insert an extra right bracket ( ] ) in the
    command and use the Error command to enable the speaking of errors.</font
  >
</p>
<p
  align="left"
  style="
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
    border-top: 0.5pt solid black;
    border-bottom: 0.5pt solid black;
    border-left: 0.5pt solid black;
    border-right: 0.5pt solid black;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Unique abbreviations of command names and option names work reliably.
    However, 4-character abbreviations will be supported for future releases. A
    character abbreviation of less-than-four characters that works in the
    current release may not be unique in a future release. Only 4-character
    abbreviations, as shown in this documentation, will be supported for valid
    commands in future releases.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <i
    ><font
      size="2"
      color="black"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        color: black;
        font-style: italic;
      "
      >DECtalk Software In-Line Commands</font
    ></i
  >
</p>
<table width="498" cellspacing="0" cellpadding="3">
  <tbody>
    <tr valign="top">
      <td width="21.69%" bgcolor="#f2f2f2">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-top: 2.05pt;
            margin-bottom: 3.95pt;
            text-align: left;
          "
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
              >Command</font
            ></b
          >
        </p>
      </td>
      <td width="31.33%" bgcolor="#f2f2f2">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-top: 2.05pt;
            margin-bottom: 3.95pt;
            text-align: left;
          "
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
              >Syntax</font
            ></b
          >
        </p>
      </td>
      <td width="46.99%" bgcolor="#f2f2f2">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-top: 2.05pt;
            margin-bottom: 3.95pt;
            text-align: left;
          "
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
              >Function</font
            ></b
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_comma_pause_comma.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_ref_1_comma_pause_comma.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Comma Pause</font
            ></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:comma DD] or [:cp DD]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Inserts a comma pause into spoken text</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_sdk_3_design_voice_dv.md"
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
          ><a href="idh_sdk_3_design_voice_dv.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Design Voice</font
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
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:dv XX YY]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Customizes a DECtalk Software voice by selecting and setting
            speaker-definition options.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_dial_tones_dial.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_ref_1_dial_tones_dial.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Dial Tones</font
            ></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:dial YY]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Dials telephone numbers</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_error_error.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_ref_1_error_error.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Error</font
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
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:error XX]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Sets the error mode for a module</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_index_mark_index_mark.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_ref_1_index_mark_index_mark.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Index Mark</font
            ></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:index mark DD]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Inserts marks, which are recognized by the application, into
            text</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_log_log.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_ref_1_log_log.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Log</font
            ></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:log XX YY]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Sets logging modes for the module</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_mode_mode.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_ref_1_mode_mode.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Mode</font
            ></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:mode XX YY]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Allows words and symbols to be interpreted for special use</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_voice_selection_voice.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_ref_1_voice_selection_voice.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Name</font
            ></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:name XX]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Selects a built-in DECtalk Software voice</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_period_pause_period.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_ref_1_period_pause_period.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Period Pause</font
            ></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:period DD] or [:pp DD]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Inserts a pause equivalent to a period in a sentence into spoken
            text</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_phoneme_interpretation_phoneme.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_ref_1_phoneme_interpretation_phoneme.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Phoneme Interpretation</font
            ></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:phoneme XX1 XX2 YY]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Allows everything within brackets to be interpreted as phonemic
            text</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <u
            ><font
              size="1"
              color="green"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                color: green;
                text-decoration: underline;
                letter-spacing: -0.25pt;
              "
              >Pitch</font
            ></u
          >
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:pitch DD]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Raises by the value specified the frequency of uppercase letters
            spoken in typing mode.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_play_wave_files_play.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_ref_1_play_wave_files_play.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Play Wave Files</font
            ></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:play &lt;file&gt;]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Plays wave files embedded in text strings</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_pronounce_pron.md"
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
          ><a href="idh_ref_1_pronounce_pron.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Pronounce</font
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
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:pronounce XX]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Speaks alternate, primary, or proper noun pronunciation of a
            word</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_punctuation_punc.md"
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
          ><a href="idh_ref_1_punctuation_punc.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Punctuation</font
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
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:punct XX]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Turns punctuation on and off</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_rate_selection_rate.md"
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
          ><a href="idh_ref_1_rate_selection_rate.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Rate Selection</font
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
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:rate DD]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Selects speed at which text is spoken</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_say_say.md"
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
          ><a href="idh_ref_1_say_say.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Say</font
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
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:say XX]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Allows DECtalk Software to speak words before they are queued</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_skip_skip_xx.md"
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
          ><a href="idh_ref_1_skip_skip_xx.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Skip</font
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
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:skip XX]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Allows users to skip specified parts of the test
            pre-processing</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_sync_sync.md"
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
          ><a href="idh_ref_1_sync_sync.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Sync</font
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
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:sync]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Synchronizes activity between DECtalk Software and an application
            program</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_tone_tone.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_ref_1_tone_tone.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Tone</font
            ></a
          >
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:tone DD, DD]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Creates tones of a specified length and frequency</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <a href="idh_ref_1_volume_volume.md"
            ><img
              src="btn_mini.gif"
              border="0"
              height="14"
              width="14"
              alt="btn_mini.gif" /></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font
          ><a href="idh_ref_1_volume_volume.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Volume</font
            ></a
          ><font
            size="1"
            color="black"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              color: black;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:volume XX DD] or [:volume XX DD1 DD2]</font
          >
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          <font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Sets the volume</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="21.69%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="31.33%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="46.99%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
    </tr>
  </tbody>
</table>
<p
  align="center"
  style="
    margin-left: 18pt;
    margin-right: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: center;
    border-top: 0.75pt solid black;
    border-left: 0.75pt solid black;
    border-right: 0.75pt solid black;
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
      >Note</font
    ></b
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-right: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    border-bottom: 0.75pt solid black;
    border-left: 0.75pt solid black;
    border-right: 0.75pt solid black;
  "
>
  <font size="1" style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
    >Commands are not synchronous unless otherwise stated. In order to make a
    command synchronous, you may use the [:sync] command to achieve
    synchronization. See the </font
  ><a href="idh_ref_1_sync_sync.md"
    ><font size="1" style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
      >Sync command</font
    ></a
  ><font size="1" style="font-family: &quot;Helvetica&quot;; font-size: 9pt">
    for more information.</font
  >
</p>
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
<p
  align="left"
  style="
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
    border-top: 0.75pt solid black;
  "
>
  <a
    href="#"
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Assertiveness, as','idh_sdk_3_assertiveness_as.htm','Average Pitch, ap, and Pitch Range, pr','idh_sdk_3_average_pitch_ap_and_pitch_range_pr.htm','Baseline Fall, bf','idh_sdk_3_baseline_fall_bf.htm','Breathiness, br','idh_sdk_3_breathiness_br.htm','Cascade Vocal Tract Gains, g1, g2, g3, and g4','idh_sdk_3_cascade_vocal_tract_gains_g1_g2_g3_and_g4.htm','Changing Gender and Head Size','idh_sdk_3_changing_gender_and_head_size.htm','Changing Pitch and Intonation','idh_sdk_3_changing_pitch_and_intonation.htm','Changing Relative Gains and Avoiding Overloads','idh_sdk_3_changing_relative_gains_and_avoiding_overloads.htm','Changing Voice Quality','idh_sdk_3_changing_voice_quality.htm','Hat Rise, hr','idh_sdk_3_hat_rise_hr.htm','Head Size, hs','idh_sdk_3_head_size_hs.htm','Higher Formants, f4, f5, b4, and b5','idh_sdk_3_higher_formants_f4_f5_b4_and_b5.htm','Laryngealization, la','idh_sdk_3_laryngealization_la.htm','Lax Breathiness, lx','idh_sdk_3_lax_breathiness_lx.htm','Loudness, g5','idh_sdk_3_loudness_g5.htm','Nopen Fixed, nf','idh_sdk_3_nopen_fixed_nf.htm','Quickness, qu','idh_sdk_3_quickness_qu.htm','Richness, ri','idh_sdk_3_richness_ri.htm','Save, save','idh_sdk_3_save_save.htm','Saving Changes as Val\'s Voice','idh_sdk_3_saving_changes_to_val_s_voice.htm','Sex, sx','idh_sdk_3_sex_sx.htm','Smoothness, sm','idh_sdk_3_smoothness_sm.htm','Sound Source Gains, gv, gh, gf, and gn','idh_sdk_3_sound_source_gains_gv_gh_gf_and_gn.htm','Stress Rise, sr','idh_sdk_3_stress_rise_sr.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Assertiveness, as','idh_sdk_3_assertiveness_as.htm','Average Pitch, ap, and Pitch Range, pr','idh_sdk_3_average_pitch_ap_and_pitch_range_pr.htm','Baseline Fall, bf','idh_sdk_3_baseline_fall_bf.htm','Breathiness, br','idh_sdk_3_breathiness_br.htm','Cascade Vocal Tract Gains, g1, g2, g3, and g4','idh_sdk_3_cascade_vocal_tract_gains_g1_g2_g3_and_g4.htm','Changing Gender and Head Size','idh_sdk_3_changing_gender_and_head_size.htm','Changing Pitch and Intonation','idh_sdk_3_changing_pitch_and_intonation.htm','Changing Relative Gains and Avoiding Overloads','idh_sdk_3_changing_relative_gains_and_avoiding_overloads.htm','Changing Voice Quality','idh_sdk_3_changing_voice_quality.htm','Hat Rise, hr','idh_sdk_3_hat_rise_hr.htm','Head Size, hs','idh_sdk_3_head_size_hs.htm','Higher Formants, f4, f5, b4, and b5','idh_sdk_3_higher_formants_f4_f5_b4_and_b5.htm','Laryngealization, la','idh_sdk_3_laryngealization_la.htm','Lax Breathiness, lx','idh_sdk_3_lax_breathiness_lx.htm','Loudness, g5','idh_sdk_3_loudness_g5.htm','Nopen Fixed, nf','idh_sdk_3_nopen_fixed_nf.htm','Quickness, qu','idh_sdk_3_quickness_qu.htm','Richness, ri','idh_sdk_3_richness_ri.htm','Save, save','idh_sdk_3_save_save.htm','Saving Changes as Val\'s Voice','idh_sdk_3_saving_changes_to_val_s_voice.htm','Sex, sx','idh_sdk_3_sex_sx.htm','Smoothness, sm','idh_sdk_3_smoothness_sm.htm','Sound Source Gains, gv, gh, gf, and gn','idh_sdk_3_sound_source_gains_gv_gh_gf_and_gn.htm','Stress Rise, sr','idh_sdk_3_stress_rise_sr.htm');return false;"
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
