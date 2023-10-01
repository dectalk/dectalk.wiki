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
      >Initialization of Memory Buffers</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >A memory buffer is a </font
  ><a href="idh_sdk_1_tts_buffer_t_structure_ttsapi_h.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TTS_BUFFER_T</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    structure. This structure and the elements of its lpData, lpPhonemeArray,
    and lpIndexArray members must be </font
  ><i
    ><font
      size="2"
      style="
        font-family: &quot;Helvetica&quot;;
        font-size: 10pt;
        font-style: italic;
      "
      >allocated</font
    ></i
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >. (Note that these last two pointers can be set to NULL optionally if they
    are not used by the application.)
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
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The lpData element points to a byte array. The dwMaximumBufferLength must
    be set to the length of this array.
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
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >If the lpPhonemeArray element is set to NULL, then no phonemes are
    returned. Otherwise, the lpPhonemeArray element must point to an
    application-allocated array of structures of type </font
  ><a href="idh_sdk_1_tts_phoneme_t_structure_ttsapi_h.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TTS_PHONEME_T</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >. The length of this array must be copied into the
    dwMaximumNumberOfPhonemeChanges element.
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
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >If the lpIndexArray element is set to NULL, then no index marks are
    returned. Otherwise, the lpIndexArray element must point to an
    application-allocated array of structures of type </font
  ><a href="idh_sdk_1_tts_index_t_structure_ttsapi_h.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TTS_INDEX_T</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >. The length of this array must be copied into the
    dwMaximumNumberOfIndexChanges element.</font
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
  ><a href="tts_caps_t_structure_ttsapi_h.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >TTS_CAPS_T Structure (ttsapi.h)</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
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
  <font size="3" style="font-family: &quot;Symbol&quot;; font-size: 11pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><a href="idh_sdk_1_return_of_memory_buffers.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Return of Memory Buffers</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Return of Memory Buffers','idh_sdk_1_return_of_memory_buffers.htm','TTS_BUFFER_T Structure (ttsapi.h)','idh_sdk_1_tts_buffer_t_structure_ttsapi_h.htm');return false;"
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
    onclick="var e; if (parseInt(navigator.appVersion)>=4){e=event;}  if (parseInt(navigator.appVersion) >=2 &amp;&amp; typeof(PopupMenu_Invoke) == 'function') PopupMenu_Invoke(e,'','Return of Memory Buffers','idh_sdk_1_return_of_memory_buffers.htm','TTS_BUFFER_T Structure (ttsapi.h)','idh_sdk_1_tts_buffer_t_structure_ttsapi_h.htm');return false;"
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
