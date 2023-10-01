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
      >Sync [:sync]</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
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
      >Sync</font
    ></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    command provides coordination between the application program and DECtalk
    Software. This command is synchronous.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Times&quot;; font-size: 10pt"
    >An application program can send data to DECtalk Software faster than
    DECtalk Software can speak it. Therefore, if the user needs to carry on a
    dialogue with the application program, the application program must be
    notified that DECtalk Software has finished speaking the text sent to
    it.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >When the program sends the command, DECtalk Software finishes speaking any
    pending text before processing the next text command. This command acts as a
    clause boundary, just the same as a comma, period, exclamation point,
    question mark, semicolon, or colon when followed by a space.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Some of the commands provided are asynchronous. To ensure that these
    commands are processed before the text following them, place a Sync command
    after the asynchronous command. In the case of the Pause command, it is
    recommended that a Sync command be placed before the Pause command to
    guarantee that all text preceding the Pause command is processed before the
    pause occurs.</font
  >
</p>
<table width="300" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="48.00%">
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >SYNTAX:</font
            ></b
          >
        </p>
      </td>
      <td width="52.00%">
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
    </tr>
    <tr valign="top">
      <td width="48.00%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
          "
        >
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >ABBREVIATION:</font
            ></b
          >
        </p>
      </td>
      <td width="52.00%">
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
            >none</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="48.00%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
          "
        >
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >ALTERNATE COMMAND:</font
            ></b
          >
        </p>
      </td>
      <td width="52.00%">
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
            >none</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="48.00%">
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >OPTIONS:</font
            ></b
          >
        </p>
      </td>
      <td width="52.00%">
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
            >none</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="48.00%">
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >PARAMETERS:</font
            ></b
          >
        </p>
      </td>
      <td width="52.00%">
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
            >none</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="48.00%">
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >DEFAULT:</font
            ></b
          >
        </p>
      </td>
      <td width="52.00%">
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
            >N/A</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="48.00%">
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
      <td width="52.00%">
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
    <tr valign="top">
      <td width="48.00%">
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >EXAMPLES:</font
            ></b
          >
        </p>
      </td>
      <td width="52.00%">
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
            >My name is Bill S [:sync]</font
          >
        </p>
      </td>
    </tr>
  </tbody>
</table>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Additional Syntax Rules for DECtalk Software In-line Commands','additional_syntax_rules.htm','Changing voices using DECtalk Software in-line commands','idh_nt_apps_to_change_voices_using_voice_control_commands.htm','Comma Pause [:comma]','idh_ref_1_comma_pause_comma.htm','DECtalk Software In-Line Commands: Overview','idh_ref_1_dectalk_software_in_line_commands_overview.htm','Design Voice [:dv] Command','idh_sdk_3_design_voice_dv.htm','Dial Tones [:dial]','idh_ref_1_dial_tones_dial.htm','Error [:error]','idh_ref_1_error_error.htm','In-Line Voice Control Commands','voice_control_commands.htm','Index Mark [:index mark]','idh_ref_1_index_mark_index_mark.htm','Inserting DECtalk Software In-Line Commands (Syntax Rules)','idh_nt_apps_inserting_voice_control_commands_syntax_rules.htm','Log [:log]','idh_ref_1_log_log.htm','Mode [:mode]','idh_ref_1_mode_mode.htm','Name [:name]','idh_ref_1_voice_selection_voice.htm','Period Pause [:period]','idh_ref_1_period_pause_period.htm','Phoneme Interpretation [:phoneme]','idh_ref_1_phoneme_interpretation_phoneme.htm','Play Wave Files [:play]','idh_ref_1_play_wave_files_play.htm','Pronounce [:pronounce]','idh_ref_1_pronounce_pron.htm','Punctuation [:punct]','idh_ref_1_punctuation_punc.htm','Rate Selection [:rate]','idh_ref_1_rate_selection_rate.htm','Say [:say]','idh_ref_1_say_say.htm','Skip [:skip]','idh_ref_1_skip_skip_xx.htm','Tone [:tone]','idh_ref_1_tone_tone.htm','Volume [:volume]','idh_ref_1_volume_volume.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Additional Syntax Rules for DECtalk Software In-line Commands','additional_syntax_rules.htm','Changing voices using DECtalk Software in-line commands','idh_nt_apps_to_change_voices_using_voice_control_commands.htm','Comma Pause [:comma]','idh_ref_1_comma_pause_comma.htm','DECtalk Software In-Line Commands: Overview','idh_ref_1_dectalk_software_in_line_commands_overview.htm','Design Voice [:dv] Command','idh_sdk_3_design_voice_dv.htm','Dial Tones [:dial]','idh_ref_1_dial_tones_dial.htm','Error [:error]','idh_ref_1_error_error.htm','In-Line Voice Control Commands','voice_control_commands.htm','Index Mark [:index mark]','idh_ref_1_index_mark_index_mark.htm','Inserting DECtalk Software In-Line Commands (Syntax Rules)','idh_nt_apps_inserting_voice_control_commands_syntax_rules.htm','Log [:log]','idh_ref_1_log_log.htm','Mode [:mode]','idh_ref_1_mode_mode.htm','Name [:name]','idh_ref_1_voice_selection_voice.htm','Period Pause [:period]','idh_ref_1_period_pause_period.htm','Phoneme Interpretation [:phoneme]','idh_ref_1_phoneme_interpretation_phoneme.htm','Play Wave Files [:play]','idh_ref_1_play_wave_files_play.htm','Pronounce [:pronounce]','idh_ref_1_pronounce_pron.htm','Punctuation [:punct]','idh_ref_1_punctuation_punc.htm','Rate Selection [:rate]','idh_ref_1_rate_selection_rate.htm','Say [:say]','idh_ref_1_say_say.htm','Skip [:skip]','idh_ref_1_skip_skip_xx.htm','Tone [:tone]','idh_ref_1_tone_tone.htm','Volume [:volume]','idh_ref_1_volume_volume.htm');return false;"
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
