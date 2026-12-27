import type { Copy } from "./types";

/** React chapters, elements through forms. Code spans use §like this§. */
export const REACT_CHAPTERS_B: Record<string, Copy> = {
  elementit: {
    fi: `
## What this is

Every JSX tag you have written so far is a function call in disguise. The function is §React.createElement§. It takes a type, a props object, and then any number of children. The call returns an element, which is a plain object. React reads that object and updates the DOM. This is why render can be a pure description: it builds objects, it does not poke nodes.

When the type is a string, React treats it as a host tag. §"p"§, §"button"§, and §"input"§ are host tags. When the type is a function whose name starts with a capital letter, React treats it as your component and calls it. That is why a component must be in scope. The capital name is a variable, and variables must be imported or declared. A missing import is a JavaScript error, not an HTML error.

You will rarely write the function by hand. You still need it, because it explains the awkward names. JSX cannot use the word §class§ as an attribute the way HTML does, since §class§ is reserved. The prop is §className§. The same translation explains §htmlFor§. It also explains why an expression in braces can be a number. Our quantity is voltage U, and the unit is V. The number of volts is a child value, not a slice of an HTML string.

Children are flexible. A child can be text, a number, another element, an array of elements, or a fragment. React flattens arrays when it paints. Fragments group siblings without adding a DOM node. Both ideas fall out of the same fact: children are just arguments.

>> If a line of JSX confuses you, compile it by hand into §createElement§. The call is usually shorter to reason about than the angle brackets.

## The sample line by line

Here is a reading component written as the call JSX would produce. It shows the quantity U and the unit V inside a paragraph.

§import { createElement } from "react";§

§function Reading(props) {§

§  return createElement("p", { className: "reading" }, "U = ", props.voltage, " V");§

§}§

- The import binds the name §createElement§. Without it, the call below is a typo, not a React feature.
- §Reading§ is a function component. React will call it when a parent places §<Reading />§ in an element tree. The capital letter is the signal that this name is a component type.
- The return value is one element. Components return one value. If you need several host nodes, you will wrap them later. You do not return two sibling calls separated by a comma and hope the language understands UI.
- The first argument §"p"§ is a string, so the host is a paragraph. A component type would appear here without quotes.
- The second argument is props. §className§ becomes the class on the paragraph. There is no children key. Leaving children out of the object keeps the call easy to read.
- §"U = "§ is child one. It is a string. The spaces are part of the string, so they show up.
- §props.voltage§ is child two. It is the quantity U coming from the parent. In JSX the parent writes §voltage={12}§ when U is twelve volts. The braces mean a JavaScript value.
- §" V"§ is child three, the unit. Three children in a row are normal. React concatenates their painted text in order.

The parent side is the other half of the picture. §<Reading voltage={12} />§ is §createElement(Reading, { voltage: 12 })§. Props hold the number. The component then builds the paragraph. Data flows down as an object. Nothing here searches the DOM for a paragraph to fill in.

## Easy mistakes

- Using §class§ because the HTML tutorial said so. In this object the key is §className§. The screen will not gain the class you expected.
- Wrapping the component name in quotes. §"Reading"§ is not the function §Reading§. Host tags are strings. Components are values.
- Writing the component in another file and forgetting to import it. Scope is not optional. The tag does not look itself up on the window object.
- Dropping markup into §dangerouslySetInnerHTML§ or §innerHTML§ to save time. You lose matching updates, and you trust a string. This chapter's element is not that string.
- Starting a component name with a small letter. React will look for a custom element tag, not your function.
- Forgetting that a list child should carry §key§. The array is legal. The missing key is a warning and a future identity bug, not a syntax ban on arrays.
- Doing math with a voltage that was passed as §voltage="12"§. Quoted attributes are strings. Brace expressions keep the number 12 as a number.

>> Host string, component function. Say which one you are passing before you debug the paint.

## A second example

Take the smallest JSX reading and expand it. §<p>U = {12} V</p>§ becomes §createElement("p", null, "U = ", 12, " V")§. Walk the arguments once more, because this shape returns all year.

The type §"p"§ selects a paragraph. The props argument is §null§, which means you set no attributes and no listeners. Children follow. The string §"U = "§, the number 12, and the string §" V"§ are three children. The braces around 12 in JSX are why the middle child is numeric. If you had written the digits outside braces, they would have been part of the text, and you could not multiply them later without parsing.

Replace 12 with a variable and the call becomes §createElement("p", null, "U = ", voltage, " V")§, matching §<p>U = {voltage} V</p>§. The expression inside braces can be richer than a name. §{voltage * 2}§ would pass a computed number as that child. The call still has the same slots: type, props, children.

Now put structure in the children. An array of §Reading§ elements can be the single child of a §ul§ or a §div§. A fragment can be a child that contributes two nodes and then disappears as a grouping tool. Neither case requires string concatenation. You are passing values into a function, and React will walk those values when it paints. That is the opposite of building one big HTML string and hoping the browser parses your intent.

## How you check it

Open the component and point at the three slots of the call: type, props, children. Do it on paper if the JSX is noisy. Then render a parent that passes §voltage={12}§. The paragraph text should read U = 12 V, and the element should have the class reading. In the DOM inspector the attribute is class, not className. The translation already happened.

Toggle the prop between 12 and 24. Each render builds a new element object. React updates the text. If you stash the element and mutate it, you are off the path. Build a new description instead.

Log §createElement("p", null, "U = ", 12, " V")§ and expand it. You should see data, not a string of tags. If your log looks like markup, you built a string, and this chapter's model is not in use.

>> The spoken test still works: paragraph, no props, children text then number then unit.

## What this is not

This is not HTML stored in a string and assigned to §innerHTML§. JSX never arrives in the browser as the characters less-than and greater-than from your source file. The compiler removed them. What remains is a function call and then React's DOM work.

It is not a search-and-replace template that finds a node by id and writes into it. The element does not know which DOM node it will become. Reconciliation decides that on commit, using the previous tree as a clue.

It is not a requirement to abandon JSX. Hand-written §createElement§ is a learning tool. Day to day, write JSX, and remember what it expands to when a prop name looks strange.

It is not a class system and not a special file format. §Reading§ is a function. If the function is not in scope, the element cannot refer to it. Imports matter because they create bindings you can pass as the type.

And it is not the finished screen. The element is a request. The paragraph you see is the result after React commits. Keep that distance, and later chapters about effects, refs, and forms have a solid base.
`,
    en: `
## What this is

A React element is a plain description of a piece of the screen. It records a type, a props object, and children. It is not a DOM node yet. React creates the real browser node later, when it commits the render. You normally write JSX, and the compiler turns that JSX into a call to §React.createElement§. The function is the real thing. JSX is only a shorter spelling of the same call. You almost never type §createElement§ by hand, but the picture explains rules that otherwise feel like spelling quirks.

The first argument is the type. A capital name is a component, so it must be a variable in scope. §Reading§ in JSX becomes the function §Reading§ in JavaScript. If you forgot the import, the failure is a missing variable, not a missing HTML tag. A lowercase name is a host tag. It becomes a string such as §"p"§. React sees a string and creates that DOM node. React sees a function and calls it with props. That split is the whole chapter.

The second argument is props, or §null§ when there are none. There is no prop named §class§, because §class§ is reserved in JavaScript. The host prop is §className§. A label uses §htmlFor§, not §for§. A §style§ value is an object, not a CSS string. These names are the keys of the object §createElement§ receives.

Children are the arguments after props. Text, numbers, elements, arrays, and fragments can all be children. Our quantity is voltage, written U, and the unit is V. A reading can be the number 12 beside the unit. React will paint the number. You do not have to stringify it yourself first.

>> JSX is syntax. §createElement§ is the function it becomes. If you can name the type, the props, and the children, you can read any JSX line in this course.

## The sample line by line

This component describes a paragraph. Voltage arrives as a prop. The host tag is a string. The class lives in the props object. The children are three arguments: a prefix, the number, and the unit.

§import { createElement } from "react";§

§function Reading(props) {§

§  return createElement("p", { className: "reading" }, "U = ", props.voltage, " V");§

§}§

- §import { createElement } from "react";§ takes the function from React. §React.createElement§ is the same function if you imported the module instead.
- §function Reading(props)§ declares a component. The capital R means JSX may point at it. Props is an ordinary object parameter.
- §return createElement(§ starts the only value this component returns. That value is an element object, not a DOM node and not an HTML string.
- §"p"§ is the type. Quotes make it a host tag. Without quotes, §Reading§ would be a component type, and React would call that function.
- §{ className: "reading" }§ is the props object. In JSX this is §className="reading"§. Children are not inside this object. They are the next arguments.
- §"U = "§ is the first child, text, including the trailing space.
- §props.voltage§ is the second child, the quantity U. In §<Reading voltage={12} />§ the braces keep 12 as a number. §voltage="12"§ would be a string, and later arithmetic would surprise you.
- §" V"§ is the third child, the unit, with a leading space so the sentence reads as U = 12 V.

A parent tag §<Reading voltage={12} />§ compiles toward §createElement(Reading, { voltage: 12 })§. The type is the variable, not the string §"Reading"§. No child arguments are required when the component produces its own elements from props.

## Easy mistakes

- Writing §class§ instead of §className§. The object key really is §className§. The DOM attribute is still class, but React does that translation for you.
- Quoting a component. §createElement("Reading", props)§ looks for an unknown host tag. Pass the function, not a string.
- Forgetting the import. A capital tag is a variable. If it is not in scope, the file does not run.
- Sending a giant HTML string through §innerHTML§. That skips updates and opens XSS holes. An element is data, not markup.
- Using a lowercase name for your function. §<reading />§ becomes the string §"reading"§. Capitalize the component.
- Treating an array of readings as illegal. An array is a valid child. React flattens it. Give each listed element a §key§ so identity stays stable. Keys are not painted as text.
- Expecting braces to survive into the DOM. Braces are compile-time syntax. The browser shows the value, not the braces.

>> If the console says a name is missing, check scope before you check CSS. The type of a component element is a real binding.

## A second example

The line §<p>U = {12} V</p>§ looks like HTML with a hole. It is not a string. The compiler splits fixed text from the expression in braces. The call is §createElement("p", null, "U = ", 12, " V")§.

- The type is §"p"§, a host paragraph.
- The props are §null§. There is no class and no handler. §null§ means no props object. It does not hide the paragraph.
- The first child is §"U = "§, text copied from the JSX.
- The next child is the number 12, because §{12}§ was an expression, not characters glued into the surrounding text.
- The last child is §" V"§, the unit, spaced so the screen reads U = 12 V.

If voltage is a variable, the JSX is §<p>U = {voltage} V</p>§ and the call is §createElement("p", null, "U = ", voltage, " V")§. Same shape. The braces mark a JavaScript expression. You may put §voltage * 2§ there, or a call. Whatever it returns becomes that child.

A fragment or an array can occupy a child slot too. §createElement("ul", null, items)§ passes an array of readings as children. §createElement(Fragment, null, a, b)§ groups two elements without an extra DOM node. Both are just values passed to the function. That is why JSX can mix text, numbers, and elements in one parent.

## How you check it

Pick one JSX line and say the type, the props, and each child out loud. For §<p>U = {12} V</p>§ you should say: string p, props null, three children. If you cannot, the line is not clear yet.

Render §<Reading voltage={12} />§ and inspect the DOM. You should see a paragraph whose text is U = 12 V and whose class is reading. You should not see the word className in the HTML. React translated the prop when it created the node. You should not see braces.

Change the prop to 24 and render again. The text updates because the parent passed a new description. Mutating an old props object is not the model. Props are inputs to a render.

You can log the return value. It is a plain object with a type and props. It is safe to inspect. It is not a markup string, so do not feed it to §innerHTML§.

>> A crisp check is one sentence: this call builds a paragraph, with no props, and three children: text, number, unit.

## What this is not

JSX is not a string of HTML sent to §innerHTML§. The angle brackets never travel to the browser as text. The build step replaces them with function calls. The browser receives DOM updates from React.

§createElement§ is not a template engine that concatenates markup or searches the page for a placeholder. It allocates a description. React later reconciles that description with the previous one.

A component, in this course, is not a class and not a file. It is a function that returns an element. The file may hold the function, but the type React calls is the function value. That is why the name must be in scope.

An element is not the screen itself. Two renders can describe the same paragraph with different voltage numbers. You describe the next picture. You do not, here, reach into the node and set text yourself. When you need a real node later, you will use a ref, and the description will still own the UI.

Writing §createElement§ by hand is not a higher style. JSX is the right default. The manual call is a window. Once §className§, capital names, and brace expressions feel obvious, stay with JSX.
`,
  },
  fragment: {
    fi: `
## What this is

React components hand back one value. That rule is JavaScript, not a special limit of JSX. If the screen needs two siblings, something still has to be the single return. A fragment is the something. It holds the siblings for React and adds no DOM node of its own.

Write it as empty brackets, §<>...</>§, or as §<Fragment>...</Fragment>§. The empty form is shorter and cannot take a key. The named form can. You import §Fragment§ from React, then write §<Fragment key={id}>§ whenever the fragment itself is produced inside a list. Keys tell React which group is which when the list is reordered. Without a place to put the key, the short form is the wrong tool for that list.

Tables make the need obvious. Valid markup says a §tr§ contains §td§ cells, not a wrapper. A component named §ReadingRow§ can still own the cells for a name and a voltage. It returns a fragment of two §td§ elements. The parent §tr§ contains the component in source, and contains the cells in the DOM. Lists of §li§ pairs work the same way. Voltage remains the quantity U, shown with the unit V. Grouping does not change the number.

>> If a wrapper would change the layout, do not add one. A fragment is how you refuse the extra node.

## The sample line by line

The keyed row below is the sample to read slowly. It is the version you use when many rows are mapped.

§import { Fragment } from "react";§

§function ReadingRow(props) {§

§  return (§

§    <Fragment key={props.id}>§

§      <td>{props.name}</td>§

§      <td>{props.voltage} V</td>§

§    </Fragment>§

§  );§

§}§

- The import is only for the named fragment. Empty brackets are built in to JSX and need no import.
- §ReadingRow§ takes props like any function component. One of those props, §id§, exists mainly to key the row. §name§ and §voltage§ are what the user sees.
- Parentheses after §return§ are style. They do not create an extra element. They only let the JSX break across lines without surprising automatic semicolon rules.
- The opening §Fragment§ carries §key={props.id}§. React reads the key while matching list children. Your §td§ elements do not receive §key§ as a normal prop.
- The first cell prints §props.name§. It is a real §td§, so it is a legal child of a §tr§.
- The second cell prints §props.voltage§ and then the text V. If U is 12, the cell text is 12 V. The braces around the voltage keep it an expression, so a numeric prop stays numeric until React paints it.
- The closing tag ends the only returned value. Two elements went in. One fragment came out.

A single static row that is not in an array may use empty brackets instead. The cells stay identical. You switch back to §Fragment§ the moment a §key§ is required.

## Easy mistakes

- Returning a §div§ from §ReadingRow§ because a component "needs a root". The root can be a fragment. In a table, a §div§ root is actively harmful.
- Writing a key on empty brackets. The compiler will reject attributes there. That includes §key§, §className§, and §id§.
- Keying an inner §td§ and leaving the fragment unkeyed when the fragment is the mapped element. React keys the array item, which is the fragment.
- Drawing the fragment outside the row so the component returns §<tr>§ plus something else. Sometimes that is what you want, but then the parent should be §tbody§, not §tr§. Match the HTML rules.
- Adding a fragment around a single child. It is harmless and useless. Use it when there are two or more siblings to group.
- Confusing a fragment with an array you forgot to key. Both can represent several children. The fragment is clearer in a table cell pair. An array is fine too, but the key story must still be solved.
- Expecting CSS like §tr > td§ to fail. It should work, because the cells are direct children after the fragment dissolves. If the selector fails, a real wrapper is still in the tree.

>> A syntax error on a key usually means you used the short fragment. Change the tag, do not delete the key.

## A second example

Put §ReadingRow§ inside the row and watch what the DOM becomes.

§function MeterTable(props) {§

§  return (§

§    <table>§

§      <tbody>§

§        <tr>§

§          <ReadingRow id={props.id} name={props.name} voltage={props.voltage} />§

§        </tr>§

§      </tbody>§

§    </table>§

§  );§

§}§

Source and DOM disagree on purpose, and that is good. The source has a component inside the row, because that is a useful boundary for props. The DOM has two cells inside the row, because that is legal HTML. The fragment is the adapter between those two shapes. §ReadingRow§ receives §id§, §name§, and §voltage§. It returns the named fragment. React flattens the fragment while building the row's children.

Imagine U is 12 and the name is Supply. The first cell shows Supply. The second shows 12 V. There is no element whose tag is Fragment. There is no element whose tag is ReadingRow. Developer tools for React may still list the component, which is helpful, but the browser layout engine never sees it.

Swap the fragment for a §div§ and the same words may show up, yet the table structure is now wrong. Some browsers hoist the cells and throw away the div. Some leave a broken row. Either way you are debugging the HTML parser instead of your voltage. Flex parents are less dramatic and still wrong: an extra div becomes the flex item, so gaps and alignment apply to the pair instead of to each piece.

## How you check it

Use the element inspector. Expand the §tr§. Count element children. You want two, both §td§. If a wrapper appears, replace it with a fragment and look again.

Use the console while mapping rows. A missing key warning should name the list. Add §key={props.id}§ on §Fragment§ and the warning should go away. Reorder the data. The cell text should move with the id, not stick to an index by accident. If you used the array index as a key, reordering can reuse the wrong DOM nodes. Prefer the reading id.

Check the short form in a non-list row. Empty brackets, two cells, no import. The DOM picture should match the keyed version except for how React tracks the single row.

Read the text as a user. Name in one cell, U and V in the other. If the unit is missing, that is a child-text bug, not a fragment bug. If the cells are stacked outside the table, the fragment is probably in the wrong parent.

>> Two cells under the row, a key when mapped, and 12 V when U is 12: that is the check.

## What this is not

A fragment is not a div that happens to be invisible. Invisible divs still exist. They still affect selectors, grid placement, and table validity. A fragment does not exist after React commits. Extra divs break table layout and flex rules. That sentence is the reason this chapter is not optional trivia.

It is not a portal, and it does not teleport the cells to another parent. The parent you wrote is the parent you get, once component calls and fragments are flattened.

It is not a JavaScript tuple for general code. Other functions should not try to read fragment props. The only consumer is React.

It is not a style you sprinkle on every return. One child needs no group. Two host siblings that must stay siblings need a group. Use empty brackets until a list forces §<Fragment key={id}>§. Then stop. The feature is finished when the DOM contains only the nodes your layout actually wanted.
`,
    en: `
## What this is

A component returns one JavaScript value. JSX can look like several tags, but §return§ still needs a single expression. A fragment is that expression. It groups two or more children and then disappears. The DOM does not gain a node for the fragment itself.

You can write the short form with empty angle brackets, or the explicit form §<Fragment>...</Fragment>§. Both group children the same way. Import §Fragment§ from React when you use the long name. The short form is the default, because it adds no noise and takes no attributes. The long form exists so the group can take a §key§. If a fragment is one item in a list, write §<Fragment key={id}>§. React uses that key to match the item across renders. The short syntax cannot express a key at all.

You need this most in a table. A row component often returns two cells, a name and a voltage, while the parent §tr§ must contain those cells directly. A list of paired items is the same idea: two §li§ elements should sit under a §ul§ without a box around the pair. The quantity is U and the unit is V. The fragment changes the shape of the tree, not the meaning of the number.

>> A fragment is a grouping value. You should not go looking for it as a node in the DOM inspector. If you can see a wrapper, it was a real tag.

## The sample line by line

§ReadingRow§ returns two cells. The parent places the component inside a §tr§. The fragment keeps those cells as the row's children. This version is a list item, so it uses a key.

§import { Fragment } from "react";§

§function ReadingRow(props) {§

§  return (§

§    <Fragment key={props.id}>§

§      <td>{props.name}</td>§

§      <td>{props.voltage} V</td>§

§    </Fragment>§

§  );§

§}§

- §import { Fragment } from "react";§ binds the long name. The short empty-bracket form does not need this import. The keyed form does.
- §function ReadingRow(props)§ is an ordinary component. It returns one value. The capital name lets a parent write §<ReadingRow />§.
- §return (§ lets the expression span lines. The value is still the fragment, not two separate returns.
- §<Fragment key={props.id}>§ opens the group. The key comes from the reading id. It is for list matching. It is not painted, and the cells do not have to read it as a prop.
- §<td>{props.name}</td>§ is the first real child, a table cell. Braces mark the name expression.
- §<td>{props.voltage} V</td>§ is the second cell. §props.voltage§ is the quantity U. The unit V sits beside it as text, so 12 renders as 12 V.
- §</Fragment>§ closes the group. Two cells come out. No extra element wraps them.

When you do not need a key, drop the import and write the same two cells between empty opening and closing brackets. Pick §Fragment§ only when this component is the root of an item inside §map§.

## Easy mistakes

- Wrapping the two cells in a §div§. A §div§ between §tr§ and §td§ is invalid. Browsers repair the markup in surprising ways, and columns shift.
- Trying to hang a key on the short syntax. Empty brackets accept no attributes. Switch to §Fragment§ when you need §key§.
- Forgetting the key when the fragment is what §map§ returns. The key belongs on the fragment, the outermost item, not only on one inner cell.
- Returning two elements as two statements. JavaScript requires one return value. You get a syntax error, not a gentle React warning.
- Putting the fragment around the §tr§ when you meant it inside the §tr§. The parent of the cells must be the row. Draw the tree if you hesitate.
- Styling the fragment as if it were a box. It is the wrong tool for §className§ and layout. Style the real cells, or use a real element when you truly want a box.
- Using a fragment to dodge a semantic need. If the design needs a group the user or the CSS can see, use a real tag. A fragment is for when a box would be a lie.

>> If the table looks jagged, suspect an extra wrapper before you suspect the voltage math.

## A second example

The parent owns the row. The child owns the pair of cells. That split is the second sample.

§function MeterTable(props) {§

§  return (§

§    <table>§

§      <tbody>§

§        <tr>§

§          <ReadingRow id={props.id} name={props.name} voltage={props.voltage} />§

§        </tr>§

§      </tbody>§

§    </table>§

§  );§

§}§

Read the tree from the outside. §table§ contains §tbody§, which contains one §tr§. In the source, the only child of that row is §ReadingRow§. After the component returns, React substitutes the fragment's children. The row's real children are two §td§ nodes: the name, and the voltage with unit V. Nothing remains of the component call, and nothing remains of the fragment.

If §ReadingRow§ had returned a §div§, the tree would be row, then div, then two cells. That is not a legal row. The voltage might still appear, but the layout would be wrong and column rules would miss. The fragment exists so a component boundary does not force a DOM boundary.

The same pattern keeps a flex line flat. A toolbar with §display: flex§ treats each child as a flex item. A component that returns an icon and a label should return a fragment, not a §div§, or the pair becomes one flex item and the gaps change. Siblings without a box: that is the whole feature.

## How you check it

Inspect the DOM, not only the component tree. The §tr§ should have two §td§ children and nothing between them. If you see a §div§, the fragment was not used. React developer tools may show a fragment as a quiet wrapper. The element inspector will not show a node for it.

Render two readings with different ids and reorder them. With §key={props.id}§, React can keep the right cells with the right data. If the fragment is the mapped item and the key is missing, the console warns. Put the key on the fragment. Do not silence the warning with a random box.

Try the illegal version once in a scratch file: return a §div§ from §ReadingRow§ and look at the table. The broken layout is the lesson. Restore the fragment.

Then try to attach a key to the short syntax and confirm the compiler rejects it. That error is why both spellings exist. Also read the painted text: the second cell should show the number and V, for example 12 V when U is 12.

>> A passing check is visual: two cells, one row, no mystery box, and the voltage reads with its unit.

## What this is not

A fragment is not a §div§. A §div§ is a real node. It takes part in layout, in selectors, in flex and grid, and in the browser's table repair. A fragment does none of that. A familiar §div§ will break a table and will change a flex row. Use a §div§ only when you want a box.

A fragment is not a second component you mount, and it is not a portal. It does not move nodes elsewhere in the document. It only lets one return value stand for several children.

It is not a way to return multiple values to ordinary JavaScript callers. If you need two numbers in plain code, return an array or an object. Do not use a UI group as a data structure.

It is not optional sugar with no behavior. Skip it, and either the file fails to compile, because two roots are not one expression, or you insert a node you did not want. Use the short form by default. Use §<Fragment key={id}>§ when the group is a list item. Only the tags you meant should exist in the DOM.
`,
  },
  strict: {
    fi: `
## What this is

§StrictMode§ wraps part of the tree while you develop. It renders that part twice on purpose. The first pass is a rehearsal React throws away. The second pass is what it keeps. The rehearsal exists to expose impure render: work that changes the world while describing the screen.

A pure render reads props and state and returns elements. It does not increment a global, does not push into an outside array, and does not start a fetch. Those actions are side effects. If they sit in the component body, they run every time React calls the function. §StrictMode§ calls it twice in development, so the side effect happens twice and you can see it.

The production build does not double-render for §StrictMode§. Customers get a single pass. That difference fools people into deleting the wrapper. Do not. The double hit is the bug report. The single production pass only means the bug is quieter, not gone. A fetch started during render can still double under remounts, retries, or a future development session.

The wrapper also points at legacy APIs that current React wants gone. Read those warnings as part of the same tool. Quiet console does not mean perfect app. Loud console under §StrictMode§ usually means a specific, fixable habit.

>> Development may call your render twice. Production will not. Write render so both stories agree.

## The sample line by line

The sample is a small mount that wraps an impure component. The paragraph is only there so the screen shows a voltage while the console tells the truth.

§import { StrictMode } from "react";§

§import { createRoot } from "react-dom/client";§

§let renders = 0;§

§function CounterWatch() {§

§  renders = renders + 1;§

§  console.log(renders);§

§  return <p>U = {12} V</p>;§

§}§

§createRoot(document.getElementById("root")).render(§

§  <StrictMode>§

§    <CounterWatch />§

§  </StrictMode>§

§);§

- §StrictMode§ is imported as a component. You use it as a tag. It has no visual.
- §createRoot§ mounts the application once. The double render is not a second §createRoot§. It is extra work inside one mount.
- §let renders = 0§ is module state. It lives as long as the module does. Render is now coupled to something outside props and state.
- §CounterWatch§ is a function component. Nothing about the capital name makes the body pure. Purity is your discipline.
- The assignment §renders = renders + 1§ is the impurity. It is not JSX. It runs when the function runs, before the element exists.
- The log prints the new number. Under the wrapper in development, one visit to the page prints two lines, and the stored number increases by two.
- §<p>U = {12} V</p>§ describes the quantity U as 12 volts. The braces put the number 12 into the element. This description is pure. The lines above it are not.
- The wrapper around §CounterWatch§ limits the check. Add another component outside §StrictMode§ and it will not get the extra development render.

If you need a count of visits, store it with state or a ref, and update it from a place that is allowed to commit, such as an effect or a handler. Do not do it in the render body.

## Easy mistakes

- Calling the double log a React defect. It is the documented development behavior of §StrictMode§.
- Shipping a mental model that "the app runs twice" forever. Production does not. Test both if you can, and do not design features around the double pass.
- Starting a network request in the component body because it "works" after you remove §StrictMode§. The request belongs in an effect with cleanup, or in a data library. Render must stay free of it.
- Seeing an effect run twice and deleting the wrapper. Development double-invokes effects so missing cleanup is obvious. Fix the cleanup.
- Believing the tool replaces code review. Two pure renders of a wrong voltage still show the wrong voltage once on screen.
- Nesting several wrappers and forgetting which subtree is checked. One root wrapper is enough for this course.
- Treating §StrictMode§ as protection against untrusted components. It does not isolate them.

>> A global write in the component body is the bug. The second log is only the alarm.

## A second example

Use the module counter exactly as written and open the page in development. Before any click, §renders§ has increased twice. The screen still shows one paragraph, U = 12 V. The visible UI did not double. The hidden write did. That split is the lesson: users see the committed tree, while impurities leave fingerprints in your logs and globals.

Reset the file so the body only returns the paragraph. Reload. If you are not writing the global, there is nothing to double. You may still see other development logs from effects elsewhere. Those obey the same idea. An effect that sets §document.title§ during the check will set it, restore it if you returned a cleanup, and set it again. Without a cleanup, the double sequence is messier. The voltage paragraph does not need an effect at all. It is already the return value.

Put the increment back, but move it into §onClick§ on a button. Clicks are not renders. §StrictMode§ will not click for you. One click, one increment, in development and in production. Side effects belong in those explicit moments, or in effects that talk to the outside world after paint. They do not belong between the start of the function and the return.

## How you check it

Reload the development app once and read the console before you touch it. Two increments mean the wrapper is doing its job and the render is impure. Remove only the assignment, reload, and confirm the extra climb is gone.

Open a production build of the same file if your setup has one. The impure version, which you should not ship, would increment once per mount. The contrast teaches the rule better than a paragraph does. Put purity back before you finish. Do not leave the global write in the tree because "production only does it once."

Scan warnings. Legacy API notes from §StrictMode§ should be fixed or filed, not filtered forever.

Look at the DOM. One §p§, text U = 12 V. If you see two paragraphs, you accidentally mounted two components. That is not the double render. The double render re-runs the function. It does not secretly clone the committed output.

>> One reload, two logs, one paragraph: you have seen §StrictMode§ clearly.

## What this is not

It is not a product feature and not a strictness switch your users toggle. You do not ship "strict mode" as behavior. You keep the wrapper in the development entry so the next impure render is loud.

It is not §React.Strict§ or any name you half remember. The component is §StrictMode§. It wraps children. It has no special voltage logic.

It is not a sandbox. Security, permissions, and untrusted markup are different problems. This tool will happily run a bad render twice.

It is not complete proof. Pure code can still be wrong. Impure code can still look right for a demo. The wrapper only makes a class of mistakes harder to miss.

And it is not an excuse. A double effect in development is a request to fix the effect. A double increment during render is a request to stop writing globals in render. Remove the side effect, keep the wrapper, and let production stay a single quiet pass.
`,
    en: `
## What this is

§StrictMode§ is a development wrapper. You put it around the app, or around a subtree, and React starts checking that subtree more carefully. The check you will notice first is a double render. In development, React renders a component, throws that work away, and renders it again. The second result is what you see. The double pass is deliberate. It reveals renders that are not pure.

Purity here means a simple rule. Given the same props and state, render should describe the same UI, and it should not change the outside world while it runs. Writing a global, pushing to an array that lives outside the function, or starting a fetch during render all break that rule. One render hides the mistake. Two renders make the mistake happen twice, so a counter jumps, a log appears twice, or a request fires twice.

Production does not do this double render. §StrictMode§ is stripped of that extra work in the production build. Users do not see the doubled behavior. That is not a reason to ignore it in development. The double pass found a real impurity. Fix the render. Do not delete the wrapper to make the symptom quiet.

§StrictMode§ also warns about legacy patterns that modern React does not want: old lifecycle methods, the legacy string ref API, and similar leftovers. It is a tutor in the console. It is not a sandbox, and it does not prove your app is correct just because the console is quiet.

>> Double rendering is a flashlight. It is not a bug in React, and it is not how production will run.

## The sample line by line

This scratch component writes a module-level counter during render. That is impure on purpose, so you can watch §StrictMode§ expose it.

§import { StrictMode } from "react";§

§import { createRoot } from "react-dom/client";§

§let renders = 0;§

§function CounterWatch() {§

§  renders = renders + 1;§

§  console.log(renders);§

§  return <p>U = {12} V</p>;§

§}§

§createRoot(document.getElementById("root")).render(§

§  <StrictMode>§

§    <CounterWatch />§

§  </StrictMode>§

§);§

- §import { StrictMode } from "react";§ is the wrapper component. It does not draw anything of its own.
- §createRoot§ is how this course mounts the tree. §StrictMode§ belongs inside that render, around the parts you want checked.
- §let renders = 0;§ lives in the module, outside any component. It survives from one call to the next. That is already a smell when render writes it.
- §function CounterWatch()§ looks like a normal component. The capital name makes it a component type.
- §renders = renders + 1;§ is a side effect during render. It changes the outside world. Pure render would only compute the element §<p>U = {12} V</p>§.
- §console.log(renders);§ shows the count. In development under §StrictMode§ you should see the log twice for one mount, and the number should climb by two.
- The paragraph is innocent. U is 12 and the unit is V. The bug is not the text. The bug is the work done before the return.
- §<StrictMode>§ wraps §<CounterWatch />§. Only the subtree inside is double-rendered. Siblings outside the wrapper are not part of this check.

Move the increment into an event handler and the double render stops touching it. Event handlers are allowed to change things. Render is not.

## Easy mistakes

- Treating a double log as a production bug. Check the build. Development doubles on purpose. Production renders once.
- Removing §StrictMode§ to silence a double fetch that you started during render. The fetch does not belong in render. Move it to an effect, or start it in a handler.
- Ignoring a double effect for the same reason. In development, React also mounts, cleans up, and mounts effects again, so a sloppy effect shows up twice. The lesson is to fix the effect, especially its cleanup, not to drop §StrictMode§.
- Expecting §StrictMode§ to catch every bug. A wrong voltage formula can be pure and still wrong. Two times a bad pure render is still the same bad UI.
- Wrapping only one leaf and assuming the whole app is checked. The wrapper covers its children. Put it at the root if you want the whole tree.
- Storing "how many times we rendered" in a module as a feature. That count is not state, and §StrictMode§ will make it lie in development.
- Using the wrapper as a security boundary. It does not isolate code, hide data, or stop a bad child from running.

>> If a value changes twice and the only writer is the render function, the writer is in the wrong place.

## A second example

Keep the same module counter and imagine a slightly richer body. The component still increments §renders§ while computing a paragraph of voltage. You open the page once. In development the console shows two increments. You did not click anything. You did not set state. The extra pass is §StrictMode§ rendering twice to ask: did this render stay pure?

Now change the component so it only reads data. §function CounterWatch() { return <p>U = {12} V</p>; }§ The screen is the same. The module counter, if you stop writing it, stays still. One mount, one picture. That is a pure render. You can call it twice and the result matches.

Then try an effect on purpose, which is the next chapter's tool, and log inside it with an empty dependency list. In development §StrictMode§ will run the effect, run its cleanup, and run the effect again. You see two logs even though production would run once. If the effect subscribed without unsubscribing, the double pass leaves you with two subscriptions. The fix is a cleanup function, not a life without §StrictMode§. This chapter's counter is the render version of that same lesson: extra runs punish hidden side effects.

## How you check it

Leave §StrictMode§ on in development. Reload once. Count the logs from render. Two calls for one mount means the wrapper is active, not that React is broken. Build the production bundle, or run the production server, and reload. The same component should render once. If you cannot build yet, trust the documented split, but still look at the dev console so the double pass is familiar.

Read the console for legacy warnings while you are there. §StrictMode§ prints them early. A warning about an old API is a migration task, not a voltage bug.

Comment the wrapper out for one reload if you need to prove the cause. The counter should increment once. Put the wrapper back immediately. A tree that only looks correct without §StrictMode§ is a tree with a side effect in render.

Watch the screen, not only the log. The paragraph should still say U = 12 V a single time. Double rendering must not double the visible text. If the text appears twice, you rendered two components, which is a different bug.

>> Dev console: two impure hits. Production: one render. The paragraph: one line of voltage.

## What this is not

§StrictMode§ is not a feature you ship to users. It is not a mode switch in the product, and it is not something you turn on so the app "runs in strict." It is a development check. The name is §StrictMode§, not a vague §React.Strict§ flag you invent as a runtime feature.

It is not a security sandbox. It does not block network access, hide cookies, or limit what a child component can do. Bad code still runs. It just runs in a way that makes some bugs louder.

It is not a full test suite. It will not notice a wrong unit, a swapped name, or a pure function that computes current badly. It notices impurity and outdated APIs.

It is not a reason to ignore a double effect. If an effect fires twice in development, assume you need a correct cleanup and honest dependencies. Removing the wrapper hides the evidence and leaves the bug for production edge cases, such as a remount, where the missing cleanup finally matters.
`,
  },
  suspense: {
    fi: `
## What this is

Some UI is heavy, and the first paint should not wait for all of it. §Suspense§ marks a place where a child might not be ready. Until it is ready, React paints the §fallback§ instead. §lazy§ is how this lesson makes a component unready at first. You pass a function that imports a module. React treats the result as a component, starts the import when rendering needs it, and suspends while that import is unfinished.

The fallback can be a paragraph, §<p>Ladataan</p>§, or the longer §<p>Ladataan kuvaaja</p>§ when the heavy piece is a chart. Choose text that tells the truth: this part is loading. The rest of the page can stay mounted above the boundary.

This is not error handling. A rejected import or a throw inside render does not select the fallback. Those failures look for an error boundary. Creating an element with a JSX tag does not call the child function. The call happens later, in React's render walk. So a §try§ wrapped around the parent's return does not surround the child's body. You cannot catch that crash with an ordinary §try§ at the call site you think you have. The classic tool is a class component that implements §componentDidCatch§, or a small library that ships such a boundary. Hooks do not catch render errors in that classic model. One paragraph is enough: boundary for crashes, §Suspense§ for waiting. Do not turn this into a class-component course.

>> §lazy§ delays code. §Suspense§ shows something honest while the code is on the way. Neither one is a §catch§.

## The sample line by line

§import { Suspense, lazy } from "react";§

§const Chart = lazy(() => import("./Chart"));§

§function Page() {§

§  return (§

§    <Suspense fallback={<p>Ladataan kuvaaja</p>}>§

§      <Chart />§

§    </Suspense>§

§  );§

§}§

- The import list names both tools. You can suspend without §lazy§ if some other library suspends, but this sample uses both.
- §lazy§ receives a function. That function must return a promise for a module. Dynamic §import§ does that. The module should default-export the chart component, which is the usual shape §lazy§ expects.
- The variable §Chart§ starts with a capital letter because JSX will use it as a component. The variable exists immediately. The file does not.
- §Page§ renders the boundary every time. Rendering §Suspense§ is cheap. The expensive file is the one inside §import§.
- The §fallback§ prop is an element, created with JSX. While §Chart§ is suspended, React paints this element instead of the child.
- The Finnish sentence Ladataan kuvaaja is intentional. It means the chart is loading. Keep it stable so tests and screenshots can find it.
- §<Chart />§ is the single lazy child in this sample. You may put several children inside one boundary. If any of them suspends, the fallback shows for that boundary.
- After the promise resolves, React renders §Chart§ for real and hides the fallback. Voltage lines inside the chart, each a U in V, show up only then.

Keep the §lazy§ call outside the component. If you call §lazy§ during render, you create a new lazy type every time and load forever.

## Easy mistakes

- Expecting the fallback to appear when §Chart§ throws on bad data. That path is an error boundary. The loading sentence will not explain a crash.
- Wrapping §<Chart />§ in §try§ and logging the catch. You will not catch the child's render error there. The element was only created, not executed.
- Omitting §fallback§. It is required. Decide what the wait looks like.
- Putting state updates inside the importer function. The importer should import. Side effects belong elsewhere.
- Using §Suspense§ and then also fetching in a random effect with no relation to the boundary, and wondering which loading flag is true. This lesson's boundary tracks the lazy component, not every promise you happen to start.
- Hiding the entire page, including navigation, behind one chart's fallback. Move the boundary down.
- Forgetting that a failed network still fails. Offline does not turn into infinite Ladataan. It rejects.

>> A fallback that never ends is a load problem. A white error overlay is a throw. Name which one you are looking at.

## A second example

The heavy piece is a chart of measurements. The page around it is light. Show Ladataan kuvaaja only in the chart's slot.

§function LabPage() {§

§  return (§

§    <main>§

§      <p>U is voltage, unit V.</p>§

§      <Suspense fallback={<p>Ladataan kuvaaja</p>}>§

§        <Chart />§

§      </Suspense>§

§    </main>§

§  );§

§}§

The first paragraph renders with the main bundle. It tells the reader what U and V mean, and it does not wait for the chart file. The boundary follows. On a fast cache you may barely see Ladataan kuvaaja. On a slow network it stays until the chunk arrives. Then §Chart§ draws the measurements. The parent never imported the chart's code directly, which is why the first bundle stayed smaller.

If you want a failure message, add an error boundary outside the suspense boundary, using a library or a tiny class with §componentDidCatch§. Its UI might say the chart failed. Do not overload Ladataan kuvaaja with that meaning. Also do not start the measurement fetch inside §Suspense§ and hope the fallback understands it. Unless you are using a library that suspends on read, a fetch is an effect, taught separately. Basic §Suspense§ in this chapter waits for §lazy§.

## How you check it

Throttle the network, reload, and watch the order. The sentence about U and V should appear first. Ladataan kuvaaja should appear next. The chart chunk should show in the network list. Then the chart replaces the sentence.

Load again with cache enabled. The fallback may vanish quickly. That does not mean the boundary is unused. It means the wait was short. Check a cold load before you delete the fallback as useless.

Point §import§ at a missing file. The UI should surface an error, not the loading paragraph forever. That single experiment separates §Suspense§ from an error boundary better than a definition does.

Inspect the built assets. A lazy chart should produce an extra file. If it does not, the bundler did not split the import, and you are not teaching the wait you think you are.

>> Cold load, slow network: shell, then Ladataan kuvaaja, then the chart. Missing file: error, not a spinner.

## What this is not

It is not a fetch API. §Suspense§ does not call your server. In this basic form it waits for a lazy component, or for a library that knows how to suspend. If you need measurements, load them with an effect or with such a library. Do not claim the fallback itself requested them.

It is not §catch§ for JSX. A crash in a child render escapes a parent's §try§, because the parent did not call the child. Error boundaries exist for that gap. Hooks are not the classic way to write them.

It is not a performance prize for wrapping every component in §lazy§. Each split can flash a fallback. Split the heavy chart. Leave small readings in the main file.

It is not an invitation to write a class hierarchy. Mention §componentDidCatch§, or use a small library, and return to the loading sample. The skill here is placing a boundary and telling the truth while a module arrives.
`,
    en: `
## What this is

§Suspense§ is a loading boundary. It wraps a child that may not be ready yet, and it shows a fallback until that child is ready. In this lesson the child is not ready because its code has not been loaded. §lazy§ takes a function that calls §import§, and it returns a component you can render later. The browser downloads that file when the lazy component first needs to render. While the download is in flight, React shows the fallback you gave to §Suspense§.

A fallback is ordinary JSX. It can be §<p>Ladataan</p>§, a spinner, or a short sentence. It is not an error screen. If the import fails, or if the child throws, §Suspense§ does not catch that. Loading and crashing are different states. This chapter only teaches the loading boundary for a lazy component. Some data libraries also suspend while a read is in progress. Here, §Suspense§ does not fetch by itself. It waits.

Errors need an error boundary. A crash during render is not caught by a §try§ and §catch§ wrapped around the parent's JSX, because writing §<Chart />§ does not call §Chart§. It only creates an element. React calls §Chart§ later, while rendering the tree, outside your §try§. An error boundary is how React lets you catch that later failure. In the classic model it is a class component with §componentDidCatch§, or a small library that provides one. Function hooks cannot catch render errors yet. You do not need a class course: put a boundary around a risky area and give it a simple fallback UI. Keep §Suspense§ for the wait and the boundary for the crash.

>> Fallback means not ready. It does not mean broken. Use a different tool when the child throws.

## The sample line by line

The page keeps a light shell and delays a heavy chart of measurements.

§import { Suspense, lazy } from "react";§

§const Chart = lazy(() => import("./Chart"));§

§function Page() {§

§  return (§

§    <Suspense fallback={<p>Ladataan kuvaaja</p>}>§

§      <Chart />§

§    </Suspense>§

§  );§

§}§

- §Suspense§ and §lazy§ come from React. They are separate tools that you usually pair.
- §lazy(() => import("./Chart"))§ builds a component type. The arrow is not called during this line's setup in a loop. React calls it when the chart must render, and the dynamic §import§ fetches the module.
- §Chart§ is a capital name, so it is a component type in JSX. It is not the chart implementation yet. The implementation arrives inside the module.
- §Page§ is the parent that stays eager. Its own file is part of the first bundle. That is why the fallback can appear quickly.
- §<Suspense fallback={...}>§ declares the boundary. The §fallback§ prop is what to show while the child is suspended.
- §<p>Ladataan kuvaaja</p>§ is the fallback. The words say the chart is loading. They are a normal element, so you can style them like any paragraph.
- §<Chart />§ is the child that may suspend. On the first visit React starts the import, paints the fallback, and tries again when the module is there.
- When the module loads, the fallback is replaced by whatever §Chart§ returns. If §Chart§ itself renders voltage readings, those appear only after the wait. U and V are the chart's concern, not the boundary's.

Do not call §import("./Chart")§ yourself in the component body on every render. §lazy§ stores the promise and reuses it. A fresh import in render is how you start the race §StrictMode§ loves to punish.

## Easy mistakes

- Using §Suspense§ as a §try§ block. It does not catch exceptions from render. A thrown error skips the fallback and looks for an error boundary.
- Writing §try§ around §return <Chart />§ and expecting it to handle a crash inside §Chart§. Creating the element does not run the child. The call happens later, inside React.
- Forgetting the fallback. §Suspense§ requires one. A missing fallback is an error, not a blank screen you should rely on.
- Wrapping the whole application when only the chart is heavy. You can, but then a slow chart hides the shell too. Place the boundary where the wait should be local.
- Passing a string as fallback when you meant an element. Use JSX, such as a paragraph, so React can render it.
- Assuming §lazy§ splits the bundle without a bundler that understands dynamic §import§. The syntax is real, but the file split is a build feature. Check the network panel.
- Fetching measurements inside the fallback by hand and also suspending. This lesson's basic §Suspense§ waits for the lazy component. It does not start your fetch.

>> If the fallback never leaves, the import is stuck or the path is wrong. If the page crashes, you need a boundary, not a new sentence in the fallback.

## A second example

A measurements page has a title that should show immediately and a chart that is large. The title stays outside §Suspense§. The chart goes inside. The fallback text is Ladataan kuvaaja, the same sentence as the sample, so the wait is obvious in Finnish as this course prints it.

§function Measurements() {§

§  return (§

§    <section>§

§      <h1>U and readings</h1>§

§      <Suspense fallback={<p>Ladataan kuvaaja</p>}>§

§        <Chart />§

§      </Suspense>§

§    </section>§

§  );§

§}§

On a slow network the heading U and readings is visible at once. Under it, the paragraph Ladataan kuvaaja stays until §./Chart§ arrives. Then the chart paints. Suppose the chart draws a line of voltages, each point a U in volts. None of those points need to be in the parent. The parent only chose a loading boundary and a lazy type.

If §Chart§ throws because a prop is missing, the paragraph does not change into an error. The loading UI is the wrong place for that. An error boundary around the same section would show a short failure message instead. Sketch the idea, not a class syllabus: a class with §componentDidCatch§ can set state to an error flag and return §<p>Chart failed</p>§. A small library can do that with less boilerplate. Hooks in the parent still cannot catch the child's render throw. Keep that limit in one mental slot and move on.

## How you check it

Open the network panel and throttle the connection. Reload. You should see the fallback paragraph first, then a request for the chart chunk, then the chart. If the chart appears with no fallback, the chunk was cached or the component was not actually lazy. Disable cache and try again.

Break the path on purpose, §import("./NoSuchChart")§, and reload. You should not get a polite fallback forever. You should get a failed import, which is an error. That confirms §Suspense§ was waiting, not handling failure.

Read the bundle output of your build once. There should be more than one JavaScript file when the chart is lazy. If everything is in one file, the dynamic import was not split, and §lazy§ has little to wait for.

Confirm the shell stays interactive if you add a button outside the boundary. Loading the chart should not unmount the heading. If the whole page blanks, the boundary is too high or an error escaped it.

>> Fallback first, chunk second, chart third. A crash is a separate test, and it should not look like loading.

## What this is not

§Suspense§ is not a data fetcher in this lesson. It does not know your URL. It does not parse measurements. It shows fallback while a child suspends, and a lazy component suspends while its module is loading. A library may suspend on data too. That is extra, not the basic form taught here.

It is not an error boundary. Loading is waiting. An error is a throw. The fallback prop is not §componentDidCatch§. Do not teach yourself that one wrapper does both jobs.

It is not a reason to lazy-load every paragraph. Splitting has a cost: more requests and a flash of fallback. Split a heavy chart, not a sentence that says U = 12 V.

It is not a class-component chapter. You only needed the fact that render errors are caught by an error boundary, historically a class with §componentDidCatch§ or a small helper, because a §try§ around a JSX tag does not wrap the child's later call. Use that fact, keep the sample on §lazy§, and leave class syntax for a later day.
`,
  },
  effect: {
    fi: `
## What this is

Render paints a description. §useEffect§ runs after that paint. Use it when React must step outside itself: set §document.title§, subscribe to a source, or fetch JSON. Do not use it to multiply numbers you already have.

The second argument is the dependency array. Put every changing value the effect reads into that array. React runs the effect again only when one of those values changes. An empty array means "after the first paint only." Leaving the array off means "after every paint," which is rarely what you want and often a loop.

Return a cleanup function when the effect starts something that should stop. React calls that function before it runs the effect again, and it calls it on unmount. Remove listeners there. Ignore stale fetches there. Restoring a previous title belongs there too.

State and effects can chase each other. If an effect always calls a setter, and the array contains the state that setter changes, render never settles. The fix is usually to stop storing a value you can derive. Current from voltage is the example to remember. If U and R are in hand, I is U divided by R during render, except when R is 0. No effect is required.

>> After paint, not during render. Dependencies listed, cleanup returned, derived math kept out.

## The sample line by line

Copy this fetch shape when a prop chooses the address. The cancelled flag is the whole safety story.

§function Readings(props) {§

§  const [rows, setRows] = useState([]);§

§  useEffect(() => {§

§    let cancelled = false;§

§    fetch(props.url)§

§      .then((response) => response.json())§

§      .then((data) => {§

§        if (!cancelled) setRows(data);§

§      });§

§    return () => { cancelled = true; };§

§  }, [props.url]);§

§  return <p>{rows.length} readings</p>;§

§}§

- State holds the rows that render will show. Start with an empty array so the first paint is defined.
- The effect function starts the work. It must not run at the top level of the component. Passing it to §useEffect§ schedules it after paint.
- §cancelled§ starts false for this closure only. Cleanup flips that binding, not a new one.
- §fetch(props.url)§ uses the address from props. Because §props.url§ is a dependency, a new address is a new effect.
- Parsing JSON is asynchronous. The component may unmount while you wait. That is normal, not an error by itself.
- §if (!cancelled)§ guards §setRows§. Setting state on an unmounted update you no longer care about is how old readings flash back.
- The cleanup is the function returned from the effect. It does not cancel the network in this simple pattern. It marks the result unwanted. That is enough to keep the screen honest.
- The array §[props.url]§ is required for correctness. Empty would freeze the first address. Missing would refetch constantly.

The rendered paragraph is allowed to be brief. A real list can map §rows§ later. The effect should not also build that JSX.

## Easy mistakes

- Depending on §rows§ and then calling §setRows§ on every run. The array changes, the effect repeats, and the browser hangs. Fetch results may set rows. Rows must not be a dependency of that same fetch unless you have a real reason and a stop condition.
- Reading §voltage§ inside the effect and forgetting it in the array. The linter is right. The title or the request will be stale.
- Using an effect to copy props into state on every change. If the prop is the source of truth, render the prop. Duplicating it adds bugs.
- Skipping cleanup because the demo is short. The next page navigation will show the leaked listener.
- Treating a development double call as a production fetch bug before you check §StrictMode§. Still write the cancelled flag. The double mount is exactly the case the flag handles.
- Doing Ohm's law in the effect. Voltage U and resistance R already determine current. Compute it while rendering, and show an error if R is 0. The screen should not wait a frame for division.
- Putting §async§ directly as the effect function in a way that returns a promise. The effect should return cleanup or nothing. Wrap the async work inside, and return the cleanup from the outer function.

>> A loop in the console is almost always setState plus a dependency that the setState changes.

## A second example

Document title is outside React. Voltage is a prop. When U is 12, the tab should say U = 12 V. When the component unmounts, the old title returns.

§function TitleFromVoltage(props) {§

§  useEffect(() => {§

§    const previous = document.title;§

§    document.title = "U = " + props.voltage + " V";§

§    return () => {§

§      document.title = previous;§

§    };§

§  }, [props.voltage]);§

§  return <p>U = {props.voltage} V</p>;§

§}§

Walk it. After paint, read the current title and store it in §previous§. Write the new title by joining the prefix, the voltage number, and the unit V. Return a function that writes §previous§ back. List §props.voltage§ so 12 and 24 are different tasks. When voltage changes, React runs the old cleanup first, restoring the title it captured, then runs the new effect, capturing and replacing again. On unmount only the cleanup runs, so the tab does not keep a voltage that left the page.

The paragraph repeats the same facts without an effect. That repetition is the teaching point. If the paragraph were missing and only the title changed, you would still have an effect. If the title were irrelevant, you would delete the effect and keep the paragraph. Outside world versus description.

## How you check it

Change voltage from 12 to 24 and watch the browser tab. It should show U = 12 V and then U = 24 V. Unmount and confirm the earlier title is back. If both voltages end with the first title stuck, the dependency array is empty. If the title flickers on unrelated parent renders, something else is writing it, or the effect has no array and runs always.

For fetch, log when cleanup runs. Change the url. You should see cleanup, then a new request. Force the first response to arrive late. The length on screen must match the second url. Toggle §StrictMode§ awareness: two starts in development are acceptable only if the first result is ignored.

Remove the dependency array in a scratch copy and type in a parent input that re-renders this child. The effect should fire far too often. Put the array back. That experiment is more memorable than a rule list.

>> Tab text matches U and V, cleanup undoes it, and late JSON cannot win.

## What this is not

An effect is not the render path for current. Deriving I from U and R during render is simpler, faster to update, and impossible to loop. Reach for §useEffect§ only when the work leaves React.

It is not a lifecycle costume you must wear in every component. Many components are only props in and JSX out. They need no effect. Adding one "just in case" creates dependencies you then have to maintain.

It is not a place to hide impure render so §StrictMode§ gets quiet. Move the impurity into the effect, then write cleanup so the double development invoke is safe. Do not pretend the effect is a second state store.

It is not finished when the happy path works. The return function is part of the design. Titles, listeners, and fetches all outlive a single paint unless you say when they stop. Say when they stop.
`,
    en: `
## What this is

§useEffect§ runs after paint. Render describes the screen. The browser paints that description. Then effects run. That order is why an effect is the right place to talk to the outside world, and the wrong place to compute the picture.

The dependency array lists the values the effect reads. React compares those values to the previous run. If one changed, the effect runs again after the next paint. An empty array means the effect does not read changing values, so it runs once after the first paint. No array at all means the effect runs after every paint. That is usually a bug, because most effects are not meant to repeat on every voltage render.

The function you return from the effect is a cleanup. React runs it before the next effect and again when the component unmounts. Use it to remove a listener, clear a timer, or ignore a response that belongs to an old request. Cleanup is not optional decoration. It is how the effect undoes its own work.

Do not set state unconditionally in an effect that depends on that same state. The set triggers a render, the render changes the dependency, and the effect runs forever. If you need a derived number, such as current from voltage and resistance, compute it during render. Effects are for systems outside React: the document title, a subscription, a network call.

>> Render calculates. Effects synchronize. If the screen can be derived from props and state, it is not an effect.

## The sample line by line

A cancelled fetch is the pattern to copy. The component asks for readings, but a fast change of §url§ must not let an old response overwrite a new one.

§function Readings(props) {§

§  const [rows, setRows] = useState([]);§

§  useEffect(() => {§

§    let cancelled = false;§

§    fetch(props.url)§

§      .then((response) => response.json())§

§      .then((data) => {§

§        if (!cancelled) setRows(data);§

§      });§

§    return () => {§

§      cancelled = true;§

§    };§

§  }, [props.url]);§

§  return <p>{rows.length} readings</p>;§

§}§

- §rows§ is state, so showing it is render's job. The effect's job is only to fill it from the network.
- §useEffect§ takes the effect function first and the dependency array second.
- §let cancelled = false§ is local to this run. The next run gets a new flag. The cleanup closes over the old one.
- §fetch(props.url)§ starts the request. It does not run during render. It runs after paint. That is late enough that a pure render stays pure under §StrictMode§, though development may still mount the effect twice. The flag keeps that honest.
- The first §then§ reads the body as JSON. It does not set state yet.
- The second §then§ checks §cancelled§. If cleanup already ran, the response is stale and must not call §setRows§.
- The returned function sets §cancelled§ to true. React calls it before starting another effect for a new §url§, and when §Readings§ unmounts.
- §[props.url]§ is the dependency list. A new address repeats the effect. An unchanged address does not. Leaving the array out would refetch after every paint. An empty array would ignore a new url, which is also wrong.

The paragraph renders the count. It does not fetch. Keep that split visible when you write the real screen.

## Easy mistakes

- Omitting the array so the effect runs after every commit. A setState inside it loops. Even a log becomes noise.
- Using §[]§ because it "stops the loop", while the effect reads §props.url§ or §props.voltage§. You froze a stale value. List what you read.
- Setting state every time without a condition, when that state is also a dependency. That is the infinite loop. Derive during render, or set state only when the incoming data is new.
- Forgetting cleanup for a listener. Each run adds another listener. The old ones still fire.
- Ignoring the stale response. Without §cancelled§, a slow request for the previous url can land last and show the wrong readings.
- Computing current inside the effect and storing it. Current is §voltage / resistance§ when resistance is not zero. That is arithmetic. Do it in the component body so the screen cannot lag behind the props.
- Starting the fetch during render instead of inside the effect. Render must stay pure. §StrictMode§ will show you the double start.

>> If the network panel shows a storm of requests, look at the dependency array before you look at the server.

## A second example

The title bar is outside React's tree. Setting it is a textbook effect. The voltage prop is U, and the title should read U = 12 V when the prop is 12. When the component goes away, put the previous title back.

§function TitleFromVoltage(props) {§

§  useEffect(() => {§

§    const previous = document.title;§

§    document.title = "U = " + props.voltage + " V";§

§    return () => {§

§      document.title = previous;§

§    };§

§  }, [props.voltage]);§

§  return <p>U = {props.voltage} V</p>;§

§}§

Line by line, the body is small because the DOM paragraph is just a description. The effect is the synchronization. §previous§ captures the title from before this run. The assignment writes a new title using concatenation, not a template, so the number and the unit are explicit. The cleanup restores §previous§. Dependencies list §props.voltage§, so a change from 12 to 24 updates the title after paint, and the cleanup from the old run restores the old title before the new write. On unmount, the last cleanup puts back whatever title was there before the last write.

Notice what is not in the effect. The paragraph §U = {props.voltage} V§ does not wait for it. The screen text is render. The browser chrome is the effect. If you only needed the paragraph, you would delete the effect entirely.

## How you check it

Watch the document title while you change the voltage prop. It should follow U, including the unit V, and it should not flicker at random if the prop is stable. Unmount the component. The title should return to the earlier text. If it stays on U = 12 V, the cleanup did not run or wrote the wrong string.

For the fetch sample, switch §url§ quickly and delay the first response in the network tools. The rows on screen should match the latest url only. If an old payload appears, the cancelled flag is missing or is checked too late.

Open the React effect lint if your editor has it. It warns when you read a value you did not list. Treat that warning as the dependency list asking to be honest. Do not silence it with an empty array unless the effect truly uses nothing from render.

Count requests. One mount, one fetch for one url. In development §StrictMode§ may run the effect twice, which is why cleanup and the cancelled flag matter. Production should not double the work. Either way, a loop means dependencies and setState are chasing each other.

>> Title follows voltage, cleanup restores it, and a late response cannot overwrite a newer url.

## What this is not

An effect is not a place to compute current from voltage. That number belongs in render, next to the other derived values, so it is ready before paint. Storing it from an effect adds a frame of delay and a chance to loop.

An effect is not a second render. It does not replace JSX. The user can see the paragraph before the effect runs. Do not rely on the effect to fix text that render got wrong.

It is not a general "do this later" bucket for code you did not want to think about. If the work is an event, put it in the handler. If it is derived data, put it in the body. If it is a subscription, a title, a timer, or a fetch, put it in an effect and clean it up.

It is not optional cleanup when you touched the outside world. The function you return is the other half of the effect. Without it, the next voltage or the next url stacks on the old work. Effects exist to talk to the outside, and the outside must be restored when the conversation ends.
`,
  },
  ref: {
    fi: `
## What this is

§useRef§ returns a mutable box, shaped as an object with one field, §current§. The same box comes back on every render. Writing §box.current = something§ does not ask React to render. That silence is the point. State updates the screen. A ref updates a slot of memory.

Use one for a DOM node. Attach it with §ref={inputRef}§ on an input, then call methods such as §focus§ on §inputRef.current§ after the node exists. Use another for values that must survive render but must not appear: the previous voltage, the id from §setTimeout§, the last url you fetched. Both uses are the same box. Only the contents differ.

The forbidden move is to branch your JSX on §ref.current§. Render should read props and state. A ref can change without a render, so the branch would be stale, and a development double render can make the branch lie. Read the ref inside an event handler or an effect. If the screen must change when the value changes, you picked the wrong tool. Move the value to state.

>> The box survives. It does not announce itself. Do not make the picture depend on a silent box.

## The sample line by line

Open the page and focus the voltage field. That is the whole sample. The effect has empty dependencies because focus on mount should happen once.

§function VoltageField() {§

§  const inputRef = useRef(null);§

§  useEffect(() => {§

§    inputRef.current.focus();§

§  }, []);§

§  return <input ref={inputRef} />;§

§}§

- §useRef(null)§ starts §current§ at null. Null means "no node yet," not "focus failed."
- Calling §useRef§ at the top level follows the rules of hooks. It is not inside a condition. The box identity stays aligned with this component.
- §useEffect§ waits until after paint. That is the first moment §current§ is the input, for this pattern.
- §focus()§ moves the cursor into the field. It is a DOM side effect. Doing it in the body would run during render, twice in §StrictMode§, and often on a null node the first time.
- §[]§ says the effect's result does not depend on props. Typing will re-render if you add state later, but it will not re-focus, so the cursor will not jump to the start.
- §ref={inputRef}§ tells React to set §current§ to the host node when it commits, and to clear it when the node is removed. You do not assign the node yourself.
- No value prop is set here. This sample is only about the node. A controlled voltage form can use the same ref beside §value§ and §onChange§. Ownership of the text is a different chapter.

If §current§ is null inside the effect, the ref was not passed to a host component, or you looked at the wrong object.

## Easy mistakes

- Focusing in the component body to "keep it simple." The body is render. Render must not touch the DOM.
- Storing the voltage the user typed only in §inputRef.current.value§ and also trying to show it in a sibling paragraph during render. The paragraph will not keep up. Use state for the controlled value.
- Replacing the ref object, §inputRef = { current: node }§. You must mutate §current§. Replacing the binding loses the box React gave you. In practice you do not reassign the const.
- Using one ref for a list of inputs by overwriting §current§ in a loop. The box holds one thing. For a list, keep a map, or query inside the handler from the event target.
- Expecting a timer id in a ref to cancel itself. The ref only stores the id. Cleanup in the effect must still call §clearTimeout§.
- Driving a label's text from the ref and wondering why it updates only when something else renders. That delay is the stale UI the rule warns you about.
- Comparing refs with the C++ meaning of reference parameters. Nothing here aliases a caller's variable.

>> Null on the first render is normal. Null after paint means the ref is not attached.

## A second example

Keep the previous voltage beside the current one without a second piece of visible state. The screen prints the current U. The ref remembers the last U for a crossing check.

§function VoltageLog(props) {§

§  const previousRef = useRef(props.voltage);§

§  useEffect(() => {§

§    const previous = previousRef.current;§

§    if (previous < 12 && props.voltage >= 12) {§

§      console.log("U crossed 12 V");§

§    }§

§    previousRef.current = props.voltage;§

§  }, [props.voltage]);§

§  return <p>U = {props.voltage} V</p>;§

§}§

§previousRef§ is created with the first voltage already inside. The paragraph does not read the ref. It reads §props.voltage§, so when the parent passes 12 the text becomes U = 12 V through ordinary render. The effect then compares the remembered number with the new prop. Crossing 12 volts logs a sentence that includes the unit V. After the comparison, the effect writes the new number into §current§ so the next change has a true previous value.

No setter runs. The log cannot cause a loop. If the product later needs the words "previous U" on screen, promote that memory to state. Until then, the ref avoids a render that would exist only to remember a number the effect can remember itself. Timer ids follow the same shape: store the id in §current§, clear it in cleanup, and do not display it.

## How you check it

Mount the field. The caret should appear inside it immediately. Click elsewhere, reload, and watch it return. If focus fires on every parent render, the dependency array is wrong or the input is being remounted by a changing §key§.

Log §inputRef.current§ inside the effect. It should be an input element. Log it during render and you should see null the first time. That contrast is the timeline: render first, commit the node, then effect.

For the log component, step the prop across the boundary 11, then 12, then 13. Expect one console message, at the crossing, and expect the paragraph to show each new number because props changed. Add a button that only writes a ref. The paragraph must stay still. If the paragraph changes, you called a state setter somewhere, and the test is no longer about refs.

>> Focus once on mount. Crossing 12 V logs once. A pure ref write paints nothing.

## What this is not

It is not a C++ reference. You are not passing an alias to a variable. You are holding a JavaScript object and mutating §current§. Identity of the object is what stays stable.

It is not hidden state for the screen. Forgetting to put a visible voltage in §useState§, and writing the ref instead, leaves the UI stale. The user sees the old paragraph. The box has the new number. That split is a bug, not a trick.

It is not a replacement for props or context. It does not pass U down to a deep child. Pass a prop, or provide context. Use the ref locally to point at a node or to remember a detail.

It is not automatic cleanup and not an effect by itself. Storing a timer id does not stop the timer. You still return a cleanup from §useEffect§. The ref is only the place the id lives so cleanup and the next start can see it.
`,
    en: `
## What this is

§useRef§ gives you a box. The box is an object like §{ current: ... }§. You can change §current§ any time. Changing it does not render. That is the entire feature. React keeps the same box between renders, so the value you stored is still there after the function runs again.

There are two everyday uses. The first is a pointer at a DOM node. You pass the ref to a host element with §ref={inputRef}§. After paint, §inputRef.current§ is that node, and you may call §inputRef.current.focus()§. The second is a value React should remember but not show: a previous voltage, a timer id, a cancelled flag you do not want in state. If changing it should change the screen, it is not a ref. It is state.

Do not read a ref during render to decide what JSX returns. Render may run twice in development, and a ref update does not schedule a new render, so the screen would stay stale or flicker between passes. State is for UI. A ref is for the thing React should not re-render for. Reading a ref in an effect, or in an event handler, is the normal path, because those run outside the pure description.

>> If the user must see it, use state. If only your function must remember it, use a ref.

## The sample line by line

Focus is the clearest DOM use. The input is the voltage field. The effect runs after the first paint and focuses it. The empty dependency list means you are not focusing on every keystroke.

§function VoltageField() {§

§  const inputRef = useRef(null);§

§  useEffect(() => {§

§    inputRef.current.focus();§

§  }, []);§

§  return <input ref={inputRef} />;§

§}§

- §useRef(null)§ creates the box. The first §current§ is §null§ because the node does not exist during the first render. That initial null is why you focus in an effect, not during render.
- §inputRef§ is stable. The next render returns the same object. You do not reset it yourself.
- The effect with §[]§ runs after the first paint. By then React has written the node into §current§.
- §inputRef.current.focus()§ is a DOM call. It is a side effect, so it belongs in the effect, not in the component body. A body call would be impure and would run twice under §StrictMode§.
- The empty array is honest here: the effect uses the ref object, which never changes, and it does not read state or props. It should not run again each time the user types.
- §<input ref={inputRef} />§ attaches the box to the host node. §ref§ is not a normal prop. React fills §current§. You do not set §current§ to the node by hand in this pattern.
- There is no cleanup in this sample because focus does not subscribe. If you had started a timer, the cleanup would clear it and you might store the timer id in another ref.

The field is uncontrolled in this tiny sample. A later forms chapter will own the text with state. Focus can still use a ref even when the value is controlled. The ref points at the node. State holds the text. They answer different questions.

## Easy mistakes

- Calling §focus§ during render because §current§ "should be there". On the first render it is null, and the call is a side effect anyway.
- Putting the focused flag in a ref and expecting the border to update. Changing §current§ will not render. Store "is focused" in state if the UI draws it.
- Reading §inputRef.current.value§ during render to choose the paragraph text. That makes the description depend on the live DOM. Use state for a controlled field instead.
- Recreating logic with §document.querySelector§. The ref is already the pointer, and it stays on the right node when several fields exist.
- Forgetting §null§ checks in bigger effects. A ref can be null before attach, or after unmount if you read it late. Guard before you call a method.
- Using a ref as a second state variable you forget to reflect on screen. The data is in memory and the user never sees the update. That bug looks like "React is broken" and it is not.
- Listing a ref's §current§ in dependency arrays as if it were state. The object identity is stable. Mutations of §current§ do not retrigger effects.

>> A stale screen after you wrote to §current§ means you wanted state.

## A second example

Remember the previous voltage without rendering when it changes. You still display the current voltage from props, because that is UI. The previous number is only for a comparison inside an effect, for example to log when U crosses 12.

§function VoltageLog(props) {§

§  const previousRef = useRef(props.voltage);§

§  useEffect(() => {§

§    const previous = previousRef.current;§

§    if (previous < 12 && props.voltage >= 12) {§

§      console.log("U crossed 12 V");§

§    }§

§    previousRef.current = props.voltage;§

§  }, [props.voltage]);§

§  return <p>U = {props.voltage} V</p>;§

§}§

The paragraph always comes from props. The ref starts holding the first voltage. After paint, the effect compares the stored previous value with the current prop. If the quantity U moved from below 12 to 12 or more, it logs once. Then it stores the new voltage in §current§. No setState happens, so this log cannot loop. The unit in the message is V, matching the quantity.

If you instead called §setState§ to keep §previousVoltage§, you would render an extra time for a value the user might not even see. That extra render is sometimes worth it, when the previous voltage is printed. If it is not printed, the ref is the better box. The rule stays sharp: visible data is state, invisible memory is a ref.

## How you check it

Load §VoltageField§ and watch the cursor. It should land in the input without a click. If it does not, confirm the effect ran and that §current§ is the input element, not null. A focus call during render will throw or warn before the node exists. Move it back into the effect.

Type in the field. It should not jump the cursor on each letter. If it does, the effect is re-running. Your dependency array is not empty, or something else is remounting the input.

For §VoltageLog§, move the prop from 10 to 12 and look for one console line. Move from 12 to 13 and there should be no new "crossed" line. The paragraph should update because the prop changed, not because the ref changed. Nothing in the ref write alone should cause a render. You can prove that by storing a counter in a ref from a button handler and noticing the screen stay still until some real state update.

>> Cursor on mount, no jump while typing, and a ref write that does not paint.

## What this is not

A ref is not a C++ reference. There is no aliasing of a variable and no lifetime in the language sense. It is a JavaScript object with a §current§ field that React preserves. You mutate a property. You do not bind a new name to a stack slot.

It is not a second state variable you forget to update the screen with. If the UI depends on the value, §useState§ is the tool. A ref will keep the number and skip the paint, which is exactly the bug when you meant to show the new voltage.

It is not a way to dodge props. Parents still pass voltage as props when children must display it. The ref does not transport data down the tree. Context and props do that.

It is not an effect. §useRef§ only stores the box. Focusing, logging, and timers still belong in §useEffect§ or in handlers. The ref remembers the node or the id. The effect performs the outside work.
`,
  },
  context: {
    fi: `
## What this is

Prop drilling is the boring path where §Panel§ accepts §unit§ only to hand it to §Card§, and §Card§ hands it to §Reading§. Context cuts that path. §createContext§ makes a channel. §Provider§ puts a value on the channel. §useContext§ reads the nearest value. Components that do not care never see the prop.

The value many components need, in this course, is the unit system or the course language. Voltage U is local to a reading. The unit V is shared. A deep §Reading§ should be able to print U = 12 V without five layers forwarding V. That is the shape to learn. A parent and its only child should still use a prop. Context is not more modern. It is more global, and global has a cost.

Consumers re-render when the provider value changes. Middles do not become subscribers unless they call §useContext§ themselves. Do not pass a freshly built object as §value§ on every render if that object is heavy. A new object looks like a new value, so every consumer renders again. One sentence is enough here: keep heavy values stable, and the memo lesson continues this. A string §"V"§ is already stable in the way that matters, because you can pass the same kind of primitive each time without pretending it has identity you must cache.

The provider does not magically own state. You own state with §useState§ or §useReducer§ beside the provider, then you pass that state as §value§. Assigning a module §let§ is invisible to React.

>> Shared across many layers: context. Used by the next component down: prop.

## The sample line by line

§const UnitContext = createContext("V");§

§function App() {§

§  return (§

§    <UnitContext.Provider value="V">§

§      <Panel />§

§    </UnitContext.Provider>§

§  );§

§}§

§function Reading(props) {§

§  const unit = useContext(UnitContext);§

§  return <p>U = {props.voltage} {unit}</p>;§

§}§

- The default argument §"V"§ is a fallback, not the main plan. If you forget the provider, the reading still shows V, which can hide the mistake. Know that, and test it.
- §UnitContext.Provider§ is the component that sets the value for its subtree. You may have several providers of the same context at different depths. The inner one wins for its children.
- §value="V"§ publishes the unit. Keep this as the string the UI should show beside the number.
- §Panel§ is intentionally ignorant in this sample. It can be a layout component with children. It must not need an edit when the unit label changes.
- §Reading§ calls §useContext§. That call subscribes the component. On a value change, this function runs again.
- §props.voltage§ is still local. Context did not absorb the quantity. Two readings can show 12 and 24 under the same unit.
- The paragraph joins U, the number, and the unit. With voltage 12 the readable result is U = 12 V. Braces evaluate the number and the unit variable. They are not a string template.

§Card§ can sit between §Panel§ and §Reading§ without a single unit prop. If §Card§ starts to need the unit for its own title, it may call §useContext§ too. Forwarding is the thing we are avoiding, not all knowledge.

## Easy mistakes

- Replacing every prop in the app with context. Now nothing is local, and every change is harder to trace. Drill a little, or pass a prop, when the distance is short.
- Creating the context inside a component. Each render makes a new context object, and consumers cannot see a stable provider. Create it at module scope.
- Mutating a provided object in a child and expecting siblings to update. Context is not a shared mutable bag. Replace the value through state in the provider.
- Providing §value={{ unit }}§ inline while also wrapping children in §memo§. The children will see a new object and render anyway. Pass §"V"§, or memoize the object, once you care.
- Reading the wrong context because two files each called §createContext§. One provider does not feed the other channel.
- Doing a fetch inside the consumer because the unit arrived. Arrival of V is not a network event. Effects still have their own rules.
- Forgetting that the default is not used when a provider is present, even if the provider value is undefined. Pass the value you mean.

>> Module-level §createContext§ once. Provider near the top of the feature. Hook at the reader.

## A second example

Imagine the real tree: §App§, then §Panel§, then §Card§, then another layout, then §Reading§. Five mentions of §unit=§ would be noise. Give the deep node the hook instead.

§function App() {§

§  const [unit, setUnit] = useState("V");§

§  return (§

§    <UnitContext.Provider value={unit}>§

§      <Panel />§

§      <button onClick={() => setUnit("V")}>Use V</button>§

§    </UnitContext.Provider>§

§  );§

§}§

§function Reading(props) {§

§  const unit = useContext(UnitContext);§

§  return <p>U = {props.voltage} {unit}</p>;§

§}§

State lives next to the provider. The button sets the unit back to V, which is the unit this course prints. §Panel§ is unchanged and does not accept §unit§. Somewhere inside it, §Reading§ prints the quantity from props and the unit from context. If §voltage§ is 12, the line is U = 12 V.

This is the full loop: state, provider value, distant hook, text. No global §let unit = "V"§ is involved. If you deleted the state and wrote a module variable from the button, §Reading§ would not re-render. The click would look dead. That failed experiment is worth doing once in a scratch file.

Do not put the reading's own voltage into this context. A list of readings would fight over one U. Share the unit. Pass the number.

## How you check it

Start with the provider set to V and one reading at 12. Confirm the text U = 12 V. Insert §Card§ between §Panel§ and §Reading§ without adding props. The text should not change. That is the proof drilling is gone.

Remove the provider only. Confirm you now see the default, and put the provider back. Change the state value with the button and confirm the paragraph updates while §Panel§'s source stays free of §unit§.

Search the middle files. They should not import §UnitContext§ unless they truly read it. A middle file that imports context only to pass §value§ downward has reinvented drilling.

If renders feel too wide after you switch the value to an object, check whether §value§ is a new object every time. Until the memo chapter, prefer the string.

>> Insert a wrapper, change nothing else, and the unit still arrives. That is the test.

## What this is not

It is not a global mutable §let§. Updating context means rendering a provider with a new value, almost always from state in that provider's parent. Assignment outside React does not notify §useContext§.

It is not a faster store than props. It is a wider pipe. Consumers re-render on change. Unrelated local props are still the cheapest API between a parent and a child.

It is not a replacement for the voltage prop. U belongs to one reading. V belongs to the lab. Mixing them into one context makes every reading share one number.

It is not an effect, a ref, or a reducer. Those tools solve time, DOM nodes, and multi-field updates. Context only publishes a value down the tree. Keep the unit on the provider, keep the math in render, and let §Reading§ stay small.
`,
    en: `
## What this is

Context moves a value to descendants without threading a prop through every layer. You call §createContext§ with a default, you render a §Provider§ with the real value, and any child calls §useContext§ to read it. The provider holds the value. Consumers re-render when that value changes. Components in between do not have to mention it.

Use it when many components need the same fact and prop drilling becomes noise. A unit system is the classroom case. Voltage is the quantity U, and the unit might be V. A language choice for the course is another case. If §Panel§ renders §Card§ and §Card§ renders §Reading§, passing §unit§ through all three is boring and easy to get wrong. Context lets §Reading§ ask for the unit directly.

Do not use context for a value only a parent and its child share. A prop is clearer and more local. Context is not a faster store. It is a distribution tool. Every consumer of that context re-renders when the provider value changes, even if one consumer needed only part of it. Do not put a new object literal as §value§ on every render if that object is heavy or if many consumers would re-render for nothing. The memo chapter continues that idea. For a single string such as V, a literal is fine.

Context is still React state if it must change. You keep §useState§ in the provider's parent and pass the state down as §value§. There is no hidden global assignment.

>> Context skips layers. It does not skip thinking. A prop between parent and child is still the default.

## The sample line by line

The unit V is provided once. A deep reading prints U with that unit and never takes a unit prop.

§const UnitContext = createContext("V");§

§function App() {§

§  return (§

§    <UnitContext.Provider value="V">§

§      <Panel />§

§    </UnitContext.Provider>§

§  );§

§}§

§function Reading(props) {§

§  const unit = useContext(UnitContext);§

§  return <p>U = {props.voltage} {unit}</p>;§

§}§

- §createContext("V")§ builds the context object and sets the default. The default is used only when no provider is above the consumer. Do not rely on the default as your real data source if a provider should exist.
- §UnitContext§ is a component-related object. It has §.Provider§. It is not the string V by itself.
- §App§ renders the provider. Everything inside can read the context. Everything outside cannot see this provider.
- §value="V"§ is the provided unit. It is a string. When this string changes, consumers re-render. A fixed V still belongs here so the source of truth is obvious.
- §<Panel />§ stands for the noisy middle. §Panel§ may render §Card§, and §Card§ may render §Reading§. None of them need a §unit§ prop for this feature.
- §useContext(UnitContext)§ reads the nearest provider of that context. Call it at the top level of §Reading§, not inside a branch, because it is a hook.
- The paragraph prints the quantity and the unit. If §props.voltage§ is 12, the text is U = 12 V. Voltage is still a prop because each reading has its own U. The unit is shared. That split is the design.

If you later let the user switch units, hold the choice in state in §App§ and pass §value={unit}§. Consumers update because the value changed, not because you mutated a global.

## Easy mistakes

- Drilling §unit§ through §Panel§, §Card§, and §Reading§ after you have already introduced context, or the reverse: reaching for context when there is only one child. Match the tool to the distance.
- Forgetting the provider and silently reading the default. The screen shows V and you think the provider works. Temporarily change the default to a marker string to see who is covered.
- Putting §value={{ unit: "V" }}§ inline on every render when many memoized children depend on it. A new object is a new value. Consumers re-render. For a heavy object, keep a stable reference. A plain string does not have this problem.
- Updating the unit by writing a variable outside React and expecting the tree to move. Context does not watch your §let§. Set state, and pass the new state as §value§.
- Using one context for every piece of data in the app. A voltage reading is local. A unit system is shared. Split them.
- Calling §useContext§ conditionally after an early return. Hooks must run in the same order every time.
- Assuming context replaces keys, state, or effects. It only publishes a value.

>> If the middle components only forward a prop, context may help. If they use the prop, keep the prop.

## A second example

Five layers is the pain the sample is about. Write them as names even if each one is a thin wrapper: §App§ provides, §Panel§ lays out, §Card§ frames, §Column§ stacks, §Reading§ prints. Only the ends know about the unit.

§function Column(props) {§

§  return <div>{props.children}</div>;§

§}§

§function Reading(props) {§

§  const unit = useContext(UnitContext);§

§  return <p>U = {props.voltage} {unit}</p>;§

§}§

§Reading§ still receives §voltage§ because 12 and 24 are different readings. It does not receive §unit§. §Column§ does not mention either context or voltage. That is the win. Prop drilling would have added §unit={unit}§ on §Panel§, §Card§, §Column§, and §Reading§, and every new wrapper would have needed the same edit.

When the provider value changes from V to another label you support, every §Reading§ re-renders with the new unit. §Column§ re-renders only if its parent re-renders for ordinary parent reasons. Context does not make the middle components into stores. It fills in the hook at the consumer.

Keep the provider high enough to cover every reading, and no higher than the product needs. A lab page can provide V without wrapping the whole site. A second provider lower down overrides the value for its subtree. The nearest provider wins.

## How you check it

Render a reading under the provider with §voltage={12}§. The paragraph should read U = 12 V. Remove the provider in a scratch render and see the default. If you changed the default to a marker, the marker should show, proving the consumer is not covered.

Add a button in §App§ that sets state from V to another unit string and passes that state as §value§. The reading should update without any new props on §Panel§ or §Card§. If it does not, the consumer is reading a different context object, often from a second §createContext§ call.

Log in §Card§. It should not need to log the unit to pass it on. If you find yourself adding the prop "just to be sure," delete it and trust the hook.

If you passed an object value and a memoized child always re-renders, log the value identity. A fresh literal each render is the usual cause. Stabilize it, or pass a string until the memo chapter.

>> U stays a prop. V comes from the provider. Middles stay quiet. A state update at the provider refreshes the text.

## What this is not

Context is not a global mutable §let§. A module variable does not re-render consumers when you assign it. The provider value does, because it is part of React's render. You still update it with state in the provider.

It is not a faster replacement for a store, and it is not required architecture. It will not make a slow list fast. A change to the value re-renders the consumers. That is the correct, sometimes costly, behavior.

It is not a substitute for props between a parent and its child. If §Reading§ is rendered directly by the component that knows the unit, pass §unit§ as a prop. Context pays off across §Panel§, §Card§, and the layers you would otherwise touch only to forward data.

It is not automatic knowledge of voltage. Each reading still receives U as §props.voltage§. Sharing the unit does not share the quantity. Mix the two on purpose: prop for the local number, context for the shared label.
`,
  },
  reducer: {
    fi: `
## What this is

A reducer is a pure function from a state and an action to the next state. §useReducer§ holds that state inside a component and gives you §dispatch§ to send actions. You choose it when several updates belong to one small machine. The machine in this chapter is a circuit: voltage, resistance, current, and an error string.

Purity is strict. Do not mutate the state argument. Do not read the DOM. Do not fetch. Build a new object and return it. Actions are plain objects with a §type§, for example §{ type: "setVoltage", voltage }§. The function body looks like a small switch. If the type is unknown, return the same state reference.

If you only store one number, use §useState§. A lone voltage does not need actions. A reducer earns its cost when the fields have rules. The rule here: resistance 0 sets an error and clears current. Any other positive path sets current to voltage divided by resistance and clears the error. Both §setVoltage§ and §setResistance§ must apply that rule, or the fields will disagree after the next edit.

§dispatch§ is stable across renders. Handlers can call it without trapping a new function identity each time, which matters later for memoized children. The hook returns the latest state on the next render, not as the return value of §dispatch§.

>> Actions name what happened. The reducer decides the next circuit. Components render that result.

## The sample line by line

§function nextCircuit(voltage, resistance) {§

§  if (resistance === 0) {§

§    return { voltage: voltage, resistance: 0, current: null, error: "R is 0" };§

§  }§

§  return {§

§    voltage: voltage,§

§    resistance: resistance,§

§    current: voltage / resistance,§

§    error: ""§

§  };§

§}§

§function reducer(state, action) {§

§  if (action.type === "setVoltage") {§

§    return nextCircuit(action.voltage, state.resistance);§

§  }§

§  if (action.type === "setResistance") {§

§    return nextCircuit(state.voltage, action.resistance);§

§  }§

§  return state;§

§}§

- §nextCircuit§ is the policy in one place. Voltage U and resistance go in. A full state object comes out.
- The zero check comes first. Current is §null§, not 0, so the UI can tell "no current" from "current is zero amperes" if you ever need that. The error text explains the block.
- The safe branch computes §voltage / resistance§. U = 12 and R = 4 yields current 3. The unit V is not stored in the reducer. The unit is a display concern. The numbers are the state.
- New object literals mean the previous state remains intact for any other reference that still holds it.
- §reducer§ only decodes the action. It does not repeat the formula. That split keeps the switch boring and the rule testable.
- §setVoltage§ passes the action's voltage and the state's old resistance. Forgetting to pass the old resistance would zero the other field by accident.
- §setResistance§ is the mirror. R from the action, U from state.
- The final §return state§ handles typos and future actions you ignore. It must not throw, or the whole render that dispatched will fail.

Initial state might be §{ voltage: 12, resistance: 6, current: 2, error: "" }§. The component calls §useReducer(reducer, initial)§ once at the top level.

## Easy mistakes

- Editing §state.error = "R is 0"§ and returning state. The mutation leaks into anything that captured the old state, and React's reference check gets confused.
- Computing current in the component and also in the reducer. One of them will be stale. Let the reducer own the rule, and let render display it.
- Allowing R of 0 to produce §Infinity§. The screen then shows a number that is not a real reading. Clear current and set the error instead.
- Dispatching from the reducer. Reducers return data. Components dispatch.
- Replacing §useState§ everywhere as a style rule. A toggle of one boolean does not need a type string.
- Closing over props inside the reducer. Pass what you need inside the action, or the function stops being a pure function of state and action.
- Assuming §dispatch§ changes when state changes. It does not. Bugs about stale handlers usually come from state you read in the handler, not from §dispatch§ identity.

>> If the formula appears twice, one copy will forget the zero case.

## A second example

The component is the second sample: it binds the machine to buttons and paragraphs.

§function Circuit() {§

§  const [circuit, dispatch] = useReducer(reducer, {§

§    voltage: 12,§

§    resistance: 6,§

§    current: 2,§

§    error: ""§

§  });§

§  return (§

§    <section>§

§      <p>U = {circuit.voltage} V</p>§

§      <button onClick={() => dispatch({ type: "setVoltage", voltage: 24 })}>§

§        Raise U§

§      </button>§

§      <button onClick={() => dispatch({ type: "setResistance", resistance: 0 })}>§

§        Set R to 0§

§      </button>§

§      <p>{circuit.current === null ? circuit.error : circuit.current}</p>§

§    </section>§

§  );§

§}§

The first paint shows U = 12 V and current 2. Raise U dispatches §setVoltage§ with 24. Resistance is still 6, so the next current is 4, and the error stays empty. Set R to 0 dispatches the other action. §nextCircuit§ returns a null current and the error R is 0. The lower paragraph switches from the number to the error. Raise U again while R is 0. Voltage becomes 24, but current stays null and the error remains. That last check is the one students skip. A sloppy §setVoltage§ that only spreads the old state and overwrites §voltage§ would leave current at 4 while R is 0. The helper makes that bug hard to write.

Nothing here is a class, and nothing here is a Redux store. It is one hook, one pure function, and some JSX.

## How you check it

In the console, import the reducer and call it. Start from current 2. After §setResistance§ to 0, the returned current is null and the original object's current is still 2. That is your mutation test.

Click Raise U. The paragraph should show U = 24 V and the current should double if R stayed 6. Click Set R to 0. The number should disappear and the error should show. Click Raise U again. The error should remain. If current pops back, §setVoltage§ is not using the shared rule.

Dispatch §{ type: "nope" }§. Nothing visible should change. Then imagine the same logic with a single §useState§ number elsewhere: it should look smaller, and that is fine. Stability of §dispatch§ can be checked by logging it from an effect with §[dispatch]§ as the dependency. The effect should not re-run just because voltage changed.

>> 24 volts with a safe R updates current. Zero R clears it and keeps it cleared.

## What this is not

It is not Redux. You do not wrap the app in a provider for this hook, you do not write action creators unless you want to, and you do not add middleware. Local §useReducer§ is enough for the circuit.

It is not a class component and not §this.state§. There is no base class named reducer. The word means the function. §dispatch§ is stable, which a new inline function would not be, but it is still just a function React gave you.

It is not an effect. Side effects in the reducer break purity and tests. Load data outside, then dispatch a plain result such as a voltage to store.

It is not the form chapter. Inputs will come later. The reducer does not care whether the number came from a button or a field. It cares that U, R, current, and error change together under a rule you can read without mounting the screen.
`,
    en: `
## What this is

§useReducer§ stores one state value and updates it through a reducer. A reducer is a pure function. It takes the current state and an action, and it returns the next state. It must not mutate the old state, and it must not fetch or log. Given the same inputs, it returns the same next state. That purity is what makes the transitions easy to test.

An action is a plain object. This course uses a §type§ string and any extra fields the transition needs, such as §{ type: "setVoltage", voltage }§. The reducer is a small switch, or a chain of §if§ checks, on §action.type§. Unknown actions return the current state unchanged.

Prefer §useState§ when there is one number and the next value does not depend on a rule that touches other fields. Prefer a reducer when voltage, resistance, and an error string change together. The interesting rule is physical and simple: if resistance is 0, set an error and clear current, because current would be division by zero. If resistance is safe, current is voltage divided by resistance, and the error is empty. One action updates the whole picture so the screen cannot show a current that contradicts the error.

§useReducer(reducer, initial)§ returns the state and §dispatch§. You call §dispatch§ with an action. React runs the reducer and renders with the result. §dispatch§ is stable. You can pass it down or into an effect without it changing every render.

>> One field, no policy: state. Several fields with a rule: reducer. The rule stays a pure function.

## The sample line by line

This is the circuit reducer. State holds U, R, the current that follows from them, and an error string.

§function reducer(state, action) {§

§  if (action.type === "setVoltage") {§

§    return nextCircuit(action.voltage, state.resistance);§

§  }§

§  if (action.type === "setResistance") {§

§    return nextCircuit(state.voltage, action.resistance);§

§  }§

§  return state;§

§}§

§function nextCircuit(voltage, resistance) {§

§  if (resistance === 0) {§

§    return { voltage: voltage, resistance: 0, current: null, error: "R is 0" };§

§  }§

§  return {§

§    voltage: voltage,§

§    resistance: resistance,§

§    current: voltage / resistance,§

§    error: ""§

§  };§

§}§

- §reducer§ has the classic shape: state in, action in, next state out. It does not call setters.
- §"setVoltage"§ replaces U and recomputes the rest from the new voltage and the old resistance. The old state is not edited with §state.voltage = ...§.
- §nextCircuit§ is a helper so both actions share one rule. Helpers must be pure too.
- §"setResistance"§ does the symmetric thing. R comes from the action. U stays what it was.
- If §resistance === 0§, the next object sets §current§ to §null§ and §error§ to a short reason. The screen must not show a fake current.
- Otherwise current is §voltage / resistance§. For U = 12 and R = 6, current is 2. The unit of U is V. The error string is empty when the division is legal.
- Each path returns a new object. Sharing the previous object would be a mutation if you then changed a field.
- Unknown §type§ returns §state§ as-is. Dispatching a typo does not wipe the circuit.

A component wires it with §const [circuit, dispatch] = useReducer(reducer, initial)§. A button calls §dispatch({ type: "setVoltage", voltage: 12 })§. Render reads §circuit.voltage§, §circuit.resistance§, §circuit.current§, and §circuit.error§.

## Easy mistakes

- Mutating §state.current§ and then returning §state§. React may miss the change, because the reference did not change, and you also corrupted the previous snapshot.
- Putting the fetch for a saved circuit inside the reducer. Reducers are pure. Fetch in an effect, then dispatch a result action.
- Using a reducer for a single voltage with no other fields. §useState§ is easier to read. Switch when the rules couple the fields.
- Forgetting the zero-resistance rule and rendering §Infinity§ or §NaN§ as current. The reducer exists so that case becomes an error and a cleared current.
- Building a new action type for every tiny field write that forgets to recompute current. One helper should own the formula so the fields cannot drift apart.
- Expecting §dispatch§ to return the next state to the caller. It does not. Read the state on the next render.
- Comparing this to a class. There is no §this.setState§ and no lifecycle inside the reducer. It is a function.

>> If two fields can disagree, the reducer is not finished. Current and error must match R.

## A second example

Put the reducer in a component and show the rule on screen. Initial U is 12 volts. Initial R is 6. Current starts at 2. Then dispatch a resistance of 0.

§const initial = { voltage: 12, resistance: 6, current: 2, error: "" };§

§function Circuit() {§

§  const [circuit, dispatch] = useReducer(reducer, initial);§

§  return (§

§    <section>§

§      <p>U = {circuit.voltage} V</p>§

§      <button onClick={() => dispatch({ type: "setResistance", resistance: 0 })}>§

§        Short R§

§      </button>§

§      <p>{circuit.error === "" ? circuit.current : circuit.error}</p>§

§    </section>§

§  );§

§}§

Before the click, the paragraph shows U = 12 V, and the lower paragraph shows 2. The click dispatches §setResistance§ with 0. The reducer returns a new state where resistance is 0, current is null, and error is R is 0. The lower paragraph switches to the error. It does not show a number. A second action, §setVoltage§, while R is still 0, must keep the error. That is why voltage updates also go through §nextCircuit§. If §setVoltage§ only changed U and left the old current, the screen would lie.

§dispatch§ in the click handler is the same function after every render. You could pass it to a memoized child later and it would not, by itself, break the memo. The state object is new whenever the circuit changes, which is what you want for the paragraphs.

## How you check it

Call the reducer by hand in a test or a scratch log. §reducer(initial, { type: "setResistance", resistance: 0 })§ should return current null and a non-empty error, and it should leave the argument §initial§ unchanged. Log §initial.current§ after the call. It must still be 2. If it is null, you mutated.

Dispatch §setVoltage§ with 24 while resistance is 6. Current should become 4. Dispatch resistance 0. The error should appear and the current paragraph should not show 4 anymore. Dispatch a nonsense type. State should stay put.

Confirm a single number still uses §useState§ somewhere else in the app, so the choice stays conscious. Watch that §dispatch§ does not need to be wrapped to stay stable. If a child re-renders, it is because state changed, not because dispatch identity changed.

>> Pure function, new object, zero resistance clears current. The old state object still has the old number.

## What this is not

This is not Redux. There is no global store, no middleware, and no action creator ceremony. §useReducer§ is a hook local to the component that calls it. You may lift the state by moving the hook upward and passing §circuit§ and §dispatch§ down. It is still React state.

It is not a class. You do not extend a base reducer and you do not use §this§. The reducer is a pure function you can call without mounting anything.

It is not a place for effects. No titles, no fetches, no refs. If saving the circuit is a side effect, dispatch describes the intent, and an effect performs the save.

It is not required for every form field. One voltage input can live in §useState§. Reach for the reducer when U, R, current, and the error must move as one machine with rules you can read in a single function. §dispatch§ stays stable either way, and the screen reads whatever the last pure return value was.
`,
  },
  memo: {
    fi: `
## What this is

Most components should just render. Memo tools are for the rare screen that does too much work. §useMemo§ caches a calculated value until its dependencies change. §React.memo§ lets a child skip render when props are shallowly equal. Shallow means each prop is checked with §Object.is§, not a deep walk of every field.

A fair calculation is filtering a thousand readings to those with a positive voltage. That builds a new array and touches every row. Remembering it while the source array is unchanged saves that pass. An unfair calculation is adding two numbers, or turning 12 into the text U = 12 V. The memory bookkeeping costs more than the work.

§memo§ on §Reading§ is fair only when the parent renders often and the child is expensive, or when you are learning the compare with a log. The compare fails if any prop is new. Inline arrows are new every render. Fresh objects are new every render. §useCallback§ keeps a function stable across renders until the values it uses change. Use it so a memoized child can take a callback. Do not build a religion around it. One stable handler is a repair, not the main technique. The main technique is to pass a voltage number and to filter only when the list changes.

Nothing here persists after you leave the page. The cache is mount-scoped. A slow algorithm remains slow on the first render and whenever inputs change. Memo does not make a bad loop cheap. It avoids repeating a good loop.

>> Profile, then remember. A sum of two numbers is not a candidate.

## The sample line by line

§const Reading = memo(function Reading(props) {§

§  return <p>U = {props.voltage} V</p>;§

§});§

§function Board(props) {§

§  const shown = useMemo(() => {§

§    return props.readings.filter((item) => item.voltage > 0);§

§  }, [props.readings]);§

§  return shown.map((item) => (§

§    <Reading key={item.id} voltage={item.voltage} />§

§  ));§

§}§

- §memo(...)§ returns a component. Use that component in JSX like any other capital name.
- The child reads §props.voltage§ only. Fewer props means fewer ways to fail the compare. The unit V is text inside the child, not a new object from the parent.
- §useMemo§ takes a pure function. The filter must not dispatch or fetch. It returns an array of readings.
- The dependency array lists §props.readings§. That is the input. If you also filter by a query string, add the query to the array. Leaving it out shows a stale list.
- §item.voltage > 0§ keeps usable quantities U. Zero and negative readings drop out of §shown§.
- §map§ still runs when §Board§ renders. Mapping a thousand elements is not free. Memo on the row helps when a row's number did not change and the row would have done heavier work. A single paragraph is a mild win. The filter memo is the clearer win.
- §key§ stays on the element. Memo does not replace keys.
- The voltage prop is a number copied from the item. Parent renders that pass the same number allow the child to skip.

If §Board§'s parent creates a new readings array during its render, both the memo and the children see new data. Fix the churn at the source.

## Easy mistakes

- Memoizing by habit on every paragraph of U. The compare runs anyway. You added code and saved nothing.
- Deep-equality dreams. §useMemo§ does not walk the array contents. New reference in, new filter out.
- Inline §onSelect={() => pick(item.id)}§ on a memoized row inside §map§. Every row gets a new function every time, so no row skips. If selection is expensive, structure the callback so identity is stable, often with §useCallback§ and an id read from the event. If it is not expensive, delete §memo§ and keep the arrow.
- A fresh §options={{ min: 0 }}§ prop. Same trap as the arrow. A new object is a changed prop.
- Hiding a bug with memo. Stale UI after an edit usually means a missing dependency, not a need for more cache.
- Mutating §props.readings§ inside the memo function and also returning it. Other consumers see the mutation. Return a new filtered array.
- Confusing §memo§ with §useMemo§. One wraps a component. The other wraps a calculation. They are not interchangeable spellings.

>> New function, new object, new render. Numbers and strings can stay equal.

## A second example

Show the skip with a clock tick that should not repaint the reading.

§const Reading = memo(function Reading(props) {§

§  console.log("paint", props.voltage);§

§  return <p>U = {props.voltage} V</p>;§

§});§

§function Board() {§

§  const [tick, setTick] = useState(0);§

§  return (§

§    <section>§

§      <button onClick={() => setTick(tick + 1)}>Tick {tick}</button>§

§      <Reading voltage={12} />§

§    </section>§

§  );§

§}§

The button text changes because §tick§ is state in §Board§. §Reading§ is passed the number 12. That prop is identical on every tick. §memo§ skips the child. The log prints on mount and stays quiet afterward. The paragraph remains U = 12 V. You have seen a successful shallow compare.

Break it by adding §meta={{ unit: "V" }}§ on §Reading§. The object is created in the JSX, so it is new every tick, and the log returns. The unit did not really change. The reference did. Move the unit into the child's own text, or pass §unit="V"§ as a string. Both repairs make the compare true again.

If the board must pass a refresh function, this is the §useCallback§ moment and only this moment. §const refresh = useCallback(() => { setTick((n) => n + 1); }, []);§ Then §<Reading voltage={12} onRefresh={refresh} />§ can skip, because §refresh§ is stable and 12 is stable. Do not convert every handler in the file. Do it when a memoized child needs it. The thousand-row §useMemo§ remains the better example of saved work.

## How you check it

Log inside §Reading§. Expect one paint for the first mount at 12 volts. Click Tick several times. Expect no further paint logs. If logs continue, a prop is unstable. Print the props or remove them until the log stops.

Log inside the filter function. Store readings in state and update a different state field, such as the tick. The filter log should stay quiet. Replace the readings array and the filter log should run once. If it runs on the tick, the array was rebuilt in render.

Reload. The first filter must be correct with an empty cache. Memo is an optimization, so the uncached result and the cached result must match. If they do not, the function is impure.

Remove the memo and compare feel or profiler samples on the thousand-row list. If you cannot tell, you do not need the memo yet.

>> Quiet log on tick, loud log when the array changes, same answer after reload.

## What this is not

It is not a disk cache and not a cache across page loads. Refresh the browser and every §useMemo§ runs again. Unmount the board and the memory is gone.

It is not permission to keep a slow algorithm. If the filter is accidental work, delete the work. Memo is for necessary work that repeats with the same inputs. A bad nested scan of every reading, on each key, is still bad when the query changes.

It is not the opposite of honesty in dependencies. An empty array on §useMemo§ that reads §props.readings§ is a stale list, not a speedup. List the inputs.

It is not a chapter about wrapping an entire tree in §useCallback§. Callbacks stay stable only to serve a shallow compare. Pass §voltage§ as a number so §memo§ on §Reading§ can do its job, and leave the rest of the code plain until a profile complains.
`,
    en: `
## What this is

§useMemo§ remembers the result of a calculation. You give it a function and a dependency array. On the first run it calculates. On later renders it returns the previous result if every dependency is the same under §Object.is§. If a dependency changed, it calculates again. The memory lasts while the component is mounted. It is not a cache that survives a reload of the page.

§React.memo§ wraps a component. React then skips rendering that child when its props are the same as last time, by a shallow compare. Shallow means each prop is compared with §Object.is§. A number matches a number. A new object does not match a previous object, even if the fields look equal. A new function does not match the previous function.

Use both tools after a screen is slow, not by default. A filtered list of a thousand readings is a fair §useMemo§. The filter is real work, and the dependency can be the source array plus the filter text. A sum of two numbers is not a fair use. Adding U and a constant is cheaper than remembering it. §memo§ on a child that renders one paragraph is also noise until a parent renders so often that the child shows up in a profile.

§memo§ fails if the parent passes an inline arrow as a callback, or a fresh object, because those are new every render. The shallow compare sees a change and the child renders anyway. §useCallback§ is the matching tool for functions: it returns the same function until its dependencies change, so a memoized child can receive a stable callback. It is not the hero of this chapter. It only exists so §memo§ is not defeated by an accident of syntax. Measure first.

>> Slow list, then memo. Two cheap numbers do not need a memory.

## The sample line by line

A board filters a thousand readings down to the positive voltages, then renders a memoized row. The row receives the voltage as a number, so the compare can succeed.

§const Reading = memo(function Reading(props) {§

§  return <p>U = {props.voltage} V</p>;§

§});§

§function Board(props) {§

§  const shown = useMemo(() => {§

§    return props.readings.filter((item) => item.voltage > 0);§

§  }, [props.readings]);§

§  return shown.map((item) => (§

§    <Reading key={item.id} voltage={item.voltage} />§

§  ));§

§}§

- §memo§ wraps the function component. The name §Reading§ stays a component. Inside, the paragraph prints quantity U and unit V.
- The inner function still runs when props fail the shallow compare, or on the first mount. §memo§ is a skip, not a different kind of component.
- §useMemo§ wraps the filter. The function should be pure. Do not set state inside it.
- §props.readings§ is the dependency. A new array reference recomputes the filter. The same reference reuses §shown§.
- The filter keeps items whose voltage is greater than 0. A thousand rows make this worth a thought. Ten rows do not.
- §map§ creates elements. §key={item.id}§ is list identity, which you already need, memo or not.
- §voltage={item.voltage}§ passes a number. Numbers compare by value. If the parent re-renders because an unrelated clock ticked, and §readings§ is the same reference, §Reading§ can skip.
- Passing §item={item}§ would be weaker if each render built new item objects. Pass the primitive the child actually paints.

If §readings§ is new every time because the parent wrote §readings={data.filter(...)}§ inline, your §useMemo§ never hits. Stabilize the source one level up, or memoize there.

## Easy mistakes

- Wrapping every component in §memo§ before measuring. You pay for compares on every render. Cheap children are cheaper without the wrap.
- Memoizing §voltage + 1§. The addition is noise next to the compare and the hook call.
- Expecting a deep compare. A readings array with the same contents and a new reference is a change. §useMemo§ will recompute. That is correct.
- Passing §onPick={() => dispatch(...)}§ into a memoized §Reading§. The arrow is new every time, so §memo§ never skips. Wrap the handler in §useCallback§ if the skip matters, or lift the handler so its identity is stable.
- Passing §style={{ color: "black" }}§ inline for the same reason. A new object fails §Object.is§. Pass a stable object, or pass a string class name.
- Mutating the array inside the memoized function. The cache would return a value you already changed. Filter into a new array.
- Believing the cache survives navigation that unmounts the board. It does not. A new mount calculates again.

>> If the child still renders, log the props. One of them is a new object or a new function.

## A second example

The second sample is the small case that should work, because the prop is a number.

§const Reading = memo(function Reading(props) {§

§  console.log("paint", props.voltage);§

§  return <p>U = {props.voltage} V</p>;§

§});§

§function Board() {§

§  const [tick, setTick] = useState(0);§

§  return (§

§    <section>§

§      <button onClick={() => setTick(tick + 1)}>Tick</button>§

§      <Reading voltage={12} />§

§    </section>§

§  );§

§}§

§Reading§ receives §voltage={12}§, a number literal. The button updates §tick§, so §Board§ renders again. The child's props are still the number 12. Shallow compare succeeds. The console should not print paint on the tick. The paragraph stays U = 12 V. That is §memo§ doing a useful skip even though the child is small. It is also a demo, not a reason to memoize every label. The thousand-row filter is the real §useMemo§ case. This button is how you see the skip with your own eyes.

Now break it on purpose. Change the child to take §onTick§ and pass §onTick={() => setTick(tick + 1)}§. Every board render passes a new function. The log prints every tick. Repair it with §useCallback§ only if a profile says the child is expensive. §const onTick = useCallback(() => setTick((n) => n + 1), []);§ gives §memo§ a stable function. The functional setter avoids depending on §tick§. This paragraph is the whole of §useCallback§ for now. The hero remains: do not recompute a thousand-row filter, and do not defeat §memo§ with fresh props.

## How you check it

Add the console log inside §Reading§. Click Tick. No log means the memo skip worked for a numeric voltage. Add an inline object prop and click again. The log returns. Remove the object.

For the filter, build a list of a thousand items and log inside the §useMemo§ function. Typing in an unrelated field should not log a new filter if §readings§ is stable. Replacing the array should log once. If it logs on every keystroke, the parent is rebuilding the array.

Use the browser profiler if the screen is actually slow. Find the component that takes time. Memoize that work, then profile again. If the bar did not shrink, remove the memo. A memo that does not change the profile is clutter.

Reload the page. The first render must still be correct without any cache. If the first paint is wrong, the bug is the calculation, not the missing memory.

>> Tick does not repaint a numeric child. A new array recomputes the filter. A reload still shows the right U.

## What this is not

§useMemo§ is not a cache across page loads. It is not localStorage. It is not a way to keep a result after unmount. It remembers inside one mounted component.

§memo§ is not a fix for a slow algorithm you should not run. Filtering a thousand rows is fair. Nested loops over the same thousand, on every keystroke, need a better approach or fewer passes. Memoizing a disaster still runs the disaster whenever the dependency changes.

It is not a default style for new components. Start plain. Add §useMemo§ when a calculation shows up in a profile, and add §memo§ when a child re-renders so often that its work matters. Pass numbers and strings when you can, so shallow compare has a chance.

It is not §useCallback§'s chapter. Stable functions exist so memoized children are not fooled by inline arrows. Learn the one-line reason, then return to the list and the numeric voltage prop.
`,
  },
  "oma-hook": {
    fi: `
## What this is

Hooks are functions React recognizes by how you call them. A custom hook is your own function in that family. Its name starts with §use§. It calls §useState§, §useEffect§, §useRef§, or another custom hook. It exists so two components can reuse stateful logic without copying the lines, and without becoming the same component.

UI stays in the component. The hook returns values and callbacks. §useToggle§ returns whether the bit is on, and a function that flips it. The button, the label, and the layout stay at the call site. If you wanted to reuse the button's markup, you would write a component named with a capital letter. The §use§ prefix is specifically about logic.

State is per call, not per hook definition. The definition is shared code. The memory is allocated each time a component calls the hook. Two meters that both call §useVoltage§ keep two voltages. Nothing in the hook name links them. Students often expect a mixin that merges into one shared object. That is not this mechanism. There is no shared object unless you deliberately put one outside, and a module variable would be the wrong way to share UI state.

The rules of hooks are the reason the pattern is strict. Only call hooks at the top level of a component or of another hook. Do not call them inside §if§, inside §for§, or after you have returned early. React stores hook data in a list and matches the next render to the previous one by position. Skip a call and every later hook reads the wrong slot. The name prefix does not make the order safe. The unconditional calls make the order safe. The prefix only makes the rule visible to humans and to the linter.

>> Share the function. Do not share the state. Keep the call order identical every render.

## The sample line by line

§function useToggle(initial) {§

§  const [on, setOn] = useState(initial);§

§  function toggle() {§

§    setOn((value) => !value);§

§  }§

§  return [on, toggle];§

§}§

- §function useToggle§ announces a hook. The parameter §initial§ is the starting boolean, usually false for a closed panel.
- §useState(initial)§ is the first and only state slot inside this hook. Because it is unconditional, the slot stays first.
- The pair §[on, setOn]§ is normal state. The custom hook does not get a special kind of state. It uses the same §useState§ you already know.
- §toggle§ does not take an argument. It flips whatever the current boolean is, using the functional update so the flip is based on the latest value.
- The return is an array. The caller writes §const [open, toggleOpen] = useToggle(false);§ and chooses local names. That renaming is a small advantage of the pair.
- No effect is required to toggle. An effect would be extra. Do not add one for ceremony.
- The caller, not the hook, returns JSX. For example a button whose §onClick§ is §toggleOpen§ and whose text depends on §open§.

You can call §useToggle§ twice in one component for two independent bits. That is two top-level calls, so the order is stable: first call, second call, every render. A loop that called it N times would be illegal, because N might change.

## Easy mistakes

- A helper named §makeToggle§ that calls §useState§. Readers will not treat it as a hook, and a conditional call will slip through review. Use the §use§ prefix.
- An §if§ that skips §useToggle§ when the panel is hidden. Hiding is JSX. The hook must still run, or the next hook in the component will be misaligned.
- Believing §useVoltage§ is one global voltage. Mount two components and watch them diverge. If they do not diverge, state is leaking through a module binding.
- Returning a fresh component from the hook. You will remount that component often and reset its state. Return data instead.
- Doing the NaN check in only one caller and forgetting it in another. The check belongs inside §useVoltage§ so every caller inherits it.
- Calling the hook from a plain event handler or from §setTimeout§. Handlers are not components and not hooks. Call the setter you already received. Do not call a new hook later.
- Writing a class mixin that copies methods onto a component. This course does not do that. A function return value is easier to read and does not share private state by accident.

>> If you want one shared U, lift it. If you want the same rules twice, call the hook twice.

## A second example

Voltage must stay a real number. §useVoltage§ stores it and ignores §NaN§. The component shows the unit V.

§function useVoltage(initial) {§

§  const [voltage, setVoltage] = useState(initial);§

§  function setSafe(next) {§

§    if (Number.isNaN(next)) {§

§      return;§

§    }§

§    setVoltage(next);§

§  }§

§  return [voltage, setSafe];§

§}§

§function Meter() {§

§  const [voltage, setVoltage] = useVoltage(12);§

§  return (§

§    <p>U = {voltage} V</p>§

§  );§

§}§

§initial§ should be a number, such as 12. §useState§ keeps it. §setSafe§ is the only writer the hook offers. If a parsed field produces §NaN§, §setSafe§ returns without setting, so the old U remains and the paragraph does not flash empty. If the next value is 15, state updates and the paragraph shows U = 15 V. §Meter§ cannot forget the guard, because it never calls §setVoltage§ from §useState§ directly. It only receives §setSafe§.

A second component can call §useVoltage(3)§. Its state starts at 3 and stays independent. Compose further if you need to: a hook named §useLabDraft§ may call §useVoltage§ and §useToggle§ at its top, then return all three pieces of data. That composition is still just functions. It is not inheritance. Each component that calls §useLabDraft§ gets its own voltage and its own toggle.

The rules travel inward. §useLabDraft§ must call those hooks unconditionally too. A flag inside §useLabDraft§ must not skip §useVoltage§. Put the flag in the returned data and let JSX react to it.

## How you check it

Mount §Meter§ and another component that uses §useVoltage(3)§. Drive the meter to 24. The other text should remain 3, and the meter should read U = 24 V. Then call §setSafe(Number.NaN)§ from a scratch button. The meter should stay at 24. Call §setSafe(0)§. Zero is a number, so it should show U = 0 V. Do not treat zero as missing.

Move the §useVoltage§ line under §if (props.ready)§ and open the page with ready switching between true and false. Expect a hook-order warning in development. Restore the unconditional call. Hide the paragraph with §props.ready && <p>...</p>§ and confirm there is no warning. The difference is the lesson.

Call §useToggle§ twice at the top of one component. Flip one. The other boolean must stay. If you implemented toggle with a module-level variable, this test fails. Fix it by using §useState§ inside the hook.

>> Independent meters, NaN ignored, zero allowed, and a warning when a condition skips the call.

## What this is not

It is not a component with a strange name. Components return elements and use capital names. Hooks return values and start with §use§. §useVoltage§ that returns a paragraph has mixed the two and is harder to place in a layout.

It is not a C++ mixin, a trait that injects fields, or a class you extend. JavaScript here is a function call. The returned array is the whole interface. You can ignore a return you do not need by not destructuring it, but you cannot inherit behavior silently.

It is not shared state between callers. The identical source text runs twice and allocates twice. Context shares a unit such as V. Props share a parent's U. A custom hook shares the idea of how to store U safely.

It is not an exception to hook order. Wrapping §useState§ in your own function does not let you call that function inside a loop. The word §use§ is a reminder of the rule, not a waiver. Keep every hook call at the top, in components and in hooks, and the matching state stays sane.
`,
    en: `
## What this is

A custom hook is a function whose name starts with §use§, and that calls other hooks. §useToggle§ and §useVoltage§ are custom hooks. §Reading§ is not, because it returns JSX and its name does not start with §use§. The name is a real rule. The linter treats §use§ functions as hook callers and checks them. A helper that calls §useState§ without the prefix will confuse that check and the next reader.

The point is to share stateful logic, not UI. Two screens can both toggle a boolean, or both reject a bad voltage, without copying the §useState§ lines and the guards. The hook returns data and functions. The component decides what to render. If you are sharing markup, make a component. If you are sharing behavior, make a hook.

Each call has its own state. If §Panel§ and §Card§ both call §useVoltage(12)§, they do not share one number. Each call site gets a separate state slot. Sharing one number across the tree is context or a lifted state, not a custom hook. The hook shares the code, not the memory.

Rules of hooks apply inside and outside. Call hooks only at the top level, not inside §if§, not inside a loop, and not after an early return. Call them only from components or from other hooks. The reason is mechanical. React matches state to calls by order. The first §useState§ in the function is always the same slot. If a condition skips a call, the order shifts, and React attaches the wrong value. A stable order is the whole design. Custom hooks work because they call the same hooks in the same order every time.

>> §use§ in the name, hooks at the top, logic shared, state not shared.

## The sample line by line

§useToggle§ is the smallest useful hook. It hides the boolean and the flip.

§function useToggle(initial) {§

§  const [on, setOn] = useState(initial);§

§  function toggle() {§

§    setOn((value) => !value);§

§  }§

§  return [on, toggle];§

§}§

- The name starts with §use§, so it may call §useState§. A function named §toggleHelper§ should not call hooks.
- §initial§ is an ordinary argument. The first mount passes it to §useState§. Later renders ignore that argument, which is normal §useState§ behavior.
- §on§ is state. It belongs to this call. The component that called §useToggle§ will re-render when §on§ changes.
- §toggle§ uses the functional setter §(value) => !value§ so two quick flips do not both read a stale boolean.
- Returning §[on, toggle]§ copies the familiar pair shape of §useState§. You could return an object §{ on, toggle }§ instead. Arrays are easy to rename at the call site.
- There is no JSX in the hook. It does not know about voltage or buttons. The caller paints the button.
- Calling it looks like §const [on, toggle] = useToggle(false);§ inside a component, at the top level, beside other hooks.

A component then returns §<button onClick={toggle}>{on ? "on" : "off"}</button>§. The UI is local. The logic was reusable. That split is the chapter.

## Easy mistakes

- Naming it §toggle§ and calling §useState§ inside. It may run, and the linter will still be right to complain. Rename it to §useToggle§.
- Expecting two components that call the hook to flip together. They will not. Each call is a new state. Lift the state or use context if they must agree.
- Putting a condition around the hook call. §if (props.show) { useToggle(false); }§ changes the order of hooks when §show§ flips. Crash or corrupted state follows. Put the condition in the JSX, not around the hook.
- Putting a loop around a hook to "make a list of toggles." Hooks are not arrays. Store an array in one §useState§ instead.
- Returning JSX from the hook so it becomes a secret component. Then callers cannot lay out the button. Return data. Let the component return elements.
- Forgetting that hooks inside the custom hook count toward the order. Adding a new §useState§ at the top of §useToggle§ is safe only because every render still hits it. Adding it under a branch is not.
- Treating the hook like a mixin that merges methods into the component. There is no merge. You call a function and use what it returns.

>> A conditional hook is an order bug, even if the condition feels obvious.

## A second example

§useVoltage§ holds the quantity U and refuses a value that is not a number. §NaN§ must not enter state. The unit V is still a rendering detail, not something the hook stores.

§function useVoltage(initial) {§

§  const [voltage, setVoltage] = useState(initial);§

§  function setSafe(next) {§

§    if (Number.isNaN(next)) {§

§      return;§

§    }§

§    setVoltage(next);§

§  }§

§  return [voltage, setSafe];§

§}§

§function Meter() {§

§  const [voltage, setVoltage] = useVoltage(12);§

§  return <p>U = {voltage} V</p>;§

§}§

Line by line, §useState(initial)§ stores the first legal number, which the caller should choose as 12 when the lab starts at 12 volts. §setSafe§ receives the next candidate. §Number.isNaN§ rejects the bad case and leaves the previous voltage on screen. A real number calls §setVoltage§ and the component re-renders. The hook returns the pair. §Meter§ calls the hook once at the top and paints U with the unit V. Another component, §Preview§, can call §useVoltage(5)§ and show 5. Editing the meter does not change the preview. Same code, separate state.

You can compose hooks. §useVoltage§ could call §useToggle§ if a lab needed an enabled flag, and that would be legal, because a hook may call hooks. Both calls stay at the top level of §useVoltage§. The component does not know how many internal states exist. It only knows the pair it received. React still matches them by the order of calls inside.

## How you check it

Render two meters. Set one to 24. The other should stay at its own initial value. If they move together, you accidentally stored the number in a module variable instead of in §useState§.

Pass §Number.NaN§ to §setSafe§. The paragraph should keep the previous U. Pass 0 or 12. The paragraph should update. The unit V should appear because the component wrote it, not because the hook returned markup.

Temporarily wrap the hook call in §if (false)§ and read the error in development. React will complain about hook order or about fewer hooks than expected. Take the condition away. Then put a condition inside JSX to hide the paragraph, and confirm the hook still runs. Hidden UI is not a skipped hook.

Rename the function without §use§ and see the lint warning, if lint is on. Put the prefix back. The behavior might be identical and the warning is still the rule.

>> Two callers, two numbers. NaN rejected. A condition around the call is a failed test.

## What this is not

A custom hook is not a component. It does not return an element as its job, and it does not have a capital JSX name. §useVoltage§ returns a number and a setter. §Meter§ returns the paragraph. If the reusable piece is a chunk of UI, write §function Meter(props)§ instead.

It is not a C++ mixin or a base class. Nothing is inherited. There is no §this§. The component calls a function. The function calls hooks. The return value is explicit.

It is not shared state. Calling the same hook twice builds two states. If the course language or the unit V must be one value for the whole page, that is context. If one parent owns U and two children display it, that is props. The hook only packages the logic so each owner can have a correct, private copy.

It is not a way around the rules. Moving a conditional §useState§ into §useVoltage§ and then calling §useVoltage§ under an §if§ is the same bug one level up. The top of the component, and the top of the hook, stay unconditional.
`,
  },
  lomake: {
    fi: `
## What this is

Controlled inputs answer one question: who owns the value. In this chapter React owns it. You keep the field text in state, you pass it to §value§, and you update it in §onChange§. The DOM input is a display of that state plus a source of events. It is not a second notebook you consult later.

The event value is always a string. A box for voltage still produces "12", not the number 12. Store the string. Derive the number during render with §Number§. The quantity U, in volts, exists only when the string parses. If the string is empty, or if §Number.isNaN§ is true, the form is invalid and the screen should say so. Empty text must not become 0 by accident, even though §Number("")§ is 0. A typed 0 is the string "0", which is a real zero volts. Those two cases differ.

On submit, call §preventDefault§ so the browser does not navigate. Then trust state, not the DOM. A controlled input does not need a ref to tell you its contents. Disable the button when the text is empty or not a number, so the bad submit is hard to press. Keep a guard in the handler anyway.

Uncontrolled inputs, which omit §value§ and read a ref at the end, are a short aside. They fit a few browser APIs and some old widgets. They are not the path to practice here. If you set §value§, you are controlled, and state is the source of truth.

>> String in state, number derived, button disabled when the parse fails, submit without a reload.

## The sample line by line

§function VoltageForm() {§

§  const [voltageText, setVoltageText] = useState("");§

§  const voltage = Number(voltageText);§

§  const invalid = voltageText === "" || Number.isNaN(voltage);§

§  function onSubmit(event) {§

§    event.preventDefault();§

§    if (invalid) return;§

§  }§

§  return (§

§    <form onSubmit={onSubmit}>§

§      <input§

§        value={voltageText}§

§        onChange={(event) => setVoltageText(event.target.value)}§

§      />§

§      <button disabled={invalid}>Save</button>§

§      {invalid ? <p>Enter U in V</p> : <p>U = {voltage} V</p>}§

§    </form>§

§  );§

§}§

- The state name says text. That reminder stops you from stuffing a number into it.
- The initial "" matches an empty box. Starting at "12" would prefill U as 12 volts, which is a product choice, not a requirement.
- Deriving §voltage§ in the body means there is no second state to keep in sync. Render is the right time.
- §invalid§ treats blank and NaN as failures. Both disable the button and change the paragraph.
- §preventDefault§ is the first line of submit, before any early return, so a future edit cannot forget it. The early return still avoids using a bad number.
- The form's §onSubmit§ covers the button and the Enter key. You do not need a separate click handler for the basic case.
- §value§ and §onChange§ are the pair. The handler writes the raw string from the event. It does not write §Number(event.target.value)§.
- Disabled follows §invalid§, so the control and the paragraph agree.
- The success text uses the derived number and the unit V. The error text asks for U in V. Either way the input remains mounted and controlled.

If you type 12, state becomes "12", §voltage§ is 12, §invalid§ is false, and the paragraph reads U = 12 V.

## Easy mistakes

- Parsing in §onChange§ and saving a number. Partial input dies. The characters "1." cannot live in a number state.
- Showing U = 0 V for an empty box because you forgot the empty check and trusted §Number("")§.
- Adding §ref§ and reading §current.value§ on submit even though §value§ is controlled. Delete the ref. Use the state you already set.
- Skipping §preventDefault§ and then debugging why state reset. The document reloaded. It was not a React reset.
- Enabling the button for the string "0" by mistake through a sloppy truthiness check. "0" is non-empty and numeric. It is valid zero. Do not use §if (!voltage)§ as your only test, because 0 is falsy.
- Controlling the input with §value={voltage}§ while the state is text. Keep the types aligned. The prop should be §voltageText§.
- Mirroring the text into more state inside an effect. You will lag a render behind the keystroke or loop. Derive.

>> Falsy is the wrong test. Empty string and NaN are the invalid cases. Zero volts is valid.

## A second example

Voltage and resistance are two controlled strings. The paragraph shows current, or tarkista arvot when the pair is unsafe.

§function CircuitForm() {§

§  const [voltageText, setVoltageText] = useState("");§

§  const [resistanceText, setResistanceText] = useState("");§

§  const voltage = Number(voltageText);§

§  const resistance = Number(resistanceText);§

§  const invalid =§

§    voltageText === "" ||§

§    resistanceText === "" ||§

§    Number.isNaN(voltage) ||§

§    Number.isNaN(resistance) ||§

§    resistance === 0;§

§  function onSubmit(event) {§

§    event.preventDefault();§

§  }§

§  const message = invalid ? "tarkista arvot" : voltage / resistance;§

§  return (§

§    <form onSubmit={onSubmit}>§

§      <input value={voltageText} onChange={(event) => setVoltageText(event.target.value)} />§

§      <input value={resistanceText} onChange={(event) => setResistanceText(event.target.value)} />§

§      <button disabled={invalid}>Save</button>§

§      <p>{message}</p>§

§    </form>§

§  );§

§}§

The first input owns U's text. The second owns R's text. Neither handler knows about physics. Physics sits in §invalid§ and §message§, computed while rendering. Blank, garbage, or R of 0 selects the sentence tarkista arvot and disables Save. A legal pair selects the quotient. Text "12" and "6" produce the current 2. The unit story stays around the inputs: you are typing volts and a resistance, and the paragraph refuses to invent a current when the text is not ready.

Submit does not read either node. It could dispatch the two numbers into the circuit reducer once §invalid§ is false. That is optional. The form does not need a reducer to be controlled. The reducer needs numbers only when you are ready to commit them. Until then, the strings are allowed to be incomplete, and the paragraph tells the user to check the values.

## How you check it

Focus the voltage field and type 12. The paragraph should change from the error to U = 12 V. Backspace to empty. The error should return, and the button should be disabled. The number 0 must not flash as a substitute for blank.

Type 0 on purpose. The paragraph should show U = 0 V, and the button should enable, as long as you are on the single-field form. That proves you did not treat falsy as invalid.

On the circuit form, type 12 and leave resistance blank. Expect tarkista arvot. Type 0 for resistance. Expect the same sentence, not Infinity. Type 6. Expect 2. Press Enter. The document should stay on the page with state intact.

Remove §onChange§ in a scratch copy and try to type. The controlled field should ignore you or warn. Put the handler back. Then delete any ref. Behavior should be unchanged.

>> Blank warns. Zero can be saved on the single field. R of 0 warns. Enter does not reload.

## What this is not

It is not a repeat of a general HTML forms class. Action URLs, GET queries, and built-in validation popups can wait. The skill is ownership. The state string is the source of truth. The input renders it.

It is not a ref-driven form. An uncontrolled input with a ref is the aside: no §value§ prop, read §current.value§ when submitting, accept that React does not know the text on each key. Do not take that aside as the assignment. The assignment is §value§ plus §onChange§.

It is not a license to parse so early that the box cannot hold a half-typed number. Derivation during render gives you a number for the paragraph and for the disabled flag, while the state remains the exact text the user sees.

It is not automatic circuit state. You may feed a reducer on a valid submit. You do not have to. Two fields and a paragraph that says tarkista arvot are enough to prove the point: React holds the text, the number is computed, and the DOM does not secretly own U.
`,
    en: `
## What this is

A controlled input does not keep the truth in the DOM. React state holds the text. The input's §value§ prop shows that state. §onChange§ writes the next string back into state. After every key, render runs, and the input shows what state just became. The circle is the control. If those two props are set, the component owns the value.

§event.target.value§ is always a string, even when the field looks numeric.Voltage U is a number of volts, unit V, but the keystrokes are text such as "12" or "12." or "". Keep that text in state. During render, derive the number with §Number(voltageText)§. If the text is empty or §Number.isNaN§ says the parse failed, show an error instead of a fake quantity. Do not store the number as the only state, or you will fight partial input like a trailing dot.

The submit handler calls §event.preventDefault()§ so the browser does not reload the page. Then it may use the derived number. Disable the submit button when the text is empty or not a number. Do not read the input through the DOM with a ref if the input is controlled. State already has the string. A ref would be a second, competing source.

An uncontrolled input, where the DOM holds the text and a ref reads it on submit, is a short aside. It is not the main path. Use it only when you truly do not want React to track each key. This chapter is about who owns the value. React does.

>> State owns the string. Render derives the number. The DOM displays what it is given.

## The sample line by line

One field, controlled, with a derived voltage and a disabled save.

§function VoltageForm() {§

§  const [voltageText, setVoltageText] = useState("");§

§  const voltage = Number(voltageText);§

§  const invalid = voltageText === "" || Number.isNaN(voltage);§

§  function onSubmit(event) {§

§    event.preventDefault();§

§    if (invalid) return;§

§  }§

§  return (§

§    <form onSubmit={onSubmit}>§

§      <input§

§        value={voltageText}§

§        onChange={(event) => setVoltageText(event.target.value)}§

§      />§

§      <button disabled={invalid}>Save</button>§

§      {invalid ? <p>Enter U in V</p> : <p>U = {voltage} V</p>}§

§    </form>§

§  );§

§}§

- §voltageText§ starts as an empty string. Empty is honest. Do not start from the number 0 if an empty box is what the user sees, or you will display 0 without a keystroke.
- §Number(voltageText)§ runs during render. The number is derived data.
- §invalid§ is also derived. Empty text is invalid even though §Number("")§ is 0. That extra check matters. A blank field is not zero volts unless the user typed 0.
- §Number.isNaN(voltage)§ catches words and double dots. Do not use the global §isNaN§ if you can avoid its coercion surprises. The number version is the precise test.
- §onSubmit§ prevents the browser reload first. Then it refuses invalid state. Saving belongs after that guard. The sample stops there.
- §value={voltageText}§ makes the input controlled. If you pass §value§ and forget §onChange§, the field is frozen.
- The change handler stores §event.target.value§, the string, not §Number(...)§ of it. Parsing every key destroys in-progress text.
- The button's §disabled§ flag follows §invalid§. Users cannot submit a blank or a word.
- The paragraph shows an error or U = 12 V once the text parses. Braces put the derived number into the element.

Typing 1, then 2, should pass through "1" and "12". The paragraph becomes U = 12 V only when the text is a number.

## Easy mistakes

- Storing a number in state and setting it from §onChange§ immediately. The user cannot type "12." on the way to "12.5", because the intermediate string is not the number you stored.
- Treating "" as 0. §Number("")§ is 0, which would look like a real U. The empty check prevents that lie.
- Reading §inputRef.current.value§ inside a controlled submit. It usually matches state, until it does not, and then you have two truths. Read §voltageText§ or the derived §voltage§.
- Forgetting §preventDefault§. The page reloads, state vanishes, and the form looks haunted.
- Leaving the button enabled and only checking on submit. Prefer §disabled§ when §invalid§ is true, and keep the guard in the handler too.
- Using §value={voltage}§ with a number while §onChange§ stores a string. React will warn, and the caret will misbehave. The value prop should be the same text state you set.
- Putting the derivation in an effect that copies text into a second state. Extra state lags behind and can loop. Derive during render.

>> If the caret jumps or the field will not accept a dot, you probably stored a number too soon.

## A second example

Two controlled fields, voltage and resistance, and a paragraph that shows current or the words tarkista arvot. Both boxes stay strings. Render derives both numbers and the current.

§function CircuitForm() {§

§  const [voltageText, setVoltageText] = useState("");§

§  const [resistanceText, setResistanceText] = useState("");§

§  const voltage = Number(voltageText);§

§  const resistance = Number(resistanceText);§

§  const invalid =§

§    voltageText === "" ||§

§    resistanceText === "" ||§

§    Number.isNaN(voltage) ||§

§    Number.isNaN(resistance) ||§

§    resistance === 0;§

§  const current = invalid ? null : voltage / resistance;§

§  function onSubmit(event) {§

§    event.preventDefault();§

§  }§

§  return (§

§    <form onSubmit={onSubmit}>§

§      <input value={voltageText} onChange={(event) => setVoltageText(event.target.value)} />§

§      <input value={resistanceText} onChange={(event) => setResistanceText(event.target.value)} />§

§      <button disabled={invalid}>Save</button>§

§      <p>{invalid ? "tarkista arvot" : current}</p>§

§    </form>§

§  );§

§}§

Each input has its own state string and its own handler. The invalid flag is true when either text is empty, either parse fails, or resistance is 0. Division by zero must not display a current. The paragraph then shows tarkista arvot, the course's "check the values" sentence. When U is 12 and R is 6, both as typed text, §invalid§ is false and the paragraph shows 2. The button enables only in that safe case.

This is the same ownership as the single field, twice. A reducer from the previous chapter can receive the numbers on submit if several fields must update a machine together. The inputs themselves stay controlled strings. Do not dispatch on every key unless the machine stores text.

## How you check it

Type in the voltage box and watch React developer tools. §voltageText§ should grow with each character, including a trailing dot. The derived number can wait. Clear the box. The button should disable, and the error should show, not U = 0 V.

Type the word volts. §Number.isNaN§ should mark the form invalid. Type 12. The paragraph should show U = 12 V. Submit. The page must not reload. If it reloads, §preventDefault§ is missing.

In the two-field form, leave resistance empty. Expect tarkista arvot. Set resistance to 0. Expect the same warning, not infinity. Set U to 12 and R to 6. Expect the current 2 and an enabled button.

Try a ref read beside state and log both on submit. They should match. Then delete the ref. The form still works, which proves the DOM was not the owner.

>> Empty is not zero. A dot can exist in the string. Submit does not reload. Zero resistance does not yield a current.

## What this is not

This is not the HTML form lesson repeated. Native forms, method and action, and posting to a URL are a different topic. Here the question is who owns the value. React state owns it. The input is a view.

It is not an uncontrolled form with a ref as the main path. You may read a ref on submit when the input is uncontrolled and you have no §value§ prop. That aside is for rare cases, file inputs, or integrations. Do not mix §value§ and ref-reading. Controlled means the state string is enough.

It is not an effect that syncs the DOM node back into state. If you need the text, it is already in state because §onChange§ put it there. An effect that copies §input.value§ is a sign the input is not actually controlled.

It is not a reducer by default. Two strings and a derived current can live in render. Promote the numbers into a circuit reducer when submit must apply the shared rules. Until then, keep the text local, derive U with §Number§, and show tarkista arvot when the text is not a safe pair of values.
`,
  },
};
