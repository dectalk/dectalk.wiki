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
      >Pitch [:pitch]</font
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
      >Pitch</font
    ></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    command raises, by the value specified, the frequency of uppercase letters
    spoken in typing mode using the typing table (spoken one letter at a time).
    The default frequency difference between spoken lowercase and uppercase
    letters is 35 Hz. The frequency difference enables users to distinguish
    between uppercase and lowercase letters. You can return the pitch increment
    for uppercase letters to the default value by specifying the command [:pitch
    35] or by restarting Speak.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Times&quot;; font-size: 10pt"
    >DECtalk adds the value of the argument, DD (in Hertz), as a pitch
    increment, to the uppercase letters in the next phoneme string it
    processes.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Times&quot;; font-size: 10pt"
    >However, the </font
  ><b
    ><font
      size="2"
      style="font-family: &quot;Times&quot;; font-size: 10pt; font-weight: bold"
      >Pitch</font
    ></b
  ><font size="2" style="font-family: &quot;Times&quot;; font-size: 10pt">
    command is asynchronous. Place a </font
  ><b
    ><font
      size="2"
      style="font-family: &quot;Times&quot;; font-size: 10pt; font-weight: bold"
      >Sync</font
    ></b
  ><font size="2" style="font-family: &quot;Times&quot;; font-size: 10pt">
    command in the character stream after the </font
  ><b
    ><font
      size="2"
      style="font-family: &quot;Times&quot;; font-size: 10pt; font-weight: bold"
      >Pitch</font
    ></b
  ><font size="2" style="font-family: &quot;Times&quot;; font-size: 10pt">
    command to ensure that the Pitch command is processed before the letters
    that follow it in the buffer you are using.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 72pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
  "
>
  &nbsp;
</p>
<table width="438" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="35.62%">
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
      <td width="64.38%">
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
            >[:pitch DD]</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="35.62%">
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
              >ABBREVIATION:</font
            ></b
          >
        </p>
      </td>
      <td width="64.38%">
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
      <td width="35.62%">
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
              >ALTERNATE COMMAND:</font
            ></b
          >
        </p>
      </td>
      <td width="64.38%">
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
      <td width="35.62%">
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
      <td width="64.38%">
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
      <td width="35.62%">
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
      <td width="64.38%">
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
            >frequency in hertz</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="35.62%">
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
              >DEFAULT VALUE:</font
            ></b
          >
        </p>
      </td>
      <td width="64.38%">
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
            >35</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="35.62%">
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
      <td width="64.38%">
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
      <td width="35.62%">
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
      <td width="64.38%">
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
            >[:pitch 60] bBcCdD [:pitch 35] eEfFgGhH</font
          >
        </p>
      </td>
    </tr>
  </tbody>
</table>
<p
  align="left"
  style="
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-align: left;
    border-top: 0.5pt solid black;
  "
>
  <a
    href="#"
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Additional Syntax Rules for DECtalk Software In-line Commands','additional_syntax_rules.htm','Changing voices using DECtalk Software in-line commands','idh_nt_apps_to_change_voices_using_voice_control_commands.htm','Comma Pause [:comma]','idh_ref_1_comma_pause_comma.htm','DECtalk Software In-Line Commands: Overview','idh_ref_1_dectalk_software_in_line_commands_overview.htm','Design Voice [:dv] Command','idh_sdk_3_design_voice_dv.htm','Dial Tones [:dial]','idh_ref_1_dial_tones_dial.htm','Error [:error]','idh_ref_1_error_error.htm','In-Line Voice Control Commands','voice_control_commands.htm','Index Mark [:index mark]','idh_ref_1_index_mark_index_mark.htm','Inserting DECtalk Software In-Line Commands (Syntax Rules)','idh_nt_apps_inserting_voice_control_commands_syntax_rules.htm','Log [:log]','idh_ref_1_log_log.htm','Mode [:mode]','idh_ref_1_mode_mode.htm','Name [:name]','idh_ref_1_voice_selection_voice.htm','Period Pause [:period]','idh_ref_1_period_pause_period.htm','Phoneme Interpretation [:phoneme]','idh_ref_1_phoneme_interpretation_phoneme.htm','Play Wave Files [:play]','idh_ref_1_play_wave_files_play.htm','Pronounce [:pronounce]','idh_ref_1_pronounce_pron.htm','Punctuation [:punct]','idh_ref_1_punctuation_punc.htm','Rate Selection [:rate]','idh_ref_1_rate_selection_rate.htm','Say [:say]','idh_ref_1_say_say.htm','Skip [:skip]','idh_ref_1_skip_skip_xx.htm','Sync [:sync]','idh_ref_1_sync_sync.htm','Tone [:tone]','idh_ref_1_tone_tone.htm','Volume [:volume]','idh_ref_1_volume_volume.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Additional Syntax Rules for DECtalk Software In-line Commands','additional_syntax_rules.htm','Changing voices using DECtalk Software in-line commands','idh_nt_apps_to_change_voices_using_voice_control_commands.htm','Comma Pause [:comma]','idh_ref_1_comma_pause_comma.htm','DECtalk Software In-Line Commands: Overview','idh_ref_1_dectalk_software_in_line_commands_overview.htm','Design Voice [:dv] Command','idh_sdk_3_design_voice_dv.htm','Dial Tones [:dial]','idh_ref_1_dial_tones_dial.htm','Error [:error]','idh_ref_1_error_error.htm','In-Line Voice Control Commands','voice_control_commands.htm','Index Mark [:index mark]','idh_ref_1_index_mark_index_mark.htm','Inserting DECtalk Software In-Line Commands (Syntax Rules)','idh_nt_apps_inserting_voice_control_commands_syntax_rules.htm','Log [:log]','idh_ref_1_log_log.htm','Mode [:mode]','idh_ref_1_mode_mode.htm','Name [:name]','idh_ref_1_voice_selection_voice.htm','Period Pause [:period]','idh_ref_1_period_pause_period.htm','Phoneme Interpretation [:phoneme]','idh_ref_1_phoneme_interpretation_phoneme.htm','Play Wave Files [:play]','idh_ref_1_play_wave_files_play.htm','Pronounce [:pronounce]','idh_ref_1_pronounce_pron.htm','Punctuation [:punct]','idh_ref_1_punctuation_punc.htm','Rate Selection [:rate]','idh_ref_1_rate_selection_rate.htm','Say [:say]','idh_ref_1_say_say.htm','Skip [:skip]','idh_ref_1_skip_skip_xx.htm','Sync [:sync]','idh_ref_1_sync_sync.htm','Tone [:tone]','idh_ref_1_tone_tone.htm','Volume [:volume]','idh_ref_1_volume_volume.htm');return false;"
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
