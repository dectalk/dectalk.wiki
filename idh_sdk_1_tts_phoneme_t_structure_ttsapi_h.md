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
      >TTS_PHONEME_T Structure (ttsapi.h)</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >This structure stores phoneme, stress, and syntactic codes of the speech
    sample.
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The following help topics provide a detailed list of these symbols:</font
  >
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <a href="idh_ref_3_phonemic_symbols_2.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a href="idh_ref_3_phonemic_symbols_2.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Phonemic Symbols</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <a href="idh_ref_3_stress_symbols.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a href="idh_ref_3_stress_symbols.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Stress Symbols</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font>
</p>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <a href="idh_ref_3_syntactic_symbols.md"
    ><img
      src="btn_mini.gif"
      border="0"
      height="14"
      width="14"
      alt="btn_mini.gif" /></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
  </font
  ><a href="idh_ref_3_syntactic_symbols.md"
    ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
      >Syntactic Symbols</font
    ></a
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt">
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
  typedef struct TTS_PHONEME_TAG <br />{ <br />
  // Phoneme, Stress or Syntactic symbols<br />
  DWORD dwPhoneme; <br /><br />
  // Indicates which sample in the memory buffer<br />
  // corresponds to the phoneme symbol<br />
  DWORD dwPhonemeSampleNumber; <br /><br />
  // Duration of phoneme symbol in milliseconds<br />
  DWORD dwPhonemeDuration<br /><br />
  DWORD dwReserved;<br />} TTS_PHONEME_T;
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
    >typedef TTS_PHONEME_T * LPTTS_PHONEME_T;</font
  >
</p>
