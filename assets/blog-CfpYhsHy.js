import{S as ae}from"./SiteHeader.vue_vue_type_script_setup_true_lang-CBoCs2An.js";function ce(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var E=ce();function Ce(n){E=n}var q={exec:()=>null};function _(n){let e=[];return t=>{let r=Math.max(0,Math.min(3,t-1)),s=e[r];return s||(s=n(r),e[r]=s),s}}function d(n,e=""){let t=typeof n=="string"?n:n.source,r={replace:(s,i)=>{let a=typeof i=="string"?i:i.source;return a=a.replace(x.caret,"$1"),t=t.replace(s,a),r},getRegex:()=>new RegExp(t,e)};return r}var _e=((n="")=>{try{return!!new RegExp("(?<=1)(?<!1)"+n)}catch{return!1}})(),qe="^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)",x={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:new RegExp(qe+"(?:\\n|$)"),tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:n=>new RegExp(`^( {0,3}${n})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:_(n=>new RegExp(`^ {0,${n}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:_(n=>new RegExp(`^ {0,${n}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:_(n=>new RegExp(`^ {0,${n}}(?:\`\`\`|~~~)`)),headingBeginRegex:_(n=>new RegExp(`^ {0,${n}}#{1,6}(?:\\s|$)`)),pedanticHeadingBeginRegex:_(n=>new RegExp(`^ {0,${n}}#`)),htmlBeginRegex:_(n=>new RegExp(`^ {0,${n}}(?:</?(?:${pe})(?:[ \\t]+|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,"i")),blockquoteBeginRegex:_(n=>new RegExp(`^ {0,${n}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/},Ne=/^(?:[ \t]*(?:\n|$))+/,je=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Ge=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,N=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Ue=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,he=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,pe="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",j=d(" {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)").replace("tag",pe).getRegex(),Qe=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,Be=d(Qe).replace(/bull/g,he).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,"").replace(/html/g,j).getRegex(),Ke=d(Qe).replace(/bull/g,he).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,j).getRegex(),ue=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,Xe=/^[^\n]+/,de=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,Ve=d(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",de).replace("title",/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),Je=d(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,he).getRegex(),ge=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,et=d("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",ge).replace("tag",pe).replace("attribute",/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),Ee=n=>d(ue).replace("hr",N).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list",n).replace("html",j).getRegex(),tt=Ee(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),nt=Ee(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),xe=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,rt=d(/^(first)(?:next)*/).replace("first",d(xe).replace("blank",/[ \t]*(?:\n|$)| {4}/).getRegex()).replace("next",d(xe).replace("blank",/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,nt).getRegex(),fe={blockquote:rt,code:je,def:Ve,fences:Ge,heading:Ue,hr:N,html:et,lheading:Be,list:Je,newline:Ne,paragraph:tt,table:q,text:Xe},st=d(qe+"(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",N).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html",j).getRegex(),at={...fe,lheading:Ke,table:st,paragraph:d(ue).replace("hr",N).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",x.tableHeader).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]").replace("html",j).getRegex()},it={...fe,html:d(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace("comment",ge).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:q,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:d(ue).replace("hr",N).replace("heading",` *#{1,6} *[^
]`).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").replace("lheading",Be).getRegex()},ot=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,lt=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Le=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,ct=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,$=/[\p{P}\p{S}]/u,Z=/[\s\p{P}\p{S}]/u,G=/[^\s\p{P}\p{S}]/u,ht=d(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,Z).getRegex(),pt=/[\p{Pi}\p{Ps}"']/u,Oe=/(?!~)[\p{P}\p{S}]/u,ut=/(?!~)[\s\p{P}\p{S}]/u,dt=/(?:[^\s\p{P}\p{S}]|~)/u,gt=d(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",_e?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),De=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,ft=d(De,"u").replace(/punct/g,$).getRegex(),kt=d(De,"u").replace(/punct/g,Oe).getRegex(),mt=/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,wt=d(mt,"u").replace(/openQuote/g,pt).replace(/punct/g,$).getRegex(),We="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",bt=d(We,"gu").replace(/notPunctSpace/g,G).replace(/punctSpace/g,Z).replace(/punct/g,$).getRegex(),xt=d(We,"gu").replace(/notPunctSpace/g,dt).replace(/punctSpace/g,ut).replace(/punct/g,Oe).getRegex(),yt="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)",Rt=d(yt,"gu").replace(/notPunctSpace/g,G).replace(/punctSpace/g,Z).replace(/punct/g,$).getRegex(),St=d("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,G).replace(/punctSpace/g,Z).replace(/punct/g,$).getRegex(),vt="^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)",At=d(vt,"gu").replace(/notPunctSpace/g,G).replace(/punctSpace/g,Z).replace(/punct/g,$).getRegex(),Tt=d(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,$).getRegex(),$t="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Pt=d($t,"gu").replace(/notPunctSpace/g,G).replace(/punctSpace/g,Z).replace(/punct/g,$).getRegex(),It=d(/\\(punct)/,"gu").replace(/punct/g,$).getRegex(),zt=d(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,"gu").replace(/punct/g,$).getRegex(),Ct=d(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),_t=d(ge).replace("(?:-->|$)","-->").getRegex(),qt=d("^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",_t).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Ze=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,J=d(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace("brackets",Ze).getRegex(),ne=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,Qt=d(/\((?:char)*\)/).replace("char",ne).getRegex(),Bt=d(/\((?:char|p1)*\)/).replace("char",ne).replace("p1",Qt).getRegex(),Et=d(/\((?:char|p2)*\)/).replace("char",ne).replace("p2",Bt).getRegex(),Lt=d(/(?!<)(?:char|p3)+/).replace("char",ne).replace("p3",Et).getRegex(),Ot=d(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace("label",J).replace("href",d(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace("bareHref",Lt).getRegex()).replace("title",/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/).getRegex(),Dt=d(/^!?\[(label)\]\[(ref)\]/).replace("label",J).replace("ref",de).getRegex(),Wt=d(/^!?\[(ref)\](?:\[\])?/).replace("ref",de).getRegex(),ye=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,Zt=d(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace("brackets",Ze).getRegex(),Ht=d("reflink|nolink(?!\\()","g").replace("reflink",d(/^!?\[(label)\]\[(ref)\]/).replace("label",Zt).replace("ref",ye).getRegex()).replace("nolink",d(/^!?\[(ref)\](?:\[\])?/).replace("ref",ye).getRegex()).getRegex(),Re=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,Ft=/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,Mt=d(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,Ft).getRegex(),ke={_backpedal:q,anyPunctuation:It,anyPunctuationOutsideCode:zt,autolink:Ct,blockSkip:gt,br:Le,code:lt,del:q,delLDelim:q,delRDelim:q,emStrongLDelim:ft,emStrongRDelimAst:bt,emStrongRDelimUnd:St,escape:ot,link:Ot,nolink:Wt,punctuation:ht,reflink:Dt,reflinkSearch:Ht,tag:qt,text:ct,url:q},Yt={...ke,emStrongLDelim:wt,emStrongRDelimAst:Rt,emStrongRDelimUnd:At,link:d(/^!?\[(label)\]\((.*?)\)/).replace("label",J).getRegex(),reflink:d(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",J).getRegex()},ie={...ke,emStrongRDelimAst:xt,emStrongLDelim:kt,delLDelim:Tt,delRDelim:Pt,url:d(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("emailProtocol",Mt).replace("protocol",Re).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:d(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace("protocol",Re).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace("wwwStart",_e?"(?<![^\\s*_~(])www\\.":"www\\.").getRegex()},Nt={...ie,br:d(Le).replace("{2,}","*").getRegex(),text:d(ie.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},X={normal:fe,gfm:at,pedantic:it},M={normal:ke,gfm:ie,breaks:Nt,pedantic:Yt},jt={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Se=n=>jt[n];function R(n,e){if(e){if(x.escapeTest.test(n))return n.replace(x.escapeReplace,Se)}else if(x.escapeTestNoEncode.test(n))return n.replace(x.escapeReplaceNoEncode,Se);return n}function Gt(n){return x.numericCharacterReference.test(n)?n.replace(x.numericCharacterReferenceOrAmpersand,(e,t,r)=>{if(t===void 0&&r===void 0)return"&amp;";let s=t===void 0?Number.parseInt(r,16):Number.parseInt(t,10);return s===0||s>1114111||s>=55296&&s<=57343?"�":s===38?"&amp;":String.fromCodePoint(s)}):n}function ve(n){try{n=encodeURI(n).replace(x.percentDecode,"%")}catch{return null}return n}function se(n,e){let t=n.replace(x.findPipe,(i,a,o)=>{let l=!1,p=a;for(;--p>=0&&o[p]==="\\";)l=!l;return l?"|":" |"}),r=t.split(x.splitPipe),s=0;if(r[0].trim()||r.shift(),r.length>0&&!r.at(-1)?.trim()&&r.pop(),e)if(r.length>e)r.splice(e);else for(;r.length<e;)r.push("");for(;s<r.length;s++)r[s]=r[s].trim().replace(x.slashPipe,"|");return r}function I(n,e,t){let r=n.length;if(r===0)return"";let s=0;for(;s<r&&n.charAt(r-s-1)===e;)s++;return n.slice(0,r-s)}function Ae(n){let e=n.split(`
`),t=e.length-1;for(;t>=0&&x.blankLine.test(e[t]);)t--;return e.length-t<=2?n:e.slice(0,t+1).join(`
`)}function ee(n){return n.trim().replace(x.multipleSpaceGlobal," ").toLowerCase().toUpperCase().toLowerCase()}function Te(n,e){if(n.indexOf(e[0])===-1&&n.indexOf(e[1])===-1)return-1;let t=0;for(let r=0;r<n.length;r++)if(n[r]==="\\")r++;else if(n[r]===e[0])t++;else if(n[r]===e[1]&&(t--,t<0))return r;return t>0?-2:-1}var W=new WeakMap;function me(n){let e={"*":-1,_:-1},t=-1,r=n.length;for(let s=0;s<r;s++){let i=n[s];if(i!=="*"&&i!=="_"&&i!=="~")continue;let a=s===0?`
`:n[s-1],o=s+1;for(;o<r&&n[o]===i;)o++;a!==" "&&a!=="	"&&a!==`
`&&a!=="\r"&&a!=="\f"&&(i==="~"?t=s:e[i]=s),s=o-1}return{maskedSrc:n,lastPossibleEmStrongCloserIndex:e,lastPossibleDelCloserIndex:t}}function Ut(n,e){let t=me(e),r=W.get(n);r?r.push(t):W.set(n,[t])}function Kt(n){let e=W.get(n);e&&(e.pop(),e.length===0&&W.delete(n))}function He(n,e,t){let r=W.get(n)?.at(-1);return r&&r.maskedSrc===e?r.lastPossibleEmStrongCloserIndex[t]:me(e).lastPossibleEmStrongCloserIndex[t]}function Fe(n,e){let t=W.get(n)?.at(-1);return t&&t.maskedSrc===e?t.lastPossibleDelCloserIndex:me(e).lastPossibleDelCloserIndex}function V(n,e=0){let t=e,r="";for(let s of n)if(s==="	"){let i=4-t%4;r+=" ".repeat(i),t+=i}else r+=s,t++;return r}function Xt(n){let e,t=!1;return n.map(r=>{if(t)return r;let{depth:s,expanded:i,keptIndent:a,content:o}=Vt(r,e?.depth??1/0);if(e?.depth!==s&&(e=void 0),e){let p=x.blockquoteFenceClose.exec(o)?.[1];return!p||p[0]!==e.marker[0]||p.length<e.marker.length?a:(e=void 0,i)}if(t=x.blockquoteListItemStart.test(o),t)return r;let l=x.blockquoteFenceOpen.exec(o)?.[1];return l&&(e={marker:l,depth:s}),i}).join(`
`)}function Vt(n,e){let t=0,r=0,s=0,i=0,a="";for(;s<e;){let c=t,u=r;for(;n[c]===" "||n[c]==="	";)u+=$e(n[c],u),c++;if(n[c]!==">"||u-i>3)break;a+=" ".repeat(u-r)+">",s++,t=c+1,r=u+1,i=n[t]===" "||n[t]==="	"?r+1:r}if(s===0)return{depth:s,expanded:n,keptIndent:n,content:n};let o="",l="";for(;(n[t]===" "||n[t]==="	")&&r<i+4;){let c=$e(n[t],r);o+=" ".repeat(c),l+=r<i&&c>1?" ".repeat(c):n[t],r+=c,t++}let p=n.slice(t);return{depth:s,expanded:a+o+p,keptIndent:a+l+p,content:" ".repeat(Math.max(0,r-i))+p}}function $e(n,e){return n==="	"?4-e%4:1}function Jt(n,e){let t="";for(let r=0;r<n.length;r++){if(n[r]==="`"){let s=e.inline.code.exec(n.slice(r));if(s){t+=s[0],r+=s[0].length-1;continue}}if(n[r]==="\\"&&(n[r+1]==="["||n[r+1]==="]")){t+=n[r+1],r++;continue}t+=n[r]}return t}function Pe(n,e,t,r,s){let i=e.href,a=e.title||null,o=Jt(n[1],s),l=n[0].charAt(0)==="!",p=r.state.inLink,c=r.state.linkEmitted,u=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let h=r.inlineTokens(o),g=r.state.linkEmitted;if(r.state.linkEmitted=c,r.state.inLink=p,!l){if(g){r.state.inRawBlock=u;return}r.state.linkEmitted=!0}return{type:l?"image":"link",raw:t,href:i,title:a,text:o,tokens:h}}function en(n,e,t){let r=n.match(t.other.indentCodeCompensation);if(r===null)return e;let s=r[1];return e.split(`
`).map(i=>{let a=i.match(t.other.beginningSpace);if(a===null)return i;let[o]=a;return i.slice(Math.min(o.length,s.length))}).join(`
`)}function Ie(n,e,t,r){if(!e.includes("<"))return!1;for(let s=0;s<e.length;s++){if(e[s]==="\\"){s++;continue}if(e[s]==="`"){let o=r.inline.code.exec(e.slice(s));if(o){s+=o[0].length-1;continue}}if(e[s]!=="<")continue;let i=n.slice(t+s),a=r.inline.tag.exec(i)||r.inline.autolink.exec(i);if(a){if(a[0].length>e.length-s)return!0;s+=a[0].length-1}}return!1}var Q=class{options;rules;lexer;constructor(n){this.options=n||E}space(n){let e=this.rules.block.newline.exec(n);if(e&&e[0].length>0)return{type:"space",raw:e[0]}}code(n){let e=this.rules.block.code.exec(n);if(e){let t=this.options.pedantic?e[0]:Ae(e[0]),r=t.replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:t,codeBlockStyle:"indented",text:r}}}fences(n){let e=this.rules.block.fences.exec(n);if(e){let t=e[0],r=en(t,e[3]||"",this.rules);return e[3]!==void 0&&(r===""||r.endsWith(`
`))&&(r+=`
`),{type:"code",raw:t,lang:e[2]?e[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):e[2],text:r}}}heading(n){let e=this.rules.block.heading.exec(n);if(e){let t=e[2].trim();if(this.rules.other.endingHash.test(t)){let r=I(t,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceTabChar.test(r))&&(t=r.trim())}return{type:"heading",raw:I(e[0],`
`),depth:e[1].length,text:t,tokens:this.lexer.inline(t)}}}hr(n){let e=this.rules.block.hr.exec(n);if(e)return{type:"hr",raw:I(e[0],`
`)}}blockquote(n){let e=this.rules.block.blockquote.exec(n);if(e){let t=I(e[0],`
`).split(`
`),r="",s="",i=[];for(;t.length>0;){let a=!1,o=[],l;for(l=0;l<t.length;l++)if(this.rules.other.blockquoteStart.test(t[l]))o.push(t[l]),a=!0;else if(!a)o.push(t[l]);else break;t=t.slice(l);let p=o.join(`
`),c=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&p.includes("	")?Xt(o):p).replace(this.rules.other.blockquoteMarkerWhitespace,(k,y,f)=>f.startsWith(" ")?y+" "+f.slice(1):y+V(f,y.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${p}`:p,s=s?`${s}
${c}`:c;let u=this.lexer.state.top,h=this.lexer.state.inBlockquote;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=u,this.lexer.state.inBlockquote=h,t.length===0)break;let g=i.at(-1);if(g?.type==="code"||g?.type==="heading"||g?.type==="hr"||g?.type==="html"||g?.type==="table")break;if(g?.type==="blockquote"){let k=g,y=t.join(`
`),f=k.raw+`
`+y.replace(this.rules.other.blockquoteSetextReplace2,"");this.lexer.state.inBlockquote=!0;let m=this.blockquote(f);this.lexer.state.inBlockquote=h,i[i.length-1]=m;let S=f.substring(m.raw.length).replace(/^\n/,""),b=S?S.split(`
`).length:0,P=b?t.slice(0,-b):t;if(P.length>0&&(r=`${r}
${P.join(`
`)}`),s=s.substring(0,s.length-k.text.length)+m.text,t=t.slice(P.length),t.length>0&&this.rules.other.blockquoteStart.test(t[0]))continue;break}else if(g?.type==="list"){let k=g,y=k.raw+`
`+t.join(`
`),f=this.list(y);i[i.length-1]=f;let m=f.raw.length>k.raw.length?y.slice(k.raw.length+1,f.raw.length).split(`
`).length:0;if(m>0){let S=t.slice(0,m).join(`
`);r=`${r}
${S}`,s=`${s}
${S}`}if(t=t.slice(m),t.length>0&&!this.rules.other.blockquoteStart.test(t[0]))break;continue}}return{type:"blockquote",raw:r,tokens:i,text:s}}}list(n){let e=this.rules.block.list.exec(n);if(e){if(!this.options.pedantic&&this.lexer.state.lastToken?.type==="text"&&!this.rules.other.listInterruptsParagraph.test(n))return;let t=n,r=()=>t.length-n.length,s=e[1].trim(),i=s.length>1,a={type:"list",raw:"",ordered:i,start:i?+s.slice(0,-1):"",loose:!1,items:[]};s=i?`\\d{1,9}\\${s.slice(-1)}`:`\\${s}`,this.options.pedantic&&(s=i?s:"[*+-]");let o=this.rules.other.listItemRegex(s),l=!1;for(;n;){let u=!1,h="";if(!(e=o.exec(n))||this.rules.block.hr.test(n))break;let g=r();n=n.substring(e[0].length);let k=e[2].split(`
`,1)[0],y=e[1].length,f=this.options.pedantic?V(k,y):k.replace(this.rules.other.leadingSpaceTab,L=>V(L,y)),m=n.split(`
`,1)[0],S=!f.trim(),b=0;if(this.options.pedantic?(b=2,h=f.trimStart()):S?b=y+1:(b=f.search(this.rules.other.nonSpaceChar),b=b>4?1:b,h=f.slice(b),b+=y),S&&this.rules.other.blankLine.test(m)&&(n=n.substring(m.length+1),u=!0),!u){let L=this.rules.other.nextBulletRegex(b),H=this.rules.other.hrRegex(b),U=this.rules.other.fencesBeginRegex(b),C=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(b):this.rules.other.headingBeginRegex(b),F=this.rules.other.htmlBeginRegex(b),K=this.rules.other.blockquoteBeginRegex(b),re=!1;for(;n;){let be=n.split(`
`,1)[0],O;if(m=be,this.options.pedantic?(m=m.replace(this.rules.other.listReplaceNesting,"  "),O=m):O=m.replace(this.rules.other.leadingSpaceTab,v=>V(v)),U.test(m)||C.test(m)||F.test(m)||K.test(m)||L.test(m)||H.test(m))break;if(O.search(this.rules.other.nonSpaceChar)>=b||!m.trim())h+=`
`+O.slice(b),re=!1;else{if(S)break;let v=f;if(!this.options.pedantic&&!h.includes(`
`)&&!f.includes("	")){let D;for(;!H.test(v)&&(D=this.rules.other.nestedBlockMarker.exec(v));)v=v.slice(D[0].length);if(!v.trim())break}if(v.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||U.test(v)||C.test(v)||F.test(v)||H.test(v))break;if(!this.options.pedantic&&!re){let D=f.replace(this.rules.other.nestedContainerMarkers,"");if(this.rules.block.fences.test(D)||this.rules.block.heading.test(D)||this.rules.block.hr.test(D))break}let Ye=!this.options.pedantic&&/^ {0,3}(?:=+|-+) *$/.test(m)&&this.rules.block.lheading.test(`${f}
${m}`)?`    ${O.replace(/^ {0,3}/,"")}`:m;h+=`
`+Ye,re=!0}S=!m.trim(),n=n.substring(be.length+1),f=O.slice(b)}}let P=t.slice(g,r());a.loose||(l?a.loose=!0:this.rules.other.doubleBlankLine.test(P)&&(l=!0)),a.items.push({type:"list_item",raw:P,task:!!this.options.gfm&&this.rules.other.listIsTask.test(h),loose:!1,text:h,tokens:[]})}let p=a.items.at(-1);if(p)p.raw=p.raw.trimEnd(),p.text=p.text.trimEnd();else return;a.raw=t.slice(0,r()).trimEnd();let c=[];for(let u of a.items)if(this.lexer.state.top=!1,c.push(this.lexer.inlineQueue.length),u.tokens=this.lexer.blockTokens(u.text,[]),!a.loose){let h=u.tokens.filter(k=>k.type==="space"),g=h.length>0&&h.some(k=>this.rules.other.anyLine.test(k.raw));a.loose=g}for(let u=0;u<a.items.length;u++){let h=a.items[u],g=h.tokens[0];if(h.task&&(g?.type==="text"||g?.type==="paragraph")){h.text=h.text.replace(this.rules.other.listReplaceTask,""),g.raw=g.raw.replace(this.rules.other.listReplaceTask,""),g.text=g.text.replace(this.rules.other.listReplaceTask,"");let k=this.lexer.inlineQueue;for(let f=c[u];f<k.length;f++)if(k[f].tokens===g.tokens){k[f].src=k[f].src.replace(this.rules.other.listReplaceTask,"");break}let y=this.rules.other.listTaskCheckbox.exec(h.raw);if(y){let f={type:"checkbox",raw:y[0]+" ",checked:y[0]!=="[ ]"};h.checked=f.checked,a.loose?h.tokens[0]&&["paragraph","text"].includes(h.tokens[0].type)&&"tokens"in h.tokens[0]&&h.tokens[0].tokens?(h.tokens[0].raw=f.raw+h.tokens[0].raw,h.tokens[0].text=f.raw+h.tokens[0].text,h.tokens[0].tokens.unshift(f)):h.tokens.unshift({type:"paragraph",raw:f.raw,text:f.raw,tokens:[f]}):h.tokens.unshift(f)}}else h.task&&(h.task=!1)}if(a.loose)for(let u of a.items){u.loose=!0;for(let h of u.tokens)h.type==="text"&&(h.type="paragraph")}return a}}html(n){let e=this.rules.block.html.exec(n);if(e){if(this.lexer.state.lastToken?.type==="paragraph"&&!this.rules.other.htmlBeginRegex(4).test(n))return;let t=Ae(e[0]);return{type:"html",block:!0,raw:t,pre:e[1]==="pre"||e[1]==="script"||e[1]==="style",text:t}}}def(n){let e=this.rules.block.def.exec(n);if(e){if(!this.rules.other.startAngleBracket.test(e[2])&&Te(e[2],"()")!==-1)return;let t=ee(e[1]),r=e[2]?e[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",s=e[3]?e[3].substring(1,e[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):e[3];return{type:"def",tag:t,raw:I(e[0],`
`),href:r,title:s}}}table(n){let e,t;if(this.options.gfm&&!this.options.pedantic){let a=this.rules.other.tableHeader.exec(n);if(!a||!this.rules.other.tableDelimiter.test(a[2])||(e=se(a[1]),t=a[2].replace(this.rules.other.tableAlignChars,"").split("|"),e.length!==t.length))return}let r=this.rules.block.table.exec(n);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;e??=se(r[1]),t??=r[2].replace(this.rules.other.tableAlignChars,"").split("|");let s=r[3]?.trim()?r[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],i={type:"table",raw:I(r[0],`
`),header:[],align:[],rows:[]};if(e.length===t.length){for(let a of t)this.rules.other.tableAlignRight.test(a)?i.align.push("right"):this.rules.other.tableAlignCenter.test(a)?i.align.push("center"):this.rules.other.tableAlignLeft.test(a)?i.align.push("left"):i.align.push(null);for(let a=0;a<e.length;a++)i.header.push({text:e[a],tokens:this.lexer.inline(e[a]),header:!0,align:i.align[a]});for(let a of s)i.rows.push(se(a,i.header.length).map((o,l)=>({text:o,tokens:this.lexer.inline(o),header:!1,align:i.align[l]})));return i}}lheading(n){let e=this.rules.block.lheading.exec(n);if(e){let t=e[1].trim();return{type:"heading",raw:I(e[0],`
`),depth:e[2].charAt(0)==="="?1:2,text:t,tokens:this.lexer.inline(t)}}}paragraph(n){let e=this.rules.block.paragraph.exec(n);if(e){let t=e[1].charAt(e[1].length-1)===`
`?e[1].slice(0,-1):e[1];return{type:"paragraph",raw:e[0],text:t,tokens:this.lexer.inline(t)}}}text(n){let e=this.rules.block.text.exec(n);if(e){let t=e[0],r=e[0],s=this.rules.other.textIndentedContinuation.exec(n.slice(t.length));return s&&(t+=s[0],r+=s[0].replace(this.rules.other.codeRemoveIndent,"")),{type:"text",raw:t,text:r,tokens:this.lexer.inline(r)}}}escape(n){if(n.charCodeAt(0)!==92)return;let e=this.rules.inline.escape.exec(n);if(e)return{type:"escape",raw:e[0],text:e[1]}}tag(n){if(n.charCodeAt(0)!==60)return;let e=this.rules.inline.tag.exec(n);if(e)return!this.lexer.state.inLink&&this.rules.other.startATag.test(e[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(e[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(e[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(e[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:e[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:e[0]}}link(n){if(this.lexer.state.linkParenPossible===!1)return;let e=n.charCodeAt(0);if(e!==91&&e!==33)return;let t=this.rules.inline.link.exec(n);if(t){let r=t[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&Ie(n,t[1],r,this.rules))return;let s=t[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(s)){if(!this.rules.other.endAngleBracket.test(s))return;let l=I(s.slice(0,-1),"\\");if((s.length-l.length)%2===0)return}else{let l=Te(t[2],"()");if(l===-2)return;if(l>-1){let p=(t[0].indexOf("!")===0?5:4)+t[1].length+l;t[2]=t[2].substring(0,l),t[0]=t[0].substring(0,p).trim(),t[3]=""}}let i=I(t[0].slice(0,-1),"\\");if((t[0].length-i.length)%2===0)return;let a=t[2],o="";if(this.options.pedantic){let l=this.rules.other.pedanticHrefTitle.exec(a);l&&(a=l[1],o=l[3])}else o=t[3]?t[3].slice(1,-1):"";return a=a.trim(),this.rules.other.startAngleBracket.test(a)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(s)?a=a.slice(1):a=a.slice(1,-1)),Pe(t,{href:a&&a.replace(this.rules.inline.anyPunctuation,"$1"),title:o&&o.replace(this.rules.inline.anyPunctuation,"$1")},t[0],this.lexer,this.rules)}}reflink(n,e){let t=n.charCodeAt(0);if(t!==91&&t!==33)return;let r;if((r=this.rules.inline.reflink.exec(n))||(r=this.rules.inline.nolink.exec(n))){let s=r[0].charAt(0)==="!"?2:1;if(!this.options.pedantic&&Ie(n,r[1],s,this.rules))return;let i=e[ee(r[2]||r[1])];if(!i){let a=r[0].charAt(0);return{type:"text",raw:a,text:a}}return Pe(r,i,r[0],this.lexer,this.rules)}}emStrong(n,e,t=""){let r=this.rules.inline.emStrongLDelim.exec(n);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let s=r[0][0],i=t===s,a=e.length-n.length,o=a;for(;!this.options.pedantic&&o>0&&e[o-1]===s;)o--;let l=[...e.slice(Math.max(0,o-2),o)].at(-1)??"",p=l==="*"||l==="_"||!!this.rules.inline.punctuation.exec(l);o<a&&(t=l);let c=o<a?p:t==="*"||t==="_"||!!this.rules.inline.punctuation.exec(t);if(r[4]&&t.match(this.rules.other.unicodeAlphaNumeric))return;let u=r[1]||r[3]||"";if(!u||!t||c){let h=[...r[0]].length-1,g,k,y=h,f=0,m=a-o+h,S=!this.options.pedantic&&!!l.trim()&&(!!u||s==="*"&&!p);if(s!=="*"&&s!=="_")return;let b=s==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,P=He(this,e,s),L=e.length-n.length+h;if(P<L)return;e=e.slice(-1*n.length+h);let H=P-L;for(b.lastIndex=0;(r=b.exec(e))!==null&&!(r.index>H);){if(g=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!g)continue;if(k=[...g].length,r[3]||r[4]){y+=k;continue}else if((r[5]||r[6]||S)&&m%3&&!((m+k)%3)){if(i&&(r[5]||r[6]))break;f+=k;continue}if(y-=k,y>0)continue;k=Math.min(k,k+y+f);let U=[...r[0]][0].length,C=n.slice(0,h+r.index+U+k);if(Math.min(h,k)%2){let K=C.slice(1,-1);return{type:"em",raw:C,text:K,tokens:this.lexer.inlineTokens(K)}}let F=C.slice(2,-2);return{type:"strong",raw:C,text:F,tokens:this.lexer.inlineTokens(F)}}}}codespan(n){if(n.charCodeAt(0)!==96)return;let e=this.rules.inline.code.exec(n);if(e){let t=e[2].replace(this.rules.other.newLineCharGlobal," "),r=this.rules.other.nonSpaceChar.test(t),s=this.rules.other.startingSpaceChar.test(t)&&this.rules.other.endingSpaceChar.test(t);return r&&s&&(t=t.substring(1,t.length-1)),{type:"codespan",raw:e[0],text:t}}}br(n){let e=n.charCodeAt(0);if(e!==32&&e!==92&&e!==10)return;let t=this.rules.inline.br.exec(n);if(t)return{type:"br",raw:t[0]}}del(n,e,t=""){if(n.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(n);if(r&&(!r[1]||!t||this.rules.inline.punctuation.exec(t))){let s=[...r[0]].length-1,i,a,o=s,l=this.rules.inline.delRDelim,p=Fe(this,e),c=e.length-n.length+s;if(p<c)return;e=e.slice(-1*n.length+s);let u=p-c;for(l.lastIndex=0;(r=l.exec(e))!==null&&!(r.index>u);){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(a=[...i].length,a!==s))continue;if(r[3]||r[4]){o+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o);let h=[...r[0]][0].length,g=n.slice(0,s+r.index+h+a),k=g.slice(s,-s);return{type:"del",raw:g,text:k,tokens:this.lexer.inlineTokens(k)}}}}autolink(n){if(n.charCodeAt(0)!==60)return;let e=this.rules.inline.autolink.exec(n);if(e){let t,r;return e[2]==="@"?(t=e[1],r="mailto:"+t):(t=e[1],r=t),{type:"link",raw:e[0],text:t,href:r,autolink:!0,tokens:[{type:"text",raw:t,text:t}]}}}url(n){let e;if(e=this.rules.inline.url.exec(n)){let t,r;if(e[2]==="@")t=e[0],r="mailto:"+t;else{let s;do s=e[0],e[0]=this.rules.inline._backpedal.exec(e[0])?.[0]??"";while(s!==e[0]);t=e[0],e[1]==="www."?r="http://"+e[0]:r=e[0]}return{type:"link",raw:e[0],text:t,href:r,autolink:!0,tokens:[{type:"text",raw:t,text:t}]}}}inlineText(n){let e=this.rules.inline.text.exec(n);if(e){let t=this.lexer.state.inRawBlock;return{type:"text",raw:e[0],text:t?e[0]:Gt(e[0]),escaped:t}}}},A=class oe{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||E,this.options.tokenizer=this.options.tokenizer||new Q,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let t={other:x,block:X.normal,inline:M.normal};this.options.pedantic?(t.block=X.pedantic,t.inline=M.pedantic):this.options.gfm&&(t.block=X.gfm,this.options.breaks?t.inline=M.breaks:t.inline=M.gfm),this.tokenizer.rules=t}static get rules(){return{block:X,inline:M}}static lex(e,t){return new oe(t).lex(e)}static lexInline(e,t){return new oe(t).inlineTokens(e)}lex(e){e=e.replace(x.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let t=0;t<this.inlineQueue.length;t++){let r=this.inlineQueue[t];this.state.inRawBlock=!1,this.inlineTokens(r.src,r.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],r=!1){this.tokenizer.lexer=this;let s=this.state.lastToken;this.options.pedantic&&(e=e.replace(x.tabCharGlobal,"    ").replace(x.spaceLine,""));let i=1/0,a,o=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===Q.prototype.paragraph;for(;e;){if(e.length<i)i=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=t.at(-1);let l;if(this.options.extensions?.block?.some(c=>(l=c.call({lexer:this},e,t))?(e=e.substring(l.raw.length),t.push(l),!0):!1))continue;if(l=this.tokenizer.space(e)){e=e.substring(l.raw.length);let c=t.at(-1);l.raw.length===1&&c!==void 0?c.raw+=`
`:t.push(l);continue}if(l=this.tokenizer.code(e)){e=e.substring(l.raw.length);let c=t.at(-1);c?.type==="paragraph"||c?.type==="text"?(c.raw+=(c.raw.endsWith(`
`)?"":`
`)+l.raw,c.text+=`
`+l.text,this.inlineQueue.at(-1).src=c.text):t.push(l);continue}if(l=this.tokenizer.fences(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.heading(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.hr(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.blockquote(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.list(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.html(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.def(e)){e=e.substring(l.raw.length);let c=t.at(-1);c?.type==="paragraph"||c?.type==="text"?(c.raw+=(c.raw.endsWith(`
`)?"":`
`)+l.raw,c.text+=`
`+l.raw,this.inlineQueue.at(-1).src=c.text):(this.tokens.links[l.tag]||(this.tokens.links[l.tag]={href:l.href,title:l.title}),t.push(l));continue}if(l=this.tokenizer.table(e)){e=e.substring(l.raw.length),t.push(l);continue}if(l=this.tokenizer.lheading(e)){e=e.substring(l.raw.length),t.push(l);continue}let p=e;if(this.options.extensions?.startBlock){let c=1/0,u=e.slice(1),h;this.options.extensions.startBlock.forEach(g=>{h=g.call({lexer:this},u),typeof h=="number"&&h>=0&&(c=Math.min(c,h))}),c<1/0&&c>=0&&(p=e.substring(0,c+1))}if(this.state.top&&(l=this.tokenizer.paragraph(p))){let c=t.at(-1);(r||c===a&&o)&&c?.type==="paragraph"?(c.raw+=(c.raw.endsWith(`
`)?"":`
`)+l.raw,c.text+=`
`+l.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=c.text,a=c):(t.push(l),a=l),r=p.length!==e.length,e=e.substring(l.raw.length);continue}if(l=this.tokenizer.text(e)){e=e.substring(l.raw.length);let c=t.at(-1);c?.type==="text"?(c.raw+=(c.raw.endsWith(`
`)?"":`
`)+l.raw,c.text+=`
`+l.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=c.text):t.push(l);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=s,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}linkInText(e){if(!e.includes("["))return!1;let t=this.tokenizer.rules.inline.link;for(let r of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(t.test(r[0])&&e.charAt(r.index-1)!=="!")return!0;for(let r of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let s=r[0],i=s.lastIndexOf("[");if(!(s.charAt(0)==="!"||!Object.hasOwn(this.tokens.links,ee(s.slice(i+1,-1))))&&!(i>1&&this.linkInText(s.slice(1,i-1))))return!0}return!1}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let r=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(")");try{return this.#t(e,t)}finally{this.state.linkParenPossible=r}}#t(e,t){let r=e.includes("*")||e.includes("_")||e.includes("~"),s=r||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==Q.prototype.emStrong||this.tokenizer.del!==Q.prototype.del?this.#r(e):e;if(!r)return this.#e(e,s,t);Ut(this.tokenizer,s);try{return this.#e(e,s,t)}finally{Kt(this.tokenizer)}}#e(e,t,r){let s=!1,i="",a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}s||(i=""),s=!1;let o;if(this.options.extensions?.inline?.some(c=>(o=c.call({lexer:this},e,r))?(e=e.substring(o.raw.length),r.push(o),!0):!1))continue;if(o=this.tokenizer.escape(e)){e=e.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.tag(e)){e=e.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.link(e)){e=e.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let c=r.at(-1);o.type==="text"&&c?.type==="text"?(c.raw+=o.raw,c.text+=o.text):r.push(o);continue}let l=e[0];if(l==="*"||l==="_"){let c=t.length-e.length;if(He(this.tokenizer,t,l)<=c){let u=1;for(;u<e.length&&e.charCodeAt(u)===l.charCodeAt(0);)u++;let h=e.substring(0,u),g=r.at(-1);g?.type==="text"&&!g.escaped?(g.raw+=h,g.text+=h):r.push({type:"text",raw:h,text:h,escaped:!1}),e=e.substring(u),i=l,s=!0;continue}}else if(l==="~"){let c=t.length-e.length;if(Fe(this.tokenizer,t)<=c){let u=1;for(;u<e.length&&e.charCodeAt(u)===126;)u++;let h=e.substring(0,u),g=r.at(-1);g?.type==="text"&&!g.escaped?(g.raw+=h,g.text+=h):r.push({type:"text",raw:h,text:h,escaped:!1}),e=e.substring(u),i=l,s=!0;continue}}if(o=this.tokenizer.emStrong(e,t,i)){e=e.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.codespan(e)){e=e.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.br(e)){e=e.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.del(e,t,i)){e=e.substring(o.raw.length),r.push(o);continue}if(o=this.tokenizer.autolink(e)){e=e.substring(o.raw.length),r.push(o);continue}if(!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),r.push(o);continue}let p=e;if(this.options.extensions?.startInline){let c=1/0,u=e.slice(1),h;this.options.extensions.startInline.forEach(g=>{h=g.call({lexer:this},u),typeof h=="number"&&h>=0&&(c=Math.min(c,h))}),c<1/0&&c>=0&&(p=e.substring(0,c+1))}if(o=this.tokenizer.inlineText(p)){e=e.substring(o.raw.length),o.raw.slice(-1)!=="_"&&(i=o.raw.slice(-1)),s=!0;let c=r.at(-1);c?.type==="text"?(c.raw+=o.raw,c.text+=o.text):r.push(o);continue}if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return r}#n(e){let{blockSkip:t,tag:r,autolink:s}=this.tokenizer.rules.inline,i="",a=0,o;for(t.lastIndex=0;o=t.exec(e);){let l=o.index+(o[2]?o[2].length:0),p=o.index+o[0].length;if(e.charAt(l)==="<"){let c=e.slice(l),u=r.exec(c)||s.exec(c);if(!u){t.lastIndex=l+1;continue}p=l+u[0].length,t.lastIndex=p}i+=e.slice(a,l)+"["+"a".repeat(p-l-2)+"]",a=p}return i+e.slice(a)}#r(e){let t=e;if(this.tokens.links&&e.includes("[")){let r=this.tokenizer.rules.inline.reflinkSearch,s=i=>{let a=i.lastIndexOf("[");if(!Object.hasOwn(this.tokens.links,ee(i.slice(a+1,-1))))return i;if(a>1&&i.charAt(0)!=="!"){let o=i.slice(1,a-1);if(this.linkInText(o))return"["+o.replace(r,s)+"]["+"a".repeat(i.length-a-2)+"]"}return"["+"a".repeat(i.length-2)+"]"};t=t.replace(r,s)}return t=t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(r,s,i)=>i?"+".repeat(r.length):s?s+r.slice(s.length,-s.length).replace(/`/g,"+")+s:r),t=this.#n(t),t=this.options.hooks?.emStrongMask?.call({lexer:this},t)??t,t}infiniteLoopError(e){let t="Infinite loop on byte: "+e;if(this.options.silent)console.error(t);else throw new Error(t)}};function Me(n){return n.map(e=>e.type==="codespan"||e.type==="escape"?{...e,text:R(e.text,!0)}:"tokens"in e&&e.tokens?{...e,tokens:Me(e.tokens)}:e)}var te=class{options;parser;constructor(n){this.options=n||E}space(n){return""}code({text:n,lang:e,escaped:t}){let r=(e||"").match(x.notSpaceStart)?.[0],s=n?n.replace(x.endingNewline,"")+`
`:"";return r?'<pre><code class="language-'+R(r)+'">'+(t?s:R(s,!0))+`</code></pre>
`:"<pre><code>"+(t?s:R(s,!0))+`</code></pre>
`}blockquote({tokens:n}){return`<blockquote>
${this.parser.parse(n)}</blockquote>
`}html({text:n}){return n}def(n){return""}heading({tokens:n,depth:e}){return`<h${e}>${this.parser.parseInline(n)}</h${e}>
`}hr(n){return`<hr>
`}list(n){let e=n.ordered,t=n.start,r="";for(let a=0;a<n.items.length;a++){let o=n.items[a];r+=this.listitem(o)}let s=e?"ol":"ul",i=e&&t!==1?' start="'+t+'"':"";return"<"+s+i+`>
`+r+"</"+s+`>
`}listitem(n){return`<li>${this.parser.parse(n.tokens)}</li>
`}checkbox({checked:n}){return"<input "+(n?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:n}){return`<p>${this.parser.parseInline(n)}</p>
`}table(n){let e="",t="";for(let s=0;s<n.header.length;s++)t+=this.tablecell(n.header[s]);e+=this.tablerow({text:t});let r="";for(let s=0;s<n.rows.length;s++){let i=n.rows[s];t="";for(let a=0;a<i.length;a++)t+=this.tablecell(i[a]);r+=this.tablerow({text:t})}return r&&(r=`<tbody>${r}</tbody>`),`<table>
<thead>
`+e+`</thead>
`+r+`</table>
`}tablerow({text:n}){return`<tr>
${n}</tr>
`}tablecell(n){let e=this.parser.parseInline(n.tokens),t=n.header?"th":"td";return(n.align?`<${t} align="${n.align}">`:`<${t}>`)+e+`</${t}>
`}strong({tokens:n}){return`<strong>${this.parser.parseInline(n)}</strong>`}em({tokens:n}){return`<em>${this.parser.parseInline(n)}</em>`}codespan({text:n}){return`<code>${R(n,!0)}</code>`}br(n){return"<br>"}del({tokens:n}){return`<del>${this.parser.parseInline(n)}</del>`}link({href:n,title:e,text:t,tokens:r,autolink:s}){let i=s?R(t,!0):this.parser.parseInline(r),a=ve(n);if(a===null)return i;n=R(a,s);let o='<a href="'+n+'"';return e&&(o+=' title="'+R(e)+'"'),o+=">"+i+"</a>",o}image({href:n,title:e,text:t,tokens:r}){r&&(t=this.parser.parseInline(Me(r),this.parser.textRenderer));let s=ve(n);if(s===null)return R(t);n=s;let i=`<img src="${R(n)}" alt="${R(t)}"`;return e&&(i+=` title="${R(e)}"`),i+=">",i}text(n){return"tokens"in n&&n.tokens?this.parser.parseInline(n.tokens):"escaped"in n&&n.escaped?n.text:R(n.text)}},we=class{parser;strong({text:n,tokens:e}){return e?this.parser.parseInline(e,this):n}em({text:n,tokens:e}){return e?this.parser.parseInline(e,this):n}codespan({text:n}){return n}del({text:n,tokens:e}){return e?this.parser.parseInline(e,this):n}html({text:n}){return n}text({text:n}){return n}link({text:n,tokens:e}){return e?this.parser.parseInline(e,this):n}image({text:n,tokens:e}){return e?this.parser.parseInline(e,this):n}br(){return`
`}checkbox({raw:n}){return n}},T=class le{options;renderer;textRenderer;constructor(e){this.options=e||E,this.options.renderer=this.options.renderer||new te,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new we,this.textRenderer.parser=this}static parse(e,t){return new le(t).parse(e)}static parseInline(e,t){return new le(t).parseInline(e)}parse(e){this.renderer.parser=this;let t="";for(let r=0;r<e.length;r++){let s=e[r],i=this.options.extensions?.renderers;if(i&&Object.hasOwn(i,s.type)&&i[s.type]){let o=s,l=i[o.type].call({parser:this},o);if(l!==!1||!["space","hr","heading","code","table","blockquote","list","checkbox","html","def","paragraph","text"].includes(o.type)){t+=l===!1?"":l??"";continue}}let a=s;switch(a.type){case"space":{t+=this.renderer.space(a);break}case"hr":{t+=this.renderer.hr(a);break}case"heading":{t+=this.renderer.heading(a);break}case"code":{t+=this.renderer.code(a);break}case"table":{t+=this.renderer.table(a);break}case"blockquote":{t+=this.renderer.blockquote(a);break}case"list":{t+=this.renderer.list(a);break}case"checkbox":{t+=this.renderer.checkbox(a);break}case"html":{t+=this.renderer.html(a);break}case"def":{t+=this.renderer.def(a);break}case"paragraph":{t+=this.renderer.paragraph(a);break}case"text":{t+=this.renderer.text(a);break}default:{let o='Token with "'+a.type+'" type was not found.';if(this.options.silent)return console.error(o),"";throw new Error(o)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let r="";for(let s=0;s<e.length;s++){let i=e[s],a=this.options.extensions?.renderers;if(a&&Object.hasOwn(a,i.type)&&a[i.type]){let l=a[i.type].call({parser:this},i);if(l!==!1||!["escape","html","link","image","checkbox","strong","em","codespan","br","del","text"].includes(i.type)){r+=l===!1?"":l??"";continue}}let o=i;switch(o.type){case"escape":{r+=t.text(o);break}case"html":{r+=t.html(o);break}case"link":{r+=t.link(o);break}case"image":{r+=t.image(o);break}case"checkbox":{r+=t.checkbox(o);break}case"strong":{r+=t.strong(o);break}case"em":{r+=t.em(o);break}case"codespan":{r+=t.codespan(o);break}case"br":{r+=t.br(o);break}case"del":{r+=t.del(o);break}case"text":{r+=t.text(o);break}default:{let l='Token with "'+o.type+'" type was not found.';if(this.options.silent)return console.error(l),"";throw new Error(l)}}}return r}},Y=class{options;block;constructor(n){this.options=n||E}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(n){return n}postprocess(n){return n}processAllTokens(n){return n}emStrongMask(n){return n}provideLexer(n=this.block){return n?A.lex:A.lexInline}provideParser(n=this.block){return n?T.parse:T.parseInline}};function z(n,e){if(Array.isArray(e))for(let t=0;t<e.length;t++)n.push(e[t]);else n.push(e)}var tn=class{defaults=ce();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=T;Renderer=te;TextRenderer=we;Lexer=A;Tokenizer=Q;Hooks=Y;constructor(...n){this.use(...n)}walkTokens(n,e){let t=[];for(let r of n)switch(z(t,e.call(this,r)),r.type){case"table":{let s=r;for(let i of s.header)z(t,this.walkTokens(i.tokens,e));for(let i of s.rows)for(let a of i)z(t,this.walkTokens(a.tokens,e));break}case"list":{let s=r;z(t,this.walkTokens(s.items,e));break}default:{let s=r;this.defaults.extensions?.childTokens?.[s.type]?this.defaults.extensions.childTokens[s.type].forEach(i=>{if(s[i]){let a=s[i].flat(1/0);z(t,this.walkTokens(a,e))}}):s.tokens&&z(t,this.walkTokens(s.tokens,e))}}return t}use(...n){let e=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return n.forEach(t=>{let r={...t};if(r.async=this.defaults.async||r.async||!1,t.extensions&&(t.extensions.forEach(s=>{if(!s.name)throw new Error("extension name required");if("renderer"in s){let i=e.renderers[s.name];i?e.renderers[s.name]=function(...a){let o=s.renderer.apply(this,a);return o===!1&&(o=i.apply(this,a)),o}:e.renderers[s.name]=s.renderer}if("tokenizer"in s){if(!s.level||s.level!=="block"&&s.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let i=e[s.level];i?i.unshift(s.tokenizer):e[s.level]=[s.tokenizer],s.start&&(s.level==="block"?e.startBlock?e.startBlock.push(s.start):e.startBlock=[s.start]:s.level==="inline"&&(e.startInline?e.startInline.push(s.start):e.startInline=[s.start]))}"childTokens"in s&&s.childTokens&&(e.childTokens[s.name]=s.childTokens)}),r.extensions=e),t.renderer){let s=this.defaults.renderer||new te(this.defaults);for(let i in t.renderer){if(!(i in s))throw new Error(`renderer '${i}' does not exist`);if(["options","parser"].includes(i))continue;let a=i,o=t.renderer[a],l=s[a];s[a]=(...p)=>{let c=o.apply(s,p);return c===!1&&(c=l.apply(s,p)),c===!1?"":c??""}}r.renderer=s}if(t.tokenizer){let s=this.defaults.tokenizer||new Q(this.defaults);for(let i in t.tokenizer){if(!(i in s))throw new Error(`tokenizer '${i}' does not exist`);if(["options","rules","lexer"].includes(i))continue;let a=i,o=t.tokenizer[a],l=s[a];s[a]=(...p)=>{let c=o.apply(s,p);return c===!1&&(c=l.apply(s,p)),c}}r.tokenizer=s}if(t.hooks){let s=this.defaults.hooks||new Y;for(let i in t.hooks){if(!(i in s))throw new Error(`hook '${i}' does not exist`);if(["options","block"].includes(i))continue;let a=i,o=t.hooks[a],l=s[a];Y.passThroughHooks.has(i)?s[a]=p=>{if(s.options.async&&Y.passThroughHooksRespectAsync.has(i))return(async()=>{let u=await o.call(s,p);return l.call(s,u)})();let c=o.call(s,p);return l.call(s,c)}:s[a]=(...p)=>{if(s.options.async)return(async()=>{let u=await o.apply(s,p);return u===!1&&(u=await l.apply(s,p)),u})();let c=o.apply(s,p);return c===!1&&(c=l.apply(s,p)),c}}r.hooks=s}if(t.walkTokens){let s=this.defaults.walkTokens,i=t.walkTokens;r.walkTokens=function(a){let o=[];return z(o,i.call(this,a)),s&&z(o,s.call(this,a)),o}}this.defaults={...this.defaults,...r}}),this}setOptions(n){return this.defaults={...this.defaults,...n},this}lexer(n,e){return A.lex(n,e??this.defaults)}parser(n,e){return T.parse(n,e??this.defaults)}parseMarkdown(n){return(e,t)=>{let r={...t},s={...this.defaults,...r},i=this.onError(!!s.silent,!!s.async);if(this.defaults.async===!0&&r.async===!1)return i(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof e>"u"||e===null)return i(new Error("marked(): input parameter is undefined or null"));if(typeof e!="string")return i(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(e)+", string expected"));if(s.hooks&&(s.hooks.options=s,s.hooks.block=n),s.async)return(async()=>{let a=s.hooks?await s.hooks.preprocess(e):e,o=await(s.hooks?await s.hooks.provideLexer(n):n?A.lex:A.lexInline)(a,s),l=s.hooks?await s.hooks.processAllTokens(o):o;s.walkTokens&&await Promise.all(this.walkTokens(l,s.walkTokens));let p=await(s.hooks?await s.hooks.provideParser(n):n?T.parse:T.parseInline)(l,s);return s.hooks?await s.hooks.postprocess(p):p})().catch(i);try{s.hooks&&(e=s.hooks.preprocess(e));let a=(s.hooks?s.hooks.provideLexer(n):n?A.lex:A.lexInline)(e,s);s.hooks&&(a=s.hooks.processAllTokens(a)),s.walkTokens&&this.walkTokens(a,s.walkTokens);let o=(s.hooks?s.hooks.provideParser(n):n?T.parse:T.parseInline)(a,s);return s.hooks&&(o=s.hooks.postprocess(o)),o}catch(a){return i(a)}}}onError(n,e){return t=>{if(t.message+=`
Please report this to https://github.com/markedjs/marked.`,n){let r="<p>An error occurred:</p><pre>"+R(t.message+"",!0)+"</pre>";return e?Promise.resolve(r):r}if(e)return Promise.reject(t);throw t}}},B=new tn;function w(n,e){return B.parse(n,e)}w.options=w.setOptions=function(n){return B.setOptions(n),w.defaults=B.defaults,Ce(w.defaults),w};w.getDefaults=ce;w.defaults=E;function nn(...n){return B.use(...n),w.defaults=B.defaults,Ce(w.defaults),w}w.use=nn;w.walkTokens=function(n,e){return B.walkTokens(n,e)};w.parseInline=B.parseInline;w.Parser=T;w.parser=T.parse;w.Renderer=te;w.TextRenderer=we;w.Lexer=A;w.lexer=A.lex;w.Tokenizer=Q;w.Hooks=Y;w.parse=w;w.options;w.setOptions;w.walkTokens;w.parseInline;T.parse;A.lex;const rn={slug:"edit-qr-code-after-printing",title:"Can You Edit a QR Code After Printing? Yes, If…",description:"You can change where a printed QR code leads only if it is dynamic, or if it points to a page you control. How to check yours and what to do.",date:"2026-11-28",body:`
Your menus are printed. Your flyers are out. Now the link needs to change: the prices went up, the website moved, or there is a typo in the address.

Whether you can fix that without reprinting depends on one thing: what the code actually contains.

## Step 1: Find out what your code holds

Scan the printed code with your phone camera. Before you tap, look at the address it shows.

- **It shows your link directly** (for example yourshop.com/menu.pdf). This is a **static code**. The link is stored in the pattern.
- **It shows a short address on a QR service's domain** (for example go.qrnomad.com/abc123). This is a **dynamic code**. The service forwards the scan to your link.

## If it's a dynamic code: edit the destination

This is exactly what dynamic codes are for.

1. Log in to the account of the service that created the code.
2. Open the code and change its destination link.
3. Save, then scan a printed copy to confirm it opens the new page.

The printed pattern stays the same. Only the forwarding changes, so every copy already out there follows the new link immediately.

If you can't log in, because the account was a trial or someone else created it, you can't edit the code. Your options then are the same as for a static code below.

## If it's a static code: three options

A static code can't be edited. The link is the pattern, and changing the link means a different pattern. But you are not always stuck.

### Option A: Change what the link opens

Often the link itself can stay. If the code points to a page on your own website, update the content of that page instead of the code.

- For a PDF menu: upload the new PDF under **exactly the same file name and address**, replacing the old one.
- For a web page: edit the page, keep its address.

This is the cheapest fix and works for most menus and info pages.

### Option B: Redirect the old address

If the content has to live somewhere else now, set up a redirect on your website from the old address to the new one. Most website builders and hosting panels offer this as a "301 redirect". Every scan of the old code lands on the new page.

This only works if the old link is on a domain you control. If it points to a file-sharing link, a link-in-bio service or someone else's site, you can't redirect it.

### Option C: Reprint, and make the next code editable

If the link points somewhere you don't control, or the domain is gone, there is no way around a new print. A sticker over the old code is a quick stopgap for menus and signs.

For the reprint, decide whether the link might change again. If yes, use an editable (dynamic) code this time, so the next change is a one-minute edit.

## Static or dynamic for your next print?

| Your situation | Best choice |
|---|---|
| Link points to a page you control and will keep | Static code |
| Content changes often (menus, prices, events) | Dynamic code, or a static code on a stable page of your own |
| Expensive print: packaging, signs, large runs | Dynamic code |
| You want to know how often it gets scanned | Dynamic code |
| One-off event flyer | Static code |

The full comparison is in [static vs dynamic QR codes](/blog/static-vs-dynamic-qr-code/).

## Before you print an editable code

A dynamic code depends on the service that forwards it. Check three things:

- **What happens when the plan ends.** A dynamic code works only as long as its forwarding runs. Look for warning emails and a grace period.
- **Automatic renewal.** Know whether you will be charged without being asked.
- **Export.** Make sure you can download a list of your codes and where they lead.

QRnomad's editable codes cost one yearly price for unlimited codes, with no automatic renewal: we email you before your year ends, and you renew yourself. You can change destinations anytime and export them as a list.

[Create your QR code](/#generator) and choose "editable" before it goes to the printer.
`},sn={slug:"qr-code-expired",title:"QR Code Expired? Why It Happens and How to Fix It",description:'A printed QR code that suddenly shows "expired" or an upgrade page was a dynamic code on a trial or lapsed plan. What you can do now.',date:"2026-11-28",body:`
Someone scans your QR code and gets a page that says the code has expired, been deactivated, or needs an upgrade. Your print is still fine. What stopped is the service behind it.

Here is why it happens, what you can still do, and how to avoid it next time.

## Why a QR code "expires"

The pattern on paper can't expire. It's ink. What can stop is a forwarding service.

Codes that expire are almost always **dynamic codes**. They don't contain your link. They contain a short address on the QR provider's domain, and the provider forwards every scan to your link. When the provider stops forwarding, the scan ends on their page instead of yours.

Common reasons:

- **The free trial ended.** Some generators create dynamic codes by default and stop forwarding after a trial period unless you pay.
- **The subscription lapsed.** A card expired, a renewal failed, or someone cancelled the plan.
- **The account was closed** or the person who made it left the company.
- **The provider changed its terms** or shut down.

A **static code** can't expire this way, because it holds your link directly. If a static code stops working, the problem is the page it links to: deleted, moved or offline.

## How to tell which case you have

Scan the code and look at the address before the page loads.

- **A short address on a QR provider's domain:** dynamic code, the provider stopped forwarding.
- **Your own link, but an error page:** static code, the target page is gone. Fix the page or redirect the address, as explained in [editing a QR code after printing](/blog/edit-qr-code-after-printing/).

## How to fix an expired dynamic code

### 1. Reactivate the account, if you can

If you know which provider made the code and can log in, renewing the plan usually restores forwarding immediately. Check the price first. Renewing to save a big print run is often cheaper than reprinting, but compare.

### 2. If you can't reactivate it

If the account is gone, the trial can't be extended, or the provider no longer exists, the printed code can't be repaired. The short address belongs to the provider, and only they can forward it.

What's left:

- **Cover it.** A sticker with a new code over the old one is the fastest fix for menus, table tents and signs.
- **Add a fallback.** Print your web address in plain text next to the new code, so people can still find you if a code fails.
- **Reprint** packaging and long-lived material with a code you control.

## How to make sure it doesn't happen again

**Know what you're printing.** Before any print run, scan the code and check whether it shows your link or the provider's address.

**Use a static code when the link won't change.** It never expires, and no account is needed. See [how to make a QR code that doesn't expire](/blog/qr-code-that-doesnt-expire/).

**Link to your own domain.** Even a static code is only as permanent as its target. A page on your own website can be updated or redirected. A third-party link can't.

**If you need a dynamic code, check the exit terms before you print:**

- Is there an automatic renewal, or do you renew yourself?
- Are you warned before codes stop?
- Is there a grace period after the plan ends?
- Can you export your codes and their destinations?

**Keep the login with the business,** not with one employee's personal email.

## What we do differently

QRnomad's free codes are static: no trial, no account, and scans never touch our servers. Nothing on our side can make them expire.

Editable codes are dynamic and cost one yearly price. There is no automatic renewal. We email you 30 and 7 days before your year ends. After it ends, your codes show a notice with your link for 30 days, so scanners still reach you while you decide. You can export all codes and links anytime.

[Create a free QR code](/#generator) that will still work in ten years.
`},an={slug:"qr-code-menu-restaurant",title:"QR Code Menu for Restaurants: A Practical Setup Guide",description:"How to set up a QR code menu that guests can scan and you can update without reprinting: format, hosting, print size and placement.",date:"2026-11-28",body:`
A QR code menu saves printing costs and lets you change prices without new cards. It also has one classic failure: the menu changes, the link changes, and every table now has a code that opens the old menu or nothing at all.

This guide sets it up so that never happens.

## Step 1: Decide where the menu lives

The QR code only opens a link. What matters is what's behind it. Three common choices:

- **A PDF of your menu.** Easiest if you already design a printed menu. Keep it small (under 2 MB) so it opens fast on mobile data.
- **A page on your website.** Better on phones: text fits the screen, it loads fast, and search engines can read it.
- **A menu or ordering platform.** Fine if you already use one, but the link belongs to the platform. If you switch providers, the link changes.

Whatever you pick, the rule is the same: **the address must stay the same when the menu changes.**

## Step 2: Choose the right kind of QR code

### Option A: Static code + stable address (free)

If the menu lives on your own website, print a free static code that points to a fixed address such as yourrestaurant.com/menu.

When the menu changes, update that page or upload the new PDF under exactly the same file name. The code never changes, and it never expires because no QR service is involved.

This is the best option if you control your website and are disciplined about the address.

### Option B: Editable (dynamic) code

If the menu lives on a platform, in a file-sharing service, or you are not sure where it will be next year, use an editable code. The printed code points to the QR service, and you change the destination in a dashboard whenever you like.

Good reasons to go editable:

- You switch between lunch, dinner and seasonal menus at different links.
- You might change your menu platform or website later.
- You want to see how many guests scan the code, and when.

Keep in mind that a dynamic code depends on the plan. Read [why QR codes expire](/blog/qr-code-expired/) before choosing a provider.

## Step 3: Print it so it scans

- **Size:** at least 2.5 cm (1 in) per side for table tents and stickers. Bigger for wall signs: about 1 cm of code per 10 cm of scanning distance.
- **Quiet zone:** leave a blank margin around the code, about four squares wide. Don't let a frame or text touch it.
- **Contrast:** dark code on a light background. Avoid light-on-dark and busy backgrounds.
- **Surface:** matte beats glossy. Glare under restaurant lighting makes codes hard to scan.
- **Format:** use the SVG file for print so the edges stay sharp.

## Step 4: Place it where guests look

- On every table, at eye level when seated: table tents, stickers or coasters.
- At the entrance or window, so people can check the menu before they come in.
- On takeaway bags and receipts, so guests can order again.

Add a short line next to the code, like "Scan for our menu". Guests scan more when they know what they get.

## Step 5: Keep a plan B

- Keep a few printed menus for guests without a phone or with a dead battery.
- Print your web address in text under the code.
- Test the code after every menu update: scan it with two phones and check that the current menu opens.

## Common mistakes

- **Renaming the PDF** after an update. The old link breaks, every table code with it.
- **Linking to a shared-drive file** that requires a login or changes its address when replaced.
- **Using a "free" generator that makes dynamic codes on a trial.** The codes stop working a few weeks after you printed them.
- **Printing too small** or on glossy laminate.

## Quick checklist

1. Menu lives at an address that won't change, or you use an editable code.
2. Code tested with two phones before printing.
3. SVG file, at least 2.5 cm per side, with a blank margin.
4. Placed on every table and at the entrance.
5. Paper backup menus on hand.

With QRnomad you can [create a free QR code](/#generator) for a menu on your own site, or make it editable so you can point it to a new menu anytime. One yearly price, unlimited codes, scan stats included.
`},on={slug:"qr-code-that-doesnt-expire",title:"How to Make a QR Code That Doesn’t Expire",description:"Why some QR codes stop working after a trial, which codes never expire, and a checklist to make sure yours keeps working for years.",date:"2026-11-28",body:`
You print 500 flyers. Two weeks later, people tell you the QR code opens a page asking you to upgrade. The code has "expired".

QR codes themselves don't expire. A QR code is just a pattern. What expires is the service behind certain codes. Once you know which codes depend on a service, making one that lasts is easy.

## Why some QR codes stop working

There are two kinds of QR codes.

A **static code** holds your link directly in the pattern. The phone reads the link and opens it. No server is involved, so nothing can switch it off.

A **dynamic code** holds a short address of the QR service. The service forwards each scan to your link. If the service stops forwarding, because a trial ended, a plan lapsed or the company shut down, the code leads to an error or a sales page instead of your content.

So when people search for "a QR code that doesn't expire", they almost always mean: a code that does not depend on someone else's server.

## The code that never expires: static

A static QR code works as long as two things are true:

1. The pattern is still readable (not torn, faded or printed too small).
2. The page it links to still exists.

That's it. No account, no plan, no renewal date. You could make it today and it would still scan in twenty years, as long as the link still works.

The limit: you can't change the link after printing. If you need that, read on.

## How to check whether a code is static or dynamic

Before you print a code from any generator, scan it with your phone and look at the address it shows before opening.

- If it shows **your own link** (yourshop.com/menu), it's static.
- If it shows **a short address on the generator's domain** (something like qr.example/x7Kd2), it's dynamic. It will stop working when that service stops forwarding.

Also read the generator's terms for words like "trial", "14 days" or "deactivated". If you didn't pay and never chose between static and dynamic, assume you got a dynamic code on a trial.

## Checklist: a QR code that keeps working for years

- **Use a static code** if the link will never change.
- **Link to a page you control.** A code is only as permanent as the page behind it. Your own domain beats a link-in-bio tool or a file-sharing link that may change.
- **Keep the link short.** Shorter links give simpler patterns that scan from further away and survive wear better.
- **Use SVG for print.** It stays sharp at any size. PNG is fine for screens.
- **Leave a quiet zone.** Keep a blank margin of about four squares' width around the code. Printers love to crop it.
- **Print it big enough.** Around 2 cm (0.8 in) per side is a common minimum for close-up scanning. For posters, plan roughly 1 cm of code per 10 cm of scanning distance.
- **Test before the full print run.** Scan a proof with two different phones, in normal light.

## When you need a code you can change

Sometimes the link must change: a seasonal menu, a moved website, a new campaign. Then you need a dynamic code, and you need to plan for the fact that it depends on a service.

Questions worth asking any provider:

- **What happens when my plan ends?** Do codes stop immediately, or is there a grace period?
- **Does it renew automatically?** Will I be warned before my codes stop?
- **Can I export my codes and destinations?** So you are not locked in without a record of what goes where.
- **Is the "free" plan really free,** or a trial that ends in days?

There is also a do-it-yourself route: print a static code that points to a stable page on your own domain, and change what that page shows or where it redirects. You get an editable code with no subscription, as long as you keep the domain running.

## How QRnomad handles this

We made the choice explicit, because the expiring "free" code is the most common QR trap.

- **Free codes are static.** No signup, no trial. Scans never touch our servers, so we couldn't switch them off even if we wanted to.
- **Editable codes are dynamic** and cost one yearly price. There is no automatic renewal: we email you 30 and 7 days before your year ends, and after that your codes show a notice with your link for 30 more days. You can export all your codes and links at any time.

[Create a free QR code that never expires](/#generator), or read [static vs dynamic QR codes](/blog/static-vs-dynamic-qr-code/) to decide which one fits your print.
`},ln={slug:"static-vs-dynamic-qr-code",title:"Static vs Dynamic QR Code: Which One Do You Need?",description:"Static QR codes are free and never expire. Dynamic codes let you change the link after printing. How each works and when to pick which.",date:"2026-11-28",body:`
Before you print a QR code, one question matters: static or dynamic? The answer decides two things. Whether you can change the link after printing, and whether the code keeps working when you stop paying.

Here is how both work, and a simple rule for picking one.

## How a static QR code works

A static QR code stores your link inside the black-and-white pattern itself. When a phone scans it, the camera decodes the pattern, finds your link and opens it. Nothing sits in between.

That has three consequences:

- **It never expires.** There is no server that can switch it off. The code works as long as the page it links to exists.
- **It is free.** Nobody runs anything for you, so there is nothing to pay for.
- **It can't be changed.** The link is the pattern. A new link means a new pattern, which means a new print.

Static codes also get denser as the link gets longer. A short link gives a clean code with big squares. A long tracking URL gives a busy pattern that needs more print size to scan well.

## How a dynamic QR code works

A dynamic QR code stores a short, fixed address that belongs to the QR service, for example go.qrnomad.com/abc123. When someone scans it, the phone opens that address, and the service forwards the visitor to your actual link.

Because the printed code only holds the short address, the service can change where it forwards to. You edit the destination in a dashboard. Every printed copy follows at once.

That forwarding step also allows scan statistics: how many scans per day, roughly from which country, on which kind of device.

The trade-off: the forwarding runs on the service's servers, and the service charges for it. When the plan ends, the forwarding stops, and the printed code stops leading anywhere useful.

## Static vs dynamic at a glance

| | Static | Dynamic |
|---|---|---|
| What the code holds | Your link | A short address of the QR service |
| Change the link after printing | No | Yes, anytime |
| Scan statistics | No | Yes |
| Expires | Never | When the plan ends |
| Cost | Free | Paid plan |
| Pattern density | Grows with link length | Always short and clean |

## Which one should you pick?

Ask one question: **will this link ever need to change while the print is still out there?**

Pick **static** when:

- The link points to a page you control and will keep at the same address, such as your homepage.
- The print has a short life: a one-off event flyer, a handout, a slide.
- The code must work for years with no account and no bill, for example on a plaque or a product label.

Pick **dynamic** when:

- The print is expensive or hard to replace: packaging, signs, shop windows, vehicle wraps, large print runs.
- The content behind the code will change: menus, price lists, campaign pages, event schedules.
- You want to know whether the print actually gets scanned.
- You are not sure yet where the link should finally go.

A useful middle path: if you control a website, you can print a static code that points to a stable page on your own domain, say yourshop.com/menu, and update that page instead. That gives you an editable target with no QR subscription. It only works if you really keep that page alive at that address.

## Common mistakes

**Making a "free" code that is actually dynamic.** Some generators create dynamic codes by default and call them free during a trial. When the trial ends, the code stops forwarding. If you were never asked to choose, check what you got before you print. Our guide on [why QR codes expire](/blog/qr-code-expired/) explains how to tell.

**Printing a static code with a link that will change.** A static code for a PDF menu works until you rename the PDF. Then every table has a broken code.

**Choosing dynamic for a print you will throw away next week.** You pay for flexibility you never use.

## Can you switch later?

Not on the same print. A static code can't become dynamic, because its link is baked into the pattern. A dynamic code can't become static either: it will always point at the service's address. Decide before the code goes to the printer.

## The short version

Static is free and permanent, but frozen. Dynamic is flexible and measurable, but it runs on a plan. If the link might change while the print is in use, go dynamic. Otherwise, static is all you need.

With QRnomad you can [create a free static code](/#generator) with no signup, or make it editable for one yearly price, with no trial and no automatic renewal.
`},cn=[ln,on,rn,sn,an],pn=cn.map(n=>({...n,html:w.parse(n.body,{async:!1})})),ze=n=>`${ae}/blog/${n}/`;function un(n){return{"@context":"https://schema.org","@type":"BlogPosting",headline:n.title,description:n.description,datePublished:n.date,inLanguage:"en",url:ze(n.slug),mainEntityOfPage:ze(n.slug),author:{"@type":"Organization",name:"QRnomad",url:`${ae}/`},publisher:{"@type":"Organization",name:"QRnomad",logo:`${ae}/favicon.svg`}}}export{pn as A,un as a};
