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
      >TTS_INDEX_T Structure (ttsapi.h)</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >This structure is used to store index marks defined by the Index Mark
    in-line command.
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
  <a href="idh_ref_1_index_mark_index_mark.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    Click </font
  ><a href="idh_ref_1_index_mark_index_mark.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >here</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
    to go to help on the Index Mark command for information on the syntax and
    uses of Index Marks.</font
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
  typedef struct TTS_INDEX_TAG <br />{ <br />
  // Index Mark value<br />
  DWORD dwIndexValue;<br /><br />
  // Indicates which sample in the memory buffer<br />
  // corresponds to the index mark value<br />
  DWORD dwIndexSampleNumber;<br /><br />
  DWORD dwReserved;<br />} TTS_INDEX_T;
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
    size="1"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 9pt;
      letter-spacing: -0.25pt;
    "
    >typedef TTS_INDEX_T * LPTTS_INDEX_T;</font
  >
</p>
