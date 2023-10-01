<div
  id="FtsInputFormDiv"
  style="position:absolute; left:0; top:0; height:30 z-index:1; visibility:visible;"
>
  <form name="FtsInputForm" onsubmit="FtsInputSubmit(); return false;">
    <table bgcolor="#c0c0c0" border="2">
      <tbody>
        <tr>
          <td>
            <p>
              <nobr>Type in the word(s) to search for:</nobr><br /><input
                type="text"
                size="27"
                name="ftsField"
                onfocus="FtsInputEnable(1);"
                onblur="FtsInputEnable(0);"
              />
            </p>
          </td>
        </tr>
      </tbody>
    </table>
  </form>
</div>
