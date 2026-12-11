(function(){'use strict';const d=document,$=s=>d.querySelector(s),all=window.MedicalSupportData,mode=d.currentScript.dataset.mode,params=new URLSearchParams(location.search),roleKeys=Object.keys(all);let role=roleKeys.includes(params.get('role'))?params.get('role'):'owner',index=0,printType='quick';const node=(tag,text,cls)=>{let n=d.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
$('#close-tab').onclick=()=>{window.close();$('#close-note').textContent='閉じられない場合は、ブラウザのタブ切替または閉じる操作をご利用ください。';};
function roleCards(){let host=$('#roles');host.replaceChildren();for(let key of roleKeys){const r=all[key],b=node('button',null,'role');b.type='button';b.dataset.role=key;b.setAttribute('aria-pressed',String(key===role));b.append(node('b',r.name),node('small',r.who),node('small',r.topics.length+'業務'));b.onclick=()=>{role=key;index=0;render();host.querySelector('[data-role="'+key+'"]').focus()};host.append(b)}$('#safe-demo').href=all[role].demo;}
function topicContent(t){let a=node('article');a.append(node('h3',t[0]),node('p','開く画面：'+t[1],'tag'));const ol=node('ol',null,'steps');ol.append(node('li',t[2]),node('li',t[3]));a.append(ol);return a;}
function selected(){let r=all[role],topic=r.topics[index];$('#content').replaceChildren(topicContent(topic));d.querySelectorAll('.topic').forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));$('#topic-select').value=String(index);const faq=$('#faq');faq.replaceChildren(node('h3',r.name+'｜よくある質問'));for(let [q,a] of [['操作ボタンが表示されない',role==='hp'?'医院が公開した内容・利用可能な導線だけが表示されます。':'医院の設定・契約機能・認証された役割によって表示と操作権限が異なります。医院責任者または医院に確認してください。'],['保存・受付・送信の結果が不明',role==='hp'?'実際の予約は正規患者画面から行い、予約完了を確認してください。':'結果が不明な場合は連続操作せず、一覧や予約確認画面で結果を確認してください。'],['DEMOで同じ操作ができない','公開DEMOは架空データのみ。一部は閲覧用画面例で、設定保存・外部送信は不可です。']]){let f=node('details');f.append(node('summary',q),node('p',a));faq.append(f)}}
function guide(){const r=all[role],toc=$('#toc'),sel=$('#topic-select');toc.replaceChildren(node('h3','業務別目次｜'+r.topics.length+'件'));sel.replaceChildren();r.topics.forEach((t,i)=>{let b=node('button',(i+1)+'. '+t[0],'topic');b.type='button';b.onclick=()=>{index=i;selected()};toc.append(b);let op=node('option',(i+1)+'. '+t[0]);op.value=String(i);sel.append(op)});sel.onchange=()=>{index=Number(sel.value);selected()};selected()}
const quickIndices={owner:[0,1,2,4,5,7],ipad:[0,1,2,3,4,5],staff:[0,1,2,3,4,5],patient:[0,1,2,3,4,5,6],hp:[0,1,2,3,4,5]};
function printSheet(){
 const r=all[role],host=$('#sheet'),quick=printType==='quick';
 host.className='print-sheet '+printType;host.replaceChildren();
 const list=quick?quickIndices[role].map(i=>r.topics[i]):r.topics;
 const pages=quick?1:Math.ceil(list.length/6),perPage=Math.ceil(list.length/pages);
 for(let p=0;p<pages;p++){
  const sheet=node('section',null,'manual-page');
  sheet.append(node('p','DPRO MEDICAL / R13C'+(quick?'':' ・ '+(p+1)+' / '+pages),'scope'),node(p===0?'h1':'h2',r.name+'｜'+(quick?'かんたん操作マニュアル':'詳細操作マニュアル')),node('p',r.who+' ・ '+(quick?'日常の基本操作':'全'+r.topics.length+'業務'),'scope'));
  list.slice(p*perPage,(p+1)*perPage).forEach((t,i)=>{let a=node('article');a.append(node('h3',(p*perPage+i+1)+'. '+t[0]),node('p','画面：'+t[1]),node('p',t[2]),node('p','確認：'+t[3]));sheet.append(a)});
  sheet.append(node('p','実患者情報・認証情報をDEMOへ入力しないでください。操作できない場合は医院・役割・設定を確認し、医院責任者へ。','notice'));
  host.append(sheet);
 }
}
function render(){roleCards();mode==='guide'?guide():printSheet()}if(mode==='print'){const print=type=>{printType=type;printSheet();window.print()};$('#quick-print').onclick=()=>print('quick');$('#detail-print').onclick=()=>print('detail');}render();})();
