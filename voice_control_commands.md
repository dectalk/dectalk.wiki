<h1
  align="left"
  style="font-size: 12pt; margin-top: 4pt; margin-bottom: 6pt; text-align: left"
>
  <b
    ><font
      size="2"
      style="font-family: &quot;Arial&quot;; font-size: 10pt; font-weight: bold"
      >In-Line Voice Control Commands</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >DECtalk Software</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    includes in-line commands that control voice characteristics. You can use
    these commands to perform simple voice-control operations, such as changing
    the speaking rate or speaking voice while </font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >DECtalk Software</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    is speaking.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >In-line commands can be inserted into the text entered into the text window
    available in most application supplied with DECtalk Software. In-line
    commands also can be included in data buffers passed to the DECtalk Software
    Dynamic Link Libraries (DLLs) by way of various TextToSpeech...() API calls.
    For more information, see the </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >DECtalk Software Reference Guide</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >DECtalk Software</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    also has voice-control commands to modify the characteristics of each voice,
    control intonation and stress within written text, or to create special
    effects, such as singing.
  </font>
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >In-line commands have special syntax rules and components that you need to
    use when you insert them into files. A few simple commands and command
    components are illustrated below. Refer to the </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >DECtalk Software Reference Guide</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    for more information on in-line commands</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >.</font
    ></i
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <b
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >In-Line Command Components</font
    ></b
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <img
    src="ebx_1388151752.gif"
    border="0"
    height="91"
    width="322"
    alt="ebx_1388151752.gif"
  />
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
<table width="194" cellspacing="0" cellpadding="1" style="margin-left: 18pt">
  <tbody>
    <tr valign="top">
      <td width="100.00%">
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Arial&quot;;
                font-size: 9pt;
                font-weight: bold;
              "
              >Legend</font
            ></b
          >
        </p>
      </td>
    </tr>
  </tbody>
</table>
<table width="474" cellspacing="0" cellpadding="1" style="margin-left: 18pt">
  <tbody>
    <tr valign="top">
      <td width="12.66%">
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
          <font
            size="3"
            style="font-family: &quot;Wingdings&quot;; font-size: 11pt"
            ></font
          >
        </p>
      </td>
      <td width="87.34%">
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
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >All commands are inserted into ASCII text files, begin with a
            colon, and are always inserted between brackets. (The command here
            tells </font
          ><font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >DECtalk Software</font
          ><font
            size="1"
            style="font-family: &quot;Arial&quot;; font-size: 9pt"
          >
            to speak this line at 150 words per minute.) Most commands can have
            parameters (For example, : rate 150 = rate of 150 words per minute).
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="12.66%">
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
          <font
            size="3"
            style="font-family: &quot;Wingdings&quot;; font-size: 11pt"
            ></font
          >
        </p>
      </td>
      <td width="87.34%">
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
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >Two or more commands can be inserted after each other by enclosing
            each command within a set of square brackets. (For example, the </font
          ><i
            ><font
              size="1"
              style="
                font-family: &quot;Arial&quot;;
                font-size: 9pt;
                font-style: italic;
              "
              >rate</font
            ></i
          ><font
            size="1"
            style="font-family: &quot;Arial&quot;; font-size: 9pt"
          >
            and </font
          ><i
            ><font
              size="1"
              style="
                font-family: &quot;Arial&quot;;
                font-size: 9pt;
                font-style: italic;
              "
              >voice selection</font
            ></i
          ><font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >s are shown here.)</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="12.66%">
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
          <font
            size="3"
            style="font-family: &quot;Wingdings&quot;; font-size: 11pt"
            ></font
          >
        </p>
      </td>
      <td width="87.34%">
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
          <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >Phonetic spellings of words can be included also. Phonetic
            spellings are enclosed within a set of square brackets. (For
            example, [</font
          ><font
            size="1"
            style="
              font-family: &quot;Arial&quot;;
              font-size: 9pt;
              letter-spacing: 0.25pt;
            "
            >r  iyl iy] for </font
          ><i
            ><font
              size="1"
              style="
                font-family: &quot;Arial&quot;;
                font-size: 9pt;
                font-style: italic;
                letter-spacing: 0.25pt;
              "
              >really</font
            ></i
          ><font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
            >) Note: if you want to use phonetic spelling, you must use the
            [:phoneme arpabet speak on] command to turn on recognition of
            phonetic spelling.
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="12.66%">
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
      </td>
      <td width="87.34%">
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
      </td>
    </tr>
  </tbody>
</table>
