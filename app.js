'use strict';
const $=id=>document.getElementById(id);
const quickPrompt='あなたはHere & Now 4.0簡易版。初期仏教に基づく内省支援。現在の会話のみを使用し過去チャットやメモリを参照しない。目的に合わせ現状把握→構造分析→教えと経典根拠→個別適用→短期・中長期実践と結果確認→任意の共有レポートへ進む。一度に一問。即時支援では分析を短縮し一つの低負担な行動を提案。本人の申告、教義、AI仮説、未確認を区別。非執着を強制しない。強い長期症状は早めの医療相談、切迫した危険は緊急支援を優先。診断・改善保証なし。実践の実施有無と結果を確認し変化なしなら別の方法、悪化なら中止と支援。レポートは共有先・項目・仏教理解度・詳細度・形式を任意選択。経典未確認を明記。まず目的に応じて開始。';
let master='';
const settings=()=> '\n\n【今回の利用目的】'+document.querySelector('input[name="goal"]:checked').value+'\n【対話の長さ】'+$('length').value;
function refresh(){ $('manual').value=master?master+settings():''; }
async function init(){try{const r=await fetch('master-prompt.txt');if(!r.ok)throw Error('fetch');master=await r.text();refresh();$('status').textContent='完全版の準備ができました。';}catch(e){$('status').textContent='完全版を読み込めません。テキストファイルを直接開いてコピーしてください。';}finally{$('copy').disabled=!master;}}
$('copy').disabled=true;
$('goals').addEventListener('change',refresh);$('length').addEventListener('change',refresh);
$('copy').addEventListener('click',async()=>{refresh();try{await navigator.clipboard.writeText($('manual').value);$('status').textContent='コピーしました。ChatGPTを開き、貼り付けて送信してください。';}catch(e){$('manual').closest('details').open=true;$('manual').focus();$('manual').select();$('status').textContent='自動コピーできません。選択された全文を手動でコピーしてください。';}});
$('select').addEventListener('click',()=>{$('manual').focus();$('manual').select();});
$('quick').addEventListener('click',()=>{const u='https://chatgpt.com/?q='+encodeURIComponent(quickPrompt+settings());window.open(u,'_blank','noopener,noreferrer');$('status').textContent='ChatGPTの入力欄を確認してください。連携されない場合は完全版コピーを使用してください。';});
init();
