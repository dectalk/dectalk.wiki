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
      >Building Sample Programs</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Sample programs can be created from the sources provided in </font
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >/usr/examples/dtk/dtsamples</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >. This section describes the procedure for building the sample programs.
    Before proceeding make sure that the DECtalk Software development kit has
    been installed.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 15.85pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -15.85pt;
    text-align: left;
  "
>
  <a
    href="idh_nt_apps_using_the_program_applets_to_learn_dectalk_software_basics.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    Click </font
  ><a
    href="idh_nt_apps_using_the_program_applets_to_learn_dectalk_software_basics.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >here</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to go to the help about using the DECtalk Software programming applets for
    more information on different components of DECtalk Software.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >1.</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Create a local directory in which you want to build the sample programs.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >2.</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Copy all the files in </font
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >/usr/examples/dtk/dtsamples </font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >into the directory that you just created.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >3.</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Generate a </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >Makefile</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    from the </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >Imakefile</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    by typing:</font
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
    >usr/bin/X11/xmkmf</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >4.</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Compile and link the sample application programs by typing the following
    command while still in the directory that you just created:
  </font>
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
    >make all
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 3pt;
    margin-bottom: 3pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >5.</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >After the make program completes successfully, the sample programs are
    ready to run.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >In addition to the sample programs you will also find some demo text files
    in your directory. These files demonstrate some of the DECtalk Software
    capabilities.
  </font>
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Avoiding Common Errors','idh_ref_2_avoiding_common_errors.htm','Developing an Electronic Mail-Reading Application','idh_ref_2_developing_an_electronic_mail_reading_application.htm','Header Files','idh_sdk_1_header_files.htm','Sample Programs (UNIX only)','idh_sdk_1_sample_programs_unix_only.htm','Sample Programs (Windows only)','idh_sdk_1_sample_programs_windows_only.htm','Using the TTS Server to Run DECtalk Software from Windows Applications','idh_nt_apps_running_dectalk_software_from_other_applications.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Avoiding Common Errors','idh_ref_2_avoiding_common_errors.htm','Developing an Electronic Mail-Reading Application','idh_ref_2_developing_an_electronic_mail_reading_application.htm','Header Files','idh_sdk_1_header_files.htm','Sample Programs (UNIX only)','idh_sdk_1_sample_programs_unix_only.htm','Sample Programs (Windows only)','idh_sdk_1_sample_programs_windows_only.htm','Using the TTS Server to Run DECtalk Software from Windows Applications','idh_nt_apps_running_dectalk_software_from_other_applications.htm');return false;"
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
