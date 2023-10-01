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
      style="
        font-family: &quot;MS Sans Serif&quot;;
        font-size: 10pt;
        font-weight: bold;
      "
      >Email Mode Example</font
    ></b
  >
</h1>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >When Mode is set to email,</font
  ><font
    size="2"
    style="font-family: &quot;Times New Roman&quot;; font-size: 10pt"
  >
  </font
  ><font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >[:mode email on], email parsing rules are activated to find e-mail headers,
    to determine which e-mail headers to speak, and to find e-mail text..</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 6pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >The specific text strings at the start of a line that initiate e-mail
    header mode are, as follows:</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >From:</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >Return-Path:</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >%======Internet</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 36pt;
    margin-top: 0pt;
    margin-bottom: 6pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >Message-ID:
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 6pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >In e-mail header mode, the DECtalk text pre-processor goes into
    line-by-line processing.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 6pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >In e-mail header mode, the text lines saved for text pre-processing are the
    text lines that start with the following:</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >Sent:</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >Date:</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >Subject: Re:
  </font>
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >Subject:</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >From:</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >To:</font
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
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >cc: or CC:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 36pt;
    margin-top: 0pt;
    margin-bottom: 6pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >------ Forwarded Message</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 6pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >In e-mail header mode, each text line saved for text pre-processing gets a
    pause added at the end of the line.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 6pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >When DECtalk detects an empty line while still in e-mail header mode,
    DECtalk goes into e-mail text processing mode. An empty line is a line that
    has a &lt;Return/Enter&gt; only.
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 6pt;
    text-indent: -18pt;
    text-align: left;
  "
>
  <font size="2" style="font-family: &quot;Symbol&quot;; font-size: 10pt"
    >·</font
  ><span
    style="font-size:8pt; font-family='Times New Roman'; letter-spacing=0pt; font-weight=normal;"
    >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span
  ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >In e-mail text processing mode&nbsp;, DECtalk does the regular text
    pre-processing and checks for another possible e-mail header that starts
    with </font
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >%======Internet</font
  ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt"
    >. If the text string </font
  ><font size="2" style="font-family: &quot;Courier New&quot;; font-size: 10pt"
    >%======Internet</font
  ><font size="2" style="font-family: &quot;Arial&quot;; font-size: 10pt">
    is found, DECtalk goes into e-mail header mode. This step is for UNIX e-mail
    only.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The [:mode email off] command ends the e-mail processing mode.</font
  >
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >An example of a UNIX e-mail message with the Mode command for e-mail is as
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
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >[:mode email on]</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >From John Doe Wed Jun 10 18:07:28 EST</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >Return-Path:&lt;</font
  ><font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >john@node.com</font
  ><font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >&gt;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >Received: from </font
  ><font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >home.node.com</font
  ><font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
  >
    ([127.0.0.1]) by smtp.node.com</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >Message-ID: &lt;</font
  ><font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >32FB6581.581A@smtp.node.com</font
  ><font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >&gt;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
  "
>
  <b
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-weight: bold;
        letter-spacing: -0.25pt;
      "
      >Date: Wed, 10 Jun 1998 18:07:28 EST</font
    ></b
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
  "
>
  <b
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-weight: bold;
        letter-spacing: -0.25pt;
      "
      >From:
    </font></b
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-weight: bold;
        letter-spacing: -0.25pt;
      "
      >john@node.com</font
    ></b
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-weight: bold;
        letter-spacing: -0.25pt;
      "
    >
      (John Doe)</font
    ></b
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >Organization: Force Computers, Inc.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >X-Mailer: ELM</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >MIME-Version: 1.0</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
  "
>
  <b
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-weight: bold;
        letter-spacing: -0.25pt;
      "
      >To:
    </font></b
  ><b
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-weight: bold;
        letter-spacing: -0.25pt;
      "
      >jane@node.com</font
    ></b
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
  "
>
  <b
    ><font
      size="2"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        font-weight: bold;
        letter-spacing: -0.25pt;
      "
      >Subject: DECtalk Parsing</font
    ></b
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >Content-Type: text/plain; charset=us-ascii</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >Content-Transfer-Encoding: 7bit</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >X-Mozilla-Status: 0001</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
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
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >Hi Jane,</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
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
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >At 11:52 EST on Wed Jun 10, I found a great web site. Its a FORCE Computers
    web site all about the DECtalk products. Take a look at URL:</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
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
  "
>
  <u
    ><font
      size="2"
      color="blue"
      style="
        font-family: &quot;Courier New&quot;;
        font-size: 10pt;
        color: blue;
        text-decoration: underline;
        letter-spacing: -0.25pt;
      "
      >http://www.forcecomputers.com/product/dectalk/dtalk.html</font
    ></u
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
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
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >Let me know what you think by mailing me </font
  ><font
    size="2"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >at </font
  ><font
    size="2"
    style="
      font-family: &quot;Courier&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >john@aol.node.com</font
  ><font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
  >
    or snail mail at: John Doe, 4321 St. James St.,Mt. View, CA 12345-6789,
    phone (123)297-4863. Or write to Dr. John Doe, 10 42nd St., Boston, MA
    01234, phone 617-546-2345.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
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
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >See ya! :-)
  </font>
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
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
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >John</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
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
  "
>
  <font
    size="2"
    style="
      font-family: &quot;Courier New&quot;;
      font-size: 10pt;
      letter-spacing: -0.25pt;
    "
    >%======Internet headers and postmarks (see DECWRL::GATEWAY.DOC)======</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%Received: from smtp.node.com by node.com (5.6/rmc-22feb94) idAA17792;Wed,
    10 Jun 98 22:47:37 0400</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%Received: from node.com by node.com (8.7.5/UNX 1.2/1.0/WV) idWWA13939;
    Wed, 10 Jun 1998 22.35.28 0400 (EDT)</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%Received: from node.com(smtp.node.com[127.0.0.1]) by worldaccess.com
    (8.6.10/8.6.10) with SMTPidTAA10463 for &lt;jane@node.com&gt;;Wed, 10 Jun
    1998 19:33:57 0700</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%Message-Id:&lt;32094F06.4045@node.com&gt;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%Date: Wed, 10 Jun 1998 19:20:54 0700</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%From: john Doe &lt;John@node.com&gt;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%Organization: Force Computers, Inc.</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%X-Mailer: ELM</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%Mime-Version: 1.0</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%To: "Jane Smith, jane@node.com"</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%Subject: Re: DECtalk Parsing</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%References: &lt;9608071721.AA16334@mpde/com&gt;</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%Content-Type: text/plain; charset=us-ascii</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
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
    >%Content-Transfer-Encoding: 7bit</font
  >
</p>
<p
  align="left"
  style="
    margin-left: 18pt;
    margin-top: 0pt;
    margin-bottom: 0pt;
    text-align: left;
  "
>
  &nbsp;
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
    >[:mode email off]</font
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
  &nbsp;
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >The e-mail header lines shown in bold are the lines saved for text
    pre-processing.
  </font>
</p>
<p align="left" style="margin-top: 0pt; margin-bottom: 8pt; text-align: left">
  <font size="2" style="font-family: &quot;Helvetica&quot;; font-size: 10pt"
    >Note that some of the lines beginning with the % character in the example
    are shown wrapping to a second or third line. However, the actual text line
    is the line of text ended by a line terminator, such as
    &lt;Return/Enter&gt;.</font
  >
</p>
