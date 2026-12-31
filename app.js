const {useState:S}=React;
const h=React.createElement;
const box=(cls,...children)=>h('div',{className:cls},...children);
const button=(label,fn,cls='')=>h('button',{type:'button',className:cls,onClick:fn},label);
const backButton=(label,onClick)=>h('button',{type:'button',className:'app-back',onClick,'aria-label':label},h('span',{'aria-hidden':true},'←'));
const tabs=['Loan','Chit Fund','Reports','Customer','Profile'];
const navPaths=[
 'M3 6h18v12H3z M7 6a4 4 0 0 1-4 4 M17 18a4 4 0 0 1 4-4 M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 'M5 6h14v14H5z M8 6V3h8v3 M5 12h14 M11 10v4h2v-4',
 'M4 20h16 M7 16v-4 M12 16V8 M17 16V4',
 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2',
 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0 M6 19a6 6 0 0 1 12 0'
];
const navIcon=i=>h('svg',{width:19,height:19,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:navPaths[i]}));
const date=new Date();
const dayKey=d=>d.toLocaleDateString('en-CA');
const today=dayKey(date), yesterday=dayKey(new Date(date.getFullYear(),date.getMonth(),date.getDate()-1));
const money=n=>'₹'+n.toLocaleString('en-IN');
const accounts=[
 {id:'PH3',name:'Asha Rao',customer:'CUS-101',mobile:'9000000101',type:'Loan',target:1200,period:'Monthly'},
 {id:'PH2',name:'Ravi Menon',customer:'CUS-102',mobile:'9000000102',type:'Loan',target:850,period:'Weekly'},
 {id:'CF-201',name:'Asha Rao',customer:'CUS-101',mobile:'9000000101',type:'Chit Fund',target:2000,period:'Weekly'},
 {id:'CF-202',name:'Leela Das',customer:'CUS-103',mobile:'9000000103',type:'Chit Fund',target:1600,period:'Monthly'},
 {id:'CF-203',name:'Samir Roy',customer:'CUS-104',mobile:'9000000104',type:'Chit Fund',target:900,period:'Older'},
 {id:'PH5',name:'Maya Sen',customer:'CUS-105',mobile:'9000000105',type:'Loan',target:750,period:'Older'}
];
const demoLoans=[
 ['PH4','Nila Joseph','CUS-106','Business loan',50000,500,'Weekly',4],
 ['PH9','Kiran Das','CUS-107','Personal loan',15000,150,'Weekly',18],
 ['PH10','Tara Shah','CUS-108','Business loan',20000,200,'Monthly',0],
 ['PH7','Dev Kumar','CUS-109','Personal loan',18000,180,'Older',0],
 ['PH6','Nila Joseph','CUS-106','Personal loan',12000,120,'Older',0],
 ['PH8','Mira Thomas','CUS-110','Business loan',30000,300,'Weekly',6],
 ['CF-204','Nila Joseph','CUS-106','W23-3',60000,100,'Weekly',3],
 ['CF-205','Kiran Das','CUS-107','V67-15-18',40000,200,'Monthly',0],
 ['CF-206','Tara Shah','CUS-108','W22-19',30000,300,'Weekly',0],
 ['CF-207','Dev Kumar','CUS-109','V44-15-19',25000,250,'Older',0],
 ['CF-208','Nila Joseph','CUS-106','W18-7',18000,150,'Older',0],
 ['CF-209','Isha Nair','CUS-111','V31-4-5',60000,100,'Weekly',0],
 ['PH11','Anil Rao','CUS-112','Business loan',20000,200,'Weekly',0],
 ['PH12','Diya Das','CUS-113','Personal loan',10000,100,'Weekly',0],
 ['PH13','Rohan Sen','CUS-114','Personal loan',10000,100,'Weekly',0],
 ['PH14','Nila Joseph','CUS-106','Gold loan',25000,250,'Daily',0],
 ['PH15','Nila Joseph','CUS-106','Vehicle loan',40000,400,'Monthly',2]
].map(([id,name,customer,plan,target,rate,period,overdue])=>({
 id,name,customer,plan,target,rate,period,overdue,
 type:id.startsWith('CF')?'Chit Fund':'Loan',
 group:id.startsWith('CF')?plan:'',
 mobile:'9000000'+customer.slice(-3)
}));
accounts.push(...demoLoans);
const daysAgo=days=>dayKey(new Date(date.getFullYear(),date.getMonth(),date.getDate()-days));
const demoPayments=[
 ['PH4',500,'Cash',0],['PH9',150,'Cash',0],['PH10',200,'GPay',0],
 ['PH6',12000,'Bank',14],['PH7',18000,'Bank',1],['PH8',300,'UPI',1],['PH9',450,'Cash',1],
 ['CF-204',300,'Cash',0],['CF-205',400,'GPay',0],['CF-206',600,'Cash',0],
 ['CF-207',500,'UPI',1],['CF-204',200,'Cash',1],
 ['PH4',2500,'GPay',5],['PH9',3000,'Cash',7],['PH10',10400,'Cash',8],
 ['PH8',13200,'Bank',9],['CF-204',15100,'Cash',6],['CF-205',5600,'Cash',7],['CF-208',18000,'Bank',20],
 ['PH14',5000,'Cash',6],['PH15',8000,'UPI',10]
].map(([account,amount,mode,ago],i)=>({id:(account.startsWith('CF')?'CHIT/DEMO/':'COL-DEMO-')+(i+1),account,amount,mode,date:daysAgo(ago)}));
const ph4DailyModes=['Cash','GPay','Cash','PhonePe','UPI','Cash','Bank'];
demoPayments.push(...Array.from({length:71},(_,i)=>({id:'COL-PH4-D'+(i+1),account:'PH4',amount:500,mode:ph4DailyModes[i%ph4DailyModes.length],date:daysAgo(81-i)})));
const demoDividends={'CF-204':{amount:600,days:6},'CF-205':{amount:400,days:2},'CF-206':{amount:900,days:3}};
const demoPhotos={'CUS-106':'customer-nila.jpg'};
const avatar=person=>{const src=person.photo??demoPhotos[person.customer??person.id];return h('img',{className:'customer-avatar',src:src??('avatar-'+(Number((person.customer??person.id).slice(-3))%6||0)+'.png'),alt:''})};
const legacyLoanIds={'LN-101':'PH3','LN-102':'PH2','LN-103':'PH5','LN-104':'PH4','LN-105':'PH9','LN-106':'PH10','LN-107':'PH7','LN-108':'PH8','LN-109':'PH6','LN-110':'PH11','LN-111':'PH12','LN-112':'PH13','LN-113':'PH14','LN-114':'PH15'};
const seed=[{id:'COL-101',account:'PH3',amount:350,mode:'Cash',date:today},{id:'CHIT/COL/201',account:'CF-201',amount:600,mode:'GPay',date:today},{id:'COL-102',account:'PH2',amount:200,mode:'GPay',date:yesterday}];
function load(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function readRows(){const saved=load('amc-v2-rows',seed).map(row=>legacyLoanIds[row.account]?{...row,account:legacyLoanIds[row.account]}:row);const known=new Set(saved.map(row=>row.id));return [...saved,...demoPayments.filter(row=>!known.has(row.id))].sort((a,b)=>b.date.localeCompare(a.date))}
async function customerPhoto(file){
 if(file.type&&!file.type.startsWith('image/'))throw Error('Choose an image file.');
 const image=await createImageBitmap(file);
 try{
  const canvas=document.createElement('canvas');
  const scale=Math.min(1,320/Math.max(image.width,image.height));
  canvas.width=Math.max(1,Math.round(image.width*scale));
  canvas.height=Math.max(1,Math.round(image.height*scale));
  const context=canvas.getContext('2d');
  context.fillStyle='#fff';context.fillRect(0,0,canvas.width,canvas.height);
  context.drawImage(image,0,0,canvas.width,canvas.height);
  return canvas.toDataURL('image/jpeg',0.8);
 }finally{image.close()}
}
function App({onSignOut,setupPasskey,authMessage}){
 const [opened,openAccount]=S(null),[customer,openCustomer]=S(null),[historyView,setHistoryView]=S(false),[scheduleOffset,setScheduleOffset]=S(0),[scheduleMode,setScheduleMode]=S('All'),[paymentAmount,setPaymentAmount]=S(''),[reportOrigin,setReportOrigin]=S(false);
 const [tab,T]=S('Loan'),[view,V]=S(''),[query,Q]=S(''),[term,U]=S(''),[stamp,D]=S(today),[mode,M]=S('All'),[type,Y]=S('Chit Fund'),[period,P]=S('Weekly'),[day,J]=S(date.getDay()),[status,F]=S('Pending'),[rows,R]=S(readRows),[added,A]=S(()=>load('amc-v2-customers',[])),[notice,N]=S(''),[step,B]=S(0),[draft,G]=S({}),[photoBusy,setPhotoBusy]=S(false),[geo,H]=S(''),[agentPhoto,setAgentPhoto]=S(()=>load('amc-agent-photo',null)),[online,setOnline]=S(()=>navigator.onLine),[syncing,setSyncing]=S(false);
 React.useEffect(()=>{const sync=()=>setOnline(navigator.onLine);window.addEventListener('online',sync);window.addEventListener('offline',sync);return ()=>{window.removeEventListener('online',sync);window.removeEventListener('offline',sync)}},[]);
 const total=list=>list.reduce((sum,r)=>sum+r.amount,0);
 const remaining=a=>a.target-total(rows.filter(r=>r.account===a.id));
 const match=(item,text)=>Object.values(item).join(' ').toLowerCase().includes(text.trim().toLowerCase());
 function switchTab(next){T(next);V('');Q('');U('');N('');openAccount(null);openCustomer(null)}
 function showAccount(a){setScheduleOffset(0);openAccount(a);setHistoryView(false);setPaymentAmount('');N('');window.scrollTo(0,0)}
 function store(key,value,set){try{localStorage.setItem(key,JSON.stringify(value));set(value);return true}catch{N('Browser storage is unavailable.');return false}}
 const group=tab==='Reports'?type:tab;
 const history=rows.filter(r=>accounts.some(a=>a.id===r.account&&a.type===group));
 const onDate=history.filter(r=>r.date===stamp);
 const pendingSync=history.filter(r=>r.syncState==='local'||/^(COL-|CHIT\/COL\/)\d{13}$/.test(r.id));
 const toggle=(items,active,choose)=>box('segments',...items.map(([value,label])=>button(label,()=>choose(value),active===value?'chosen':'')));
 const metrics=items=>box('metrics',...items.map(([label,value,tone])=>box(tone?'metric-'+tone:'',h('small',null,label),h('strong',null,value))));
 const empty=(title,copy)=>box('empty',box('lens','⌕'),h('strong',null,title),h('p',null,copy));
 const search=(placeholder,submit)=>h('form',{className:'search',onSubmit:e=>{e.preventDefault();U(query)}},h('span',{'aria-hidden':true},'⌕'),h('input',{value:query,placeholder,'aria-label':placeholder,onChange:e=>{Q(e.target.value);if(!submit)U(e.target.value)}}),submit&&h('button',{className:'primary'},'Search'));
 const loanAreas={
  'CUS-101':['Palakkad','Kalpathy'],'CUS-102':['Chittur','Thekkegramam'],
  'CUS-105':['Alathur','Kavassery'],'CUS-106':['Kozhinjampara','Menonpara'],
  'CUS-107':['Velanthavalam','Moolathara'],'CUS-108':['Chittur','Nallepilly'],
  'CUS-109':['Kollengode','Pudunagaram'],'CUS-110':['Palakkad','Olavakkode']
 };
 const accountLocation=a=>(loanAreas[a.customer??a.id]??[]).join(' · ');
 const renderLocation=a=>{
  const [area,subArea]=loanAreas[a.customer??a.id]??[];
  if(!area&&!subArea)return null;
  return [
   area&&h('small',{key:'area',className:'location-line'},h('b',{className:'location-label'},'Area : '),area),
   subArea&&h('small',{key:'sub',className:'location-line'},h('b',{className:'location-label'},'Sub Area : '),subArea)
  ];
 };
 const customerSearchCards=list=>list.map(a=>h('button',{type:'button',className:'account-row loan-search-row',key:a.id,onClick:()=>{openCustomer({id:a.customer,name:a.name,mobile:a.mobile});N('');window.scrollTo(0,0)}},
  avatar(a),box('account-name',h('strong',null,a.name),renderLocation(a),h('small',{className:'loan-mobile'},a.mobile),h('small',{className:'loan-ids'},[a.customer,a.group,a.id].filter(Boolean).join(' · ')))));
 const weeklyDays={ 'PH2':2,'PH4':4,'PH9':1,'PH8':4,'PH11':0,'PH12':0,'PH13':0,'CF-201':2,'CF-204':4,'CF-206':4,'CF-209':5 };
 const monthlyDays={'PH3':3,'PH10':10,'PH15':10,'CF-202':3,'CF-205':10};
 const weekDayNames=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
 const renderCollectionDay=a=>{
  const label=a.period==='Weekly'&&weeklyDays[a.id]!=null?'Weekly ('+weekDayNames[weeklyDays[a.id]]+')':a.period==='Monthly'&&monthlyDays[a.id]!=null?'Monthly (Day '+monthlyDays[a.id]+')':a.period??'';
  return label?h('small',{className:'location-line'},h('b',{className:'location-label'},'Collection Day : '),label):null;
 };
 const activeAccountCount=a=>accounts.filter(item=>item.customer===a.customer&&item.type===a.type&&remaining(item)>0).length;
 const demoCustomerCard=a=>h('button',{type:'button',className:'record loan-profile demo-profile-card',key:a.id,onClick:()=>{openCustomer({id:a.customer,name:a.name,mobile:a.mobile});N('');window.scrollTo(0,0)}},
  avatar(a),h('strong',{className:'profile-customer-id'},a.customer),h('strong',null,a.name),renderLocation(a),h('small',{className:'location-line'},h('b',{className:'location-label'},'Mob : '),a.mobile),box('profile-ids',h('span',{className:'pill'},(a.type==='Loan'?'LOAN : ':'CHIT : ')+activeAccountCount(a))));
 const eyeIcon=()=>h('svg',{width:13,height:13,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:2.2,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z'}),h('circle',{cx:12,cy:12,r:3}));
 const customerAccountList=list=>box('customer-loans',...list.map(a=>{
  const balance=remaining(a), paid=a.target-balance;
  return h('button',{type:'button',className:'customer-loan',key:a.id,onClick:()=>showAccount(a)},
   box('customer-loan-title',h('strong',null,[a.group,a.id].filter(Boolean).join(' · ')),h('span',{className:'loan-state '+(balance?'loan-open':'loan-closed')},balance?eyeIcon():null,balance?'View':'Closed')),
   box('customer-loan-day',renderCollectionDay(a)),
   box('customer-loan-values',
    box('',h('small',null,a.type==='Loan'?'Loan amount':'Chit amount'),h('strong',null,money(a.target))),
    box('loan-received-col',h('small',null,'Received'),h('strong',{className:'loan-settled'},money(paid))),
    box('',h('small',null,'Balance'),h('strong',{className:balance?'loan-balance':'loan-settled'},money(balance)))));
 }));
 const cards=list=>list.map(a=>{
  const balance=remaining(a);
  const state=balance===0?'Settled':a.overdue>0?'Overdue':'Balance due';
  return h('button',{type:'button',className:'account-row',key:a.id,onClick:()=>showAccount(a),'aria-label':a.name+', '+a.id+', '+state+' '+money(balance)},
   avatar(a),
   box('account-name',h('strong',null,a.name),h('small',null,(a.plan??a.type)+' · '+a.id)),
   box('account-amount',h('strong',null,money(balance)),h('small',{className:state==='Overdue'?'account-overdue':''},state)),
   h('span',{className:'account-chevron','aria-hidden':true},'›'));
 });
 function runSync(){
  if(syncing)return;
  if(!navigator.onLine){N('You are offline. Reconnect to sync '+pendingSync.length+' saved record(s).');return}
  setSyncing(true);N('');
  R(readRows());
  navigator.serviceWorker?.getRegistration().then(r=>r?.update()).catch(()=>{});
  setTimeout(()=>{
   setSyncing(false);
   N(pendingSync.length?'Local data refreshed. Server sync requires a connected AMC backend ('+pendingSync.length+' saved locally).':'All caught up — no pending offline collections.');
  },500);
 }
 const syncBtn=h('button',{type:'button',className:'nav-sync'+(syncing?' is-syncing':''),disabled:syncing,onClick:runSync,'aria-label':'Sync offline collections'},
  h('span',{className:'hero-sync-icon','aria-hidden':true},'↻'),
  h('span',{className:'nav-sync-label'},syncing?'Syncing':pendingSync.length?'Sync ('+pendingSync.length+')':'Sync'));
 const netBadge=h('span',{className:'net-status '+(online?'is-online':'is-offline'),role:'status'},online?'Online':'Offline');
 const hero=(title,sub,rightMeta)=>box('hero',view&&backButton('Back to workspace',()=>{V('');N('')}),box('grow',box('hero-title-row',box('hero-heading-line',h('h1',null,title),(title==='Loan Collection'||title==='Chit Fund'||title==='Loan History'||title==='Chit History')&&netBadge),rightMeta),sub&&h('p',null,sub)));
 const customers=[...new Map(accounts.map(a=>[a.customer,{id:a.customer,name:a.name,mobile:a.mobile}])).values(),...added];
 const reportDate=period==='Weekly'?new Date(date.getFullYear(),date.getMonth(),date.getDate()-date.getDay()+day):period==='Monthly'?new Date(date.getFullYear(),date.getMonth(),day):date;
 const reportDateKey=dayKey(reportDate);
 const report=accounts.filter(a=>a.type===type&&a.period===period&&(
  period==='Older'||(period==='Weekly'?weeklyDays[a.id]===day:reportDate.getMonth()===date.getMonth()&&monthlyDays[a.id]===day)
 )).map(account=>{
  const payments=rows.filter(row=>row.account===account.id);
  const collected=total(payments.filter(row=>row.date===reportDateKey));
  const priorPaid=total(payments.filter(row=>row.date<reportDateKey));
  const rate=account.rate??Math.ceil(account.target/12);
  const target=Math.max(0,Math.min(account.target-priorPaid,rate));
  return {account,collected,rate,due:Math.max(0,target-collected)};
 }).filter(entry=>entry.due>0||entry.collected>0);
 const paymentModes=['Cash','GPay','PhonePe','UPI','Bank'];
 const isLocal=row=>row.syncState==='local'||/^(COL-|CHIT\/COL\/)\d{13}$/.test(row.id);
 function transactions(entries){
  return box('transaction-list',...entries.map((row,i)=>{
   const account=accounts.find(a=>a.id===row.account);
   const day=new Date(row.date+'T12:00:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
   return h('article',{className:'transaction',key:row.id},
    h('span',{className:'transaction-num','aria-hidden':true},i+1),
    h('span',{className:'transaction-icon','aria-hidden':true},row.mode==='Cash'?'₹':'✓'),
    box('transaction-main',box('transaction-title',h('strong',{className:'transaction-code'},account.customer),h('span',{className:'transaction-name'},account.name)),h('small',{className:'transaction-loan-id'},(account.type==='Loan'?'Loan Id : ':'Chit Id : ')+account.id),row.remarks&&h('small',null,row.remarks)),
    box('transaction-value',h('strong',null,money(row.amount)),h('small',null,row.mode+' · '+day),isLocal(row)&&h('span',{className:'transaction-status'},'Saved locally')));
  }));
 }
 const accountRows=opened?rows.filter(r=>r.account===opened.id):[];
 const installment=opened?(opened.rate??Math.ceil(opened.target/12)):0;
 const overdue=opened?.overdue??(opened?.id==='PH2'||opened?.id==='CF-202'?3:0);
 const pending=opened?Math.min(remaining(opened),installment*Math.max(1,overdue)):0;
 function detailBack(){if(historyView){setHistoryView(false)}else{openAccount(null);}window.scrollTo(0,0)}
 function savePayment(e){
  e.preventDefault();
  const data=new FormData(e.currentTarget),amount=Number(data.get('amount'));
  if(!Number.isInteger(amount)||amount<1||amount>remaining(opened))return;
  const row={id:(opened.type==='Loan'?'COL-':'CHIT/COL/')+Date.now(),account:opened.id,amount,mode:data.get('mode'),remarks:data.get('remarks'),date:today,syncState:'local'};
  if(store('amc-v2-rows',[row,...rows],R)){setPaymentAmount('');N('Collection saved on this device and added to the offline queue.');window.scrollTo(0,0)}
 }
 function accountDetail(){
  const loan=opened.type==='Loan', paid=total(accountRows), balance=remaining(opened);
  const duration=Math.ceil(opened.target/installment);
  const covered=Math.min(duration,Math.floor(paid/installment));
  const [schedulePage,setSchedulePage]=[Math.floor(scheduleOffset/12),n=>setScheduleOffset(n*12)];
  const heading=box('detailhead account-toolbar',backButton(historyView?'Back to account details':customer?'Back to customer':'Back to workspace',detailBack),box('toolbar-heading',h('h1',null,historyView?'Day-wise Collections':loan?'Loan Details':'Chit Details'),!historyView&&netBadge),!historyView&&button('History',()=>{setScheduleOffset(0);setScheduleMode('All');setHistoryView(true);window.scrollTo(0,0)},'account-history'));
  const dayCount=n=>n+' '+(n===1?'day':'days');
  const remainingDays=Math.max(0,duration-covered);
  const pendingDays=pending>0?Math.ceil(pending/installment):0;
  if(historyView){
   const metricCell=(label,val,days,cls='')=>box(cls,h('small',null,label),days!=null&&h('small',{className:'meta-days'+(cls==='metric-overdue'?' pending-value':'')},dayCount(days)),h('strong',null,val));
   const paidByDate={},modesByDate={};
   accountRows.forEach(row=>{
    paidByDate[row.date]=(paidByDate[row.date]??0)+row.amount;
    if(!modesByDate[row.date])modesByDate[row.date]=[];
    if(row.mode&&!modesByDate[row.date].includes(row.mode))modesByDate[row.date].push(row.mode);
   });
   const earliestPayment=accountRows.reduce((min,row)=>row.date<min?row.date:min,daysAgo(6));
   const [ey,em,ed]=earliestPayment.split('-').map(Number);
   const scheduleStart=new Date(ey,em-1,ed);
   const elapsedToToday=Math.max(0,Math.round((new Date(date.getFullYear(),date.getMonth(),date.getDate())-scheduleStart)/86400000));
   const totalRows=Math.max(duration,elapsedToToday+1+remainingDays);
   const scheduleRows=Array.from({length:totalRows},(_,i)=>{
    const d=new Date(scheduleStart.getFullYear(),scheduleStart.getMonth(),scheduleStart.getDate()+i);
    const dk=dayKey(d);
    const dayPaid=paidByDate[dk]??0;
    const modes=modesByDate[dk]??[];
    const cls=dayPaid>0?'schedule-paid':dk<=today?'schedule-missed':'schedule-upcoming';
    return {day:i+1,date:dk,installment:Math.min(installment,opened.target),paid:dayPaid,modes,cls};
   });
   const matchesSchedule=(row,key)=>key==='All'?true:key==='Missed'?row.cls==='schedule-missed':row.modes.includes(key);
   const filterKeys=['All','Cash','GPay','PhonePe','UPI','Bank','Missed'];
   const filteredRows=scheduleRows.filter(row=>matchesSchedule(row,scheduleMode));
   const filterBar=box('schedule-filters',...filterKeys.map(key=>{
    const count=scheduleRows.filter(row=>matchesSchedule(row,key)).length;
    return h('button',{type:'button',key,className:'schedule-filter-pill'+(scheduleMode===key?' chosen':'')+(key==='Missed'?' is-missed':''),'aria-pressed':scheduleMode===key,onClick:()=>setScheduleMode(key)},key+' ('+count+')');
   }));
   return [heading,box('schedule-summary',
    box('schedule-customer',box('loan-profile-top',h('strong',{className:'profile-customer-id'},opened.customer),h('strong',null,opened.name)),box('schedule-customer-right',h('strong',{className:'schedule-loan-id'},opened.id),h('span',{className:'schedule-per-day'},money(installment)+'/day'))),
    box(loan?'schedule-metrics':'schedule-metrics chit-schedule-metrics',
     box('metrics schedule-amount-days',
      metricCell('Total amount',money(opened.target),duration,'metric-principal'),
      metricCell('Total paid',money(paid),covered,'metric-paid'),
      metricCell('Balance',money(balance),remainingDays,balance?'metric-balance':'metric-paid'),
      metricCell('Pending due',money(pending),pendingDays,pending?'metric-overdue':'metric-paid'),
      ...(loan?[]:[metricCell('Dividend',money(demoDividends[opened.id]?.amount??0),demoDividends[opened.id]?.days??0,'metric-dividend')])))),
    filterBar,
    box('schedule',h('table',null,h('thead',null,h('tr',null,...['Day','Date','Inst.','Paid','Mode'].map(x=>h('th',{scope:'col'},x)))),h('tbody',null,...(filteredRows.length?filteredRows.map(row=>h('tr',{key:row.day},h('td',null,row.day),h('td',null,row.date),h('td',null,money(row.installment)),h('td',{className:row.cls},money(row.paid)),h('td',{className:'schedule-mode-cell'},row.paid>0&&row.modes.length?h('span',{className:'schedule-mode-pill'},row.modes.join(', ')):'—'))):[h('tr',{key:'empty'},h('td',{colSpan:5,className:'schedule-empty'},'No matching entries'))]))))];
  }
  const fmtDate=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
  const startDate=new Date(date.getFullYear(),date.getMonth(),date.getDate()-covered);
  const endDate=new Date(date.getFullYear(),date.getMonth(),date.getDate()+(duration-covered));
  const lastPaidDate=accountRows[0]?.date?fmtDate(new Date(accountRows[0].date+'T12:00:00')):'No payments';
  return [heading,
   h('article',{className:'record loan-profile loan-profile-compact'},
    avatar(opened),
    box('loan-profile-body',
     box('loan-profile-top',h('strong',{className:'profile-customer-id'},opened.customer),h('strong',null,opened.name)),
     renderLocation(opened),
     h('small',{className:'location-line'},h('b',{className:'location-label'},'Mob : '),opened.mobile))),
   box('record loan-id-card',
    box('loan-id-left',h('small',null,loan?'Loan ID':'Chit ID'),h('strong',{className:'loan-id-value'},[opened.group,opened.id].filter(Boolean).join(' · '))),
    h('span',{className:'pill loan-id-pill'},opened.period),
    box('loan-id-right',
     opened.period==='Weekly'&&weeklyDays[opened.id]!=null&&h('strong',{className:'loan-id-day'},weekDayNames[weeklyDays[opened.id]]),
     opened.period==='Monthly'&&monthlyDays[opened.id]!=null&&h('strong',{className:'loan-id-day'},'Day '+monthlyDays[opened.id]))),
   h('h2',{className:'section-heading-sm'},'Summary'),
   box('metrics loan-summary-metrics',
    box('metric-principal',h('small',null,loan?'Loan amount':'Chit amount'),h('strong',null,money(opened.target))),
    box('',h('small',null,'Total days'),h('strong',null,duration)),
    box('metric-rate',h('small',null,'Per day'),h('strong',null,money(installment)))),
   box('metrics loan-dates-metrics',
    box('',h('small',null,loan?'Loan start date':'Start date'),h('strong',null,fmtDate(startDate))),
    box('',h('small',null,loan?'Loan end date':'End date'),h('strong',null,fmtDate(endDate))),
    box('',h('small',null,'Last paid date'),h('strong',null,lastPaidDate))),
   h('article',{className:'record collection-meta loan-balance-meta'},
    box('',h('small',null,loan?'Loan':'Chit'),h('strong',{className:'loan-principal-val'},money(opened.target)),h('small',{className:'meta-days'},dayCount(duration))),
    box('loan-received-col',h('small',null,'Paid'),h('strong',{className:'loan-settled'},money(paid)),h('small',{className:'meta-days'},dayCount(covered))),
    box('',h('small',null,'Balance'),h('strong',{className:balance?'loan-balance':'loan-settled'},money(balance)),h('small',{className:'meta-days'},dayCount(remainingDays)))),
   h('h2',{className:'section-heading-sm'},'Overdue'),
   box('overdue-bar '+(overdue>0&&balance>0?'is-overdue':'is-clear'),
    h('strong',{className:'overdue-bar-days'},overdue>0&&balance>0?dayCount(overdue):'0 days'),
    h('strong',{className:'overdue-bar-amount'},overdue>0&&balance>0?money(pending):money(0))),
   balance>0&&h('form',{className:'record form collection-form',onSubmit:savePayment},h('input',{name:'amount',type:'number',min:1,max:balance,required:true,inputMode:'numeric','aria-label':'Collection amount',value:paymentAmount,onChange:e=>setPaymentAmount(e.target.value),placeholder:'Enter amount (₹)'}),
    h('fieldset',null,h('legend',null,'Payment mode'),box('payment-options',...paymentModes.map((m,i)=>h('label',{key:m},h('input',{type:'radio',name:'mode',value:m,defaultChecked:i===0}),h('span',{className:'mode-emoji','aria-hidden':true},({Cash:'💵',GPay:'📱',PhonePe:'📲',UPI:'⚡',Bank:'🏦'})[m]??''),h('span',null,m))))),
    h('input',{name:'remarks',className:'collection-remarks-input','aria-label':'Add remarks',placeholder:'Add remarks'}),h('button',{className:'primary collection-submit'},'Submit'))];
 }
 const inReportStatus=(entry,filter)=>filter==='All'||(filter==='Pending'?entry.due>0:entry.due===0);
 const reportVisible=report.filter(entry=>match({...entry.account,location:accountLocation(entry.account)},query)&&inReportStatus(entry,status));
 const reportCards=entries=>entries.map(({account,due,collected,rate})=>h('button',{type:'button',className:'record report-account',key:account.id,onClick:()=>showAccount(account)},
  box('recordline',h('strong',null,account.group||account.id),h('span',{className:'pill'},period==='Weekly'?'Weekly · '+reportDate.toLocaleDateString('en-IN',{weekday:'short'}):account.period)),
  h('small',null,account.name+' · '+account.customer+' · '+account.mobile),
  metrics(type==='Loan'?[['Loan amount',money(account.target)],['Target / due',money(due),'overdue'],['Balance',money(remaining(account))]]:[['Daily rate',money(rate),'paid'],['Chit value',money(account.target)],['Paid amount',money(collected),'paid']]),
  h('span',{className:'report-action'},due?'Collect & view details':'View details')
 ));
 const input=(label,key,props={})=>h('label',null,label,h('input',{...props,value:draft[key]??props.defaultValue??'',defaultValue:undefined,onChange:e=>G({...draft,[key]:e.target.value})}));
 let content;
 if(opened){content=accountDetail()}
 else if(customer){
  const loanList=tab!=='Chit Fund';
  const linked=accounts.filter(a=>a.customer===customer.id&&a.type===(loanList?'Loan':'Chit Fund')&&remaining(a)>0);
  content=[box('detailhead account-toolbar',backButton('Back to search',()=>openCustomer(null)),box('toolbar-heading',h('h1',null,loanList?'Customer loans':'Chit Accounts & Tickets'),netBadge)),h('article',{className:'record customer-overview'},avatar(customer),box('grow',box('loan-profile-top',h('strong',{className:'profile-customer-id'},customer.id),h('strong',null,customer.name)),renderLocation(customer),h('small',{className:'location-line'},h('b',{className:'location-label'},'Mob : '),customer.mobile))),linked.length?customerAccountList(linked):empty('No active accounts','This customer has no active accounts in this section.')];
 }else if(tab==='Loan'||tab==='Chit Fund'){
  const title=tab==='Loan'?'Loan Collection':'Chit Fund';
  if(view==='Queue'){
   content=[hero(title,'Offline queue'),h('h2',null,'Saved on this device'),
    h('p',{className:'queue-note'},'Server sync requires a connected AMC backend.'),
    pendingSync.length?pendingSync.map(row=>{
     const account=accounts.find(a=>a.id===row.account);
     return h('article',{className:'record',key:row.id},
      box('recordline',avatar(account),box('grow',h('strong',null,account.name),h('small',null,account.id+' · '+row.mode)),h('b',null,money(row.amount))),
      box('recordline',h('small',null,row.date),h('span',{className:'pill'},'Saved locally')));
    }):empty('Queue is empty','New collections saved on this device will appear here.')];
  }else if(view==='History'){
   const visible=onDate.filter(r=>mode==='All'||(mode==='GPay'?r.mode!=='Cash':r.mode===mode));
   const modeFilterCards=box('mode-filter-cards',...[
    ['All','All',onDate],
    ['Cash','Cash',onDate.filter(r=>r.mode==='Cash')],
    ['GPay','Digital',onDate.filter(r=>r.mode!=='Cash')]
   ].map(([key,label,list])=>h('button',{type:'button',key,className:'mode-filter-card'+(mode===key?' chosen':''),'aria-pressed':mode===key,onClick:()=>M(key)},
    h('span',{className:'mode-filter-label'},label+' ('+list.length+')'),
    h('strong',{className:'mode-filter-amount'},money(total(list))))));
   content=[hero(tab==='Loan'?'Loan History':'Chit History',null),box('history-date-row',toggle([[yesterday,'Yesterday'],[today,'Today']],stamp,D),h('span',{className:'history-staff'},h('b',null,'Staff : '),'Harish · Arjun')),modeFilterCards,visible.length?transactions(visible):empty('No collections','No records match this selection.')];
  }else if(view==='QR'){
   content=[hero(title,'QR lookup'),h(QrScanner,{onMatch:value=>{Q(value);U(value);V('');N('')}})];
  }else{
   const results=accounts.filter(a=>a.type===tab&&match({...a,location:accountLocation(a)},term));
   content=[hero(title,h('span',{className:'hero-meta'},h('span',null,h('b',null,'Employee : '),'Harish'),h('span',null,h('b',null,'Sub Employee : '),'Arjun'),h('span',null,h('b',null,'Area : '),'Palakkad')),h('span',{className:'hero-date'},h('span',{'aria-hidden':true},'📅 '),date.toLocaleDateString('en-IN',{dateStyle:'medium'})+' · '+date.toLocaleDateString('en-IN',{weekday:'long'}))),box('actions',...[
    ['📷','Scan QR','Client / account',()=>{Q('');U('');V('QR');N('')}],
    ['📜',tab==='Loan'?'Loan History':'Chit History','',()=>{D(today);M('All');V('History');N('')}],
    ['🔄','Queue',pendingSync.length+' saved',()=>{V('Queue');N('');window.scrollTo(0,0)}]
   ].map(([icon,label,sub,fn])=>h('button',{key:label,onClick:fn},box('actionicon',icon),h('strong',null,label),label==='Queue'&&h('small',null,sub)))),search(tab==='Loan'?'Name, mobile, customer or loan ID':'Customer, group number or chit ID',tab==='Loan'),term.trim()?(results.length?box('demo-grid',...customerSearchCards(results)):empty('No matching accounts','Try a different name, place, mobile number or ID.')):null,!term.trim()&&box('demo-section',box('demo-heading',h('h2',null,tab==='Loan'?'Demo loan accounts':'Demo chit tickets'),h('small',null,'Fictional records')),...demoLoans.filter(a=>a.type===tab).slice(0,1).map(demoCustomerCard))];
  }
 }else if(tab==='Reports'){
  content=[hero(type+' Reports',period==='Older'?'Scheduled recovery':reportDate.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})),toggle([['Chit Fund','Chit Fund'],['Loan','Loan']],type,Y),toggle([['Weekly','Weekly'],['Monthly','Monthly'],['Older',type==='Loan'?'Old Loans':'Old Group']],period,value=>{P(value);J(value==='Weekly'?date.getDay():date.getDate())}),period!=='Older'&&box('daystrip',...(period==='Weekly'?['Sun','Mon','Tue','Wed','Thu','Fri','Sat']:Array.from({length:31},(_,i)=>i+1)).map((label,i)=>{const value=period==='Weekly'?i:label;return button(label,()=>J(value),day===value?'chosen':'')})),metrics([[type==='Loan'?'Total loans':'Total chits',report.length],['Target / due',money(report.reduce((sum,entry)=>sum+entry.due,0)),'overdue'],['Collected',money(report.reduce((sum,entry)=>sum+entry.collected,0)),'paid']]),toggle(['Pending','Collected','All'].map(s=>[s,s+' ('+report.filter(entry=>inReportStatus(entry,s)).length+')']),status,F),search('Search within report'),reportVisible.length?reportCards(reportVisible):empty('No matching accounts','Choose a different day, schedule or status.')];
 }else if(tab==='Customer'){
  if(view==='New'){
   const steps=['Customer','Nominee','Guardian & Docs'];
   const update=(key,value)=>G(current=>({...current,[key]:value}));
   const section=(title,...fields)=>h('section',{className:'customer-fields'},h('h2',null,title),...fields);
   const select=(label,key,options,onSelect=value=>update(key,value),props={})=>h('label',null,label,
    h('select',{...props,value:draft[key]??'',onChange:e=>onSelect(e.target.value)},
     h('option',{value:''},'Select'),...options.map(([value,text])=>h('option',{key:value,value},text))));
   const customerOptions=customers.map(c=>[c.id,c.name+' · '+c.id]);
   const address=(label,key)=>h('label',null,label,h('textarea',{rows:2,value:draft[key]??'',onChange:e=>update(key,e.target.value)}));
   const phone=(label,key)=>input(label,key,{type:'tel',inputMode:'numeric',maxLength:10});
   async function choosePhoto(event,key){
    const file=event.target.files?.[0];
    event.target.value='';
    if(!file||photoBusy)return;
    setPhotoBusy(true);N('');
    try{update(key,await customerPhoto(file));}
    catch{N('Could not open that photo. Try a JPG or PNG image.');}
    finally{setPhotoBusy(false);}
   }
   const photoPicker=(key,label)=>box('customer-photo-control',
    draft[key]&&h('img',{src:draft[key],alt:label+' preview'}),
    h('label',{className:'customer-photo-picker'},h('input',{type:'file',accept:'image/*',disabled:photoBusy,onChange:e=>choosePhoto(e,key)}),
     h('span',null,draft[key]?label.replace(/^(?:\+ )?Add /,'Change '):label)),
    draft[key]&&button('Remove',()=>update(key,undefined),'remove-photo'));
   function locate(){
    if(photoBusy)return;
    if(!navigator.geolocation){N('Location is unavailable. Paste a map link instead.');return;}
    setPhotoBusy(true);N('Getting current location…');
    navigator.geolocation.getCurrentPosition(({coords})=>{
     update('locationLink','https://www.google.com/maps?q='+coords.latitude+','+coords.longitude);
     N('Location link added.');setPhotoBusy(false);
    },()=>{N('Could not get location. Paste a map link instead.');setPhotoBusy(false);},{timeout:8000});
   }
   async function addDocuments(event,key){
    const files=Array.from(event.target.files??[]);
    event.target.value='';
    if(!files.length||photoBusy)return;
    const previous=draft[key]??[];
    if(previous.length+files.length>4||files.some(file=>file.size>256*1024)){
     N('Choose up to four files per section, 256 KB each.');return;
    }
    setPhotoBusy(true);N('');
    try{
     const documents=await Promise.all(files.map(file=>new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve({name:file.name,data:reader.result});
      reader.onerror=reject;reader.readAsDataURL(file);
     })));
     update(key,[...previous,...documents]);
    }catch{N('Could not add the selected documents.');}
    finally{setPhotoBusy(false);}
   }
   const docs=(label,key)=>box('customer-docs',
    h('label',null,label+' ('+(draft[key]?.length??0)+')',h('input',{type:'file',multiple:true,accept:'image/*,.pdf',disabled:photoBusy,onChange:e=>addDocuments(e,key)})),
    ...(draft[key]??[]).map((doc,i)=>h('div',{className:'recordline',key:i},h('small',null,doc.name),button('Remove',()=>update(key,draft[key].filter((_,index)=>index!==i)),'remove-photo'))));
   const sameGuardian=draft.guardianSameAsReferrer??true;
   const nominee=(value)=>{
    const found=customers.find(c=>c.id===value);
    G(current=>({...current,nomineeId:value,nominee:found?.name??current.nominee,nomineeMobile:found?.mobile??current.nomineeMobile}));
   };
   content=[box('detailhead account-toolbar',backButton('Back to customer directory',()=>{if(!photoBusy){V('');N('')}}),h('h1',null,'New Customer')),h('form',{className:'record form new-customer-form',onSubmit:e=>{e.preventDefault();if(photoBusy)return;if(!draft.name?.trim()||!/^\d{10}$/.test(draft.mobile??'')){B(0);N('Enter a name and a 10-digit primary mobile number.');return}if(!draft.subArea?.trim()||!draft.address?.trim()){B(0);N('Enter the sub-area and customer address.');return}const item={...draft,name:draft.name.trim(),id:'CUS-'+Date.now(),joining:draft.joining??today,guardianSameAsReferrer:sameGuardian,guardianId:sameGuardian?draft.referrerId:draft.guardianId};if(store('amc-v2-customers',[...added,item],A)){V('');Q(item.name);U(item.name);N('Customer saved on this device.')}}},box('new-customer-identity',input('Customer name *','name'),photoPicker('photo','+ Add photo')),toggle(steps.map((label,i)=>[i,label]),step,B),step===0?[
    section('Customer contact',phone('Primary mobile *','mobile'),phone('Secondary mobile','secondary'),
     select('Gender','gender',[['Male','Male'],['Female','Female'],['Other','Other']]),
     input('Joining date','joining',{type:'date',defaultValue:today}),input('Employee','employee',{defaultValue:'Demo Agent'}),
     input('Status','status',{defaultValue:'Pending'})),
    section('Location and referral',input('Zone assignment','zone'),input('Area','area'),input('Sub-area *','subArea'),select('Referred by','referrerId',customerOptions)),
    section('Address information',address('Customer address *','address'),input('Customer location link','locationLink',{inputMode:'url',placeholder:'Paste a map link'}),h('button',{type:'button',className:'accent',disabled:photoBusy,onClick:locate},'Use current GPS location'))
   ]:step===1?[
    section('Nominee identity',select('Existing customer as nominee','nomineeId',customerOptions,nominee),input('Nominee name','nominee'),
     select('Relationship','relationship',['Spouse','Parent','Child','Sibling','Other'].map(value=>[value,value])),
     h('label',null,'OTP verification',h('input',{disabled:true,placeholder:'Requires verification service'}))),
    section('Nominee contact',phone('Phone number 1','nomineeMobile'),phone('Phone number 2','nomineeSecondary'),phone('Phone number 3','nomineeThird')),
    section('Nominee address',address('Nominee address','nomineeAddress'))
   ]:[
    section('Guardian assignment',h('label',{className:'guardian-referrer'},h('input',{type:'checkbox',checked:sameGuardian,onChange:e=>update('guardianSameAsReferrer',e.target.checked)}),'Same as referrer'),
     sameGuardian?h('small',null,customers.find(c=>c.id===draft.referrerId)?.name??'No referrer selected'):select('Select guardian','guardianId',customerOptions),
     input('Guardian name','guardian'),input('Guardian relationship','guardianRelationship')),
    section('Aadhaar details',input('Aadhaar number','aadhaar',{inputMode:'numeric',maxLength:12,autoComplete:'off'}),photoPicker('aadhaarPhoto','Add Aadhaar photo')),
    section('Document uploads',h('small',null,'Use sample files. Attachments are stored on this device.'),photoPicker('photo','Add customer photo'),photoPicker('nomineePhoto','Add nominee photo'),docs('Customer documents','customerDocuments'),docs('Nominee documents','nomineeDocuments'),input('Document reference','document'))
   ],box('customer-form-actions',h('button',{type:'button',className:'accent',disabled:photoBusy,onClick:()=>{V('');N('')}},'Cancel'),h('button',{className:'primary',disabled:photoBusy},'Save customer')))];
  }else{
   const visible=customers.filter(c=>match({name:c.name,id:c.id,mobile:c.mobile},query));
   const activeLoans=accounts.filter(a=>a.type==='Loan'&&remaining(a)>0).length;
   const activeChits=accounts.filter(a=>a.type==='Chit Fund'&&remaining(a)>0).length;
   content=[
    box('hero customer-directory-hero',
     box('grow',h('h1',null,'Customer Accounts'),h('p',null,customers.length+' registered customers')),
     button('+ Add Customer',()=>{V('New');B(0);G({});N('')},'primary add-customer')),
    metrics([['Customers',customers.length,'principal'],['Active Loans',activeLoans,'paid'],['Active Chits',activeChits,'balance']]),
    search('Name, customer ID or mobile'),
    query.trim()
     ?(visible.length
      ?visible.map(c=>h('article',{className:'record customer-result-card',key:c.id},
       box('recordline',avatar(c),box('grow',h('strong',null,c.name),h('small',null,c.id+' · '+c.mobile),renderLocation(c)),button('View Loans',()=>{openCustomer(c);window.scrollTo(0,0)},'accent')),
       cards(accounts.filter(a=>a.customer===c.id&&a.type==='Chit Fund'))))
      :empty('No matching customers','Check the ID or try a different name.'))
     :box('empty customer-directory-empty',
      box('lens','👥'),
      h('strong',null,'Find a Customer'),
      h('p',null,'Search by name, customer ID, or mobile number to view their loans and chits.'))
   ];
  }
 }else{
  async function chooseAgentPhoto(event){
   const file=event.target.files?.[0];event.target.value='';
   if(!file||photoBusy)return;
   setPhotoBusy(true);N('');
   try{
    const photo=await customerPhoto(file);
    if(store('amc-agent-photo',photo,setAgentPhoto))N('Profile photo updated on this device.');
   }catch{N('Could not open that photo. Try a JPG or PNG image.');}
   finally{setPhotoBusy(false);}
  }
  function refreshLocation(){
   if(!navigator.geolocation){H('Location is unavailable in this browser.');return;}
   H('Requesting location…');
   navigator.geolocation.getCurrentPosition(p=>H(p.coords.latitude.toFixed(4)+' / '+p.coords.longitude.toFixed(4)),()=>H('Location access was unavailable.'),{timeout:8000});
  }
  const setting=(title,description,action)=>box('agent-setting',box('grow',h('strong',null,title),h('small',null,description)),action);
  content=[
   h('section',{className:'agent-identity','aria-label':'Agent profile'},
    box('agent-portrait',avatar({id:'AGT-105',photo:agentPhoto})),
    h('h1',null,'Demo Agent'),h('p',null,'Sample branch'),
    h('label',{className:'customer-photo-picker agent-photo-picker'},
     h('input',{type:'file',accept:'image/*',onChange:chooseAgentPhoto,disabled:photoBusy}),
     h('span',null,photoBusy?'Preparing photo…':agentPhoto?'Change profile photo':'Add profile photo'))),
   h('section',{className:'record agent-settings'},h('h2',null,'Security'),
    setting('Device sign-in','Unlock with your device’s screen lock.',button('Set up passkey',setupPasskey,'accent')),
    authMessage&&h('small',{role:'status'},authMessage)),
   h('section',{className:'record agent-settings'},h('h2',null,'Staff verification'),
    setting('Face verification','Requires the connected staff service.'),
    setting('Official face photos','Requires the connected staff service.')),
   h('section',{className:'record agent-settings'},h('h2',null,'Location'),
    setting('Current location',geo||'Location is requested when you refresh.',button('Refresh',refreshLocation,'accent'))),
   h('button',{type:'button',className:'profile-signout',disabled:photoBusy,onClick:onSignOut},'Sign out')
  ];

 }
 return h(React.Fragment,null,h('header',null,box('header-brand',h('img',{src:'amc.jpg',alt:'AMC'}),box('',h('strong',null,'AMC Chits'),h('span',{className:'brand-tagline header-tagline'},'Growth is life'))),syncBtn),h('main',{className:opened&&historyView?'daywise-history':view==='History'?'daily-history':tab==='Reports'&&!opened?'reports-view':tab==='Customer'&&!customer&&!opened&&view!=='New'?'customer-directory':tab==='Profile'?'agent-profile':undefined},notice&&h('p',{role:'status',className:'notice'},notice),...content.flat(Infinity)),h('nav',{'aria-label':'Main navigation'},...tabs.map((t,i)=>h('button',{key:t,disabled:photoBusy,onClick:()=>switchTab(t),'aria-current':tab===t?'page':undefined},h('span',{'aria-hidden':true},navIcon(i)),t))));
}

function QrScanner({onMatch}){
 const video=React.useRef(null);
 const match=React.useRef(onMatch);
 const finished=React.useRef(false);
 const [attempt,retry]=S(0),[phase,setPhase]=S('starting'),[error,setError]=S(''),[manual,setManual]=S('');
 match.current=onMatch;
 function accept(value,fromQr=true){
  const input=value.trim();
  const key=fromQr?(input.match(/\b(?:(?:CUS|LN|CF)-\d+|PH\d+)\b/i)?.[0]??input):input;
  if(!key||finished.current)return;
  finished.current=true;match.current(key);
 }
 function decodeFrame(source,canvas){
  const width=source.videoWidth||source.width,height=source.videoHeight||source.height;
  if(!width||!height)return;
  const scale=Math.min(1,720/Math.max(width,height));
  canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
  const context=canvas.getContext('2d',{willReadFrequently:true});
  context.drawImage(source,0,0,canvas.width,canvas.height);
  const image=context.getImageData(0,0,canvas.width,canvas.height);
  return globalThis.jsQR(image.data,image.width,image.height)?.data;
 }
 React.useEffect(()=>{
  let stopped=false,stream,timer;
  const player=video.current;
  const stopCamera=()=>{stream?.getTracks().forEach(track=>track.stop());if(player)player.srcObject=null};
  async function start(){
   if(!navigator.mediaDevices?.getUserMedia){
    setPhase('blocked');setError('Camera access needs HTTPS or localhost in a supported browser.');return;
   }
   try{
    stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:720}}});
    if(stopped){stopCamera();return;}
    player.srcObject=stream;await player.play();
    if(stopped)return;
    setPhase('scanning');
    const canvas=document.createElement('canvas');
    timer=setInterval(()=>{
     if(player.readyState<2||finished.current)return;
     try{
      const value=decodeFrame(player,canvas);
      if(value){clearInterval(timer);stopCamera();accept(value);}
     }catch{
      clearInterval(timer);stopCamera();setPhase('blocked');setError('Could not read camera frames. Try a QR photo instead.');
     }
    },180);
   }catch(ex){
    stopCamera();if(stopped)return;
    setPhase('blocked');setError(ex?.name==='NotAllowedError'?'Camera access was denied. Allow it in your browser, then retry.':'Could not open the camera. Try again or use a QR photo.');
   }
  }
  start();
  return ()=>{stopped=true;clearInterval(timer);stopCamera()};
 },[attempt]);
 async function usePhoto(event){
  const file=event.target.files?.[0];event.target.value='';
  if(!file)return;
  let photo;
  try{
   photo=await createImageBitmap(file);
   const value=decodeFrame(photo,document.createElement('canvas'));
   if(value)accept(value);else setError('No QR code found in that photo.');
  }catch{setError('Could not read that photo. Try a clear JPG or PNG.');}
  finally{photo?.close()}
 }
 return h('section',{className:'record qr-scanner'},
  box('qr-preview',h('video',{ref:video,muted:true,playsInline:true,autoPlay:true,'aria-label':'Live camera preview'}),
   phase!=='blocked'&&h('span',{className:'qr-frame','aria-hidden':true}),
   phase==='blocked'&&h('span',{className:'qr-placeholder'},'Camera unavailable')),
  h('p',{role:'status'},error||(phase==='starting'?'Opening camera…':'Place the account QR code inside the frame.')),
  box('qr-actions',phase==='blocked'&&button('Retry camera',()=>{setError('');setPhase('starting');retry(value=>value+1)},'accent'),
   h('label',{className:'customer-photo-picker'},h('input',{type:'file',accept:'image/*',onChange:usePhoto}),h('span',null,'Use QR photo'))),
  h('form',{className:'search',onSubmit:e=>{e.preventDefault();accept(manual,false)}},
   h('input',{value:manual,placeholder:'Customer or account ID','aria-label':'Customer or account ID',onChange:e=>setManual(e.target.value)}),
   h('button',{className:'primary',disabled:!manual.trim()},'Look up'))
 );
}

const passkeyStorage='amc-demo-passkey-v1';
const encode=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes)));
const decode=text=>Uint8Array.from(atob(text),char=>char.charCodeAt(0));

function SignIn(){
 const [signed,setSigned]=S(false);
 const [message,setMessage]=S('');
 const [busy,setBusy]=S(false);
 const [enrolled,setEnrolled]=S(()=>Boolean(load(passkeyStorage,null)));
 const canUsePasskey=location.protocol!=='file:'&&isSecureContext&&Boolean(window.PublicKeyCredential&&navigator.credentials);
 async function deviceSignIn(setup,unlockOnSetup=false){
  if(!canUsePasskey){
   setMessage('Open the app on HTTPS or localhost to use a passkey. You can still open the demo here.');
   return;
  }
  setBusy(true);
  setMessage('');
  try{
   if(!await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable()){
    setMessage('Set up a screen lock or biometric sign-in on this device first.');
    return;
   }
   const challenge=crypto.getRandomValues(new Uint8Array(32));
   if(setup){
    const credential=await navigator.credentials.create({publicKey:{
     challenge,rp:{name:'AMC Chits Demo',id:location.hostname},
     user:{id:crypto.getRandomValues(new Uint8Array(32)),name:'demo-agent',displayName:'AMC Demo Agent'},
     pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],
     authenticatorSelection:{authenticatorAttachment:'platform',residentKey:'preferred',userVerification:'required'},
     attestation:'none',timeout:60000
    }});
    if(!credential)throw Error('No credential');
    localStorage.setItem(passkeyStorage,JSON.stringify(encode(credential.rawId)));
    setEnrolled(true);
    if(unlockOnSetup){setSigned(true)}else{setMessage('Passkey ready. Sign out to try Face ID unlock.');}
   }else{
    const id=load(passkeyStorage,null);
    if(!id){setMessage('Open the demo, then set up a passkey in Profile.');return;}
    const credential=await navigator.credentials.get({publicKey:{
     challenge,rpId:location.hostname,allowCredentials:[{id:decode(id),type:'public-key',transports:['internal']}],
     userVerification:'required',timeout:60000
    }});
    if(!credential||encode(credential.rawId)!==id)throw Error('Wrong credential');
    const authData=new Uint8Array(credential.response.authenticatorData);
    if(!(authData[32]&4))throw Error('User verification required');
    setSigned(true);
   }
  }catch{
   setMessage(setup?'Passkey setup ended. Check your device settings and try again.':'Device sign-in ended. Try again or open the demo.');
  }finally{setBusy(false)}
 }
 if(signed)return h(App,{onSignOut:()=>{setSigned(false);setMessage('');window.scrollTo(0,0)},setupPasskey:()=>{if(!busy)deviceSignIn(true)},authMessage:message});
 return h('main',{className:'login'},h('section',{className:'record login-card'},
  h('img',{src:'amc.jpg',alt:'AMC',width:54,height:54}),
  h('span',{className:'brand-tagline'},'Growth is life'),
  h('h1',null,'Sign in to AMC Chits'),
  h('p',null,'Collections workspace'),
  h('button',{type:'button',className:'primary',disabled:busy,onClick:()=>deviceSignIn(!enrolled,true)},busy?'Waiting for device…':enrolled?'Unlock with Face ID':'Set up Face ID unlock'),
  !enrolled&&h('button',{type:'button',className:'accent',disabled:busy,onClick:()=>{setMessage('');setSigned(true)}},'Open demo'),
  h('small',null,canUsePasskey?'Your device chooses face recognition, password, or face lock.':'Face ID unlock needs HTTPS or localhost. The offline file supports demo mode.'),
  message&&h('p',{role:'status',className:'notice'},message)
 ));
}
ReactDOM.createRoot(document.getElementById('root')).render(h(SignIn));
