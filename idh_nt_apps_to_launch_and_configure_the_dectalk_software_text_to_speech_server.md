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
      >To launch and configure the DECtalk Software Text-To-Speech Server
    </font></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <a href="idh_nt_apps_launching_and_configuring_the_dectalk_tts_server.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    Click </font
  ><a href="idh_nt_apps_launching_and_configuring_the_dectalk_tts_server.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >here</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to see a numbered graphic illustrating the following procedure.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >After you associate the DECtalk macro with a button (step 2), you must have
    the TTS (Text-To-Speech) server running before DECtalk will speak selected
    sections of text from an application. This section outlines how to start the
    TTS server and configure it for speaker selection, User dictionary
    selection, and speaking rate.
  </font>
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The TTS Server is launched by the Word macro and is displayed as a small
    window. You can control the speaking voice and speaking rate from the window
    pull down menu.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Applications can access the Text-To-Speech DDE server using the service
    name "TTSserver". The service topic names are "Speak", "LoadDictionary", and
    "UnloadDictionary". Each of these topics requires a string that is either
    text to be spoken (for topic "Speak") or a dictionary file string.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >To launch and configure the DECtalk Software Text-To-Speech Server:</font
  >
</p>
<table width="548" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="18.30%">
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
              >Task/Location</font
            ></b
          >
        </p>
      </td>
      <td width="10.49%">
        <p
          align="center"
          style="margin-top: 2.05pt; margin-bottom: 3.95pt; text-align: center"
        >
          &nbsp;
        </p>
      </td>
      <td width="37.58%">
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
              >Action</font
            ></b
          >
        </p>
      </td>
      <td width="33.63%">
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
              >Result</font
            ></b
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="17.91%" bgcolor="#e5e5e5">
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
            >Microsoft Word editing session</font
          >
        </p>
      </td>
      <td width="10.49%">
        <p
          align="left"
          style="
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
              >Step 1</font
            ></b
          >
        </p>
      </td>
      <td width="35.52%">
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
          Click the TTS Server icon you created when you associated your Word
          macro with a toolbar button. (1)<br /><br /><a
            href="idh_nt_apps_to_associate_a_macro_with_a_tool_bar_button.md"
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
            Click </font
          ><a href="idh_nt_apps_to_associate_a_macro_with_a_tool_bar_button.md"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >here</font
            ></a
          >
          to go to help on associating a macro with a toolbar button.) <br />
        </p>
      </td>
      <td width="36.07%" bgcolor="#e5e5e5">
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
            >The TTS Server dialog is displayed. </font
          ><font
            size="1"
            style="
              font-family: &quot;Courier&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >(2)</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="17.91%" bgcolor="#e5e5e5">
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
            >TTS Server dialog (2)</font
          >
        </p>
      </td>
      <td width="10.49%">
        <p
          align="left"
          style="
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
              >Step 2</font
            ></b
          >
        </p>
      </td>
      <td width="35.52%">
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
            >Pull down the Window menu</font
          >(3)<br /><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            and select Configure... </font
          ><font
            size="1"
            style="
              font-family: &quot;Courier&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >(4)</font
          ><br />
        </p>
      </td>
      <td width="36.07%" bgcolor="#e5e5e5">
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
            >The Change Settings dialog box is displayed. </font
          ><font
            size="1"
            style="
              font-family: &quot;Courier&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >(5)</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="17.91%" bgcolor="#e5e5e5">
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
            >Change Settings dialog box </font
          ><font
            size="1"
            style="
              font-family: &quot;Courier&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >(5)</font
          >
        </p>
      </td>
      <td width="10.49%">
        <p
          align="left"
          style="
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
              >Step 3</font
            ></b
          >
        </p>
      </td>
      <td width="35.52%">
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
            >Click the desired speaking voice and speaking rate. (6)</font
          >
        </p>
      </td>
      <td width="36.07%" bgcolor="#e5e5e5">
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
      <td width="17.91%" bgcolor="#e5e5e5">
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
      <td width="10.49%">
        <p
          align="left"
          style="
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
              >Step 4</font
            ></b
          >
        </p>
      </td>
      <td width="35.52%">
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
          Click the Test button (7) to preview your selections.<br />
        </p>
      </td>
      <td width="36.07%" bgcolor="#e5e5e5">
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
      <td width="17.91%" bgcolor="#e5e5e5">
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
      <td width="10.49%">
        <p
          align="left"
          style="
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
              >Step 5</font
            ></b
          >
        </p>
      </td>
      <td width="35.52%">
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
          Adjust the settings until you produce the desired result.<br />
        </p>
      </td>
      <td width="36.07%" bgcolor="#e5e5e5">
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
      <td width="17.91%" bgcolor="#e5e5e5">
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
      <td width="10.49%">
        <p
          align="left"
          style="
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
              >Step 6</font
            ></b
          >
        </p>
      </td>
      <td width="35.52%">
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
            >Click OK. (8)</font
          >
        </p>
      </td>
      <td width="36.07%" bgcolor="#e5e5e5">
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
          The selected settings will remain in effect as the default settings
          until they are changed. <br /><br />Note: In-line commands in selected
          text played through the TTS server will override the defaults.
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Associating a macro with a toolbar button','idh_nt_apps_to_associate_a_macro_with_a_tool_bar_button.htm','Creating a Word Macro and associating it with a file or template','idh_nt_apps_to_create_a_word_macro_and_associate_it_with_a_file_or_template.htm','Speaking text with the DECtalk TTS Server','idh_nt_apps_to_speak_text_with_the_dectalk_tts_server.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Associating a macro with a toolbar button','idh_nt_apps_to_associate_a_macro_with_a_tool_bar_button.htm','Creating a Word Macro and associating it with a file or template','idh_nt_apps_to_create_a_word_macro_and_associate_it_with_a_file_or_template.htm','Speaking text with the DECtalk TTS Server','idh_nt_apps_to_speak_text_with_the_dectalk_tts_server.htm');return false;"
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
