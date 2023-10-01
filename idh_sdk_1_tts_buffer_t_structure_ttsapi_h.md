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
      >TTS_BUFFER_T Structure (ttsapi.h)</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 3pt; margin-bottom: 3pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >This structure is allocated by the calling application and passed to the
    text-to-speech system through the TextToSpeechAddBuffer() call.</font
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
  typedef struct TTS_BUFFER_TAG <br />{ <br />
  LPSTR lpData;<br />
  LPTTS_PHONEME_T lpPhonemeArray;<br />
  LPTTS_INDEX_T lpIndexArray;<br />
  DWORD dwMaximumBufferLength;<br />
  DWORD dwMaximumNumberOfPhonemeChanges;<br />
  DWORD dwMaximumNumberOfIndexMarks;<br />
  DWORD dwBufferLength;<br />
  DWORD dwNumberOfPhonemeChanges;<br />
  DWORD dwNumberOfIndexMarks;<br />
  DWORD dwReserved; <br />} TTS_BUFFER_T;<br /><br />typedef TTS_BUFFER_T *
  LPTTS_BUFFER_T;
</p>
