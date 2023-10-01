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
      >Loading the Main Dictionary (Static Engine)</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The TextToSpeechStartup</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    call attempts to find the dictionary in the home directory of the statically
    linked application. If that fails, the TextToSpeechStartup call then looks
    in the defined PATH of the Windows OS. The file name in either case is </font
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
      >lang lang</font
    ></i
  ><font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >.DIC. </font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >If the PATH look up fails, then the value from the registry entry for the
    static engine is used. The registry entry for the static engine is:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >REGISTRY KEY:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 5pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >HKEY_LOCAL_MACHINE\SOFTWARE\DECtalk Software\DECtalk\static\</font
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
    line-height: 10.5pt;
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Building a User Dictionary','idh_nt_apps_to_build_a_user_dictionary.htm','Creating a User Dictionary (UNIX)','idh_sdk_1_creating_a_user_dictionary.htm','Creating a User Dictionary (Windows)','idh_sdk_1_creating_a_user_dictionary_2.htm','Dictionary Calls (Windows only)','idh_sdk_1_dictionary_functions_windows_only.htm','Loading a User Dictionary from the Speak Applet','idh_nt_apps_to_load_a_user_dictionary_from_the_dectalk_speak_applet.htm','Loading the Main Dictionary (Dynamic Engine)','idh_sdk_1_loading_the_main_pronunciation_dictionary.htm','Loading the Main Dictionary (UNIX)','idh_sdk_1_loading_of_the_main_pronunciation_dictionary.htm','Loading the User Dictionary (UNIX)','idh_sdk_1_loading_of_the_user_dictionary.htm','Loading the User Dictionary (Windows)','idh_sdk_1_loading_the_user_dictionary.htm','Overview of the User Dictionary Build Tool','idh_nt_apps_overview_of_the_user_dictionary_build_tool.htm','Saving and Compiling the User Dictionary','idh_nt_apps_to_save_and_compile_the_user_dictionary.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Building a User Dictionary','idh_nt_apps_to_build_a_user_dictionary.htm','Creating a User Dictionary (UNIX)','idh_sdk_1_creating_a_user_dictionary.htm','Creating a User Dictionary (Windows)','idh_sdk_1_creating_a_user_dictionary_2.htm','Dictionary Calls (Windows only)','idh_sdk_1_dictionary_functions_windows_only.htm','Loading a User Dictionary from the Speak Applet','idh_nt_apps_to_load_a_user_dictionary_from_the_dectalk_speak_applet.htm','Loading the Main Dictionary (Dynamic Engine)','idh_sdk_1_loading_the_main_pronunciation_dictionary.htm','Loading the Main Dictionary (UNIX)','idh_sdk_1_loading_of_the_main_pronunciation_dictionary.htm','Loading the User Dictionary (UNIX)','idh_sdk_1_loading_of_the_user_dictionary.htm','Loading the User Dictionary (Windows)','idh_sdk_1_loading_the_user_dictionary.htm','Overview of the User Dictionary Build Tool','idh_nt_apps_overview_of_the_user_dictionary_build_tool.htm','Saving and Compiling the User Dictionary','idh_nt_apps_to_save_and_compile_the_user_dictionary.htm');return false;"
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
