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
      >Overview of the User Dictionary Build Tool</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <a href="idh_nt_apps_components_of_the_user_dictionary_build_tool.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font
    size="2"
    color="black"
    style="font-family: &quot;Helvetica&quot;; font-size: 10pt; color: black"
  >
    Click </font
  ><a href="idh_nt_apps_components_of_the_user_dictionary_build_tool.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >here</font
    ></a
  ><font
    size="2"
    color="black"
    style="font-family: &quot;Helvetica&quot;; font-size: 10pt; color: black"
  >
    for a graphic overview of the User Dictionary Build Tool.
  </font>
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The </font
  ><a
    href="javascript:BSSCPopup('idh_nt_apps_user_dictionary_builder.md');"
    onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >User Dictionary Build Tool</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    creates a loadable dictionary file (.dic) from a list of words and their
    corresponding pronunciations. The dictionary is loaded with a call to
    TextToSpeechLoadUserDictionary or from the File menu in the Speak Program
    applet.</font
  >
</p>
<table width="456" cellspacing="0" cellpadding="1">
  <tbody>
    <tr valign="top">
      <td width="55.82%">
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
              >Legend</font
            ></b
          >
        </p>
      </td>
      <td width="6.55%">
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
      <td width="37.63%">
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
      <td width="7.89%" colspan="4">
        <p
          align="left"
          style="margin-top: 2pt; margin-bottom: 2.5pt; text-align: left"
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
              >(1)</font
            ></b
          >
        </p>
      </td>
      <td width="92.11%">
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
            ><i
              ><font
                size="1"
                style="
                  font-family: &quot;Helvetica&quot;;
                  font-size: 9pt;
                  font-weight: bold;
                  font-style: italic;
                  letter-spacing: -0.25pt;
                "
                >Edit Window
              </font></i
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
            >In the edit window, enter word-pronunciation pairs that are not
            predefined or not pronounced as desired in the DECtalk Software user
            dictionary. A word-pronunciation pair is a word, followed by its </font
          ><a
            href="javascript:BSSCPopup('idh_nt_apps_phoneme.md');"
            onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >phonemic</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            spelling enclosed in square brackets.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="7.89%" colspan="4">
        <p
          align="left"
          style="margin-top: 2pt; margin-bottom: 2.5pt; text-align: left"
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
              >(2)</font
            ></b
          >
        </p>
      </td>
      <td width="92.11%">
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
            ><i
              ><font
                size="1"
                style="
                  font-family: &quot;Helvetica&quot;;
                  font-size: 9pt;
                  font-weight: bold;
                  font-style: italic;
                  letter-spacing: -0.25pt;
                "
                >File pull-down menu
              </font></i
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Open...
            </font></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >A pop-up dialog box that opens up a dictionary definition file </font
          ><a
            href="javascript:BSSCPopup('idh_nt_apps__tab_file.md');"
            onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
              >(*.tab).
            </font></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Close</font
            ></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            Closes the dictionary definition file. If the entries in the edit
            window have been modified, a dialog box pops up asking if you want
            to save changes.</font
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Compile Dictionary
            </font></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            Compiles the current file to a</font
          ><a
            href="javascript:BSSCPopup('idh_nt_apps__dic_file.md');"
            onmouseover="if ((parseInt(navigator.appVersion) >= 4) &amp;&amp; (typeof(BSPSPopupOnMouseOver) == 'function') ) BSPSPopupOnMouseOver(event);;"
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                letter-spacing: -0.25pt;
              "
            >
              .dic</font
            ></a
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            file with the same name.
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Save...
            </font></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >A pop-up dialog box that saves the file and calls the compiler to
            create a dictionary file (*.dic).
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Save as...
            </font></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >A pop-up dialog box that lets the user rename the file. This also
            calls the compiler to create a dictionary file (*.dic).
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Exit
            </font></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Exits the program, and if the entries in the edit window have been
            modified, a dialog box pops up asking if you want to save
            changes.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="7.89%" colspan="4">
        <p
          align="left"
          style="margin-top: 2pt; margin-bottom: 2.5pt; text-align: left"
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
              >(3)</font
            ></b
          >
        </p>
      </td>
      <td width="92.11%">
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
            ><i
              ><font
                size="1"
                style="
                  font-family: &quot;Helvetica&quot;;
                  font-size: 9pt;
                  font-weight: bold;
                  font-style: italic;
                  letter-spacing: -0.25pt;
                "
                >Edit pull-down menu
              </font></i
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Undo</font
            ></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            Undo the previous command.</font
          ><b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
            >
            </font
          ></b>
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Cut</font
            ></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            Cut the selected region.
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Copy</font
            ></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
          >
            Copy the selected region.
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Paste
            </font></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Paste the selected region.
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Delete
            </font></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Delete the selected region.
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Select All
            </font></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Select all of the word-pronunciation pairs from the edit window.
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
          <b
            ><font
              size="1"
              style="
                font-family: &quot;Helvetica&quot;;
                font-size: 9pt;
                font-weight: bold;
                letter-spacing: -0.25pt;
              "
              >Find</font
            ></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >... A pop-up dialog box that prompts you to search for selected
            text.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="7.89%" colspan="4">
        <p
          align="left"
          style="margin-top: 2pt; margin-bottom: 2.5pt; text-align: left"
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
              >(4)</font
            ></b
          >
        </p>
      </td>
      <td width="92.11%">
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
            ><i
              ><font
                size="1"
                style="
                  font-family: &quot;Helvetica&quot;;
                  font-size: 9pt;
                  font-weight: bold;
                  font-style: italic;
                  letter-spacing: -0.25pt;
                "
                >Translate Menu</font
              ></i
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
            >Translates selected text into phonemic spelling.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="7.89%" colspan="4">
        <p
          align="left"
          style="margin-top: 2pt; margin-bottom: 2.5pt; text-align: left"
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
              >(5)</font
            ></b
          >
        </p>
      </td>
      <td width="92.11%">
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
            ><i
              ><font
                size="1"
                style="
                  font-family: &quot;Helvetica&quot;;
                  font-size: 9pt;
                  font-weight: bold;
                  font-style: italic;
                  letter-spacing: -0.25pt;
                "
                >Help pull-down menu
              </font></i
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
          <b
            ><i
              ><font
                size="1"
                style="
                  font-family: &quot;Helvetica&quot;;
                  font-size: 9pt;
                  font-weight: bold;
                  font-style: italic;
                  letter-spacing: -0.25pt;
                "
              >
              </font></i></b
          ><font
            size="1"
            style="
              font-family: &quot;Helvetica&quot;;
              font-size: 9pt;
              letter-spacing: -0.25pt;
            "
            >Selects the online help.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="7.89%" colspan="4">
        <p
          align="left"
          style="margin-top: 2pt; margin-bottom: 2.5pt; text-align: left"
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
              >(6)</font
            ></b
          >
        </p>
      </td>
      <td width="92.11%">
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
            ><i
              ><font
                size="1"
                style="
                  font-family: &quot;Helvetica&quot;;
                  font-size: 9pt;
                  font-weight: bold;
                  font-style: italic;
                  letter-spacing: -0.25pt;
                "
                >Pronounce Word button</font
              ></i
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
            >When pressed, the selected text in the edit window is spoken. If a
            word-pronunciation pair is selected, the phonemic pronunciation is
            used. If only the word is selected, the currently stored
            pronunciation is used.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="7.89%" colspan="4">
        <p
          align="left"
          style="margin-top: 2pt; margin-bottom: 2.5pt; text-align: left"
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
              >(7)</font
            ></b
          >
        </p>
      </td>
      <td width="92.11%">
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
            ><i
              ><font
                size="1"
                style="
                  font-family: &quot;Helvetica&quot;;
                  font-size: 9pt;
                  font-weight: bold;
                  font-style: italic;
                  letter-spacing: -0.25pt;
                "
                >Next button</font
              ></i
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
            >When pressed, the next word-pronunciation pair in the list is
            spoken.</font
          >
        </p>
      </td>
    </tr>
    <tr valign="top">
      <td width="7.89%" colspan="4">
        <p
          align="left"
          style="margin-top: 2pt; margin-bottom: 2.5pt; text-align: left"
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
              >(8)</font
            ></b
          >
        </p>
      </td>
      <td width="92.11%">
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
            ><i
              ><font
                size="1"
                style="
                  font-family: &quot;Helvetica&quot;;
                  font-size: 9pt;
                  font-weight: bold;
                  font-style: italic;
                  letter-spacing: -0.25pt;
                "
                >Previous button</font
              ></i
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
            >When pressed, the previous word-pronunciation pair in the list is
            spoken.</font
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
    border-top: 0.5pt solid black;
  "
>
  <a
    href="#"
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Building a User Dictionary','idh_nt_apps_to_build_a_user_dictionary.htm','Creating a User Dictionary (UNIX)','idh_sdk_1_creating_a_user_dictionary.htm','Creating a User Dictionary (Windows)','idh_sdk_1_creating_a_user_dictionary_2.htm','Dictionary Calls (Windows only)','idh_sdk_1_dictionary_functions_windows_only.htm','Loading a User Dictionary from the Speak Applet','idh_nt_apps_to_load_a_user_dictionary_from_the_dectalk_speak_applet.htm','Loading the User Dictionary (UNIX)','idh_sdk_1_loading_of_the_user_dictionary.htm','Loading the User Dictionary (Windows)','idh_sdk_1_loading_the_user_dictionary.htm','Saving and Compiling the User Dictionary','idh_nt_apps_to_save_and_compile_the_user_dictionary.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Building a User Dictionary','idh_nt_apps_to_build_a_user_dictionary.htm','Creating a User Dictionary (UNIX)','idh_sdk_1_creating_a_user_dictionary.htm','Creating a User Dictionary (Windows)','idh_sdk_1_creating_a_user_dictionary_2.htm','Dictionary Calls (Windows only)','idh_sdk_1_dictionary_functions_windows_only.htm','Loading a User Dictionary from the Speak Applet','idh_nt_apps_to_load_a_user_dictionary_from_the_dectalk_speak_applet.htm','Loading the User Dictionary (UNIX)','idh_sdk_1_loading_of_the_user_dictionary.htm','Loading the User Dictionary (Windows)','idh_sdk_1_loading_the_user_dictionary.htm','Saving and Compiling the User Dictionary','idh_nt_apps_to_save_and_compile_the_user_dictionary.htm');return false;"
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        color: black;
        text-decoration: none;
      "
      >Related Topics</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
