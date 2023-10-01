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
      >Say [:say]</font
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
      >Say</font
    ></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    command set when speaking begins. The Say command options are speak on end
    of clause (clause), speak on end of word (word), speak on end of letter
    (letter), and speak on end of line (line). This command is
    synchronous.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >In DECtalk Software each clause, word, or letter is spoken as it is queued.
    In word and letter mode, DECtalk Software does not need to wait for a clause
    terminator to begin speaking. Word mode is similar to letter mode except
    text is spoken a word at a time. A space after a character or string of
    characters causes that string to be spoken. This mode interacts with the
    Rate Selection command so you can increase or decrease the rate at which the
    text is spoken. In clause mode, speaking starts when DECtalk Software is
    sent a clause terminator (period, comma, exclamation point, or question
    mark) followed by a space. There is no time-out limit. This is the normal
    mode where text is spoken a phrase, clause, or sentence at a time. Clause
    mode is the default mode.</font
  >
</p>
<table width="390" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="36.92%">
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
      <td width="63.08%">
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
    </tr>
    <tr valign="top">
      <td width="36.92%">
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
      <td width="63.08%">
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
      <td width="36.92%">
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
      <td width="63.08%">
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
  </tbody>
</table>
<table width="384" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="37.50%">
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
      <td width="15.63%">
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
              >clause</font
            ></b
          >
        </p>
      </td>
      <td width="46.88%">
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
            >Speak on end of clause.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="37.50%">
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
      <td width="15.63%">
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
              >word</font
            ></b
          >
        </p>
      </td>
      <td width="46.88%">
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
            >Speak on end of word.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="37.50%">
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
      <td width="15.63%">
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
              >letter</font
            ></b
          >
        </p>
      </td>
      <td width="46.88%">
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
            >Speak on end of letter.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="37.50%">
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
      <td width="15.63%">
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
              >line</font
            ></b
          >
        </p>
      </td>
      <td width="46.88%">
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
            >Speak on end of line.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="37.50%">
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
      <td width="15.63%">
        <p
          align="left"
          style="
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
      <td width="46.88%">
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
      <td width="37.50%">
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
      <td width="62.50%" colspan="2">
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
      <td width="37.50%">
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
      <td width="62.50%" colspan="2">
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
            >[:say clause]</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="37.50%">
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
      <td width="62.50%" colspan="2">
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
      <td width="37.50%">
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
      <td width="62.50%" colspan="2">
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
            >[:say word]</font
          >
        </p>
      </td>
    </tr>
  </tbody>
</table>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-right: 18pt;
    margin-top: 6pt;
    margin-bottom: 6pt;
    text-indent: 180pt;
    text-align: left;
    border-top: 0.75pt solid black;
    border-bottom: 0.75pt solid black;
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
  ><br />In letter mode, the left bracket is spoken only after the next
  character is entered because DECtalk Software needs to know if this is the
  beginning of a new command.
</p>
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Additional Syntax Rules for DECtalk Software In-line Commands','additional_syntax_rules.htm','Changing voices using DECtalk Software in-line commands','idh_nt_apps_to_change_voices_using_voice_control_commands.htm','Comma Pause [:comma]','idh_ref_1_comma_pause_comma.htm','DECtalk Software In-Line Commands: Overview','idh_ref_1_dectalk_software_in_line_commands_overview.htm','Design Voice [:dv] Command','idh_sdk_3_design_voice_dv.htm','Dial Tones [:dial]','idh_ref_1_dial_tones_dial.htm','Error [:error]','idh_ref_1_error_error.htm','In-Line Voice Control Commands','voice_control_commands.htm','Index Mark [:index mark]','idh_ref_1_index_mark_index_mark.htm','Inserting DECtalk Software In-Line Commands (Syntax Rules)','idh_nt_apps_inserting_voice_control_commands_syntax_rules.htm','Log [:log]','idh_ref_1_log_log.htm','Mode [:mode]','idh_ref_1_mode_mode.htm','Name [:name]','idh_ref_1_voice_selection_voice.htm','Period Pause [:period]','idh_ref_1_period_pause_period.htm','Phoneme Interpretation [:phoneme]','idh_ref_1_phoneme_interpretation_phoneme.htm','Play Wave Files [:play]','idh_ref_1_play_wave_files_play.htm','Pronounce [:pronounce]','idh_ref_1_pronounce_pron.htm','Punctuation [:punct]','idh_ref_1_punctuation_punc.htm','Rate Selection [:rate]','idh_ref_1_rate_selection_rate.htm','Skip [:skip]','idh_ref_1_skip_skip_xx.htm','Sync [:sync]','idh_ref_1_sync_sync.htm','Tone [:tone]','idh_ref_1_tone_tone.htm','Volume [:volume]','idh_ref_1_volume_volume.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Additional Syntax Rules for DECtalk Software In-line Commands','additional_syntax_rules.htm','Changing voices using DECtalk Software in-line commands','idh_nt_apps_to_change_voices_using_voice_control_commands.htm','Comma Pause [:comma]','idh_ref_1_comma_pause_comma.htm','DECtalk Software In-Line Commands: Overview','idh_ref_1_dectalk_software_in_line_commands_overview.htm','Design Voice [:dv] Command','idh_sdk_3_design_voice_dv.htm','Dial Tones [:dial]','idh_ref_1_dial_tones_dial.htm','Error [:error]','idh_ref_1_error_error.htm','In-Line Voice Control Commands','voice_control_commands.htm','Index Mark [:index mark]','idh_ref_1_index_mark_index_mark.htm','Inserting DECtalk Software In-Line Commands (Syntax Rules)','idh_nt_apps_inserting_voice_control_commands_syntax_rules.htm','Log [:log]','idh_ref_1_log_log.htm','Mode [:mode]','idh_ref_1_mode_mode.htm','Name [:name]','idh_ref_1_voice_selection_voice.htm','Period Pause [:period]','idh_ref_1_period_pause_period.htm','Phoneme Interpretation [:phoneme]','idh_ref_1_phoneme_interpretation_phoneme.htm','Play Wave Files [:play]','idh_ref_1_play_wave_files_play.htm','Pronounce [:pronounce]','idh_ref_1_pronounce_pron.htm','Punctuation [:punct]','idh_ref_1_punctuation_punc.htm','Rate Selection [:rate]','idh_ref_1_rate_selection_rate.htm','Skip [:skip]','idh_ref_1_skip_skip_xx.htm','Sync [:sync]','idh_ref_1_sync_sync.htm','Tone [:tone]','idh_ref_1_tone_tone.htm','Volume [:volume]','idh_ref_1_volume_volume.htm');return false;"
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
