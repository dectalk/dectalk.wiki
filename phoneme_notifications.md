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
      >Phoneme Notifications</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Phoneme notifications are sent using the standard notification method
    (callback or message). The message identifier is the DECtalk_Visual_Message
    registered window message. The data portions of the message contain a
    structure that indicates the current phoneme, the next phoneme (not yet
    implemented), and the duration of the current phoneme.</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The callback (and message) parameters are as follows:</font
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
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >uiMsg</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >&nbsp;DECtalk_Visual_Message</font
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
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >lParam1</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >&nbsp;A DWORD that maps the dwData part of the PHONEME_TAG structure</font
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
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >lParam2</font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >&nbsp;The time, in system milliseconds (timeGetTime()), when the phoneme
    started</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The union PHONEME_TAG (from ttsapi.h) defines the data format for the
    phoneme part of the message. The following is included for reference, but
    the definitions always should be taken from ttsapi.h.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >typedef struct {</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;UCHAR&nbsp;cThisPhoneme;&nbsp;// current phoneme</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;UCHAR&nbsp;cNextPhoneme;&nbsp;// next phoneme, if known</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;WORD&nbsp;wDuration;&nbsp;&nbsp;// duration in milliseconds</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >} PHONEME_MARK;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  &nbsp;
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >typedef union {\</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;PHONEME_MARK pmData;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;DWORD dwData</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >} PHONEME_TAG</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 72pt;
    margin-top: 0pt;
    margin-bottom: 10pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  &nbsp;
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The cThisPhoneme and cNextPhoneme fields are ASCII printable
    single-character phoneme identifiers. The phoneme identifiers are specific
    to each language. The phoneme identifiers for cThisPhoneme and cNextPhoneme
    are as follows:</font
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
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><a href="phoneme_identifiers_and_phonemic_symbols_english.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >English Phoneme Identifiers</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  &nbsp;
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >An example callback routine to show phoneme notification is as
    follows:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >VOID TTSCallbackRoutine (LONG lParam1,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;&nbsp;LONG lParam2,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;&nbsp;DWORD dwInstanceParam,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;&nbsp;UINT uiMsg)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >{</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;PHONEME_TAG ptPhoneme;&nbsp;// place to put phoneme data..</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;ptPhoneme.dwData = lParam2;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;fprintf(fpLogfil,"{%ld} ",timeGetTime());</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;if (uiMsg == uiID_Index_Msg)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;{</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;fprintf(fpLogfil,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;" [Index] p1=%081x p2=%081x i=%081x",</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;lParam1, lParam2, dwInstanceParam);</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;// watch for index marks..</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;if (lParam2 == 1)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;uiSystemState = TEXT_STARTED;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;if (lParam2 == 2)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;uiSystemState = TEXT_DONE</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;else if (uiMsg == uiID_Error_Msg)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;{</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;fprintf(fpLogfil,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;" [Error] p1=%081x p2=%081x, i=%081x",</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;lParam1, lParam2, dwInstanceParam);</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;else if (uiMsg == uiID_Buffer_Msg)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;{</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;fprintf(fpLogfil,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;" [Buffer] p1=%081x p2=%081x, i=%081x",</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;lParam1, lParam2, dwInstanceParam);</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;else if (uiMsg == uiID_Visual_Msg)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;char szThisPhoneme[10]="";</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;char szNextPhoneme[10]="";</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;fprintf(fpLogfil,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;" [Visual] p1=%081x p2=%081x, i=%081x",</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;lParam1, lParam2, dwInstanceParam);</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;// decode it..</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;if (ptPhoneme.pmData.cThisPhoneme ==\0)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;{</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;// null</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;strcpy (szThisPhoneme,"&lt;null&gt;");</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;else</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;{
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;szThisPhoneme[0]=
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 126pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-indent: 18pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >ptPhoneme.pmData.cThisPhoneme;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;szThisPhoneme[1]=\0;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;if (ptPhoneme.pmData.cNextPhoneme ==\0)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;{</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;// null</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;strcpy (szNextPhoneme,"&lt;null&gt;");</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;else</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;{
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;szNextPhoneme[0]=
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 126pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-indent: 18pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >ptPhoneme.pmData.cThisPhoneme;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;szNextPhoneme[1]=\0;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;fprintf(fpLogfil,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;" time: %ld this:%s next:%s expected at %ld",</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;lParam1,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;szThisPhoneme,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;szNextPhoneme,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;timeGetTime()+ptPhoneme.pmData.wDuration);</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;else</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;{</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;fprintf(fpLogfil,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;" [??] msg=%081x, p1=%081x p2=%081x, i=%081x"</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;&nbsp;(DWORD)uiMsg, lParam1, lParam2,
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 72pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-indent: 36pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >dwInstanceParam);</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;fprintf(fpLogfil, "\n");</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 10pt;
    text-align: left;
    line-height: 10.5pt;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >}</font
  >
</p>
