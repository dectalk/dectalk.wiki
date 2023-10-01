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
      >Introduction to the DECtalk Software API</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >This Help introduces the DECtalk Software API (DAPI) and explains how to
    use the API to write application programs. This API has been designed to be
    extensible for future text-to-speech growth while still being easy to use.
    The current DECtalk Software implementation supports multiple instances of
    DECtalk Software per processor.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >The DECtalk Software API functions give you a flexible method for
    manipulating the various parameters of DECtalk Software functionality from
    within your application. These calls perform a wide range of tasks
    associated with the text-to-speech system and are listed by function below.
  </font>
</p>
<p
  align="center"
  style="
    margin-left: 18pt;
    margin-right: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: center;
    border-top: 0.75pt solid black;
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
      >Note (Windows Only)</font
    ></b
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-right: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    border-bottom: 0.75pt solid black;
    border-left: 0.75pt solid black;
    border-right: 0.75pt solid black;
  "
>
  <font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
    >In addition to the DAPI, DECtalk Software supports the Microsoft Speech API
    (SAPI) for Windows 95/98/ME/NT/2000 systems and SAPI Version 5.0 for Windows
    98/ME/NT/2000 systems. This allows DECtalk Software to work as an OLE server
    in any OLE application environment. Information about SAPI is available in
    the Microsoft Developer Network (MSDN) CD-ROM under the </font
  ><i
    ><font
      size="1"
      style="font-family: &quot;Arial&quot;; font-size: 9pt; font-style: italic"
      >Microsoft Software Development Kit (SDK).
    </font></i
  ><font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
    >See </font
  ><a href="supported_sapi_functions.md"
    ><font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt"
      >Supported SAPI Functions (Windows 95/98/ME/NT/2000 Only)</font
    ></a
  ><font size="1" style="font-family: &quot;Arial&quot;; font-size: 9pt">
    for a list of SAPI functions supported by DECtalk Software. For more
    information or documentation on SAPI, contact Microsoft.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <b
    ><i
      ><font
        size="2"
        color="black"
        style="
          font-family: &quot;Helvetica&quot;;
          font-size: 10pt;
          color: black;
          font-weight: bold;
          font-style: italic;
        "
        >Text-To-Speech Calls by Category</font
      ></i
    ></b
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <a href="idh_sdk_1_core_api_functions_1.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a href="idh_sdk_1_core_api_functions_1.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Core API Calls</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <a href="idh_sdk_1_audio_output_control_functions_1.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a href="idh_sdk_1_audio_output_control_functions_1.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Audio Output Control</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <a href="idh_sdk_1_blocking_synchronization_function_1.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a href="idh_sdk_1_blocking_synchronization_function_1.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Blocking Synchronization</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <a href="idh_sdk_1_control_and_status_functions_1.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a href="idh_sdk_1_control_and_status_functions_1.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Control and Status</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <a href="idh_sdk_1_special_text_to_speech_modes_1.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a href="idh_sdk_1_special_text_to_speech_modes_1.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Special Text-To-Speech Modes</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <a href="idh_sdk_1_loading_and_unloading_a_user_dictionary_1.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a href="idh_sdk_1_loading_and_unloading_a_user_dictionary_1.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Loading and Unloading a User Dictionary</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
