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
      >Phoneme Interpretation [:phoneme]</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >When phoneme interpretation is set, the </font
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >Phoneme Interpretation</font
    ></b
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    command allows everything within brackets to be interpreted as phonemic
    text. All phoneme interpretation of text can be silenced by using the
    [:phoneme silent on] command. By default, the text is spoken without phoneme
    interpretation. This command is asynchronous.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >When you phonemicize text, simply put legal phoneme strings in brackets.
    Phoneme strings are sequences of </font
  ><a href="idh_ref_3_phonemic_symbols_2.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >phoneme symbols</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    .
  </font>
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Phoneme interpretation allows you to specify the preferred pronunciation of
    a word or phrase. It is important to note that this command sets the left
    bracket ( [ ) and right bracket ( ] ) characters as phoneme delimiters. When
    the user has the phoneme interpretation turned on [:phoneme on], all text
    and characters that appear between brackets are interpreted as phonemic text
    and is pronounced as such. For example, to say the word </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >associate</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >, simply embed the phonemic string [axs'owshiyeyt] in the text string. Note
    that the pronunciation of the phonemic string is different depending on
    whether phoneme interpretation is on or off.
  </font>
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >When phoneme interpretation is on, additional attributes can be associated
    with the phoneme text. These attributes include </font
  ><a href="idh_ref_3_tone_table.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >singing and musical tones</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >, </font
  ><a href="idh_ref_3_stress_symbols.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >stress symbols</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >, and </font
  ><a href="idh_ref_3_syntactic_symbols.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >syntactic symbols</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >.</font
  >
</p>
<p
  align="center"
  style="
    margin-left: 72pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-align: center;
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
  >
</p>
<p
  align="left"
  style="
    margin-left: 72pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-align: left;
    border-top: 0.75pt solid black;
    border-bottom: 0.75pt solid black;
    border-left: 0.75pt solid black;
    border-right: 0.75pt solid black;
  "
>
  <font size="1" style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
    >Arpabet mode is a 2-character system. All single character symbols must be
    followed by a space so that faulty translations do not occur. Consider the
    phonemic representation of "whitehorse," [* w ayt hxowr s ]. The letter "t"
    in this phonemic representation must be followed by a space, so that it is
    not interpreted as part of the phonemic symbol [th] in the representation of
    "whitehorse."</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 72pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-align: left;
    border-top: 0.75pt solid black;
    border-bottom: 0.75pt solid black;
    border-left: 0.75pt solid black;
    border-right: 0.75pt solid black;
  "
>
  <font size="1" style="font-family: &quot;Helvetica&quot;; font-size: 9pt"
    >Some older versions of DECtalk Software supported single characters in
    arpabet mode. Application programs written for use with those versions may
    fail to function correctly when used with DECtalk Software V4.6 and
    subsequent versions.</font
  >
</p>
<table width="468" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="30.77%">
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
              >SYNTAX:</font
            ></b
          >
        </p>
      </td>
      <td width="69.23%" colspan="2">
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
            >[:phoneme XX1 XX2 YY]
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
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
              >ABBREVIATION:</font
            ></b
          >
        </p>
      </td>
      <td width="69.23%" colspan="2">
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
            >[:phon XX1 XX2 YY]</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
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
              >ALTERNATE COMMAND:</font
            ></b
          >
        </p>
      </td>
      <td width="69.23%" colspan="2">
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
            >[:phoneme speak on] or [:phoneme on]</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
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
              >OPTIONS:</font
            ></b
          >
        </p>
      </td>
      <td width="16.67%">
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
              >arpabet</font
            ></b
          >
        </p>
      </td>
      <td width="52.56%">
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
            >Set phonemic interpretation to arpabet alphabet. (Currently, this
            option is the only alphabet allowed.)</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="16.67%">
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
              >speak</font
            ></b
          >
        </p>
      </td>
      <td width="52.56%">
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
            >If phoneme interpretation is on, speak encountered phonemes. Speak
            option is ignored if phoneme interpretation is off.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="16.67%">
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
              >silent</font
            ></b
          >
        </p>
      </td>
      <td width="52.56%">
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
            >If phoneme interpretation is on, do not speak encountered phonemes.
            Silent option is ignored if phoneme interpretation is off.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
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
              >PARAMETERS:</font
            ></b
          >
        </p>
      </td>
      <td width="16.67%">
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
              >on</font
            ></b
          >
        </p>
      </td>
      <td width="52.56%">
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
            >Set phoneme interpretation on</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="16.67%">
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
              >off</font
            ></b
          >
        </p>
      </td>
      <td width="52.56%">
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
            >Set phoneme interpretation off</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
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
              >DEFAULT:</font
            ></b
          >
        </p>
      </td>
      <td width="69.23%" colspan="2">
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
            >Phonetic interpretation is off</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="69.23%" colspan="2">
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
      <td width="30.77%">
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
              >EXAMPLES:</font
            ></b
          >
        </p>
      </td>
      <td width="69.23%" colspan="2">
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
            >[:phoneme arpabet speak on] [axsowshiyeyt] </font
          ><i
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-style: italic;
                letter-spacing: -0.25pt;
              "
              >associate</font
            ></i
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="69.23%" colspan="2">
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
            >[:phoneme speak on] [axsowshiyeyt] </font
          ><i
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-style: italic;
                letter-spacing: -0.25pt;
              "
              >associate</font
            ></i
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="69.23%" colspan="2">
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
            >[:phoneme on] [axsowshiyeyt] </font
          ><i
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-style: italic;
                letter-spacing: -0.25pt;
              "
              >associate</font
            ></i
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="69.23%" colspan="2">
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
            >[:phoneme speak off] [axsowshiyeyt] </font
          ><i
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-style: italic;
                letter-spacing: -0.25pt;
              "
              >pronounced as axsociate</font
            ></i
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="69.23%" colspan="2">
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
            >[:phoneme off] [axsowshiyeyt] </font
          ><i
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-style: italic;
                letter-spacing: -0.25pt;
              "
              >pronounced as axsociate</font
            ></i
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="69.23%" colspan="2">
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
            >[:phoneme silent off] [axsowshiyeyt]</font
          ><i
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-style: italic;
                letter-spacing: -0.25pt;
              "
            >
              pronounced as axsociate</font
            ></i
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="30.77%" style="border-bottom: 0.75pt solid black">
        <p
          align="left"
          style="
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          &nbsp;
        </p>
      </td>
      <td width="69.23%" colspan="2" style="border-bottom: 0.75pt solid black">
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
            >[:phoneme silent on] [axsowshiyeyt]</font
          ><i
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-style: italic;
                letter-spacing: -0.25pt;
              "
            >
              associate not spoken</font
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
  Note<br />Make sure that you use a right bracket ( ] ) to end the phonemic. If
  you do not, any normal text appearing after the phonemic will sound garbled.
  One right bracket is sufficient to close phonemic mode. It is sometimes useful
  to begin a text file with a right bracket ( ] ) to ensure that text is not
  interpreted phonemically. A command sequence consisting of a left bracket
  followed by a colon ( [: ) is always interpreted as the beginning of a
  command.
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Additional Syntax Rules for DECtalk Software In-line Commands','additional_syntax_rules.htm','Changing voices using DECtalk Software in-line commands','idh_nt_apps_to_change_voices_using_voice_control_commands.htm','Comma Pause [:comma]','idh_ref_1_comma_pause_comma.htm','DECtalk Software In-Line Commands: Overview','idh_ref_1_dectalk_software_in_line_commands_overview.htm','Design Voice [:dv] Command','idh_sdk_3_design_voice_dv.htm','Dial Tones [:dial]','idh_ref_1_dial_tones_dial.htm','Error [:error]','idh_ref_1_error_error.htm','Homograph Phonetics - (A)','idh_ref_3_homograph_phonetics_a.htm','Homograph Phonetics - (B-C)','idh_ref_3_homograph_phonetics_b_c.htm','Homograph Phonetics - (D-G)','idh_ref_3_homograph_phonetics_d_g.htm','Homograph Phonetics - (I-L)','idh_ref_3_homograph_phonetics_i_l.htm','Homograph Phonetics - (M-P)','idh_ref_3_homograph_phonetics_m_p.htm','Homograph Phonetics - (R)','idh_ref_3_homograph_phonetics_r.htm','Homograph Phonetics - (S-W)','idh_ref_3_homograph_phonetics_s_w.htm','In-Line Voice Control Commands','voice_control_commands.htm','Index Mark [:index mark]','idh_ref_1_index_mark_index_mark.htm','Inserting DECtalk Software In-Line Commands (Syntax Rules)','idh_nt_apps_inserting_voice_control_commands_syntax_rules.htm','Log [:log]','idh_ref_1_log_log.htm','Mode [:mode]','idh_ref_1_mode_mode.htm','Name [:name]','idh_ref_1_voice_selection_voice.htm','Period Pause [:period]','idh_ref_1_period_pause_period.htm','Phonemic Symbols - U.S. English','idh_ref_3_phonemic_symbols_2.htm','Phonemic Symbols Listed By Language','idh_ref_3_phonemic_symbols.htm','Play Wave Files [:play]','idh_ref_1_play_wave_files_play.htm','Pronounce [:pronounce]','idh_ref_1_pronounce_pron.htm','Punctuation [:punct]','idh_ref_1_punctuation_punc.htm','Rate Selection [:rate]','idh_ref_1_rate_selection_rate.htm','Say [:say]','idh_ref_1_say_say.htm','Skip [:skip]','idh_ref_1_skip_skip_xx.htm','Stress and Syntactic Symbols','idh_ref_3_stress_and_syntactic_symbols.htm','Stress Symbols','idh_ref_3_stress_symbols.htm','Sync [:sync]','idh_ref_1_sync_sync.htm','Syntactic Symbols','idh_ref_3_syntactic_symbols.htm','Tone [:tone]','idh_ref_1_tone_tone.htm','Tone Table','idh_ref_3_tone_table_2.htm','Volume [:volume]','idh_ref_1_volume_volume.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Additional Syntax Rules for DECtalk Software In-line Commands','additional_syntax_rules.htm','Changing voices using DECtalk Software in-line commands','idh_nt_apps_to_change_voices_using_voice_control_commands.htm','Comma Pause [:comma]','idh_ref_1_comma_pause_comma.htm','DECtalk Software In-Line Commands: Overview','idh_ref_1_dectalk_software_in_line_commands_overview.htm','Design Voice [:dv] Command','idh_sdk_3_design_voice_dv.htm','Dial Tones [:dial]','idh_ref_1_dial_tones_dial.htm','Error [:error]','idh_ref_1_error_error.htm','Homograph Phonetics - (A)','idh_ref_3_homograph_phonetics_a.htm','Homograph Phonetics - (B-C)','idh_ref_3_homograph_phonetics_b_c.htm','Homograph Phonetics - (D-G)','idh_ref_3_homograph_phonetics_d_g.htm','Homograph Phonetics - (I-L)','idh_ref_3_homograph_phonetics_i_l.htm','Homograph Phonetics - (M-P)','idh_ref_3_homograph_phonetics_m_p.htm','Homograph Phonetics - (R)','idh_ref_3_homograph_phonetics_r.htm','Homograph Phonetics - (S-W)','idh_ref_3_homograph_phonetics_s_w.htm','In-Line Voice Control Commands','voice_control_commands.htm','Index Mark [:index mark]','idh_ref_1_index_mark_index_mark.htm','Inserting DECtalk Software In-Line Commands (Syntax Rules)','idh_nt_apps_inserting_voice_control_commands_syntax_rules.htm','Log [:log]','idh_ref_1_log_log.htm','Mode [:mode]','idh_ref_1_mode_mode.htm','Name [:name]','idh_ref_1_voice_selection_voice.htm','Period Pause [:period]','idh_ref_1_period_pause_period.htm','Phonemic Symbols - U.S. English','idh_ref_3_phonemic_symbols_2.htm','Phonemic Symbols Listed By Language','idh_ref_3_phonemic_symbols.htm','Play Wave Files [:play]','idh_ref_1_play_wave_files_play.htm','Pronounce [:pronounce]','idh_ref_1_pronounce_pron.htm','Punctuation [:punct]','idh_ref_1_punctuation_punc.htm','Rate Selection [:rate]','idh_ref_1_rate_selection_rate.htm','Say [:say]','idh_ref_1_say_say.htm','Skip [:skip]','idh_ref_1_skip_skip_xx.htm','Stress and Syntactic Symbols','idh_ref_3_stress_and_syntactic_symbols.htm','Stress Symbols','idh_ref_3_stress_symbols.htm','Sync [:sync]','idh_ref_1_sync_sync.htm','Syntactic Symbols','idh_ref_3_syntactic_symbols.htm','Tone [:tone]','idh_ref_1_tone_tone.htm','Tone Table','idh_ref_3_tone_table_2.htm','Volume [:volume]','idh_ref_1_volume_volume.htm');return false;"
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
