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
      >Registry Entry Information</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >OEM customers may install the 32-bit code for DECtalk Software, together
    with other application software, on an end-user computer system, without
    using the DECtalk installation software. In such cases, you need to make
    registry entries on the end-user system to enable DECtalk Software to work
    correctly with your application. When the DECtalk engine starts, it checks
    for licenses, descriptions, numbers of instances, and so on in the registry
    entries.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >An installation program that you create to install your application and the
    necessary components of DECtalk Software on an end-user system must set up
    registry entry information on the that system.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >In addition to installation considerations, you may also need registry
    entry information to resolve some kinds of errors. For example, the DECtalk
    software may report that the user dictionary is not found in the expected
    location. You can look up registry entry information in the following list
    to see how to interpret registry entries correctly and to see what registry
    entries have changed in the current version of DECtalk.</font
  >
</p>
<p
  align="center"
  style="
    margin-left: 72pt;
    margin-top: 0pt;
    margin-bottom: 6pt;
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
    >Earlier versions of DECtalk Software use </font
  ><b
    ><font
      size="1"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 9pt;
        font-weight: bold;
      "
      >DigitalEquipmentCorporation</font
    ></b
  ><font size="1" style="font-family: &quot;Helvetica&quot;; font-size: 9pt">
    in the registry entries, as follows:</font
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
  HKEY_LOCAL_MACHINE\SOFTWARE\DigitalEquipmentCorporation\DECtalk\<br />version\lang
  lang
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 6pt; margin-bottom: 6pt; text-align: left">
  <b
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >Registry Entry Formats and Locations</font
    ></b
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >[HKEY_LOCAL_MACHINE\SOFTWARE\DECtalk
    Software\Classes\CLSID\{clsidno}]</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"DECtalk_{lang}{lang}"="DECtalk TTS Engine {lang}{lang}"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >[HKEY_LOCAL_MACHINE\SOFTWARE\DECtalk
    Software\Classes\CLSID\{clsidno}\InprocServer32]</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >@="C:\WIN95\Speech\dtlkttse_{lang}{lang}.dll"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >[HKEY_LOCAL_MACHINE\SOFTWARE\DECtalk
    Software\Classes\Software\DECtalk\{version}</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"Version"="DECtalk MultLang version {version}</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"Language"="MULTI LANGUAGE"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >[HKEY_LOCAL_MACHINE\SOFTWARE\DECtalk
    Software\Microsoft\Windows\CurrentVersion\App Paths\{appname}.exe]</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"Path"="C:\Program Files\DECtalk\;C:\Program Files\DECtalk\Help"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >@="C:\Program Files\DECtalk\{appname}.exe"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >[HKEY_LOCAL_MACHINE\SOFTWARE\DECtalk
    Software\Microsoft\Windows\CurrentVersion\Uninstall\DECtalkDeinstKey]</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"UninstallString"="C:\WIN95\uninst.exe -f\"C:\Program
    Files\DECtalk\DeIsL6.isu\""</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"DisplayName"="DECtalk V{version}"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >[HKEY_LOCAL_MACHINE\SOFTWARE\DECtalk
    Software\Voice\TextToSpeech\Engine]</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"DECtalk_{lang}{lang}"="{clsidno}"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >[HKEY_LOCAL_MACHINE\SOFTWARE\DECtalk Software\DECtalk\{version}]</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"Company"="q"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"Installer"="q"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"LicUpdPwd"="{licpswd}"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"Lock_MGR"="2"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"Licenses"="{liccount}"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"MultiLang"="1"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >[HKEY_LOCAL_MACHINE\SOFTWARE\DECtalk
    Software\DECtalk\{version}\{lang}{lang}]</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"Version"="DECtalk {lang}{lang} version {version}"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"Language"="{langname}"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"MainDict"="C:\Program
    Files\DECtalk\{lang}{lang}\DTALK_{lang}{lang}.DIC"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >[HKEY_LOCAL_MACHINE\SOFTWARE\DECtalk Software\DECtalk\Langs]</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"US"="ENGLISH, US"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"DefaultLang"="UK"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"SP"="SPANISH"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"LA"="LATIN AMERICAN"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"GR"="GERMAN"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"UK"="ENGLISH, UK"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"FR"="FRENCH"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >[HKEY_CURRENT_USER\Software\DECtalk
    Software\DECtalk\{version}\{lang}{lang}]</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >"UserDict"="C:\Program
    Files\DECtalk\{lang}{lang}US\USER_{lang}{lang}.DIC"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 6pt; margin-bottom: 6pt; text-align: left">
  <b
    ><font
      size="3"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 11pt;
        font-weight: bold;
      "
      >Registry Entry Key</font
    ></b
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >Where </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >lang</font
    ></i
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
      >lang</font
    ></i
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    is "US", "UK", "SP", "LA" or "GR".</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;&nbsp;Quotation marks are not part of the value.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;Where </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >langname</font
    ></i
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    is the language name for a specific language:</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >lang</font
    ></i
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
      >lang</font
    ></i
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >langname</font
    ></i
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;US&nbsp;&nbsp; "ENGLISH, US"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;SP&nbsp;&nbsp; "SPANISH"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;LA&nbsp;&nbsp; "LATIN AMERICAN"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;GR&nbsp;&nbsp; "GERMAN"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;UK&nbsp;&nbsp; "ENGLISH, UK"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;FR&nbsp;&nbsp;&nbsp;"FRENCH"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;&nbsp;Quotation marks are not part of the value.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 36pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
  "
>
  &nbsp;
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;Where </font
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
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    is "4.60" or current version number.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;Where </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >appname</font
    ></i
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    is the name of an application using DECtalk.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;Where </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >licpswd</font
    ></i
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    is encrypted password for licenseu.exe program.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;Where </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >liccount</font
    ></i
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    is encrypted no. of authorized engine licenses.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;Where </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >clsidno</font
    ></i
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    is the CLSID numbers for a specific </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >lang</font
    ></i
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
      >lang</font
    ></i
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;</font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >lang</font
    ></i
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
      >lang</font
    ></i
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
      >clsidno</font
    ></i
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;"US"&nbsp; &nbsp;"{ED737300-8FCB-11ce-AB5D-00AA00590F2B}"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;"SP"&nbsp;&nbsp; "{99EE9560-A4A6-11d1-BEB2-0060083E8376}"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;"LA"&nbsp; &nbsp;"{99EE9550-A4A6-11d1-BEB2-0060083E8376}"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;"GR"&nbsp; &nbsp;"{99EE9570-A4A6-11d1-BEB2-0060083E8376}"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;"UK"&nbsp; &nbsp;"{99EE9540-A4A6-11d1-BEB2-0060083E8376}"</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;&nbsp;You must include the {} around the </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >clsidno</font
    ></i
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt">
    specified.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 0pt; text-align: left">
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >&nbsp;&nbsp;Quotation marks are not part of value.</font
  >
</p>
