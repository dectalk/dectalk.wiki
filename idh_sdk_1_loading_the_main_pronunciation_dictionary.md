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
      >Loading the Main Dictionary (Dynamic or Static Engine)</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The TextToSpeechStartup call attempts to find the entry for the DECtalk
    Software main pronunciation dictionary in the registry at:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >REGISTRY KEY:
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >HKEY_LOCAL_MACHINE\SOFTWARE\DECtalk Software\DECtalk\</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
        letter-spacing: -0.25pt;
      "
      >version</font
    ></i
  ><font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >\</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
        letter-spacing: -0.25pt;
      "
      >lang lang</font
    ></i
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >Value: MainDict</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >and is set to value:
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >[user selected dir]\system\dtalk_</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
        letter-spacing: -0.25pt;
      "
      >language_code</font
    ></i
  ><font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >.dic</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Replace </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >version</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    using the format x.xx in the path designation with the current version
    number for the DECtalk Software, such as 4.60.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Replace</font
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
  </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >lang lang
    </font></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >with the designation for the appropriate language, such as</font
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    US </font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >for United States English,</font
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    FR </font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >for French,</font
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    GR </font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >for German,</font
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    LA </font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >for Latin American Spanish, or</font
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    UK </font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >for United Kingdom English, for example, </font
  ><font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >dtalk_us.dic</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >.
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >If the MainDict entry as specified in the registry entry cannot be found,
    then the TextToSpeechStartup call returns a value of MMSYSERR_ERROR. If the
    registry entry is missing, then the TextToSpeechStartup call defaults to
    looking in the applications default directory for </font
  ><font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >DTALK</font
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >_</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >language_code</font
    ></i
  ><font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >.DIC</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to be loaded as the main pronunciation dictionary.
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >If the main pronunciation dictionary fails to be loaded, then the
    TextToSpeechStartup call returns a value of MMSYSERR_ERROR.</font
  >
</p>
<p
  align="left"
  style="
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-align: left;
    border-top: 0.75pt solid black;
  "
>
  <a
    href="#"
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Building a User Dictionary','idh_nt_apps_to_build_a_user_dictionary.htm','Creating a User Dictionary (UNIX)','idh_sdk_1_creating_a_user_dictionary.htm','Creating a User Dictionary (Windows)','idh_sdk_1_creating_a_user_dictionary_2.htm','Dictionary Calls (Windows only)','idh_sdk_1_dictionary_functions_windows_only.htm','Loading a User Dictionary from the Speak Applet','idh_nt_apps_to_load_a_user_dictionary_from_the_dectalk_speak_applet.htm','Loading the Main Dictionary (Static Engine)','loading_the_main_dictionary_static_engine.htm','Loading the Main Dictionary (UNIX)','idh_sdk_1_loading_of_the_main_pronunciation_dictionary.htm','Loading the User Dictionary (UNIX)','idh_sdk_1_loading_of_the_user_dictionary.htm','Loading the User Dictionary (Windows)','idh_sdk_1_loading_the_user_dictionary.htm','Overview of the User Dictionary Build Tool','idh_nt_apps_overview_of_the_user_dictionary_build_tool.htm','Saving and Compiling the User Dictionary','idh_nt_apps_to_save_and_compile_the_user_dictionary.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Building a User Dictionary','idh_nt_apps_to_build_a_user_dictionary.htm','Creating a User Dictionary (UNIX)','idh_sdk_1_creating_a_user_dictionary.htm','Creating a User Dictionary (Windows)','idh_sdk_1_creating_a_user_dictionary_2.htm','Dictionary Calls (Windows only)','idh_sdk_1_dictionary_functions_windows_only.htm','Loading a User Dictionary from the Speak Applet','idh_nt_apps_to_load_a_user_dictionary_from_the_dectalk_speak_applet.htm','Loading the Main Dictionary (Static Engine)','loading_the_main_dictionary_static_engine.htm','Loading the Main Dictionary (UNIX)','idh_sdk_1_loading_of_the_main_pronunciation_dictionary.htm','Loading the User Dictionary (UNIX)','idh_sdk_1_loading_of_the_user_dictionary.htm','Loading the User Dictionary (Windows)','idh_sdk_1_loading_the_user_dictionary.htm','Overview of the User Dictionary Build Tool','idh_nt_apps_overview_of_the_user_dictionary_build_tool.htm','Saving and Compiling the User Dictionary','idh_nt_apps_to_save_and_compile_the_user_dictionary.htm');return false;"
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
