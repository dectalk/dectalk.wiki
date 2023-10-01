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
      >Creating a Word Macro and associating it with a file or template</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <a href="idh_nt_apps_creating_a_word_macro.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    Click </font
  ><a href="idh_nt_apps_creating_a_word_macro.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >here</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to see a numbered graphic illustrating the following procedure.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The first step in running DECtalk Software from a Microsoft Word document
    is creating the Word macro that links Word and DECtalk through the Dynamic
    Data Exchange (DDE) server. You only have to create this macro once and
    associate it with a button, hot key, or menu command. If you make the macro
    part of a permanent .dot (template) file, DECtalk Software will always be
    available when you edit a document associated with that template.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >To create a Word macro:</font
  >
</p>
<table width="531" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="18.06%">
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
      <td width="10.84%">
        <p
          align="center"
          style="margin-top: 2.05pt; margin-bottom: 3.95pt; text-align: center"
        >
          &nbsp;
        </p>
      </td>
      <td width="33.86%">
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
      <td width="37.25%">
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
      <td width="18.06%" bgcolor="#e5e5e5">
        <p
          align="left"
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
            >Word dialog</font
          >
        </p>
      </td>
      <td width="10.84%">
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
      <td width="33.86%">
        <p
          align="left"
          style="
            margin-left: 5.05pt;
            margin-right: 5.05pt;
            margin-top: 2pt;
            margin-bottom: 2.5pt;
            text-align: left;
            line-height: 10.5pt;
          "
        >
          Select Macro from the Tools Menu. (1)<br />
        </p>
      </td>
      <td width="37.25%" bgcolor="#e5e5e5">
        <p
          align="left"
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
            >The Macro dialog box is displayed. </font
          ><font
            size="1"
            style="
              font-family: &quot;Courier&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >(2)</font
          ><font
            size="1"
            style="
              font-family: &quot;Wingdings&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
          </font>
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="18.06%" bgcolor="#e5e5e5">
        <p
          align="left"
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
            >Macro dialog box </font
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
      <td width="10.84%">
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
      <td width="33.86%">
        <p
          align="left"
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
            >Enter the name of the macro you are going to create. </font
          >(3)<br />
        </p>
      </td>
      <td width="37.25%" bgcolor="#e5e5e5">
        <p
          align="left"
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
      <td width="18.06%" bgcolor="#e5e5e5">
        <p
          align="left"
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
            >Macro dialog box </font
          >(2)<br />
        </p>
      </td>
      <td width="10.84%">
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
      <td width="33.86%">
        <p
          align="left"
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
            >Click the Create button. </font
          ><font
            size="1"
            style="
              font-family: &quot;Courier&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >(4)</font
          >
        </p>
      </td>
      <td width="37.25%" bgcolor="#e5e5e5">
        <p
          align="left"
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
            >The Macro creation window is displayed.</font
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
  </tbody>
</table>
<table width="597" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="16.06%" bgcolor="#e5e5e5">
        <p
          align="left"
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
            >Macro creation window </font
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
      <td width="9.64%">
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
      <td width="74.30%">
        <p
          align="left"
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
            >Insert the following macro: (Note: you can open the </font
          ><i
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-style: italic;
                letter-spacing: -0.25pt;
              "
              >word.txt
            </font></i
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            file located in the \DECTALK\ directory, copy it, and paste it into
            the Word macro.)</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
            >Sub MAIN</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
            >If AppIsRunning("TTSsrv") = 0 Then</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            Shell "TTSSRV.EXE", 0</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            rightNow = Now()</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            diffTime = 0</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            Print "Starting DECtalk Server"</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            WaitCursor 1</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            While diffTime &lt; 0.00003</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            diffTime = Now() - rightNow</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            Wend</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            WaitCursor 0</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            Print " "</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            If AppIsRunning("TTSsrv") = 0 Then</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            MsgBox("Cannot find TTSSRV.EXE in the path", "Speak", 0)</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            Goto FINIS</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            End If</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
            >End If</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            channel = DDEInitiate("TTSserver", "Speak")</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            If channel = 0 Then</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            MsgBox("Unable to connect to TTSSRV.EXE", "Speak", 0)</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            Goto FINIS</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            Else</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            DDEPoke channel, "Speak", Selection$()</font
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
          <font
            size="1"
            style="font-family: &quot;Courier New&quot;; font-size: 9pt"
          >
            DDETerminate channel</font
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
          FINIS:<br />End Sub<br />
        </p>
      </td>
    </tr>
  </tbody>
</table>
<table width="531" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="18.06%" bgcolor="#e5e5e5">
        <p
          align="left"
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
            >File pull-down menu.
          </font>
        </p>
      </td>
      <td width="10.84%">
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
      <td width="34.70%">
        <p
          align="left"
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
            >On the File menu, click Close (6). Click Yes (7) when you are asked
            if you want to keep changes to the macro.</font
          >
        </p>
      </td>
      <td width="36.41%" bgcolor="#e5e5e5">
        <p
          align="left"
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
            >The macro is created.</font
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Associating a macro with a toolbar button','idh_nt_apps_to_associate_a_macro_with_a_tool_bar_button.htm','Speaking text with the DECtalk TTS Server','idh_nt_apps_to_speak_text_with_the_dectalk_tts_server.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Associating a macro with a toolbar button','idh_nt_apps_to_associate_a_macro_with_a_tool_bar_button.htm','Speaking text with the DECtalk TTS Server','idh_nt_apps_to_speak_text_with_the_dectalk_tts_server.htm');return false;"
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
