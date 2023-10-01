<div
  id="IndexInputFormDiv"
  style="position:absolute; left:0; top:0; height:30 z-index:1; visibility:visible"
>
  <form name="IndexInputForm" onsubmit="IndexInputSubmit(); return false;">
    <table
      width="120%"
      bgcolor="#c0c0c0"
      cellspacing="0"
      cellpadding="5"
      border="2"
    >
      <tbody>
        <tr>
          <td>
            <p>
              <nobr>Type in the keyword to find:</nobr><br /><input
                type="text"
                size="27"
                name="keywordField"
                onfocus="IndexInputEnable(1);"
                onblur="IndexInputEnable(0);"
              />
            </p>
          </td>
        </tr>
      </tbody>
    </table>
  </form>
</div>
