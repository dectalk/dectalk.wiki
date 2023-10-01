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
      >Input Options</font
    ></b
  >
</h1>
<table width="474" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="28.09%">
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
            >-pre preText</font
          >
        </p>
      </td>
      <td width="71.91%">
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
            >Text to be passed to DECtalk Software before the normal input. The
            prefix text is "forced" out before the input text is read.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="28.09%">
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
            >-post postText</font
          >
        </p>
      </td>
      <td width="71.91%">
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
            >Text to be passed to DECtalk Software after the normal input.
          </font>
        </p>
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
            >This is useful for passing terminating commands to DECtalk Software
            that would normally not be part of the input. If the postfix text
            has spaces, it must be enclosed in quotes. An example would be
            "[:phoneme off]" or "The End".</font
          >
        </p>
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
            >The "normal" input is "forced" out before the postfix text is
            read.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="28.09%">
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
            >text</font
          >
        </p>
      </td>
      <td width="71.91%">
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
            >Text appearing on the command line is spoken. The text to be spoken
            can come either from the standard input or from the command
            line.</font
          >
        </p>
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
            >Anything on the command line that is not an option is interpreted
            as text, as will anything following it on the command line. In other
            words, text to be spoken must appear on the command line after all
            options.</font
          >
        </p>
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
            >If the *first* word in the text has a dash (-) or slash (/) as its
            first character, you must precede it with another dash or slash. For
            example, to tell DECtalk to say the number -123, you would type the
            following command:</font
          >
        </p>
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
            >SAY --123</font
          >
        </p>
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
            >This is necessary to avoid having </font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Say</font
            ></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            interpret the number as a command line option. If you embed DECtalk
            commands into your text, you must enclose them in quotes if they
            contain spaces.</font
          >
        </p>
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
            >This is because </font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Say</font
            ></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            treats each space-delimited command-line argument as a separate
            "word", while DECtalk commands must be processed as single "words"
            by the </font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Say</font
            ></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            program.</font
          >
        </p>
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
            >If no text is specified, </font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Say</font
            ></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            takes its input from the standard input. For example, you could have </font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Say</font
            ></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            speak a directory listing in Betty's voice by typing the
            following:</font
          >
        </p>
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: justify;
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
            >DIR | SAY -pre "[:nb]"</font
          >
        </p>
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
            >Or you could just type the command </font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Say</font
            ></b
          >
        </p>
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
            >and then enter text at the console. In this case, </font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Say</font
            ></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            speaks each line after you press Enter and exits after you press
            Ctrl/z. If you want </font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Say</font
            ></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            to take its input from a file, use file redirection as in the
            following example, which reads the file foo.txt in Harry's
            voice:</font
          >
        </p>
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
            >SAY -pre "[:nh]" &lt; FOO.TXT</font
          >
        </p>
      </td>
    </tr>
  </tbody>
</table>
