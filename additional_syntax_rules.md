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
      >Additional Syntax Rules for DECtalk Software In-line Commands</font
    ></b
  >
</h1>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >If the value in a [:dv] command is too low, DECtalk Software uses the
    minimum valid value. If the value is too high, it uses the maximum valid
    value.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >After you enter a command, that command applies to the remaining text until
    it is overridden by another command. For example, the command [:nk] invokes
    Kits voice on all entered text until you enter another voice-selection
    command.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Invalid commands are ignored. By setting the [:error speak] command, you
    can receive an </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >audible</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    warning that an invalid command has been entered.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Do not put arpabet parameters within the brackets for another
    command.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >DECtalk Software interprets text between brackets as </font
  ><a
    href="javascript:BSSCPopup('idh_nt_apps_phoneme.md');"
    onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >phonemes</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    only after the [:</font
  ><a
    href="javascript:BSSCPopup('idh_nt_apps_phoneme_arpabet_command.md');"
    onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >phoneme arpabet</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    speak on]</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
    >
    </font></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >command has been sent to the application. If [:phoneme arpabet speak on]
    has not been sent, DECtalk Software interprets the brackets and characters
    between them literally. The [:phoneme arpabet speak off] command must be
    sent with actual characters if you want to insert brackets in normal
    text.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 8pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >If the command [:phoneme arpabet speak on]</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
    >
    </font></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >is set and you forget the right bracket ( ] ), DECtalk Software attempts to
    interpret all text following the ASCII text as phonemes, skipping over
    illegal letter combinations. The resulting text sounds garbled. Enter a
    right bracket to fix this problem.</font
  >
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Changing voices using DECtalk Software in-line commands','idh_nt_apps_to_change_voices_using_voice_control_commands.htm','Comma Pause [:comma]','idh_ref_1_comma_pause_comma.htm','DECtalk Software In-Line Commands: Overview','idh_ref_1_dectalk_software_in_line_commands_overview.htm','Design Voice [:dv] Command','idh_sdk_3_design_voice_dv.htm','Dial Tones [:dial]','idh_ref_1_dial_tones_dial.htm','Error [:error]','idh_ref_1_error_error.htm','In-Line Voice Control Commands','voice_control_commands.htm','Index Mark [:index mark]','idh_ref_1_index_mark_index_mark.htm','Inserting DECtalk Software In-Line Commands (Syntax Rules)','idh_nt_apps_inserting_voice_control_commands_syntax_rules.htm','Log [:log]','idh_ref_1_log_log.htm','Mode [:mode]','idh_ref_1_mode_mode.htm','Name [:name]','idh_ref_1_voice_selection_voice.htm','Period Pause [:period]','idh_ref_1_period_pause_period.htm','Phoneme Interpretation [:phoneme]','idh_ref_1_phoneme_interpretation_phoneme.htm','Play Wave Files [:play]','idh_ref_1_play_wave_files_play.htm','Pronounce [:pronounce]','idh_ref_1_pronounce_pron.htm','Punctuation [:punct]','idh_ref_1_punctuation_punc.htm','Rate Selection [:rate]','idh_ref_1_rate_selection_rate.htm','Say [:say]','idh_ref_1_say_say.htm','Skip [:skip]','idh_ref_1_skip_skip_xx.htm','Sync [:sync]','idh_ref_1_sync_sync.htm','Tone [:tone]','idh_ref_1_tone_tone.htm','Volume [:volume]','idh_ref_1_volume_volume.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Changing voices using DECtalk Software in-line commands','idh_nt_apps_to_change_voices_using_voice_control_commands.htm','Comma Pause [:comma]','idh_ref_1_comma_pause_comma.htm','DECtalk Software In-Line Commands: Overview','idh_ref_1_dectalk_software_in_line_commands_overview.htm','Design Voice [:dv] Command','idh_sdk_3_design_voice_dv.htm','Dial Tones [:dial]','idh_ref_1_dial_tones_dial.htm','Error [:error]','idh_ref_1_error_error.htm','In-Line Voice Control Commands','voice_control_commands.htm','Index Mark [:index mark]','idh_ref_1_index_mark_index_mark.htm','Inserting DECtalk Software In-Line Commands (Syntax Rules)','idh_nt_apps_inserting_voice_control_commands_syntax_rules.htm','Log [:log]','idh_ref_1_log_log.htm','Mode [:mode]','idh_ref_1_mode_mode.htm','Name [:name]','idh_ref_1_voice_selection_voice.htm','Period Pause [:period]','idh_ref_1_period_pause_period.htm','Phoneme Interpretation [:phoneme]','idh_ref_1_phoneme_interpretation_phoneme.htm','Play Wave Files [:play]','idh_ref_1_play_wave_files_play.htm','Pronounce [:pronounce]','idh_ref_1_pronounce_pron.htm','Punctuation [:punct]','idh_ref_1_punctuation_punc.htm','Rate Selection [:rate]','idh_ref_1_rate_selection_rate.htm','Say [:say]','idh_ref_1_say_say.htm','Skip [:skip]','idh_ref_1_skip_skip_xx.htm','Sync [:sync]','idh_ref_1_sync_sync.htm','Tone [:tone]','idh_ref_1_tone_tone.htm','Volume [:volume]','idh_ref_1_volume_volume.htm');return false;"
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
