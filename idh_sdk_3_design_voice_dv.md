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
      >Design Voice [:dv] Command</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >The nine built-in voices of DECtalk Software are distinguished from one
    another by a large set of speaker-definition options. Note that there is a
    tenth voice, called Val. Val is initalizes with the same voice as Paul, but
    can be used to save voice changes. Unlike the nine built-in voices that can
    be modified but not saved, Val can be used to store voice changes during a
    DECtalk Software session.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >Speakers can differ in sex, age, head size and shape, larynx size and
    behavior, pitch range, pitch and timing habits, dialect, and emotional
    state. DECtalk Software cannot approximate all of these options. Therefore,
    the range of distinguishable voices is limited, even though DECtalk Software
    has many speaker-definition options that can be modified.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >The Design Voice [:dv] command introduces the speaker-definition options
    and parameters that can be entered as a string or one at a time.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;HELVETICA&quot;; font-size: 10pt"
    >The following sections discuss speech production, acoustics, and
    perception. Some of the information is relatively technical, but the
    examples should make it possible for all developers to modify any option
    effectively and listen to the results.</font
  >
</p>
<table width="432" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="23.61%">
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >SYNTAX:</font
            ></b
          >
        </p>
      </td>
      <td width="76.39%" colspan="2">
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
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:dv XX YY]</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >OPTIONS:</font
            ></b
          >
        </p>
      </td>
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >ap</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_average_pitch_ap_and_pitch_range_pr.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Average pitch, in Hz</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >as</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_assertiveness_as.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Assertiveness, in %</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >b4</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_higher_formants_f4_f5_b4_and_b5.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Fourth formant bandwidth, in Hz</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >b5</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_higher_formants_f4_f5_b4_and_b5.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Fifth formant bandwidth, in Hz</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >bf</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_baseline_fall_bf.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Baseline fall, in Hz</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >br</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_breathiness_br.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Breathiness, in decibels (dB)</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >f4</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_higher_formants_f4_f5_b4_and_b5.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Fourth formant resonance frequency, in Hz</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >f5</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_higher_formants_f4_f5_b4_and_b5.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Fifth formant resonance frequency, in Hz</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >g1</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_cascade_vocal_tract_gains_g1_g2_g3_and_g4.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Gain of cascade formant resonator 1, in dB</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >g2</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_cascade_vocal_tract_gains_g1_g2_g3_and_g4.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Gain of cascade formant resonator 2, in dB</font
            ></a
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >g3</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_cascade_vocal_tract_gains_g1_g2_g3_and_g4.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Gain of cascade formant resonator 3, in dB</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >g4</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_cascade_vocal_tract_gains_g1_g2_g3_and_g4.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Gain of cascade formant resonator 4, in dB</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >g5</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_loudness_g5.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Loudness of the voice, in dB</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >gf</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_sound_source_gains_gv_gh_gf_and_gn.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Gain of frication source, in dB</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >gh</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_sound_source_gains_gv_gh_gf_and_gn.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Gain of aspiration source, in dB</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >gn</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_sound_source_gains_gv_gh_gf_and_gn.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Gain of nasalization, in dB</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >gv</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_sound_source_gains_gv_gh_gf_and_gn.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Gain of voicing source, in dB</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >hr</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_hat_rise_hr.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Hat rise, in Hz</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >hs</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_head_size_hs.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Head size, in %</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >la</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_laryngealization_la.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Laryngealization, in %</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >lx</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_lax_breathiness_lx.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Lax breathiness, in %</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >nf</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_nopen_fixed_nf.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Number of fixed samples of open glottis</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >pr</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_average_pitch_ap_and_pitch_range_pr.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Pitch range, in %</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >qu</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_quickness_qu.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Quickness, in %</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >ri</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_richness_ri.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Richness, in %</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >sm</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_smoothness_sm.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Smoothness, in %</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >sr</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_stress_rise_sr.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Stress rise, in Hz</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="12.95%">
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
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >sx</font
            ></b
          >
        </p>
      </td>
      <td width="63.44%">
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
          <a href="idh_sdk_3_sex_sx.md"
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >Sex 1 (male) or 0 (female)</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >PARAMETERS:</font
            ></b
          >
        </p>
      </td>
      <td width="76.39%" colspan="2">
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
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >See the individual options for detailed information about valid
            parameter values</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="23.61%">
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
      <td width="76.39%" colspan="2">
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
      <td width="23.61%">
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;HELVETICA&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >EXAMPLES:</font
            ></b
          >
        </p>
      </td>
      <td width="76.39%" colspan="2">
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
              font-family: &quot;HELVETICA&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >[:np][:dv ap 100] Change Pauls average pitch to be 100.</font
          >
        </p>
      </td>
    </tr>
  </tbody>
</table>
