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
      >Window Procedure Example
    </font></b
  >
</h1>
<p
  align="left"
  style="
    margin-left: 153.35pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135.35pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >static UINT uiID_Error_Message = 0;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153.35pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135.35pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >static UNIT uiID_Buffer_Message = 0;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153.35pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135.35pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >static UNIT uiID_Index_Message = 0;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153.35pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135.35pt;
    text-align: left;
  "
>
  &nbsp;
</p>
<p
  align="left"
  style="
    margin-left: 153.35pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135.35pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >// Window Procedure</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153.35pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135.35pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >VOID MyWndProc(LONG lParam1, LONG lParam2, DWORD dwCallbackParameter, UINT
    uiMsg)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >{</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;if (uiMsg == uiID_Error_Message)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;{</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;// lParam1 contains error code</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;// lParam2 contains value of MMRESULT</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;else if (uiMsg == uiID_Index_Message)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;{</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;// lParam2 contains index mark</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;else if (uiMsg == uiID_Buffer_Message)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;{</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;&nbsp;// lParam2 contains Pointer to buffer</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >}
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  &nbsp;
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >VOID main()</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >{</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;LPTTS_HANDLE_TAG phTTS;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;TextToSpeechStartupEx(&amp;phTTS, WAVE_MAPPER, REPORT_OPEN_ERROR,
    MyWndProc, 0);</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  &nbsp;
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;// Registering messages to report DECtalk asynchronous events</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;uiID_Error_Message =
    RegisterWindowMessage("DECtalkErrorMessage");</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;// Callback message is registered indicating index marks</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;uiID_Index_Message =
    RegisterWindowMessage("DECtalkIndexMessage");</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;// Callback message is registered indicating DECtalk has filled up an
    audio buffer</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >&nbsp;uiID_Buffer_Message =
    RegisterWindowMessage("DECtalkBufferMessage");</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 153pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  <font
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >}</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 171pt;
    margin-top: 3pt;
    margin-bottom: 1pt;
    text-indent: -135pt;
    text-align: left;
  "
>
  &nbsp;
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Buffer Messages','idh_sdk_1_buffer_messages.htm','Error Messages','idh_sdk_1_error_messages.htm','Index Mark Messages','idh_sdk_1_index_mark_messages.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Buffer Messages','idh_sdk_1_buffer_messages.htm','Error Messages','idh_sdk_1_error_messages.htm','Index Mark Messages','idh_sdk_1_index_mark_messages.htm');return false;"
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
