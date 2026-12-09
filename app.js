/* fsrs.js */
(()=>{var K=Object.defineProperty;var V=(n,t,e)=>t in n?K(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var _=(n,t,e)=>V(n,typeof t!="symbol"?t+"":t,e);var G=class n extends Error{constructor(t="FSRS Error"){var e;super(t),this.name="FSRSError",(e=Error.captureStackTrace)==null||e.call(Error,this,n)}},f=class n extends G{constructor(t){var e;super(t),this.name="FSRSValidationError",(e=Error.captureStackTrace)==null||e.call(Error,this,n)}},h=(n=>(n[n.New=0]="New",n[n.Learning=1]="Learning",n[n.Review=2]="Review",n[n.Relearning=3]="Relearning",n))(h||{}),o=(n=>(n[n.Manual=0]="Manual",n[n.Again=1]="Again",n[n.Hard=2]="Hard",n[n.Good=3]="Good",n[n.Easy=4]="Easy",n))(o||{}),d=class n{static card(t){return{...t,state:n.state(t.state),due:n.time(t.due),last_review:t.last_review?n.time(t.last_review):void 0}}static rating(t){if(typeof t=="string"){let e=t.charAt(0).toUpperCase(),s=t.slice(1).toLowerCase(),i=o[`${e}${s}`];if(i===void 0)throw new f(`Invalid rating:[${t}]`);return i}else if(typeof t=="number")return t;throw new f(`Invalid rating:[${t}]`)}static state(t){if(typeof t=="string"){let e=t.charAt(0).toUpperCase(),s=t.slice(1).toLowerCase(),i=h[`${e}${s}`];if(i===void 0)throw new f(`Invalid state:[${t}]`);return i}else if(typeof t=="number")return t;throw new f(`Invalid state:[${t}]`)}static time(t){if(t instanceof Date)return t;let e=new Date(t);if(typeof t=="object"&&t!==null&&!Number.isNaN(Date.parse(t)||+e))return e;if(typeof t=="string"){let s=Date.parse(t);if(Number.isNaN(s))throw new f(`Invalid date:[${t}]`);return new Date(s)}else if(typeof t=="number")return new Date(t);throw new f(`Invalid date:[${t}]`)}static review_log(t){return{...t,due:n.time(t.due),rating:n.rating(t.rating),state:n.state(t.state),review:n.time(t.review)}}};/* istanbul ignore next -- @preserve */Date.prototype.scheduler=function(n,t){return p(this,n,t)};/* istanbul ignore next -- @preserve */Date.prototype.diff=function(n,t){return M(this,n,t)};/* istanbul ignore next -- @preserve */Date.prototype.format=function(){return J(this)};/* istanbul ignore next -- @preserve */Date.prototype.dueFormat=function(n,t,e){return Q(this,n,t,e)};function p(n,t,e){return new Date(e?d.time(n).getTime()+t*24*60*60*1e3:d.time(n).getTime()+t*60*1e3)}function M(n,t,e){if(!n||!t)throw new f("Invalid date");let s=d.time(n).getTime()-d.time(t).getTime(),i=0;switch(e){case"days":i=Math.floor(s/(1440*60*1e3));break;case"minutes":i=Math.floor(s/(60*1e3));break}return i}function J(n){let t=d.time(n),e=t.getFullYear(),s=t.getMonth()+1,i=t.getDate(),r=t.getHours(),a=t.getMinutes(),l=t.getSeconds();return`${e}-${N(s)}-${N(i)} ${N(r)}:${N(a)}:${N(l)}`}function N(n){return n<10?`0${n}`:`${n}`}var H=[60,60,24,31,12],z=["second","min","hour","day","month","year"];function Q(n,t,e,s=z){n=d.time(n),t=d.time(t),s.length!==z.length&&(s=z);let i=n.getTime()-t.getTime(),r=0;for(i/=1e3,r=0;r<H.length&&!(i<H[r]);r++)i/=H[r];return`${Math.floor(i)}${e?s[r]:""}`}/* istanbul ignore next -- @preserve *//* istanbul ignore next -- @preserve *//* istanbul ignore next -- @preserve */var tt=Object.freeze([o.Again,o.Hard,o.Good,o.Easy]),et=[{start:2.5,end:7,factor:.15},{start:7,end:20,factor:.1},{start:20,end:1/0,factor:.05}];function st(n,t,e){let s=1;for(let a of et)s+=a.factor*Math.max(Math.min(n,a.end)-a.start,0);n=Math.min(n,e);let i=Math.max(2,Math.round(n-s)),r=Math.min(Math.round(n+s),e);return n>t&&(i=Math.max(i,t+1)),i=Math.min(i,r),{min_ivl:i,max_ivl:r}}function x(n,t,e){return Math.min(Math.max(n,t),e)}function w(n,t){let e=10**t;return Math.round(n*e)/e}function it(n,t){let e=Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate()),s=Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate());return Math.floor((s-e)/864e5)}var nt=n=>{let t=n.slice(-1),e=parseInt(n.slice(0,-1),10);if(Number.isNaN(e)||!Number.isFinite(e)||e<0)throw new f(`Invalid step value: ${n}`);switch(t){case"m":return e;case"h":return e*60;case"d":return e*1440;default:throw new f(`Invalid step unit: ${n}, expected m/h/d`)}},rt=(n,t,e)=>{let s=t===h.Relearning||t===h.Review?n.relearning_steps:n.learning_steps,i=s.length;if(i===0||e>=i)return{};let r=s[0],a=nt,l=()=>a(r),c=()=>{if(i===1)return Math.round(a(r)*1.5);let y=s[1];return Math.round((a(r)+a(y))/2)},u=y=>y<0||y>=i?null:s[y],m=y=>a(y),g={},v=u(Math.max(0,e));if(t===h.Review)return g[o.Again]={scheduled_minutes:a(v),next_step:0},g;{g[o.Again]={scheduled_minutes:l(),next_step:0},g[o.Hard]={scheduled_minutes:c(),next_step:e};let y=u(e+1);if(y){let A=m(y);A&&(g[o.Good]={scheduled_minutes:Math.round(A),next_step:e+1})}}return g};function at(){let n=this.review_time.getTime(),t=this.current.reps,e=this.current.difficulty*this.current.stability;return`${n}_${t}_${e}`}var T=(n=>(n.SCHEDULER="Scheduler",n.LEARNING_STEPS="LearningSteps",n.SEED="Seed",n))(T||{}),D=class{constructor(t,e,s,i){_(this,"last");_(this,"current");_(this,"review_time");_(this,"next",new Map);_(this,"algorithm");_(this,"strategies");_(this,"elapsed_days",0);this.algorithm=s,this.last=d.card(t),this.current=d.card(t),this.review_time=d.time(e),this.strategies=i,this.init()}checkGrade(t){if(!Number.isFinite(t)||t<1||t>4)throw new f(`Invalid grade "${t}",expected 1-4`)}init(){let{state:t,last_review:e}=this.current,s=0;t!==h.New&&e&&(s=it(e,this.review_time)),this.current.last_review=this.review_time,this.elapsed_days=s,this.current.elapsed_days=s,this.current.reps+=1;let i=at;if(this.strategies){let r=this.strategies.get(T.SEED);r&&(i=r)}this.algorithm.seed=i.call(this)}preview(){return{[o.Again]:this.review(o.Again),[o.Hard]:this.review(o.Hard),[o.Good]:this.review(o.Good),[o.Easy]:this.review(o.Easy),[Symbol.iterator]:this.previewIterator.bind(this)}}*previewIterator(){for(let t of tt)yield this.review(t)}review(t){let{state:e}=this.last,s;switch(this.checkGrade(t),e){case h.New:s=this.newState(t);break;case h.Learning:case h.Relearning:s=this.learningState(t);break;case h.Review:s=this.reviewState(t);break}return s}buildLog(t){let{last_review:e,due:s,elapsed_days:i}=this.last;return{rating:t,state:this.current.state,due:e||s,stability:this.current.stability,difficulty:this.current.difficulty,elapsed_days:this.elapsed_days,last_elapsed_days:i,scheduled_days:this.current.scheduled_days,learning_steps:this.current.learning_steps,review:this.review_time}}},k=class{constructor(t){_(this,"c");_(this,"s0");_(this,"s1");_(this,"s2");let e=lt();this.c=1,this.s0=e(" "),this.s1=e(" "),this.s2=e(" "),t==null&&(t=Date.now()),this.s0-=e(t),this.s0<0&&(this.s0+=1),this.s1-=e(t),this.s1<0&&(this.s1+=1),this.s2-=e(t),this.s2<0&&(this.s2+=1)}next(){let t=2091639*this.s0+this.c*23283064365386963e-26;return this.s0=this.s1,this.s1=this.s2,this.c=t|0,this.s2=t-this.c,this.s2}set state(t){this.c=t.c,this.s0=t.s0,this.s1=t.s1,this.s2=t.s2}get state(){return{c:this.c,s0:this.s0,s1:this.s1,s2:this.s2}}};function lt(){let n=4022871197;return function(e){e=String(e);for(let s=0;s<e.length;s++){n+=e.charCodeAt(s);let i=.02519603282416938*n;n=i>>>0,i-=n,i*=n,n=i>>>0,i-=n,n+=i*4294967296}return(n>>>0)*23283064365386963e-26}}function ot(n){let t=new k(n),e=()=>t.next();return e.int32=()=>t.next()*4294967296|0,e.double=()=>e()+(e()*2097152|0)*11102230246251565e-32,e.state=()=>t.state,e.importState=s=>(t.state=s,e),e}var ct="5.4.2",ht=.9,ut=36500,dt=!1,F=!0,_t=Object.freeze(["1m","10m"]),ft=Object.freeze(["10m"]),xt=`v${ct} using FSRS-6.0`,b=.001;var L=100,j=.5,gt=.1542,Y=Object.freeze([.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,gt]),W=2,mt=(n,t=F)=>[[b,L],[b,L],[b,L],[b,L],[1,10],[.001,4],[.001,4],[.001,.75],[0,4.5],[0,.8],[.001,3.5],[.001,5],[.001,.25],[.001,.9],[0,4],[0,1],[1,6],[0,n],[0,n],[t?.01:0,.8],[.1,.8]],S=(n,t,e=F)=>{let s=mt(W,e).slice(0,n.length);if(Math.max(0,t)>1){let i=x(n[11]||0,s[11][0],s[11][1]),r=x(n[13]||0,s[13][0],s[13][1]),a=x(n[14]||0,s[14][0],s[14][1]),l=-(Math.log(i)+Math.log(Math.pow(2,r)-1)+a*.3)/t,c=x(w(Math.sqrt(Math.max(l,0)),8),.01,W);s[17]&&(s[17]=[s[17][0],c]),s[18]&&(s[18]=[s[18][0],c])}return s.map(([i,r],a)=>x(n[a]||0,i,r))};var O=(n,t=0,e=F)=>{if(n===void 0)return[...Y];switch(n.length){case 21:return S(Array.from(n),t,e);case 19:return console.debug("[FSRS-6]auto fill w from 19 to 21 length"),S(Array.from(n),t,e).concat([0,j]);case 17:{let s=S(Array.from(n),t,e);return s[4]=+(s[5]*2+s[4]).toFixed(8),s[5]=+(Math.log(s[5]*3+1)/3).toFixed(8),s[6]=+(s[6]+.5).toFixed(8),console.debug("[FSRS-6]auto fill w from 17 to 21 length"),s.concat([0,0,0,j])}default:return console.warn("[FSRS]Invalid parameters length, using default parameters"),[...Y]}},yt=n=>{var r,a;let t=Array.isArray(n==null?void 0:n.learning_steps)?n.learning_steps:_t,e=Array.isArray(n==null?void 0:n.relearning_steps)?n.relearning_steps:ft,s=(r=n==null?void 0:n.enable_short_term)!=null?r:F,i=O(n==null?void 0:n.w,e.length,s);return{request_retention:(n==null?void 0:n.request_retention)||ht,maximum_interval:(n==null?void 0:n.maximum_interval)||ut,w:i,enable_fuzz:(a=n==null?void 0:n.enable_fuzz)!=null?a:dt,enable_short_term:s,learning_steps:t,relearning_steps:e}};function I(n,t){let e={due:n?d.time(n):new Date,stability:0,difficulty:0,elapsed_days:0,scheduled_days:0,reps:0,lapses:0,learning_steps:0,state:h.New,last_review:void 0};return t&&typeof t=="function"?t(e):e}var Z=n=>{let t=typeof n=="number"?-n:-n[20],e=Math.exp(Math.pow(t,-1)*Math.log(.9))-1;return{decay:t,factor:w(e,8)}};function C(n,t,e){let{decay:s,factor:i}=Z(n);return w(Math.pow(1+i*t/e,s),8)}var U=class{constructor(t){_(this,"param");_(this,"intervalModifier");_(this,"_seed");_(this,"prepare_parameters",t=>{let e=yt(t);return e.w=S(Array.from(e.w),e.relearning_steps.length,e.enable_short_term),e});_(this,"forgetting_curve");this.param=new Proxy(this.prepare_parameters(t),this.params_handler_proxy()),this.intervalModifier=this.calculate_interval_modifier(this.param.request_retention),this.forgetting_curve=C.bind(this,this.param.w)}get interval_modifier(){return this.intervalModifier}set seed(t){this._seed=t}calculate_interval_modifier(t){if(t<=0||t>1)throw new f("Requested retention rate should be in the range (0,1]");let{decay:e,factor:s}=Z(this.param.w);return w((Math.pow(t,1/e)-1)/s,8)}get parameters(){return this.param}set parameters(t){this.update_parameters(t)}params_handler_proxy(){let t=this;return{set:function(e,s,i){return s==="request_retention"&&Number.isFinite(i)?t.intervalModifier=t.calculate_interval_modifier(Number(i)):s==="w"&&(i=O(i,e.relearning_steps.length,e.enable_short_term),i=S(Array.from(i),e.relearning_steps.length,e.enable_short_term),t.forgetting_curve=C.bind(this,i),t.intervalModifier=t.calculate_interval_modifier(Number(e.request_retention))),Reflect.set(e,s,i),!0}}}update_parameters(t){let e=this.prepare_parameters(t);for(let s in e){let i=s;this.param[i]=e[i]}}init_stability(t){return Math.max(this.param.w[t-1],.1)}init_difficulty(t){let e=this.param.w,s=e[4]-Math.exp((t-1)*e[5])+1;return w(s,8)}apply_fuzz(t,e){if(!this.param.enable_fuzz||t<2.5)return Math.round(t);let i=ot(this._seed)(),{min_ivl:r,max_ivl:a}=st(t,e,this.param.maximum_interval);return Math.floor(i*(a-r+1)+r)}next_interval(t,e){let s=Math.min(Math.max(1,Math.round(t*this.intervalModifier)),this.param.maximum_interval);return this.apply_fuzz(s,e)}linear_damping(t,e){return w(t*(10-e)/9,8)}next_difficulty(t,e){let s=-this.param.w[6]*(e-3),i=t+this.linear_damping(s,t);return x(this.mean_reversion(this.init_difficulty(o.Easy),i),1,10)}mean_reversion(t,e){let s=this.param.w;return w(s[7]*t+(1-s[7])*e,8)}next_recall_stability(t,e,s,i){let r=this.param.w,a=o.Hard===i?r[15]:1,l=o.Easy===i?r[16]:1;return w(x(e*(1+Math.exp(r[8])*(11-t)*Math.pow(e,-r[9])*(Math.exp((1-s)*r[10])-1)*a*l),b,36500),8)}next_forget_stability(t,e,s){let i=this.param.w;return w(x(i[11]*Math.pow(t,-i[12])*(Math.pow(e+1,i[13])-1)*Math.exp((1-s)*i[14]),b,36500),8)}next_short_term_stability(t,e){let s=this.param.w,i=Math.pow(t,-s[19])*Math.exp(s[17]*(e-3+s[18])),r=e>=o.Hard?Math.max(i,1):i;return w(x(t*r,b,36500),8)}next_state(t,e,s,i){let{difficulty:r,stability:a}=t!=null?t:{difficulty:0,stability:0};if(e<0)throw new f(`Invalid delta_t "${e}"`);if(s<0||s>4)throw new f(`Invalid grade "${s}"`);if(r===0&&a===0)return{difficulty:x(this.init_difficulty(s),1,10),stability:this.init_stability(s)};if(s===0)return{difficulty:r,stability:a};if(r<1||a<b)throw new f(`Invalid memory state { difficulty: ${r}, stability: ${a} }`);let l=this.param.w;i=typeof i=="number"?i:this.forgetting_curve(e,a);let c;if(e===0&&this.param.enable_short_term)c=this.next_short_term_stability(a,s);else if(s===1){let m=this.next_forget_stability(r,a,i),[g,v]=[0,0];this.param.enable_short_term&&(g=l[17],v=l[18]);let y=a/Math.exp(g*v);c=x(w(y,8),b,m)}else c=this.next_recall_stability(r,a,i,s);return{difficulty:this.next_difficulty(r,s),stability:c}}},R=class extends D{constructor(e,s,i,r){super(e,s,i,r);_(this,"learningStepsStrategy");let a=rt;if(this.strategies){let l=this.strategies.get(T.LEARNING_STEPS);l&&(a=l)}this.learningStepsStrategy=a}getLearningInfo(e,s){var c,u,m,g;let i=this.algorithm.parameters;e.learning_steps=e.learning_steps||0;let r=this.learningStepsStrategy(i,e.state,e.learning_steps),a=Math.max(0,(u=(c=r[s])==null?void 0:c.scheduled_minutes)!=null?u:0),l=Math.max(0,(g=(m=r[s])==null?void 0:m.next_step)!=null?g:0);return{scheduled_minutes:a,next_steps:l}}applyLearningSteps(e,s,i){let{scheduled_minutes:r,next_steps:a}=this.getLearningInfo(this.current,s);if(r>0&&r<1440)e.learning_steps=a,e.scheduled_days=0,e.state=i,e.due=p(this.review_time,Math.round(r),!1);else if(e.state=h.Review,r>=1440)e.learning_steps=a,e.due=p(this.review_time,Math.round(r),!1),e.scheduled_days=Math.floor(r/1440);else{e.learning_steps=0;let l=this.algorithm.next_interval(e.stability,this.elapsed_days);e.scheduled_days=l,e.due=p(this.review_time,l,!0)}}newState(e){let s=this.next.get(e);if(s)return s;let i=this.next_ds(this.elapsed_days,e);this.applyLearningSteps(i,e,h.Learning);let r={card:i,log:this.buildLog(e)};return this.next.set(e,r),r}learningState(e){let s=this.next.get(e);if(s)return s;let i=this.next_ds(this.elapsed_days,e);this.applyLearningSteps(i,e,this.last.state);let r={card:i,log:this.buildLog(e)};return this.next.set(e,r),r}reviewState(e){let s=this.next.get(e);if(s)return s;let i=this.elapsed_days,r=this.algorithm.forgetting_curve(i,this.current.stability),a=this.next_ds(i,o.Again,r),l=this.next_ds(i,o.Hard,r),c=this.next_ds(i,o.Good,r),u=this.next_ds(i,o.Easy,r);this.next_interval(l,c,u,i),this.next_state(l,c,u),this.applyLearningSteps(a,o.Again,h.Relearning),a.lapses+=1;let m={card:a,log:this.buildLog(o.Again)},g={card:l,log:super.buildLog(o.Hard)},v={card:c,log:super.buildLog(o.Good)},y={card:u,log:super.buildLog(o.Easy)};return this.next.set(o.Again,m),this.next.set(o.Hard,g),this.next.set(o.Good,v),this.next.set(o.Easy,y),this.next.get(e)}next_ds(e,s,i){let r=this.algorithm.next_state({difficulty:this.current.difficulty,stability:this.current.stability},e,s,i),a=d.card(this.current);return a.difficulty=r.difficulty,a.stability=r.stability,a}next_interval(e,s,i,r){let a,l;a=this.algorithm.next_interval(e.stability,r),l=this.algorithm.next_interval(s.stability,r),a=Math.min(a,l),l=Math.max(l,a+1);let c=Math.max(this.algorithm.next_interval(i.stability,r),l+1);e.scheduled_days=a,e.due=p(this.review_time,a,!0),s.scheduled_days=l,s.due=p(this.review_time,l,!0),i.scheduled_days=c,i.due=p(this.review_time,c,!0)}next_state(e,s,i){e.state=h.Review,e.learning_steps=0,s.state=h.Review,s.learning_steps=0,i.state=h.Review,i.learning_steps=0}},$=class extends D{newState(t){let e=this.next.get(t);if(e)return e;this.current.scheduled_days=0,this.current.elapsed_days=0;let s=0,i=this.next_ds(s,o.Again),r=this.next_ds(s,o.Hard),a=this.next_ds(s,o.Good),l=this.next_ds(s,o.Easy);return this.next_interval(i,r,a,l,s),this.next_state(i,r,a,l),this.update_next(i,r,a,l),this.next.get(t)}next_ds(t,e,s){let i=this.algorithm.next_state({difficulty:this.current.difficulty,stability:this.current.stability},t,e,s),r=d.card(this.current);return r.difficulty=i.difficulty,r.stability=i.stability,r}learningState(t){return this.reviewState(t)}reviewState(t){let e=this.next.get(t);if(e)return e;let s=this.elapsed_days,i=this.algorithm.forgetting_curve(s,this.current.stability),r=this.next_ds(s,o.Again,i),a=this.next_ds(s,o.Hard,i),l=this.next_ds(s,o.Good,i),c=this.next_ds(s,o.Easy,i);return this.next_interval(r,a,l,c,s),this.next_state(r,a,l,c),r.lapses+=1,this.update_next(r,a,l,c),this.next.get(t)}next_interval(t,e,s,i,r){let a,l,c,u;a=this.algorithm.next_interval(t.stability,r),l=this.algorithm.next_interval(e.stability,r),c=this.algorithm.next_interval(s.stability,r),u=this.algorithm.next_interval(i.stability,r),a=Math.min(a,l),l=Math.max(l,a+1),c=Math.max(c,l+1),u=Math.max(u,c+1),t.scheduled_days=a,t.due=p(this.review_time,a,!0),e.scheduled_days=l,e.due=p(this.review_time,l,!0),s.scheduled_days=c,s.due=p(this.review_time,c,!0),i.scheduled_days=u,i.due=p(this.review_time,u,!0)}next_state(t,e,s,i){t.state=h.Review,t.learning_steps=0,e.state=h.Review,e.learning_steps=0,s.state=h.Review,s.learning_steps=0,i.state=h.Review,i.learning_steps=0}update_next(t,e,s,i){let r={card:t,log:this.buildLog(o.Again)},a={card:e,log:super.buildLog(o.Hard)},l={card:s,log:super.buildLog(o.Good)},c={card:i,log:super.buildLog(o.Easy)};this.next.set(o.Again,r),this.next.set(o.Hard,a),this.next.set(o.Good,l),this.next.set(o.Easy,c)}},q=class{constructor(t){_(this,"fsrs");this.fsrs=t}replay(t,e,s){return this.fsrs.next(t,e,s)}handleManualRating(t,e,s,i,r,a,l){if(typeof e=="undefined")throw new f("reschedule: state is required for manual rating");let c,u;if(e===h.New)c={rating:o.Manual,state:e,due:l!=null?l:s,stability:t.stability,difficulty:t.difficulty,elapsed_days:i,last_elapsed_days:t.elapsed_days,scheduled_days:t.scheduled_days,learning_steps:t.learning_steps,review:s},u=I(s),u.last_review=s;else{if(typeof l=="undefined")throw new f("reschedule: due is required for manual rating");let m=M(l,s,"days");c={rating:o.Manual,state:t.state,due:t.last_review||t.due,stability:t.stability,difficulty:t.difficulty,elapsed_days:i,last_elapsed_days:t.elapsed_days,scheduled_days:t.scheduled_days,learning_steps:t.learning_steps,review:s},u={...t,state:e,due:l,last_review:s,stability:r||t.stability,difficulty:a||t.difficulty,elapsed_days:i,scheduled_days:m,reps:t.reps+1}}return{card:u,log:c}}reschedule(t,e){let s=[],i=I(t.due);for(let r of e){let a;if(r.review=d.time(r.review),r.rating===o.Manual){let l=0;i.state!==h.New&&i.last_review&&(l=M(r.review,i.last_review,"days")),a=this.handleManualRating(i,r.state,r.review,l,r.stability,r.difficulty,r.due?d.time(r.due):void 0)}else a=this.replay(i,r.review,r.rating);s.push(a),i=a.card}return s}calculateManualRecord(t,e,s,i){if(!s)return null;let{card:r,log:a}=s,l=d.card(t);return l.due.getTime()===r.due.getTime()?null:(l.scheduled_days=M(r.due,l.due,"days"),this.handleManualRating(l,r.state,d.time(e),a.elapsed_days,i?r.stability:void 0,i?r.difficulty:void 0,r.due))}};function E(n,t){return typeof t=="function"?t(n):n}var P=class extends U{constructor(e){super(e);_(this,"strategyHandler",new Map);_(this,"Scheduler");let{enable_short_term:s}=this.parameters;this.Scheduler=s?R:$}params_handler_proxy(){let e=this;return{set:function(s,i,r){return i==="request_retention"&&Number.isFinite(r)?e.intervalModifier=e.calculate_interval_modifier(Number(r)):i==="enable_short_term"?e.Scheduler=r===!0?R:$:i==="w"&&(r=O(r,s.relearning_steps.length,s.enable_short_term),r=S(Array.from(r),s.relearning_steps.length,s.enable_short_term),e.forgetting_curve=C.bind(this,r),e.intervalModifier=e.calculate_interval_modifier(Number(s.request_retention))),Reflect.set(s,i,r),!0}}}useStrategy(e,s){return this.strategyHandler.set(e,s),this}clearStrategy(e){return e?this.strategyHandler.delete(e):this.strategyHandler.clear(),this}getScheduler(e,s){let r=this.strategyHandler.get(T.SCHEDULER)||this.Scheduler;return new r(e,s,this,this.strategyHandler)}repeat(e,s,i){let a=this.getScheduler(e,s).preview();return E(a,i)}next(e,s,i,r){let a=this.getScheduler(e,s),l=d.rating(i);if(l===o.Manual)throw new f("Cannot review a manual rating");let c=a.review(l);return E(c,r)}get_retrievability(e,s,i=!0){let r=d.card(e);s=s?d.time(s):new Date;let a=r.state!==h.New?Math.max(M(s,r.last_review,"days"),0):0,l=r.state!==h.New?this.forgetting_curve(a,+r.stability.toFixed(8)):0;return i?`${(l*100).toFixed(2)}%`:l}rollback(e,s,i){let r=d.card(e),a=d.review_log(s);if(a.rating===o.Manual)throw new f("Cannot rollback a manual rating");let l,c,u;switch(a.state){case h.New:l=a.due,c=void 0,u=0;break;case h.Learning:case h.Relearning:case h.Review:l=a.review,c=a.due,u=r.lapses-(a.rating===o.Again&&a.state===h.Review?1:0);break}let m={...r,due:l,stability:a.stability,difficulty:a.difficulty,elapsed_days:a.last_elapsed_days,scheduled_days:a.scheduled_days,reps:Math.max(0,r.reps-1),lapses:Math.max(0,u),learning_steps:a.learning_steps,state:a.state,last_review:c};return E(m,i)}forget(e,s,i=!1,r){let a=d.card(e);s=d.time(s);let l=a.state===h.New?0:M(s,a.due,"days"),c={rating:o.Manual,state:a.state,due:a.due,stability:a.stability,difficulty:a.difficulty,elapsed_days:0,last_elapsed_days:a.elapsed_days,scheduled_days:l,learning_steps:a.learning_steps,review:s},m={card:{...a,due:s,stability:0,difficulty:0,elapsed_days:0,scheduled_days:0,reps:i?0:a.reps,lapses:i?0:a.lapses,learning_steps:0,state:h.New,last_review:a.last_review},log:c};return E(m,r)}reschedule(e,s=[],i={}){let{recordLogHandler:r,reviewsOrderBy:a,skipManual:l=!0,now:c=new Date,update_memory_state:u=!1}=i;a&&typeof a=="function"&&s.sort(a),l&&(s=s.filter(B=>B.rating!==o.Manual));let m=new q(this),g=m.reschedule(i.first_card||I(),s),v=g.length,y=d.card(e),A=m.calculateManualRecord(y,c,v?g[v-1]:void 0,u);return{collections:typeof r=="function"?g.map(r):g,reschedule_item:A?E(A,r):null}}},X=n=>new P(n||{});var wt={\uC220\uC220:o.Good,\uBC84\uBC85:o.Hard,\uB9C9\uD798:o.Again};window.StackUpFsrs={interval(stability,retention){return X({request_retention:retention,enable_short_term:!1,enable_fuzz:!1}).next_interval(stability,0)},rate(n,t,e,s){var l,c;let i=new Date(e),a=X({request_retention:s,enable_short_term:!1,enable_fuzz:!1}).next(n||I(i),i,wt[t]).card;return{...a,due:a.due.getTime(),last_review:(c=(l=a.last_review)==null?void 0:l.getTime())!=null?c:null}}};})();

;
/* test-mode.js */
const requestedTestMode = new URL(location.href).searchParams.get('test') === '1';
let testMode = false;
let testDay = '';
const DEFAULT_TEST_TIME = '01:00';
let testTime = DEFAULT_TEST_TIME;

function testStorageKey(kind) {
    return 'stackup_test_' + currentUserUid + '_' + kind;
}

function simulatedNow() {
    return testMode && testDay ? Date.parse(testDay + 'T' + testTime + ':00+09:00') : Date.now();
}

function loadTestDate() {
    if (!testMode) return;
    const bar = document.getElementById('test-controls');
    testDay = localStorage.getItem(testStorageKey('date')) || FIRST_MISSION;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(testDay) || !Number.isFinite(utcDay(testDay))) testDay = FIRST_MISSION;
    document.getElementById('test-date').value = testDay;
    const savedTime = localStorage.getItem(testStorageKey('time'));
    testTime = savedTime && /^([01]\d|2[0-3]):[0-5]\d$/.test(savedTime) ? savedTime : DEFAULT_TEST_TIME;
    document.getElementById('test-time').value = testTime;
    bar.hidden = false;
    updateStackClock();
}

function setTestDate(value) {
    if (!testMode || !currentUserUid) return;
    const input = document.getElementById('test-date');
    if (!value || !Number.isFinite(utcDay(value))) { input.value = testDay; return; }
    if (activeCapture) {
        input.value = testDay;
        alert('녹음을 마친 뒤 날짜를 바꿔 주세요.');
        return;
    }
    testDay = value;
    input.value = testDay;
    localStorage.setItem(testStorageKey('date'), testDay);
    updateStackClock();
    calendarMonth = testDay.slice(0, 7);
    showEntryScreen();
}

function setTestTime(value) {
    const input = document.getElementById('test-time');
    if (!testMode || !currentUserUid || activeCapture || !/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) {
        input.value = testTime;
        return;
    }
    testTime = value;
    localStorage.setItem(testStorageKey('time'), value);
    updateStackClock();
    showEntryScreen();
}

function moveTestDate(days) {
    setTestDate(isoDay(utcDay(testDay) + days * DAY_MS));
}

function switchTestMode(enabled) {
    if (enabled && !adminAllowed) return;
    const url = new URL(location.href);
    if (enabled) url.searchParams.set('test', '1');
    else url.searchParams.delete('test');
    location.assign(url.toString());
}

async function clearTestProgress() {
    if (!testMode || !currentUserUid || activeCapture) return;
    if (!confirm('이 브라우저에 저장된 테스트 미션·복습·회독·줍줍 기록을 초기화할까요?')) return;
    localStorage.removeItem(testStorageKey('progress'));
    localStorage.removeItem(testStorageKey('admin-members'));
    sessionRecordCache.forEach(releaseQuizRecordingSource);
    sessionRecordCache.clear();
    clearMissionState();
    await readLocalMissionRecordings(currentUserUid, true);
    showEntryScreen();
    fetchUserProgressFromFirestore();
}

function readTestProgress() {
    const raw = localStorage.getItem(testStorageKey('progress'));
    return raw ? JSON.parse(raw) : {};
}

function writeTestProgress(data, patch) {
    localStorage.setItem(testStorageKey('progress'), JSON.stringify(mergeMissionMaps(data, patch)));
}

async function readProgressDocument(uid) {
    if (testMode) return readTestProgress();
    return (await userDocument(uid).get()).data() || {};
}

async function saveProgressFields(uid, patch) {
    if (testMode) writeTestProgress(readTestProgress(), patch);
    else await userDocument(uid).set(patch, { merge: true });
}

async function transactProgress(uid, build) {
    if (testMode) {
        const data = readTestProgress();
        const { patch, value } = build(data);
        if (patch) writeTestProgress(data, patch);
        return value;
    }
    const ref = userDocument(uid);
    return db.runTransaction(async transaction => {
        const data = (await transaction.get(ref)).data() || {};
        const { patch, value } = build(data);
        if (patch) transaction.set(ref, patch, { merge: true });
        return value;
    });
}

;
/* mission-recordings.js */
const missionRecordings = new Map();
let missionRecordingDatabase;
let initialMissionRecordings;

function openMissionRecordingDatabase() {
    missionRecordingDatabase ||= new Promise((resolve, reject) => {
        const request = indexedDB.open('stackup-mission-recordings', 1);
        request.onupgradeneeded = () => {
            request.result.createObjectStore('clips', { keyPath: ['scope', 'date'] }).createIndex('scope', 'scope');
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    }).catch(error => {
        missionRecordingDatabase = null;
        throw error;
    });
    return missionRecordingDatabase;
}

function recordingScope(uid) {
    return (testMode ? 'test:' : 'live:') + uid;
}

async function editLocalMissionRecordings(edit) {
    const database = await openMissionRecordingDatabase();
    return new Promise((resolve, reject) => {
        const transaction = database.transaction('clips', 'readwrite');
        transaction.oncomplete = () => resolve();
        transaction.onabort = () => reject(transaction.error);
        edit(transaction.objectStore('clips'));
    });
}

function keepMissionRecording(date, file, expiresAt = missionDeadline(date)) {
    const old = missionRecordings.get(date);
    if (old) URL.revokeObjectURL(old.url);
    missionRecordings.set(date, { file, expiresAt, url: URL.createObjectURL(file) });
}

async function storeMissionRecording(date, file, expiresAt = missionDeadline(date)) {
    if (!currentUserUid || simulatedNow() >= expiresAt) return false;
    const scope = recordingScope(currentUserUid);
    keepMissionRecording(date, file, expiresAt);
    try {
        await editLocalMissionRecordings(store => store.put({ scope, date, file, expiresAt }));
        return true;
    } catch {
        return false;
    }
}

async function readLocalMissionRecordings(uid, removeAll = false, restore = false) {
    const scope = recordingScope(uid);
    try {
        await editLocalMissionRecordings(store => {
            const request = store.index('scope').openCursor(IDBKeyRange.only(scope));
            request.onsuccess = () => {
                const cursor = request.result;
                if (!cursor) return;
                const { date, file, expiresAt = missionDeadline(cursor.value.date) } = cursor.value;
                if (removeAll || simulatedNow() >= expiresAt) cursor.delete();
                else if (restore && uid === currentUserUid && !missionRecordings.has(date)) keepMissionRecording(date, file, expiresAt);
                cursor.continue();
            };
        });
    } catch {
        // Recording remains usable in the open page when the browser blocks local storage.
    }
}

function restoreMissionRecordings(uid) {
    return readLocalMissionRecordings(uid, false, true);
}

function releaseMissionRecordings() {
    for (const clip of missionRecordings.values()) URL.revokeObjectURL(clip.url);
    missionRecordings.clear();
}

function expireMissionRecordings() {
    let expired = false;
    for (const [date, clip] of missionRecordings) {
        if (simulatedNow() < clip.expiresAt) continue;
        URL.revokeObjectURL(clip.url);
        missionRecordings.delete(date);
        expired = true;
    }
    if (expired && currentUserUid) void readLocalMissionRecordings(currentUserUid);
    return expired;
}

;
/* home.js */
const MISSION_PARTS = [
    ['mystory', 'MS'], ['useful_mystory', 'MS UE'], ['grammar', 'GRMR'],
    ['realconvo', 'RC'], ['useful_realconvo', 'RC UE']
];
const MISSION_PART_TITLES = {
    mystory: 'My Story',
    useful_mystory: 'Useful Expressions(MS)',
    grammar: 'Grammar',
    realconvo: 'Real Conversation',
    useful_realconvo: 'Useful Expressions(RC)'
};
const TRACKER_PARTS = [
    ['mystory', 'MS'], ['useful_mystory', 'MS UE'], ['live_mystory', 'MS Live'], ['grammar', 'GRMR'],
    ['realconvo', 'RC'], ['useful_realconvo', 'RC UE'], ['live_realconvo', 'RC Live']
];
const DAY_MS = 86400000;
const KST_OFFSET = 9 * 3600000;
const MISSION_GRACE_MS = 2 * 3600000;
const FIRST_MISSION = '2026-12-07';
const FIRST_REVIEW_MISSION = '2026-12-08';
const LAST_MISSION = '2027-02-26';
const isoDay = value => new Date(value).toISOString().slice(0, 10);
const kstDay = (value = simulatedNow()) => isoDay(Number(value) + KST_OFFSET);
const utcDay = date => Date.parse(date + 'T00:00:00Z');
const SCHEDULE = new Map();

for (let time = utcDay(FIRST_MISSION); time <= utcDay(LAST_MISSION); time += DAY_MS) {
    const date = isoDay(time);
    const weekday = new Date(time).getUTCDay();
    if (weekday === 0 || weekday === 6) continue;
    const index = SCHEDULE.size;
    const [part, label] = MISSION_PARTS[weekday - 1];
    const chapter = String(Math.floor(index / MISSION_PARTS.length) + 1).padStart(2, '0');
    SCHEDULE.set(date, { date, chapter, part, label, number: index + 1 });
}

const REVIEW_RETENTIONS = [80, 85, 90, 95];
const DEFAULT_REVIEW_SETTINGS = { limit: 30, retention: 90 };
const REVIEW_STATUS_WEIGHTS = { '술술': 0.1, '버벅': 0.5, '막힘': 0.4 };
let missionState = {};
let legacyRounds = new Set();
let calendarMonth = '';
let calendarDeadlineDate = '';
let makeupMissionDate = '';
let displayedMissionGraceDay = '';
let renderedHomeDate = '';
let renderedCalendarDay = '';
let studySession = null;
let pendingRecordingMission = null;
let pendingTrackerReturn = false;
let trackerStudyOrigin = null;
let homeEntryId = 0;
let dailyReview = null;
const ROUND_RECORDED_MESSAGE = '1회독 추가';
let appNoticeTimer;

function showAppNotice(message, { square = false } = {}) {
    const notice = document.getElementById('app-notice');
    clearTimeout(appNoticeTimer);
    notice.classList.toggle('app-notice-square', square);
    notice.textContent = message;
    appNoticeTimer = setTimeout(() => { notice.textContent = ''; }, 2000);
}

function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
}

function missionButton(label, className, action) {
    const button = element('button', className, label);
    button.type = 'button';
    button.onclick = action;
    return button;
}

function loadMissionState(data) {
    missionState = data.stackUpHome || {};
    const legacyParts = ['mystory', 'useful_mystory', 'realconvo', 'useful_realconvo', 'grammar'];
    legacyRounds = missionState.roundsReset ? new Set() : new Set([...SCHEDULE.values()]
        .filter(mission => data['course_20261207_' + mission.number + '_firstStudy'])
        .map(mission => mission.chapter + '_' + legacyParts[(mission.number - 1) % legacyParts.length]));
}

function clearMissionState() {
    releaseMissionRecordings();
    missionState = {};
    legacyRounds.clear();
    calendarMonth = '';
    makeupMissionDate = '';
    studySession = null;
    pendingRecordingMission = null;
    pendingTrackerReturn = false;
    trackerStudyOrigin = null;
    dailyReview = null;
}

function ratingHistoryPatch(state, before, changes, day, initialize = false) {
    if (!initialize && !changes) return null;
    const history = state.ratingHistory || {};
    const initialDay = state.ratingHistoryStart || day;
    const oldest = isoDay(utcDay(day) - 6 * DAY_MS);
    const patch = Object.fromEntries(Object.keys(history).filter(date => date < oldest && history[date])
        .map(date => [date, null]));
    const daily = new Map((history[day] || []).map(({key, rating}) => [key, rating]));
    const initialSize = daily.size;
    for (const [key, rating] of Object.entries(changes || {})) {
        const previous = before[key];
        if (rating !== previous && !daily.has(key)) {
            daily.set(key, Object.hasOwn(RATINGS, previous) ? previous : null);
        }
    }
    if (daily.size !== initialSize) patch[day] = [...daily].map(([key, rating]) => ({key, rating}));
    return {
        ...(!state.ratingHistoryStart && {ratingHistoryStart:initialDay}),
        ...(Object.keys(patch).length && {ratingHistory:patch})
    };
}

const STUDY_ACTIVITY_MODES = ['missionRecord', 'missionReview', 'study', 'quiz', 'jub', 'variant'];

function studyActivityPatch(state, day, practiced = {}) {
    const activity = state.studyActivity || {};
    const oldest = isoDay(utcDay(day) - 6 * DAY_MS);
    const patch = Object.fromEntries(Object.keys(activity).filter(date => date < oldest && activity[date])
        .map(date => [date, null]));
    const existing = activity[day]?.byMode || {};
    const byMode = {};
    for (const mode of STUDY_ACTIVITY_MODES) {
        const cards = [...new Set([...(existing[mode] || []), ...(practiced[mode] || [])])];
        if (cards.length !== (existing[mode]?.length || 0)) byMode[mode] = cards;
    }
    if (Object.keys(byMode).length) patch[day] = {byMode};
    return {
        ...(!state.studyActivityStart || day < state.studyActivityStart ? {studyActivityStart:day} : {}),
        ...(Object.keys(patch).length && {studyActivity:patch})
    };
}

function missionStudyActivityDay(missionDate, completedAt) {
    const previousGraceDay = kstDay(completedAt - MISSION_GRACE_MS);
    return missionDate === previousGraceDay ? missionDate : kstDay(completedAt);
}

function completedMissionStudyActivity(state, oldest, latest) {
    const result = new Map();
    function add(date, mode, keys) {
        if (!date || date < oldest || date > latest || !keys.length) return;
        if (!result.has(date)) result.set(date, {missionRecord:[], missionReview:[]});
        result.get(date)[mode].push(...keys);
    }
    for (const [date, entry] of Object.entries(state.days || {})) {
        if (!SCHEDULE.has(date) || !entry) continue;
        const recorded = Date.parse(entry.recordedAt);
        if (Number.isFinite(recorded)) {
            add(missionStudyActivityDay(date, recorded), 'missionRecord', Object.keys(entry.recordingRatings || {}));
        }
        const review = entry.review;
        const doneAt = Date.parse(review?.completedAt);
        const completed = Number.isFinite(doneAt) ? missionStudyActivityDay(date, doneAt) : null;
        for (const key of review?.keys || []) {
            if (review.done?.[key]) add(review.studyActivityDays?.[key] || completed, 'missionReview', [key]);
        }
    }
    return result;
}

function datedJubAdditions(entries, oldest, latest) {
    const days = new Map();
    for (const entry of entries) {
        if (!entry?.ch || !entry.eng || entry.id == null) continue;
        const createdAt = Date.parse(entry.createdAt);
        if (!Number.isFinite(createdAt)) continue;
        const date = testMode && entry.jubReviewDay ? entry.jubReviewDay : kstDay(createdAt);
        if (date < oldest || date > latest) continue;
        if (!days.has(date)) days.set(date, {jub:[], variant:[]});
        const mode = isVariantJub(entry) ? 'variant' : 'jub';
        days.get(date)[mode].push(cardEvaluationKey(makeJubCard(entry)));
    }
    return days;
}

function dailyStudiedCards(state, day, jubs = []) {
    const oldest = isoDay(utcDay(day) - 6 * DAY_MS);
    const recovered = completedMissionStudyActivity(state, oldest, day);
    const additions = datedJubAdditions(jubs, oldest, day);
    return Array.from({length:7}, (_, index) => {
        const date = isoDay(utcDay(day) - (6 - index) * DAY_MS);
        const completed = recovered.get(date);
        const added = additions.get(date);
        const tracked = Boolean(completed || added || state.studyActivityStart && date >= state.studyActivityStart);
        const record = state.studyActivity?.[date];
        const saved = record?.byMode || {};
        // Earlier versions included missions and variants in the broader study/quiz/jub groups.
        const reclassified = {study:'missionRecord', quiz:'missionReview', jub:'variant'};
        const groups = STUDY_ACTIVITY_MODES.map(mode => {
            const newMode = reclassified[mode];
            const oldKeys = (completed?.[newMode] || added?.[newMode] || [])
                .filter(key => !saved[newMode]?.includes(key));
            return new Set([...(saved[mode] || []).filter(key => !oldKeys.includes(key)),
                ...(completed?.[mode] || []), ...(added?.[mode] || [])]);
        });
        const groupedKeys = new Set(groups.flatMap(group => [...group]));
        const [missionRecord, missionReview, study, quiz, jub, variant] = groups.map(keys => keys.size);
        const legacyStudy = new Set((record?.cards || []).filter(key => !groupedKeys.has(key))).size;
        const byMode = [missionRecord + missionReview, study + legacyStudy, quiz, jub, variant];
        return {date, tracked, byMode, count:tracked ? byMode.reduce((sum, count) => sum + count, 0) : null};
    });
}

const pendingStudyActivity = new Map();
let studyActivityTimer;
let savingStudyActivity = false;

function noteStudyActivity(key, mode = 'study') {
    if (!key || !progressReady || !currentUserUid) return;
    const day = kstDay();
    if (missionState.studyActivity?.[day]?.byMode?.[mode]?.includes(key)) return;
    const id = JSON.stringify([currentUserUid, testMode, day]);
    if (!pendingStudyActivity.has(id)) pendingStudyActivity.set(id, {});
    const bucket = pendingStudyActivity.get(id);
    (bucket[mode] ||= new Set()).add(key);
    if (!studyActivityTimer && !savingStudyActivity) studyActivityTimer = setTimeout(flushStudyActivity, 700);
}

function noteQuizStudyActivity(card) {
    if (card && (!dailyReview || dailyReview.practiceOnly)) {
        const mode = card.type !== 'jubjub' ? 'quiz' : isVariantJub({eng:sentenceText(card.data), originalEng:card.sourceOriginal}) ? 'variant' : 'jub';
        noteStudyActivity(cardEvaluationKey(card), mode);
    }
}

async function flushStudyActivity() {
    clearTimeout(studyActivityTimer);
    studyActivityTimer = null;
    if (savingStudyActivity) return;
    const entry = [...pendingStudyActivity].find(([id]) => {
        const [owner, testing] = JSON.parse(id);
        return owner === currentUserUid && testing === testMode && progressReady;
    });
    if (!entry) return;
    const [id, activity] = entry;
    const [owner, testing, day] = JSON.parse(id);
    pendingStudyActivity.delete(id);
    savingStudyActivity = true;
    let retry = false;
    try {
        await updateMissionState(state => {
            const patch = studyActivityPatch(state, day, activity);
            return Object.keys(patch).length ? {stackUpHome:patch} : null;
        }, {refreshHome:false});
        if (owner === currentUserUid && testing === testMode && mypageArea.style.display === 'block') {
            renderDailyStudyChart(kstDay());
        }
    } catch (error) {
        console.warn('학습 트래커 저장 실패:', error);
        const queued = pendingStudyActivity.get(id);
        if (queued) {
            for (const [mode, keys] of Object.entries(activity)) {
                const bucket = queued[mode] ||= new Set();
                for (const key of keys) bucket.add(key);
            }
        } else pendingStudyActivity.set(id, activity);
        retry = true;
    } finally {
        savingStudyActivity = false;
        if (pendingStudyActivity.size) studyActivityTimer = setTimeout(flushStudyActivity, retry ? 5000 : 700);
    }
}

document.addEventListener('visibilitychange', () => {
    if (document.hidden && pendingStudyActivity.size) void flushStudyActivity();
});

function ratingsAtDay(state, current, day) {
    if (!state.ratingHistoryStart || day < state.ratingHistoryStart) return null;
    const result = { ...current };
    for (const date of Object.keys(state.ratingHistory || {}).sort().reverse()) {
        if (date <= day) break;
        for (const {key, rating:oldRating} of state.ratingHistory[date] || []) {
            if (oldRating == null) delete result[key];
            else result[key] = oldRating;
        }
    }
    return result;
}

async function updateMissionState(makePatch, { refreshHome = true } = {}) {
    if (!progressReady || !currentUserUid) throw new Error('회원 기록을 불러오는 중이에요.');
    const uid = currentUserUid;
    const result = await transactProgress(uid, document => {
        const data = withSharedJubProgress(document);
        const oldState = data.stackUpHome || {};
        const promotion = promotePracticeReviews(oldState);
        const state = promotion ? mergeMissionMaps(oldState, promotion) : oldState;
        const change = makePatch(state, data);
        let patch = promotion ? mergeMissionMaps({ stackUpHome: promotion }, change || {}) : change;
        const day = kstDay();
        const history = ratingHistoryPatch(state, data.cardStats || {}, patch?.cardStats, day);
        if (history && Object.keys(history).length) patch = mergeMissionMaps(patch, {stackUpHome:history});
        return { patch, value: { state, patch } };
    });
    if (uid !== currentUserUid) throw new Error('로그인 정보가 바뀌었어요.');
    missionState = mergeMissionMaps(result.state, result.patch?.stackUpHome || {});
    if (result.patch?.cardStats) Object.assign(cardStats, result.patch.cardStats);
    if (refreshHome) renderStackUpHome();
    return missionState;
}

function mergeMissionMaps(existing, patch) {
    const result = { ...existing };
    for (const [key, value] of Object.entries(patch)) {
        Object.defineProperty(result, key, {
            value: value && typeof value === 'object' && !Array.isArray(value)
                ? mergeMissionMaps(existing[key] || {}, value) : value,
            enumerable: true, configurable: true, writable: true
        });
    }
    return result;
}

function missionDeadline(date) {
    return utcDay(date) + DAY_MS - KST_OFFSET + MISSION_GRACE_MS;
}

function missionCompletionTimes(date, day) {
    return date === FIRST_MISSION ? [day?.recordedAt] : [day?.recordedAt, day?.review?.completedAt];
}

function missionCertification(date, now, state = missionState) {
    if (!SCHEDULE.has(date)) return '';
    const times = missionCompletionTimes(date, state.days?.[date]).map(time => Date.parse(time));
    const deadline = missionDeadline(date);
    if (times.every(Number.isFinite)) return times.every(time => time <= deadline) ? 'complete' : 'makeup';
    return now >= deadline ? 'missed' : '';
}

function learningRecordSummary(state, saved, memos, now) {
    let penalties = 0;
    let completed = 0;
    for (const date of SCHEDULE.keys()) {
        const times = missionCompletionTimes(date, state.days?.[date]);
        if (times.every(time => Date.parse(time) <= now)) completed++;
        if (missionDeadline(date) <= now && missionCertification(date, now, state) !== 'complete') penalties++;
    }
    const variants = saved.filter(isVariantJub).length;
    return {
        penalties, completed, totalMissions: SCHEDULE.size,
        jubs: saved.length - variants, variants, memos: Object.values(memos).filter(Boolean).length
    };
}

function canRunMission(date, makeup = false, now = simulatedNow()) {
    return SCHEDULE.has(date) && (makeup ? now >= missionDeadline(date) : now < missionDeadline(date));
}

function selectCalendarMission(date) {
    if (!progressReady || !SCHEDULE.has(date) || date > kstDay()) return;
    makeupMissionDate = canRunMission(date, true) ? date : '';
    if (!makeupMissionDate) shownMissionDay = date;
    missionCalendar.close();
    renderStackUpHome();
    document.getElementById('today-heading').focus();
}

function returnToCurrentMission() {
    makeupMissionDate = '';
    shownMissionDay = kstDay();
    renderStackUpHome();
}

const missionCalendar = document.getElementById('mission-calendar');

function openMissionCalendar() {
    if (missionCalendar.open) return;
    renderMissionCalendar();
    missionCalendar.showModal();
}

missionCalendar.querySelector('.mission-calendar-close').onclick = () => missionCalendar.close();
missionCalendar.addEventListener('click', event => {
    if (event.target === missionCalendar) missionCalendar.close();
});
missionCalendar.addEventListener('close', () => {
    if (entryScreen.style.display === 'flex') renderStackUpHome();
});

function showMissionResult(message) {
    showEntryScreen();
    const notice = document.getElementById('home-mission-notice');
    notice.textContent = message;
    notice.hidden = false;
}

function missionForDay(date) {
    return SCHEDULE.get(date);
}

const missionDayDialog = document.getElementById('mission-day-dialog');
let shownMissionDay = '';

function previousGraceMission(now = simulatedNow()) {
    const day = kstDay(now - MISSION_GRACE_MS);
    return day === kstDay(now) ? null : SCHEDULE.get(day);
}

function displayedHomeMission(today = kstDay()) {
    if (makeupMissionDate && canRunMission(makeupMissionDate, true)) {
        return { ...missionForDay(makeupMissionDate), makeup: true };
    }
    const previous = previousGraceMission();
    if (previous?.date === shownMissionDay) return previous;
    return missionForDay(today) || (shownMissionDay !== today ? previous : undefined);
}

let promptedMissionDate = '';
let missionPromptOwner = '';

function offerPreviousMission(today, previous) {
    if (makeupMissionDate || !previous || utcDay(today) - KST_OFFSET + 60000 > simulatedNow() ||
        missionCompletionTimes(previous.date, missionState.days?.[previous.date]).every(Boolean)) return;
    const owner = currentUserUid;
    const route = `${testMode ? 'test' : 'live'}:${today}`;
    setTimeout(() => {
        if (makeupMissionDate || !owner || owner !== currentUserUid || !progressReady || kstDay() !== today ||
            previousGraceMission()?.date !== previous.date ||
            missionCompletionTimes(previous.date, missionState.days?.[previous.date]).every(Boolean) ||
            (missionPromptOwner === owner && promptedMissionDate === route) ||
            entryScreen.style.display !== 'flex' || document.querySelector('dialog[open]')) return;
        const [, month, day] = today.split('-').map(Number);
        document.getElementById('mission-day-question').textContent =
            `오늘은 ${month}/${day}일이예요. 전날 미션을 진행하시겠어요?`;
        missionDayDialog.returnValue = '';
        missionPromptOwner = owner;
        promptedMissionDate = route;
        missionDayDialog.addEventListener('close', () => {
            if (currentUserUid !== owner || kstDay() !== today) return;
            shownMissionDay = missionDayDialog.returnValue === 'previous' ? previous.date : today;
            renderStackUpHome();
        }, { once: true });
        missionDayDialog.showModal();
    }, 0);
}

function startHomeMission(action, button) {
    const mission = displayedHomeMission();
    if (!mission || !canRunMission(mission.date, mission.makeup)) {
        showAppNotice('선택한 날짜에 진행할 수 있는 미션이 없어요.');
        return;
    }
    if (action === 'record') openTrackerStudy(mission.chapter, mission.part, mission);
    else if (mission.date > FIRST_MISSION) startDailyReview(mission, button);
}

const HOME_PREVIEW_KEY = 'stackup.home-preview.v2';
const HOME_PREVIEW_SECTIONS = ['today-missions', 'tracker-chapters'];
const HOME_PREVIEW_TAGS = new Set(['article', 'button', 'div', 'h3', 'p', 'section', 'span', 'strong']);

function cacheHomePreview(date) {
    function snapshot(node) {
        if (node.nodeType === Node.TEXT_NODE) return node.textContent;
        if (!HOME_PREVIEW_TAGS.has(node.localName)) return '';
        return [node.localName, node.className, node.dataset.rating || '', node.disabled === true,
            [...node.childNodes].map(snapshot)];
    }
    try {
        localStorage.setItem(HOME_PREVIEW_KEY, JSON.stringify({
            uid: currentUserUid, date,
            sections: HOME_PREVIEW_SECTIONS.map(id => [...document.getElementById(id).childNodes].map(snapshot))
        }));
    } catch {
        // The home screen still works when local storage is unavailable.
    }
}

function clearHomePreview() {
    try { localStorage.removeItem(HOME_PREVIEW_KEY); } catch { /* Local storage is optional. */ }
}

function readHomePreview(uid) {
    function restore(snapshot) {
        if (typeof snapshot === 'string') return document.createTextNode(snapshot);
        const [tag, className, rating, disabled, children] = snapshot;
        if (!HOME_PREVIEW_TAGS.has(tag)) throw new Error('Invalid home preview');
        const node = element(tag, className);
        if (rating) node.dataset.rating = rating;
        if (tag === 'button') {
            node.type = 'button';
            node.disabled = disabled === true;
        }
        node.append(...children.map(restore));
        return node;
    }
    try {
        const cached = JSON.parse(localStorage.getItem(HOME_PREVIEW_KEY));
        if (cached?.uid !== uid || cached.date !== kstDay() || cached.sections.length !== HOME_PREVIEW_SECTIONS.length) return null;
        return cached.sections.map(section => section.map(restore));
    } catch {
        return null;
    }
}

function renderStackUpHome() {
    expireMissionRecordings();
    const board = document.getElementById('today-missions');
    const tracker = document.getElementById('tracker-chapters');
    const today = kstDay();
    const previous = previousGraceMission();
    const mission = displayedHomeMission(today);
    offerPreviousMission(today, previous);
    const date = mission?.date || today;
    displayedMissionGraceDay = previous?.date || '';
    const day = missionState.days?.[date];
    renderedHomeDate = date;
    renderedCalendarDay = today;
    const heading = document.getElementById('today-heading');
    if (heading) {
        const [, month, dayOfMonth] = date.split('-').map(Number);
        heading.textContent = mission?.makeup ? `🔥 지난 미션 (${month}/${dayOfMonth})`
            : date === today ? '🔥 오늘의 미션' : '🔥 어제의 미션';
    }
    document.getElementById('mission-back-today').hidden = !mission || date === today;
    board.replaceChildren();
    document.getElementById('review-settings-button').disabled = !progressReady;
    document.getElementById('progress-reset-button').disabled = !progressReady;
    if (!mission) {
        board.append(element('p', 'mission-empty',
            date < FIRST_MISSION ? '미션은 12월 7일에 시작해요.' : '오늘은 미션이 없어요.'));
    } else {
        const missions = [
            ['CH ' + mission.chapter + '　' + MISSION_PART_TITLES[mission.part], mission.makeup ? '진도 녹음하기' : '오늘의 진도 녹음하기', day?.recordedAt,
                event => startHomeMission('record', event.currentTarget)],
            ['누적 복습하기', '전일까지의 문장카드', day?.review?.completedAt,
                event => startHomeMission('review', event.currentTarget)]
        ];
        if (mission.date <= FIRST_MISSION) missions.pop();
        for (const [index, [title, detail, savedCompletion, run]] of missions.entries()) {
            const reviewPlan = index === 1 && progressReady
                ? cumulativeReviewPlan(date, priorCards(date), missionState, cardStats, mission.makeup) : null;
            const staleFirstCompletion = date === FIRST_REVIEW_MISSION && !day?.review?.keys?.length && reviewPlan?.keys.length;
            const completedAt = staleFirstCompletion ? null : savedCompletion;
            const reviewCard = index === 1;
            const cardClass = 'home-mission' + (completedAt ? ' done' : '');
            const button = reviewCard ? element('article', cardClass + ' home-review-mission')
                : missionButton('', cardClass, run);
            if (!reviewCard) button.disabled = !progressReady;
            const details = element('div', 'home-mission-copy');
            let reviewSummary = '';
            let resumeReview = index === 0 && !completedAt && Boolean(day?.recordingStartedAt);
            let backlogRecommendation;
            details.append(element('span', 'home-mission-kicker', detail), element('strong', '', title));
            if (reviewPlan) {
                const { keys, candidateCount, existing } = reviewPlan;
                if (!mission.makeup) backlogRecommendation = recommendReviewSettings(candidateCount);
                const done = keys.filter(key => existing?.done?.[key]).length;
                resumeReview = done > 0 && done < keys.length && !completedAt;
                const counts = `전체 복습 대상 ${candidateCount}장 · ${mission.makeup ? '복습' : '오늘 학습'} ${keys.length}장`;
                const deferred = Math.max(0, candidateCount - keys.length);
                reviewSummary = counts + (deferred ? ` · 다음 복습 ${deferred}장` : '');
                const summary = element('div', 'home-mission-review-count', reviewSummary);
                if (deferred && !mission.makeup && !completedAt) {
                    summary.append(document.createTextNode(' · '), missionButton('복습재설정⚙️', 'home-review-reset', () => {
                        if (backlogRecommendation) openReviewBacklogNotice(date, backlogRecommendation);
                        else openReviewSettings();
                    }));
                }
                details.append(summary);
            }
            if (completedAt && Number.isFinite(Date.parse(completedAt))) {
                const time = new Intl.DateTimeFormat('ko-KR', {
                    timeZone: 'Asia/Seoul', month: 'long', day: 'numeric',
                    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
                }).format(new Date(completedAt));
                details.append(element('span', 'home-mission-time', time + ' (KST) 완료'));
            }
            const stateClass = 'home-mission-state' + (resumeReview ? ' resume' : '');
            const stateText = completedAt ? '' : resumeReview ? '이어하기' : '미션 시작';
            const state = reviewCard ? missionButton(stateText, stateClass, run) : element('span', stateClass, stateText);
            if (reviewCard) {
                state.disabled = !progressReady;
                button.addEventListener('click', event => {
                    if (!event.target.closest('button')) state.click();
                });
            }
            if (completedAt) {
                if (!reviewCard) state.setAttribute('aria-hidden', 'true');
                const action = reviewCard ? state : button;
                action.title = '완료한 미션 다시 하기';
                action.setAttribute('aria-label', [detail, title, reviewSummary, '완료한 미션 다시 하기'].filter(Boolean).join(' · '));
            } else {
                const arrow = element('span', 'home-mission-arrow', '›');
                arrow.setAttribute('aria-hidden', 'true');
                state.append(arrow);
            }
            button.append(details, state);
            board.append(button);
            if (backlogRecommendation && !completedAt) scheduleReviewBacklogNotice(date, backlogRecommendation);
        }
    }

    const jubMission = missionButton('', 'home-mission home-sub-mission', event => startJubDailyReview(today, event.currentTarget));
    const jubDetails = element('div', 'home-mission-copy');
    const jubHeading = element('div', 'home-sub-mission-heading');
    const separator = element('span', '', '⎮');
    separator.setAttribute('aria-hidden', 'true');
    jubHeading.append(element('span', 'home-mission-kicker', '서브미션'), separator,
        element('strong', '', '줍줍문장 복습'));
    jubDetails.append(jubHeading, element('span', 'home-mission-detail', '현재 ' + currentJubBunches(jubRewards) + '송이'));
    if (progressReady) {
        const { selected, practiceCount } = jubReviewPlan(today);
        const activity = practiceCount ? `오늘 추가 연습 ${practiceCount}장` : `오늘 학습 ${selected.keys.length}장`;
        jubDetails.append(element('span', 'home-mission-review-count', `복습 대상 ${selected.candidateCount}장 · ${activity}`));
    }
    const start = element('span', 'home-mission-state', '🍇 사용');
    const arrow = element('span', 'home-mission-arrow', '›');
    arrow.setAttribute('aria-hidden', 'true');
    start.append(arrow);
    jubMission.append(jubDetails, start);
    jubMission.disabled = !progressReady || !canStartJubSubMission(today);
    if (progressReady && jubMission.disabled) jubMission.title = '포도 1송이부터 참여할 수 있어요.';
    if (!mission?.makeup) board.append(jubMission);

    renderHomeMissionRecording();

    tracker.replaceChildren();
    const chapters = [...new Set([...SCHEDULE.values()].map(item => item.chapter))];
    for (const chapter of chapters) {
        const box = element('section', 'tracker-chapter');
        box.append(element('h3', '', 'Chapter ' + chapter));
        const row = element('div', 'tracker-row');
        for (const [part, label] of TRACKER_PARTS) {
            const key = chapter + '_' + part;
            const rounds = missionState.rounds?.[key] ?? Number(legacyRounds.has(key));
            const button = missionButton('', 'tracker-part' + (rounds ? ' studied' : ''), () => openTrackerStudy(chapter, part));
            button.id = 'tracker-part-' + key;
            button.disabled = !studyCatalog[chapter]?.[part];
            const cards = makeChapterCards(chapter, [part]);
            const total = new Set(cards.map(cardKey)).size;
            const counts = Object.entries(statsFor(cards));
            const unrated = total - counts.reduce((sum, [, count]) => sum + count, 0);
            counts.push(['미평가', unrated]);
            const summary = counts.map(([status, count]) => status + ' ' + count + '문장').join(', ');
            button.setAttribute('aria-label', `챕터 ${chapter} ${label}, ${rounds}회독, ${total}문장, ${summary}`);
            const stamp = element('span', 'tracker-stamp', String(rounds));
            stamp.setAttribute('aria-hidden', 'true');
            const scores = element('div', 'tracker-scores');
            counts.forEach(([status, count], index) => {
                if (index) scores.append(element('span', 'tracker-divider', '/'));
                const value = element('span', 'tracker-score', String(count));
                value.dataset.rating = status === '미평가' ? 'unrated' : status;
                value.title = status;
                scores.append(value);
            });
            button.append(stamp, element('strong', 'tracker-label', label),
                element('span', 'tracker-total', total + '문장'), scores);
            row.append(button);
        }
        box.append(row);
        tracker.append(box);
    }
    if (missionCalendar.open) renderMissionCalendar();
    if (progressReady && currentUserUid && !testMode && !mission?.makeup && date === today) cacheHomePreview(today);
}

function missionShareComplete(date) {
    return progressReady && missionForDay(date) &&
        missionCompletionTimes(date, missionState.days?.[date]).every(time => Number.isFinite(Date.parse(time)));
}

function renderHomeMissionRecording() {
    const previous = previousGraceMission();
    const mission = displayedHomeMission();
    const date = mission?.date || kstDay();
    const audio = document.getElementById('home-mission-audio');
    const recordingDate = mission || missionRecordings.has(date) ? date
        : previous && missionRecordings.has(previous.date) ? previous.date : date;
    const clip = missionRecordings.get(recordingDate);
    audio.hidden = !clip && !mission;
    audio.replaceChildren();
    if (audio.hidden) return;
    const share = missionButton('공유하기', 'study-action mission-share-button', () => {
        if (!missionShareComplete(recordingDate)) {
            const notice = document.getElementById('mission-share-notice');
            if (!notice.open) notice.showModal();
            return;
        }
        expireMissionRecordings();
        const currentClip = missionRecordings.get(recordingDate);
        if (!currentClip) return showAppNotice('이 기기에 저장된 미션 녹음이 없어요.');
        const image = makeCertificationImage(missionForDay(recordingDate), missionState.days?.[recordingDate]);
        if (!image) return showAppNotice('인증 사진을 만들지 못했어요. 다시 시도해 주세요.');
        return shareCertification(currentClip, image);
    });
    share.setAttribute('aria-disabled', String(!clip || !missionShareComplete(recordingDate)));
    const icon = element('span', 'mission-share-icon', '↑');
    icon.setAttribute('aria-hidden', 'true');
    share.prepend(icon);
    audio.append(share);
    if (clip) audio.append(missionButton('음성 파일 저장', 'study-action', () => downloadMissionFile(clip)));
}

function renderMissionCalendar() {
    const calendar = document.getElementById('mission-calendar-content');
    const focusedControl = document.activeElement?.dataset.calendarNavigation;
    const now = simulatedNow();
    const today = kstDay(now);
    calendarDeadlineDate = kstDay(now - MISSION_GRACE_MS);
    if (!calendarMonth) calendarMonth = today.slice(0, 7);
    const first = new Date(utcDay(calendarMonth + '-01'));
    const year = first.getUTCFullYear();
    const month = first.getUTCMonth();
    function shiftMonth(offset) {
        calendarMonth = isoDay(Date.UTC(year, month + offset, 1)).slice(0, 7);
        renderMissionCalendar();
    }
    const head = element('div', 'calendar-controls');
    const previous = missionButton('‹', '', () => shiftMonth(-1));
    const next = missionButton('›', '', () => shiftMonth(1));
    previous.dataset.calendarNavigation = 'previous';
    next.dataset.calendarNavigation = 'next';
    previous.setAttribute('aria-label', '이전 달');
    next.setAttribute('aria-label', '다음 달');
    head.append(previous, element('strong', '', year + '년 ' + (month + 1) + '월'), next);
    const grid = element('table', 'mission-calendar-grid');
    const header = grid.createTHead().insertRow();
    for (const weekday of ['일', '월', '화', '수', '목', '금', '토']) {
        const label = element('th', '', weekday);
        label.scope = 'col';
        header.append(label);
    }
    const body = grid.createTBody();
    const offset = first.getUTCDay();
    const monthLength = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    for (let cell = 0; cell < offset + monthLength; cell++) {
        if (cell % 7 === 0) body.insertRow();
        const dayNumber = cell - offset + 1;
        const dayCell = body.rows[body.rows.length - 1].insertCell();
        if (dayNumber < 1) continue;
        const date = isoDay(Date.UTC(year, month, dayNumber));
        const certification = missionCertification(date, now);
        const canOpen = progressReady && SCHEDULE.has(date) && date <= today;
        const number = canOpen ? missionButton(String(dayNumber), 'calendar-date-number', () => selectCalendarMission(date))
            : element('span', 'calendar-date-number', String(dayNumber));
        dayCell.append(number);
        dayCell.classList.toggle('today', date === today);
        if (certification) {
            const labels = { complete: '인증 성공', missed: '미완료', makeup: '보충 완료' };
            const styles = { complete: 'certified', missed: 'cert-missed', makeup: 'cert-makeup' };
            number.classList.add(styles[certification]);
            (canOpen ? number : dayCell).setAttribute('aria-label',
                `${month + 1}월 ${dayNumber}일 ${labels[certification]}${canOpen ? ', 미션 열기' : ''}`);
        } else if (canOpen) {
            number.setAttribute('aria-label', `${month + 1}월 ${dayNumber}일 미션 열기`);
        }
        if (date === today) dayCell.setAttribute('aria-current', 'date');
    }
    const legend = element('p', 'cert-legend');
    legend.append(element('span', 'complete', '○ 기한 내 완료'), element('span', 'missed', '× 미완료'),
        element('span', 'makeup', '△ 보충 완료'));
    calendar.replaceChildren(head, grid, legend);
    if (focusedControl === 'previous') previous.focus({ preventScroll: true });
    if (focusedControl === 'next') next.focus({ preventScroll: true });
}

function openTrackerStudy(chapter, part, recordingMission = null) {
    if (!studyCatalog[chapter]?.[part]) {
        alert('이 파트의 학습 데이터를 찾지 못했어요.');
        return;
    }
    const origin = recordingMission ? null : {
        partId: 'tracker-part-' + chapter + '_' + part,
        scrollTop: document.getElementById('main-scroll-area').scrollTop
    };
    switchMainMode('study', true);
    setTrackerStudyOrigin(origin);
    if (recordingMission) {
        closeStudySidebar();
        document.body.classList.add('mission-study');
        setRecordingMissionDisplay();
        if (isDesktopRecordingDevice()) prepareQuizMic();
    }
    pendingRecordingMission = recordingMission;
    pendingTrackerReturn = !recordingMission;
    const group = document.getElementById('group-' + chapter);
    if (group) toggleAccordion(chapter, true);
    loadContent(chapter, part, group?.querySelector('[data-part="' + part + '"]'));
}

function setTrackerStudyOrigin(origin) {
    trackerStudyOrigin = origin;
    document.body.classList.toggle('tracker-study', Boolean(origin));
}

function returnToTracker() {
    if (!trackerStudyOrigin || currentAppMode !== 'study') return;
    showEntryScreen(null, trackerStudyOrigin);
}

function attachStudyTools(chapter, part) {
    const key = chapter + '_' + part;
    const mission = pendingRecordingMission;
    const returnToHome = pendingTrackerReturn;
    pendingRecordingMission = null;
    pendingTrackerReturn = false;
    const session = studySession = { mission, completing: false };
    if (mission) {
        session.finishedRecording = false;
        session.ratingCards = makeChapterCards(chapter, [part]);
        session.ratings = { ...missionState.days?.[mission.date]?.recordingRatings };
        attachRecordingRatings(session);
    }
    if (!TRACKER_PARTS.some(([partKey]) => partKey === part)) return;

    if (mission) {
        const controls = element('div', 'study-actions mission-record-controls');
        const toggle = missionButton('🎙️녹음시작', 'study-action mission-record-toggle', () => {
            if (activeCapture || session.finishedRecording) complete.click();
            else startProgressRecording();
        });
        toggle.id = 'progress-record-toggle';
        const hint = element('span', 'mission-record-hint', '준비되면 시작버튼을 눌러주세요.');
        hint.id = 'mission-record-hint';
        const back = missionButton('← 뒤로가기', 'study-action', () => leaveRecordingMission(session));
        back.id = 'progress-record-back';
        controls.append(back, toggle, hint);
        mainStudyContainer.querySelector('.section-title')?.before(controls);
    }

    const complete = missionButton(mission ? '✅ 미션완료' : '학습 완료', 'study-action round-action', async () => {
        if (complete.disabled) return;
        complete.disabled = true;
        session.completing = true;
        syncProgressRecorder();
        try {
            if (!mission) {
                const day = kstDay();
                const practiced = makeChapterCards(chapter, [part]).map(cardKey);
                await updateMissionState(state => ({
                    stackUpHome: { rounds: { [key]: nextPartRound(state, key) },
                        ...studyActivityPatch(state, day, {study:practiced}) }
                }));
                if (complete.isConnected && currentAppMode === 'study' && studySession === session) {
                    if (returnToHome) showEntryScreen();
                    else complete.textContent = '✓ 학습 완료';
                    showAppNotice(ROUND_RECORDED_MESSAGE, { square: true });
                    setTimeout(offerJubHarvestInvite, 2000);
                }
                return;
            }

            if (activeCapture) await new Promise(resolve => stopRecording(resolve));
            if (!missionRecordings.has(mission.date) && !missionState.days?.[mission.date]?.recordedAt) {
                throw new Error('녹음을 먼저 마친 뒤 녹음 완료를 눌러 주세요.');
            }
            const ratings = recordingRatingPatch(session);
            if (Object.keys(ratings).length !== new Set(session.ratingCards.map(cardKey)).size) {
                session.completing = false;
                complete.disabled = false;
                syncProgressRecorder();
                const dialog = document.getElementById('recording-rating-required');
                dialog.addEventListener('close', () => {
                    const first = mainStudyContainer.querySelector('.recording-card-rating:not(.rated) button');
                    first?.scrollIntoView({ block: 'center' });
                    first?.focus({ preventScroll: true });
                }, { once: true });
                dialog.showModal();
                return;
            }
            const kept = await (session.recordingSaved ?? true);
            await updateMissionState(state => {
                const previous = state.days?.[mission.date];
                const now = simulatedNow();
                if (!canRunMission(mission.date, mission.makeup, now)) throw new Error('이 날짜의 미션을 다시 열어 주세요.');
                if (mission.makeup && previous?.recordedAt) return null;
                const effectiveMemory = reviewMemoryForDate(state, kstDay(now));
                const currentRatings = Object.fromEntries(Object.entries(ratings).filter(([key]) =>
                    (effectiveMemory[key]?.last_review ?? -Infinity) <= now &&
                    (state.practiceReviews?.[key]?.memory.last_review ?? -Infinity) <= now));
                const memory = seedRecordingMemory({ ...state, memory: effectiveMemory }, mission.date, currentRatings, now);
                if (!previous?.recordedAt && window.StackUpFsrs) {
                    const retention = getReviewSettings(state.reviewSettings).retention / 100;
                    for (const [key, status] of Object.entries(currentRatings)) {
                        if (effectiveMemory[key]) memory[key] = StackUpFsrs.rate(effectiveMemory[key], status, now, retention);
                    }
                }
                const cleared = Object.fromEntries(Object.keys(memory).filter(key => state.practiceReviews?.[key]).map(key => [key, null]));
                return {
                    ...(Object.keys(currentRatings).length && { cardStats: currentRatings }),
                    stackUpHome: {
                        ...studyActivityPatch(state, missionStudyActivityDay(mission.date, now), {missionRecord:Object.keys(ratings)}),
                        ...(Object.keys(memory).length && { memory }),
                        ...(Object.keys(cleared).length && { practiceReviews: cleared }),
                        days: { [mission.date]: {
                        recordedAt: previous?.recordedAt || new Date(now).toISOString(),
                        recordingRetention: previous?.recordingRetention || getReviewSettings(state.reviewSettings).retention,
                        recordingRatings: ratings
                    } } }
                };
            });
            if (studySession === session && document.body.classList.contains('mission-study')) {
                if (kept) showEntryScreen();
                else showMissionResult('기기에 녹음을 보관하지 못했어요. 지금 홈에서 음성 파일을 저장할 수 있어요.');
                offerJubHarvestInvite();
            }
        } catch (error) {
            alert(error.message);
            session.completing = false;
            complete.disabled = false;
            if (studySession === session) syncProgressRecorder();
        }
    });
    if (mission) {
        syncProgressRecorder();
    } else {
        const footer = element('div', 'study-tools study-completion-footer');
        footer.append(complete);
        mainStudyContainer.append(footer);
    }
}

function recordingRatingPatch(session) {
    return Object.fromEntries(session.ratingCards.map(cardKey)
        .filter(key => Object.hasOwn(RATINGS, session.ratings[key]))
        .map(key => [key, session.ratings[key]]));
}

function attachRecordingRatings(session) {
    const rows = new Map([...mainStudyContainer.querySelectorAll('[data-study-memo-index]')]
        .map(button => [Number(button.dataset.studyMemoIndex), button.closest('.chat-row') || button.closest('.card-with-jub')]));
    for (const card of session.ratingCards) {
        const key = cardKey(card);
        const group = element('div', 'recording-card-rating status-choice-grp');
        group.setAttribute('role', 'group');
        group.setAttribute('aria-label', '이 문장의 성취도');
        const choices = Object.keys(RATINGS).map((rating, index) => {
            const button = missionButton(rating, 'status-badge-btn ' + ['tg', 'bb', 'bg'][index], event => {
                event.stopPropagation();
                session.ratings[key] = rating;
                update();
            });
            button.dataset.rating = rating;
            return button;
        });
        function update() {
            group.classList.toggle('rated', Object.hasOwn(RATINGS, session.ratings[key]));
            for (const button of choices) {
                const selected = button.dataset.rating === session.ratings[key];
                button.classList.toggle('disabled-gray', !selected);
                button.setAttribute('aria-pressed', selected);
            }
        }
        group.append(...choices);
        update();
        rows.get(card.idx)?.after(group);
    }
}

async function leaveRecordingMission(session) {
    if (studySession !== session || session.completing) return;
    session.completing = true;
    syncProgressRecorder();
    try {
        if (activeCapture) await new Promise(resolve => stopRecording(resolve));
        await session.recordingSaved;
        const date = session.mission.date;
        await updateMissionState(state => ({
            stackUpHome: { days: { [date]: {
                recordingStartedAt: state.days?.[date]?.recordingStartedAt || new Date(simulatedNow()).toISOString(),
                recordingRatings: recordingRatingPatch(session)
            } } }
        }));
        if (studySession === session) showEntryScreen();
    } catch (error) {
        showAppNotice(error.message || '진행 상태를 저장하지 못했어요. 다시 시도해 주세요.');
        session.completing = false;
        syncProgressRecorder();
    }
}

function syncProgressRecorder() {
    const toggle = document.getElementById('progress-record-toggle');
    if (!studySession?.mission || !toggle) return;
    const capture = activeCapture;
    const running = capture?.started && !capture.stopping;
    const hasRecording = missionRecordings.has(studySession.mission.date);
    const reviewPhase = !capture && hasRecording && studySession.finishedRecording;
    toggle.dataset.phase = reviewPhase ? 'complete' : running || capture?.stopping ? 'stop' : 'start';
    toggle.textContent = reviewPhase ? '✅ 미션완료' : running ? '⏹️녹음중지'
        : capture?.stopping ? '녹음 저장 중…' : capture ? '마이크 준비 중…' : '🎙️녹음시작';
    toggle.disabled = Boolean(initialMissionRecordings || studySession.completing || (capture && !running));
    document.getElementById('progress-record-back').disabled = studySession.completing;
    document.getElementById('mission-record-hint').hidden = Boolean(capture || hasRecording);
}

function startProgressRecording() {
    const session = studySession;
    const mission = session?.mission;
    if (!mission || initialMissionRecordings || session.completing || activeCapture) return;
    expireMissionRecordings();
    const uid = currentUserUid;
    const start = () => {
        if (uid === currentUserUid && studySession === session && document.body.classList.contains('mission-study')) {
            beginProgressRecording(session, uid);
        }
    };
    if (missionRecordings.has(mission.date)) showAppNotice('재녹음이 완료되면 이전 녹음을 교체해요.');
    start();
}

function missionRecordingFileName(mission, extension, memberId, user) {
    const account = user?.email?.split('@')[0] || '';
    const fallbackName = account.slice(0, 1).toUpperCase() + account.slice(1);
    const name = (memberId?.trim().split('@')[0] || user?.displayName?.trim() || fallbackName)
        .normalize('NFC').replace(/[^\p{L}\p{M}\p{N}._-]+/gu, '-')
        .replace(/^[._-]+|[._-]+$/g, '').slice(0, 64) || '회원';
    const date = mission.date.slice(2).replaceAll('-', '');
    const part = mission.label.replaceAll(' ', '-');
    return `SU_${name}_${date}_CH${mission.chapter}_${part}.${extension}`;
}

function beginProgressRecording(session, uid) {
    const mission = session.mission;
    if (!canRunMission(mission.date, mission.makeup)) {
        showAppNotice('이 날짜의 미션을 다시 열어 주세요.');
        return;
    }
    beginCapture({
        preferM4a: true,
        includeSpeakerAudio: true,
        accept: blob => {
            if (uid !== currentUserUid || !canRunMission(mission.date, mission.makeup)) return;

            const type = blob.type.split(';')[0];
            const extension = ({'audio/mp4':'m4a', 'video/mp4':'m4a', 'audio/webm':'webm', 'video/webm':'webm',
                'audio/ogg':'ogg', 'audio/wav':'wav', 'audio/aac':'aac', 'audio/mpeg':'mp3'})[type] || 'bin';
            const name = missionRecordingFileName(mission, extension, currentMemberId, auth.currentUser);
            const file = new File([blob], name, { type: type || 'application/octet-stream' });
            session.finishedRecording = true;
            session.recordingSaved = storeMissionRecording(mission.date, file,
                missionDeadline(mission.makeup ? kstDay() : mission.date));
        }
    });
}

function makeCertificationImage(mission, day) {
    if (!mission) return null;
    const canvas = element('canvas');
    canvas.width = 900;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.fillStyle = '#a1bffa';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(30, 30, 840, 420);
    ctx.fillStyle = '#164a96';
    ctx.font = 'bold 32px sans-serif';
    ctx.fillText('Stack Up', 68, 88);
    ctx.fillStyle = '#172641';
    ctx.font = 'bold 48px sans-serif';
    const user = auth.currentUser;
    const account = user?.email?.split('@')[0] || '';
    const name = user?.displayName?.trim() || (account ? account[0].toUpperCase() + account.slice(1) : '회원');
    const title = '오늘의 미션 완료 - ' + name;
    const fontSize = Math.max(30, Math.min(48, Math.floor(760 * 48 / ctx.measureText(title).width)));
    ctx.font = `bold ${fontSize}px sans-serif`;
    ctx.fillText(title, 68, 166, 760);
    ctx.font = '27px sans-serif';
    ctx.fillText(mission.date + '  ·  Chapter ' + mission.chapter + '  ·  ' + mission.label, 68, 222);
    ctx.fillStyle = '#1557bc';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText('✓ 오늘 진도 녹음', 68, 305);
    if (mission.date !== FIRST_MISSION) ctx.fillText('✓ 누적 복습', 68, 363);
    if (missionCompletionTimes(mission.date, day).some(time => Date.parse(time) > missionDeadline(mission.date))) {
        ctx.fillStyle = '#785344';
        ctx.font = '23px sans-serif';
        ctx.fillText('마감 이후 완료', 68, 416);
    }
    const png = canvas.toDataURL('image/png').split(',')[1];
    if (!png) return null;
    const bytes = Uint8Array.from(atob(png), character => character.charCodeAt(0));
    const file = new File([bytes], 'StackUp_' + mission.date + '_Certification.png', { type: 'image/png' });
    return { file };
}

async function shareCertification(clip, image) {
    const files = [image.file, clip.file];
    try {
        if (navigator.share && navigator.canShare?.({ files })) {
            await navigator.share({ files });
            return;
        }
    } catch (error) {
        if (error.name === 'AbortError') return;
    }
    const notice = document.getElementById('home-mission-notice');
    const actions = element('div', 'study-actions');
    actions.append(
        missionButton('1. 인증 사진 저장', 'study-action', () => downloadMissionFile(image)),
        missionButton('2. 음성 파일 저장', 'study-action', () => downloadMissionFile(clip))
    );
    notice.replaceChildren(element('p', '', '사진과 음성을 순서대로 저장한 뒤 첨부해 주세요.'), actions);
    notice.hidden = false;
}

function downloadMissionFile(clip) {
    const link = element('a');
    const href = clip.url || URL.createObjectURL(clip.file);
    link.href = href;
    link.download = clip.file.name;
    document.body.append(link);
    link.click();
    link.remove();
    if (!clip.url) setTimeout(() => URL.revokeObjectURL(href), 30000);
}

function priorCards(date) {
    const cards = new Map();
    for (const mission of SCHEDULE.values()) {
        if (mission.date >= date) break;
        for (const card of makeChapterCards(mission.chapter, [mission.part])) cards.set(cardKey(card), card);
    }
    return cards;
}

function getReviewSettings(settings, preserveSessionSettings = false) {
    const savedLimit = settings?.limit;
    const validLimit = Number.isInteger(savedLimit) && savedLimit >= 30 && (preserveSessionSettings || savedLimit <= 50);
    const limit = validLimit
        ? (preserveSessionSettings ? savedLimit : closestReviewLimit(savedLimit)) : DEFAULT_REVIEW_SETTINGS.limit;
    const savedRetention = settings?.retention;
    const validRetention = Number.isInteger(savedRetention) && savedRetention >= 80 && savedRetention <= 99;
    if (!validRetention) return { limit, retention: DEFAULT_REVIEW_SETTINGS.retention };
    const retention = preserveSessionSettings ? savedRetention : REVIEW_RETENTIONS.reduce((nearest, option) =>
        Math.abs(option - savedRetention) < Math.abs(nearest - savedRetention) ? option : nearest);
    return { limit, retention };
}

const REVIEW_LIMITS = [30, 35, 40, 45, 50];

function recommendReviewSettings(candidateCount) {
    if (candidateCount <= 30) return null;
    return {
        candidateCount,
        limits: REVIEW_LIMITS.filter(limit => limit > 30 && limit < candidateCount),
        adjustRetention: candidateCount > 51
    };
}


function reviewLimitValue() {
    return Number(document.querySelector('input[name="review-limit"]:checked').value);
}

function closestReviewLimit(limit) {
    return REVIEW_LIMITS.reduce((nearest, option) =>
        Math.abs(option - limit) < Math.abs(nearest - limit) ? option : nearest);
}

function selectedReviewRetention() {
    return Number(document.querySelector('input[name="review-retention"]:checked').value);
}

function renderReviewIntervalExamples(examples = document.getElementById('review-interval-examples'),
    targetRetention = selectedReviewRetention()) {
    const retention = targetRetention / 100;
    const now = simulatedNow();
    examples.replaceChildren();
    if (!window.StackUpFsrs) {
        const row = examples.insertRow();
        const cell = row.insertCell();
        cell.colSpan = 3;
        cell.textContent = '복습 간격을 불러오지 못했어요.';
        return;
    }
    const firstGood = StackUpFsrs.rate(null, '술술', now, retention);
    const earlier = StackUpFsrs.rate(null, '술술', now - (firstGood.due - now), retention);
    const today = utcDay(kstDay(now));
    for (const rating of Object.keys(REVIEW_STATUS_WEIGHTS)) {
        const row = examples.insertRow();
        const label = element('th', '', rating);
        label.scope = 'row';
        row.append(label);
        for (const previousCard of [null, earlier]) {
            const card = StackUpFsrs.rate(previousCard, rating, now, retention);
            const days = Math.round((utcDay(kstDay(card.due)) - today) / DAY_MS);
            row.insertCell().textContent = days + '일 후';
        }
    }
}

function openReviewBacklogNotice(date, { limits, candidateCount, adjustRetention }) {
    const dialog = document.getElementById('review-backlog-dialog');
    if (dialog.open) return;
    const options = element('div', 'review-backlog-options');
    const choose = change => {
        dialog.close();
        openReviewRecommendation(change, date);
    };
    for (const limit of limits) {
        options.append(missionButton(`${limit}장`, 'study-action', () => choose({ limit })));
    }
    options.append(missionButton(`전체 ${candidateCount}장`, 'study-action', () => choose({ all: true })));
    if (adjustRetention) options.append(missionButton('목표 기억률 조정하기', 'study-action', () => choose({ chooseRetention: true })));
    document.getElementById('review-backlog-message').textContent = `전체 복습 대상 ${candidateCount}장 중 오늘 학습할 양을 선택해 주세요.`;
    document.getElementById('review-backlog-choices').replaceChildren(options);
    dialog.showModal();
    sessionStorage.setItem(reviewBacklogNoticeKey(), date);
}

function reviewBacklogNoticeKey() {
    return `stackup.backlog.${testMode ? 'test' : 'live'}.${currentUserUid}`;
}

function scheduleReviewBacklogNotice(date, recommendation) {
    const uid = currentUserUid;
    setTimeout(() => {
        if (uid !== currentUserUid || displayedHomeMission()?.date !== date || sessionStorage.getItem(reviewBacklogNoticeKey()) === date ||
            !document.body.classList.contains('stack-home') || document.querySelector('dialog[open]')) return;
        openReviewBacklogNotice(date, recommendation);
    }, 0);
}

const reviewRecommendationDialog = document.getElementById('review-recommendation-dialog');
let pendingReviewRecommendation;

function openReviewRecommendation(change, date) {
    if (!progressReady || reviewRecommendationDialog.open) return;
    pendingReviewRecommendation = { change, date };
    const settings = getReviewSettings(missionState.reviewSettings);
    const retentionOptions = document.getElementById('review-recommendation-retention');
    retentionOptions.hidden = !change.chooseRetention;
    retentionOptions.disabled = !change.chooseRetention;
    retentionOptions.querySelector(`[value="${settings.retention}"]`).checked = true;
    if (change.chooseRetention) refreshRecommendationIntervals();
    document.getElementById('review-recommendation-text').textContent = change.chooseRetention
        ? '목표 기억률을 선택하면 저장된 복습일과 오늘 남은 카드 목록을 다시 계산해요.'
        : change.all ? '오늘 복습 대상 전체를 학습할까요? 평소 하루 한도는 유지돼요.'
            : `하루 복습 한도를 ${change.limit}장으로 설정할까요? 완료하지 않은 당일 복습에도 적용돼요.`;
    reviewRecommendationDialog.querySelector('[role=alert]').textContent = '';
    reviewRecommendationDialog.showModal();
}

reviewRecommendationDialog.addEventListener('cancel', event => {
    if (reviewRecommendationDialog.querySelector('[type=submit]').disabled) event.preventDefault();
});

function refreshRecommendationIntervals() {
    const selected = document.querySelector('input[name="recommended-retention"]:checked');
    renderReviewIntervalExamples(document.getElementById('review-recommendation-examples'), Number(selected.value));
}

function rescheduleReviewMemory(memory, retention) {
    if (!window.StackUpFsrs) throw new Error('복습 계산 파일을 불러오지 못했어요.');
    return Object.fromEntries(Object.entries(memory).flatMap(([key, card]) => {
        if (!Number.isFinite(card?.last_review) || !(card.stability > 0)) return [];
        const days = StackUpFsrs.interval(card.stability, retention / 100);
        const due = card.last_review + days * DAY_MS;
        return due === card.due && days === card.scheduled_days
            ? [] : [[key, { ...card, due, scheduled_days: days }]];
    }));
}

function reviewSettingsPatch(state, ratings, change, date) {
    const previousSettings = getReviewSettings(state.reviewSettings);
    const settings = getReviewSettings({ ...previousSettings, ...change });
    const home = { reviewSettings: settings };
    const source = date ? priorCards(date) : new Map();
    const retentionChanged = settings.retention !== previousSettings.retention;
    const inputs = date ? scheduledReviewInputs(date, source, state) : { memory: state.memory || {}, cards: source };
    if (retentionChanged) {
        const baseline = date ? scheduledReviewInputs(date, source, { ...state, practiceReviews: {} }).memory : state.memory || {};
        const rescheduled = rescheduleReviewMemory(baseline, settings.retention);
        if (Object.keys(rescheduled).length) home.memory = rescheduled;
        const staged = Object.entries(state.practiceReviews || {}).filter(([, practice]) => practice);
        const rescheduledPractice = rescheduleReviewMemory(
            Object.fromEntries(staged.map(([key, practice]) => [key, practice.memory])), settings.retention);
        const practiceUpdates = staged.filter(([key]) => rescheduledPractice[key])
            .map(([key, practice]) => [key, { ...practice, memory: rescheduledPractice[key] }]);
        if (practiceUpdates.length) home.practiceReviews = Object.fromEntries(practiceUpdates);
    }

    if (!date || !canRunMission(date) || date <= FIRST_MISSION) return { stackUpHome: home };
    const review = state.days?.[date]?.review;
    const staleFirstReview = date === FIRST_REVIEW_MISSION && !review?.keys?.length &&
        cumulativeReviewPlan(date, source, state, ratings).keys.length > 0;
    if (review?.completedAt && !staleFirstReview) return { stackUpHome: home };
    const useAll = Boolean(change.all || (review?.all && change.limit == null));
    if (review?.keys && review.settings?.limit === settings.limit && review.settings?.retention === settings.retention &&
        !useAll && !review.all && !staleFirstReview) return { stackUpHome: home };
    const memory = reviewMemoryForDate({
        memory: { ...inputs.memory, ...home.memory },
        practiceReviews: { ...state.practiceReviews, ...home.practiceReviews }
    }, date);
    const done = new Set((review?.keys || []).filter(key => source.has(key) && review.done?.[key]));
    const extra = chooseReviewKeys(new Map([...inputs.cards].filter(([key]) => !done.has(key))),
        memory, date, reviewRatingsForDate(state, ratings, date), useAll ? Infinity : Math.max(0, settings.limit - done.size));
    const keys = [...done, ...shuffleJubPuzzle(extra.keys)];
    home.days = { [date]: { review: {
        ...(staleFirstReview && review?.completedAt ? { completedAt: null } : {}),
        all: useAll, settings: { ...settings, limit: useAll ? Math.max(1, keys.length) : settings.limit },
        keys, randomOrder: true, candidateCount: done.size + extra.candidateCount,
        deferredCount: extra.deferredCount, oldestDeferredDays: extra.oldestDeferredDays
    } } };
    return { stackUpHome: home };
}

async function saveReviewRecommendation(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const pending = pendingReviewRecommendation;
    if (!pending || !progressReady || form.querySelector('[type=submit]').disabled) return;
    const selectedRetention = form.querySelector('input[name="recommended-retention"]:checked');
    const change = pending.change.chooseRetention ? { retention: Number(selectedRetention.value) } : pending.change;
    form.querySelector('[type=submit]').disabled = true;
    try {
        await updateMissionState((state, document) =>
            reviewSettingsPatch(state, document.cardStats || {}, change, pending.date));
        reviewRecommendationDialog.close();
        showAppNotice('복습 설정을 저장했어요.');
    } catch (error) {
        form.querySelector('[role=alert]').textContent = error.message || '저장하지 못했어요. 다시 시도해 주세요.';
    } finally {
        form.querySelector('[type=submit]').disabled = false;
    }
}

function openReviewSettings() {
    const { limit, retention } = getReviewSettings(missionState.reviewSettings);
    document.querySelector(`input[name="review-retention"][value="${retention}"]`).checked = true;
    document.getElementById('review-settings-error').textContent = '';
    renderReviewIntervalExamples();
    document.getElementById('review-settings-dialog').showModal();
    document.querySelector(`input[name="review-limit"][value="${closestReviewLimit(limit)}"]`).checked = true;
}

async function saveReviewSettings(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const limit = reviewLimitValue();
    const retention = selectedReviewRetention();
    const button = form.querySelector('[type=submit]');
    const error = document.getElementById('review-settings-error');
    button.disabled = true;
    error.textContent = '';
    try {
        const mission = displayedHomeMission();
        const date = mission && !mission.makeup ? mission.date : kstDay();
        await updateMissionState((state, data) => reviewSettingsPatch(state, data.cardStats || {}, { limit, retention }, date));
        document.getElementById('review-settings-dialog').close();
    } catch (cause) {
        error.textContent = cause.message;
    } finally {
        button.disabled = false;
    }
}

function chooseReviewKeys(cards, memory, date, ratings = {}, limit = DEFAULT_REVIEW_SETTINGS.limit) {
    const due = [], fresh = [];
    for (const key of cards.keys()) {
        const dueAt = memory[key]?.due;
        if (!Number.isFinite(dueAt)) fresh.push(key);
        else if (kstDay(dueAt) <= date) due.push(key);
    }
    due.sort((a, b) => memory[a].due - memory[b].due);
    const candidates = [...due, ...fresh];
    const picked = new Set();
    if (candidates.length > limit) {
        const quotas = Object.entries(REVIEW_STATUS_WEIGHTS).map(([rating, weight]) => {
            const exact = limit * weight;
            return { rating, count: Math.floor(exact), remainder: exact % 1 };
        });
        quotas.sort((a, b) => b.remainder - a.remainder);
        const unassigned = limit - quotas.reduce((total, quota) => total + quota.count, 0);
        for (let index = 0; index < unassigned; index++) quotas[index].count++;
        for (const { rating, count } of quotas) {
            candidates.filter(key => ratings[key] === rating).slice(0, count).forEach(key => picked.add(key));
        }
    }
    for (const key of candidates) {
        if (picked.size >= limit) break;
        picked.add(key);
    }
    const oldestDeferred = due.find(key => !picked.has(key));
    const oldestDeferredDays = oldestDeferred
        ? Math.max(0, (utcDay(date) - utcDay(kstDay(memory[oldestDeferred].due))) / DAY_MS) : null;
    return { keys: [...picked], candidateCount: candidates.length, deferredCount: candidates.length - picked.size, oldestDeferredDays };
}

function seedRecordingMemory(state, date, ratings, time, savedRetention) {
    if (!window.StackUpFsrs || !Number.isFinite(time)) return {};
    const retention = (savedRetention || getReviewSettings(state.reviewSettings).retention) / 100;
    const reviewedAt = time >= missionDeadline(date) ? time : Math.min(time, missionDeadline(date) - MISSION_GRACE_MS - 1);
    return Object.fromEntries(Object.entries(ratings).flatMap(([key, status]) =>
        state.memory?.[key] || !Object.hasOwn(RATINGS, status)
            ? []
            : [[key, StackUpFsrs.rate(null, status, reviewedAt, retention)]]));
}

function reviewMemoryForDate(state, date) {
    const memory = { ...state.memory };
    for (const [key, practice] of Object.entries(state.practiceReviews || {})) {
        if (practice && practice.effectiveDay <= date &&
            practice.memory.last_review >= (memory[key]?.last_review ?? -Infinity)) {
            memory[key] = practice.memory;
        }
    }
    return memory;
}

function reviewRatingsForDate(state, ratings, date) {
    const eligible = { ...ratings };
    for (const [key, practice] of Object.entries(state.practiceReviews || {})) {
        if (practice && practice.effectiveDay > date) eligible[key] = practice.priorStatus;
    }
    return eligible;
}

function promotePracticeReviews(state) {
    // Keep yesterday's list consistent until its Korean-time grace period ends.
    const date = kstDay(simulatedNow() - MISSION_GRACE_MS);
    const finished = Object.entries(state.practiceReviews || {}).filter(([, entry]) => entry && entry.effectiveDay <= date);
    if (!finished.length) return null;
    const memory = reviewMemoryForDate(state, date);
    return {
        memory: Object.fromEntries(finished.map(([key]) => [key, memory[key]])),
        practiceReviews: Object.fromEntries(finished.map(([key]) => [key, null]))
    };
}

function scheduledReviewInputs(date, cards, state) {
    const memory = reviewMemoryForDate(state, date);
    const waitingForRating = new Set();
    for (const mission of SCHEDULE.values()) {
        if (mission.date >= date) break;
        const day = state.days?.[mission.date];
        const ratings = day?.recordingRatings || {};
        if (!day?.recordedAt || !Object.keys(ratings).length ||
            Date.parse(day.recordedAt) <= Date.parse(state.recordingRatingsResetAt || "")) continue;
        const sourceCards = makeChapterCards(mission.chapter, [mission.part]);
        for (const card of sourceCards) {
            const key = cardKey(card);
            if (!cards.has(key)) continue;
            if (Object.hasOwn(RATINGS, ratings[key])) waitingForRating.delete(key);
            else if (!memory[key]) waitingForRating.add(key);
        }
        const relevant = Object.fromEntries(Object.entries(ratings).filter(([key]) => cards.has(key)));
        Object.assign(memory, seedRecordingMemory({ ...state, memory }, mission.date, relevant, Date.parse(day.recordedAt), day.recordingRetention));
    }
    return { memory, cards: new Map([...cards].filter(([key]) => !waitingForRating.has(key))) };
}

function cumulativeReviewPlan(date, sourceCards, state = missionState, ratings = cardStats, makeup = false) {
    const { memory, cards } = scheduledReviewInputs(date, sourceCards, state);
    const existing = state.days?.[date]?.review;
    const settings = existing?.keys
        ? getReviewSettings(existing.settings, true)
        : getReviewSettings(state.reviewSettings);
    const savedKeys = existing?.keys || [];
    const available = savedKeys.filter(key => (makeup ? sourceCards : cards).has(key) && (
        makeup ||
        existing?.completedAt && savedKeys.length || existing?.done?.[key] ||
        !Number.isFinite(memory[key]?.due) || kstDay(memory[key].due) <= date
    ));
    const missing = available.length !== savedKeys.length;
    const emptyFirstReview = date === FIRST_REVIEW_MISSION && cards.size > 0 && available.length === 0;
    const refresh = emptyFirstReview || (existing?.completedAt ? missing : !existing?.keys || missing || existing.candidateCount > cards.size);
    if (!refresh && Number.isInteger(existing?.candidateCount)) {
        return {
            existing, settings, available, refresh, keys: available,
            candidateCount: Math.max(available.length, Math.min(makeup ? sourceCards.size : cards.size, existing.candidateCount))
        };
    }
    const selected = new Set(available);
    const remaining = new Map([...cards].filter(([key]) => !selected.has(key)));
    const reviewDate = makeup ? kstDay() : date;
    const extra = chooseReviewKeys(remaining, memory, reviewDate, reviewRatingsForDate(state, ratings, reviewDate),
        refresh ? Math.max(0, settings.limit - available.length) : 0);
    const candidateCount = available.length + extra.candidateCount;
    return { existing, settings, available, extra, refresh, candidateCount, keys: [...available, ...extra.keys] };
}

async function startDailyReview(mission, button) {
    if (button.disabled) return;
    if (!Object.keys(studyCatalog).length) {
        alert('학습 데이터를 불러오지 못했어요. data.js를 확인해 주세요.');
        return;
    }
    button.disabled = true;
    const cards = priorCards(mission.date);
    try {
        if (!window.StackUpFsrs) throw new Error('복습 계산 파일을 불러오지 못했어요.');
        const state = await updateMissionState((previous, document) => {
            if (!canRunMission(mission.date, mission.makeup)) throw new Error('이 날짜의 미션을 다시 열어 주세요.');
            const { existing, settings, available, extra, refresh, candidateCount } =
                cumulativeReviewPlan(mission.date, cards, previous, document.cardStats || {}, mission.makeup);
            const staleFirstReview = mission.date === FIRST_REVIEW_MISSION && !available.length && extra?.keys.length;
            if (existing?.completedAt && !staleFirstReview) return null;
            const done = existing?.done || {};
            if (!refresh && existing?.settings && existing.randomOrder && available.some(key => !done[key])) return null;
            const review = { keys: available, randomOrder: true, settings };
            if (staleFirstReview) review.completedAt = null;
            if (refresh) {
                review.keys = [...available, ...shuffleJubPuzzle(extra.keys)];
                review.candidateCount = candidateCount;
                review.deferredCount = extra.deferredCount;
                review.oldestDeferredDays = extra.oldestDeferredDays;
            } else if (!existing?.randomOrder) {
                review.keys = shuffleJubPuzzle(available);
            }
            if (review.keys.every(key => done[key])) review.completedAt = new Date(simulatedNow()).toISOString();
            return { stackUpHome: { days: { [mission.date]: { review } } } };
        });
        const { existing: review, keys: available } = cumulativeReviewPlan(mission.date, cards, state, cardStats, mission.makeup);
        if (!available.length) {
            showMissionResult(mission.makeup ? '이 날짜에 복습할 카드가 없어요.' : '오늘 복습할 카드가 없어요.');
            return;
        }
        switchMainMode('quiz');
        document.body.classList.add('mission-quiz');
        dailyReview = { date: mission.date, makeup: mission.makeup, ratings: {},
            ...(review.completedAt ? { practiceOnly: true, done: {} } : {}) };
        quizPool = available.map(key => cards.get(key));
        currentQuizIndex = review.completedAt ? 0 : available.findIndex(key => !review.done?.[key]);
        isRandomQuiz = false;
        quizSetupArea.style.display = 'none';
        quizPlayArea.style.display = 'block';
        renderQuizCard();
    } catch (error) {
        alert(error.message);
    } finally {
        button.disabled = false;
    }
}

function partRoundKey(card) {
    return card.wk + '_' + card.type;
}

function fullPartKeys(card) {
    return TRACKER_PARTS.some(([part]) => part === card.type)
        ? new Set(makeChapterCards(card.wk, [card.type]).map(cardKey))
        : new Set();
}

function nextPartRound(state, part) {
    return (state.rounds?.[part] ?? Number(!state.roundsReset && legacyRounds.has(part))) + 1;
}

async function recordCompletedQuizRounds(cards, completed) {
    const parts = new Map(cards.map(card => [partRoundKey(card), card]));
    const finishedParts = [...parts].flatMap(([part, card]) => {
        const full = fullPartKeys(card);
        return full.size && [...full].every(key => completed.has(part + '_' + key)) ? [part] : [];
    });
    if (!finishedParts.length) return false;

    await updateMissionState(state => ({
        stackUpHome: { rounds: Object.fromEntries(finishedParts.map(part => [part, nextPartRound(state, part)])) }
    }));
    return true;
}

async function scoreDailyReview(session, card, status) {
    const key = cardKey(card);
    if (session.practiceOnly) {
        session.done[key] = true;
        session.ratings[key] = status;
        noteQuizStudyActivity(card);
        renderQuizCard();
        return;
    }
    const now = simulatedNow();
    await updateMissionState(previous => {
        if (!canRunMission(session.date, session.makeup)) {
            throw new Error('이 날짜의 미션을 다시 열어 주세요.');
        }
        const review = previous.days?.[session.date]?.review;
        if (!review || review.completedAt || !review.keys.includes(key) || review.done?.[key]) return null;
        const memorized = reviewMemoryForDate(previous, kstDay(now))[key] ||
            scheduledReviewInputs(session.date, new Map([[key, card]]), previous).memory[key];
        // The test clock can be moved back after a later review has already been saved.
        // Record completion for this date without feeding a negative interval to FSRS.
        const hasLaterReview = memorized?.last_review > now || previous.practiceReviews?.[key]?.memory.last_review > now;
        const activityDay = missionStudyActivityDay(session.date, now);
        const reviewPatch = { done: { [key]: true }, ratings: { [key]: status }, studyActivityDays: { [key]: activityDay } };
        const homePatch = {
            ...studyActivityPatch(previous, activityDay, {missionReview:[key]}),
            days: { [session.date]: { review: reviewPatch } }
        };
        if (!hasLaterReview) {
            const memory = StackUpFsrs.rate(memorized, status, now, getReviewSettings(review.settings, true).retention / 100);
            homePatch.memory = { [key]: memory };
            if (previous.practiceReviews?.[key]?.memory.last_review <= now) homePatch.practiceReviews = { [key]: null };
        }
        const part = partRoundKey(card);
        const full = fullPartKeys(card);
        if (full.size && !review.roundsCredited?.[part] &&
            [...full].every(item => item === key || review.done?.[item])) {
            reviewPatch.roundsCredited = { [part]: true };
            homePatch.rounds = { [part]: nextPartRound(previous, part) };
        }
        if (review.keys.every(other => other === key || review.done?.[other])) reviewPatch.completedAt = new Date(now).toISOString();
        return {
            ...(!hasLaterReview && { cardStats: { [key]: status } }),
            stackUpHome: homePatch
        };
    });
    if (dailyReview !== session || cardKey(quizPool[currentQuizIndex]) !== key) return;
    session.ratings[key] = missionState.days?.[session.date]?.review?.ratings?.[key] || status;
    renderQuizCard();
}

function jubReviewPlan(date) {
    const chapters = [...new Set(savedJubs.map(jub => jub.ch))];
    const cards = new Map(makeJubCards(chapters)
        .filter(card => card.jubReviewDay && card.jubReviewDay <= date)
        .map(card => [cardKey(card), card]));
    const settings = getReviewSettings(missionState.reviewSettings);
    const effectiveMemory = reviewMemoryForDate(missionState, date);
    const effectiveRatings = reviewRatingsForDate(missionState, cardStats, date);
    const memory = {};
    const ratings = {};
    const pending = new Map(cards);
    for (const [key, card] of cards) {
        const evaluationKey = cardEvaluationKey(card);
        memory[key] = effectiveMemory[evaluationKey];
        ratings[key] = effectiveRatings[evaluationKey];
        if (Number.isFinite(memory[key]?.last_review) && kstDay(memory[key].last_review) === date) pending.delete(key);
    }
    const remaining = Math.max(0, settings.limit - (cards.size - pending.size));
    const selected = chooseReviewKeys(pending, memory, date, ratings, remaining);
    const practiceCount = selected.keys.length ? 0 : Math.min(cards.size, settings.limit);
    return { cards, settings, selected, practiceCount };
}

async function startJubDailyReview(date, button) {
    if (button.disabled || !progressReady || !canStartJubSubMission(date)) return;
    if (!window.StackUpFsrs) { showAppNotice('복습 계산 파일을 불러오지 못했어요.'); return; }
    const { cards, settings, selected, practiceCount } = jubReviewPlan(date);
    if (!cards.size) { showAppNotice('복습할 줍줍 문장이 없어요.'); return; }
    const practiceOnly = practiceCount > 0;
    const keys = practiceOnly ? shuffleJubPuzzle([...cards.keys()]).slice(0, practiceCount) : selected.keys;

    switchMainMode('quiz');
    document.body.classList.add('mission-quiz');
    dailyReview = { date, kind: 'jubReview', settings, done: {}, ratings: {}, practiceOnly };
    quizPool = shuffleJubPuzzle(keys).map(key => cards.get(key));
    currentQuizIndex = 0;
    isRandomQuiz = false;
    quizSetupArea.style.display = 'none';
    quizPlayArea.style.display = 'block';
    renderQuizCard();
}

async function scoreJubDailyReview(session, card, status) {
    const key = cardKey(card);
    const evaluationKey = cardEvaluationKey(card);
    const now = simulatedNow();
    if (!session.practiceOnly) await updateMissionState(previous => {
        const memorized = reviewMemoryForDate(previous, session.date)[evaluationKey];
        const practice = previous.practiceReviews?.[evaluationKey];
        if (practice?.memory.last_review > now ||
            (Number.isFinite(memorized?.last_review) && kstDay(memorized.last_review) >= session.date)) return null;
        const memory = StackUpFsrs.rate(memorized, status, now, session.settings.retention / 100);
        return {
            ...(evaluationKey !== key && { cardStats: { [evaluationKey]: status } }),
            stackUpHome: {
                ...studyActivityPatch(previous, missionStudyActivityDay(session.date, now), {[isVariantJub({eng:sentenceText(card.data), originalEng:card.sourceOriginal}) ? 'variant' : 'jub']:[evaluationKey]}),
                memory: { [evaluationKey]: memory },
                ...(practice && { practiceReviews: { [evaluationKey]: null } })
            }
        };
    });
    if (dailyReview !== session) return;
    session.done[key] = true;
    session.ratings[key] = status;
    noteQuizStudyActivity(card);
    const next = quizPool.findIndex(item => !session.done[cardKey(item)]);
    currentQuizIndex = next < 0 ? quizPool.length - 1 : next;
    stopAll();
    renderQuizCard();
}

function closeDailyReview() {
    if (document.getElementById('status-choice-grp')?.dataset.saving || dailyReview?.finishing) return;
    if (dailyReview?.kind === 'jubReview' && quizPool.length && quizPool.every(card => dailyReview.done[cardKey(card)])) {
        void completeJubReview();
    } else {
        showEntryScreen();
    }
}

async function completeJubReview() {
    const session = dailyReview;
    if (session?.kind !== 'jubReview' || session.finishing || !quizPool.length ||
        quizPool.some(card => !session.done[cardKey(card)])) return;
    session.finishing = true;
    const uid = currentUserUid;
    try {
        if (!await claimJubSubMissionDay(uid, session.date)) {
            if (uid === currentUserUid && dailyReview === session) showAppNotice('사용할 수 있는 서브미션 참여권이 없어요.');
            session.finishing = false;
            return;
        }
        if (uid !== currentUserUid || dailyReview !== session) return;
        stopAll();
        showAppNotice('줍줍 복습을 완료했어요.', { square: true });
        setTimeout(() => {
            if (uid === currentUserUid && dailyReview === session) showEntryScreen();
        }, 2000);
    } catch {
        if (uid === currentUserUid && dailyReview === session) showAppNotice('완료를 저장하지 못했어요. 다시 눌러 주세요.');
        session.finishing = false;
    }
}

setInterval(() => {
    if (expireMissionRecordings()) {
        if (progressReady && entryScreen.style.display === 'flex') renderStackUpHome();
    }
    if (!progressReady || entryScreen.style.display !== 'flex') return;
    if (!document.querySelector('dialog[open]')) offerPreviousMission(kstDay(), previousGraceMission());
    if (renderedHomeDate !== (displayedHomeMission()?.date || kstDay()) || renderedCalendarDay !== kstDay() ||
        displayedMissionGraceDay !== (previousGraceMission()?.date || '')) {
        calendarMonth = '';
        renderStackUpHome();
    } else if (missionCalendar.open &&
        calendarDeadlineDate !== kstDay(simulatedNow() - MISSION_GRACE_MS)) {
        renderMissionCalendar();
    }
}, 1000);


const stackTime = document.getElementById('stack-time');
const stackDate = document.getElementById('stack-date');
const stackClockFormat = new Intl.DateTimeFormat('ko-KR', {
    timeZone: 'Asia/Seoul', month: '2-digit', day: '2-digit', weekday: 'short',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
});

function updateStackClock() {
    const now = new Date(simulatedNow());
    const parts = Object.fromEntries(stackClockFormat.formatToParts(now).map(({ type, value }) => [type, value]));
    stackTime.dateTime = now.toISOString();
    stackDate.textContent = `${parts.month}.${parts.day} (${parts.weekday})`;
    stackTime.textContent = `${parts.hour}:${parts.minute}:${parts.second}`;
}

updateStackClock();
setInterval(updateStackClock, 1000);
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateStackClock();
});

const testMenu = document.querySelector('.test-menu');
document.addEventListener('click', event => {
    if (testMenu.open && !testMenu.contains(event.target)) testMenu.open = false;
});
testMenu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && testMenu.open) {
        testMenu.open = false;
        testMenu.querySelector('summary').focus();
        event.stopPropagation();
    }
});

;
/* member-admin.js */
let adminAllowed = false;
let adminLoading = false;
let members = [];
let adminServerMembers = [];
let adminMemberStatuses = new Map();
let adminMemberAccessRunning = false;
const selectedAdminMembers = new Set();
let adminResetRunning = false;
let adminResetTargets = [];

const adminDialog = document.getElementById('member-admin');
const memberList = document.getElementById('admin-members');
const adminMessage = document.getElementById('admin-message');
const credentialBox = document.getElementById('admin-credential');
const credentialInput = document.getElementById('admin-temporary-password');

async function checkAdminAccess(uid) {
    hideMemberAdmin();
    const user = auth.currentUser;
    if (user?.uid !== uid || (user.email || '').split('@')[0].toLowerCase() !== 'raina') return;
    const crown = document.getElementById('member-admin-button');
    try {
        await db.collection('studyUsers').limit(1).get({ source: 'server' });
        if (uid !== currentUserUid) return;
        adminAllowed = true;
        crown.hidden = false;
        document.getElementById('admin-open-test').hidden = requestedTestMode;
        return true;
    } catch {
        if (uid !== currentUserUid) return;
        crown.title = 'Firebase의 관리자 UID와 Firestore 규칙을 확인해 주세요.';
        crown.hidden = false;
    }
}

function hideMemberAdmin() {
    adminAllowed = false;
    document.getElementById('admin-open-test').hidden = true;
    const crown = document.getElementById('member-admin-button');
    crown.hidden = true;
    crown.removeAttribute('title');
    if (adminDialog.open) adminDialog.close();
    if (adminResetDialog.open) adminResetDialog.close();
    members = [];
    adminServerMembers = [];
    adminMemberStatuses.clear();
    adminResetTargets = [];
    selectedAdminMembers.clear();
    memberList.replaceChildren();
    clearAdminCredential();
}

function clearAdminCredential() {
    credentialInput.value = '';
    credentialBox.hidden = true;
}

function openMemberAdmin() {
    if (adminDialog.open) return;
    if (!adminAllowed) {
        showAppNotice('Firebase의 관리자 UID와 Firestore 규칙을 확인해 주세요.');
        return;
    }
    document.getElementById('admin-test-note').hidden = !testMode;
    adminDialog.showModal();
    void loadAdminMembers();
}

async function loadAdminMembers() {
    if (!adminAllowed || adminLoading || adminMemberAccessRunning) return;
    adminLoading = true;
    const uid = currentUserUid;
    try {
        const result = await db.collection('studyUsers').get({ source: 'server' });
        if (uid !== currentUserUid || !adminAllowed) return;
        adminServerMembers = result.docs;
        adminMemberStatuses.clear();
        refreshAdminMemberList();
        if (testMode || !memberPasswordResetUrl()) return;
        const ids = result.docs.map(doc => doc.id)
            .filter(id => id !== uid && /^[A-Za-z0-9_-]{1,128}$/.test(id));
        const nextStatuses = new Map();
        for (let offset = 0; offset < ids.length; offset += 100) {
            if (uid !== currentUserUid || !adminAllowed || testMode || !adminDialog.open) return;
            const {members: statuses} = await callMemberWorker('/members/status', {uids: ids.slice(offset, offset + 100)});
            for (const [id, status] of Object.entries(statuses)) nextStatuses.set(id, status.disabled);
        }
        if (uid === currentUserUid && adminAllowed && !testMode && adminDialog.open) {
            adminMemberStatuses = nextStatuses;
            renderAdminMembers();
        }
    } catch (error) {
        if (uid === currentUserUid && adminDialog.open) {
            adminMessage.textContent = '회원 정보나 로그인 상태를 확인하지 못했어요. 회원 목록을 새로고침해 주세요.';
        }
    } finally {
        adminLoading = false;
    }
}

function readAdminTestMembers() {
    return JSON.parse(localStorage.getItem(testStorageKey('admin-members')) || '{}');
}

function saveAdminTestMembers(data) {
    localStorage.setItem(testStorageKey('admin-members'), JSON.stringify(data));
}

function refreshAdminMemberList() {
    if (testMode) {
        const records = new Map(adminServerMembers.map(doc => {
            const { userId, email, lastLoginAt } = doc.data();
            return [doc.id, { userId, email, lastLoginAt }];
        }));
        for (const [uid, data] of Object.entries(readAdminTestMembers())) {
            if (data === null) records.delete(uid);
            else records.set(uid, data);
        }
        records.set(currentUserUid, { ...records.get(currentUserUid), ...readTestProgress() });
        members = [...records].map(([id, data]) => ({ id, data: () => data }));
    } else {
        members = [...adminServerMembers];
    }
    members.sort((a, b) => Number(b.id === currentUserUid) - Number(a.id === currentUserUid) ||
        (a.data().userId || a.data().email || '').localeCompare(b.data().userId || b.data().email || '', 'ko'));
    for (const uid of selectedAdminMembers) if (!members.some(member => member.id === uid)) selectedAdminMembers.delete(uid);
    renderAdminMembers();
}

function renderAdminMembers() {
    const search = document.getElementById('admin-filter').value.trim().toLowerCase();
    const now = simulatedNow();
    const totalCards = new Set(Object.keys(studyCatalog).flatMap(chapter =>
        makeChapterCards(chapter).map(cardKey))).size;
    const lastLoginFormat = new Intl.DateTimeFormat('ko-KR', {
        timeZone: 'Asia/Seoul', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    });
    memberList.replaceChildren();
    for (const document of members) {
        const data = document.data();
        const name = document.id === currentUserUid ? 'Raina (관리자)' : data.userId || data.email || '이름 미등록 회원';
        if (!(name + ' ' + (data.email || '') + ' ' + document.id).toLowerCase().includes(search)) continue;
        const days = data.stackUpHome?.days || {};
        const ratings = Object.values(data.cardStats || {}).filter(rating => ['술술', '버벅', '막힘'].includes(rating)).length;
        const saved = Array.isArray(data.jubs) ? data.jubs : [];
        const { penalties, completed, totalMissions, jubs, variants, memos } =
            learningRecordSummary({ days }, saved, data.cardMemos || {}, now);
        const review = days[kstDay(now)]?.review;
        const row = element('article', 'admin-member');
        const detail = element('div', 'admin-member-detail');
        const metrics = element('div', 'admin-member-metrics');
        const percent = (done, total) => total ? Math.min(100, Math.round(done / total * 100)) : 0;
        const rewards = data.jubRewards || {};
        metrics.append(element('span', 'admin-penalties', `⚠️ 패널티 ${penalties}회`),
            element('span', 'admin-learning', `📚 학습률 ${ratings}/${totalCards}장 (${percent(ratings, totalCards)}%)`),
            element('span', 'admin-missions', `🎯 미션 완료 ${completed}/${totalMissions}일 (${percent(completed, totalMissions)}%)`),
            element('span', '', `줍줍 완료 ${earnedJubGrapes(rewards)}일`),
            element('span', 'admin-grapes', `누적 🍇 ${totalJubBunches(rewards)}송이`),
            element('span', '', `🧺 줍줍 ${jubs}장`), element('span', '', `✏️ 변형문장 ${variants}장`), element('span', '', `📝 메모 ${memos}개`));
        const memberName = element('strong', '', name);
        const memberLabel = element('label', 'admin-member-name');
        const checkbox = element('input');
        checkbox.type = 'checkbox';
        checkbox.checked = selectedAdminMembers.has(document.id);
        checkbox.value = document.id;
        checkbox.dataset.memberReset = '';
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) selectedAdminMembers.add(document.id);
            else selectedAdminMembers.delete(document.id);
            syncAdminResetSelection();
        });
        memberLabel.append(checkbox);
        const icon = element('span', 'admin-member-icon', '●');
        icon.setAttribute('aria-hidden', 'true');
        memberLabel.append(icon, memberName);
        const lastLogin = Date.parse(data.lastLoginAt);
        const loginTime = Number.isFinite(lastLogin) ? lastLoginFormat.format(lastLogin) + ' KST' : '기록 없음';
        const identity = element('div', 'admin-member-identity');
        identity.append(memberLabel, element('span', 'admin-last-login', `최근 로그인: ${loginTime}`));
        detail.append(identity, metrics);
        row.append(detail);
        const actions = element('div', 'admin-member-actions');
        actions.append(missionButton('선택초기화', 'study-action admin-reset-member',
            () => openAdminReset('member', document.id)));
        if (document.id !== currentUserUid && (testMode || memberPasswordResetUrl())) {
            const disabled = testMode ? data.loginDisabled === true : adminMemberStatuses.get(document.id);
            const status = element('span', 'admin-member-access-status',
                disabled === undefined ? '로그인 상태 미확인' : disabled ? '사용 중지됨' : '사용 중');
            status.classList.toggle('suspended', disabled === true);
            identity.append(status);
            const action = missionButton(disabled ? '다시 활성화' : '사용 중지',
                'study-action admin-member-access',
                event => updateAdminMemberAccess(document.id, name, !disabled, event.currentTarget));
            action.id = 'admin-access-' + document.id;
            action.disabled = disabled === undefined || adminMemberAccessRunning;
            actions.append(action);
        }
        row.append(actions);
        if (Array.isArray(review?.keys)) {
            const done = review.keys.filter(key => review.done?.[key]).length;
            detail.append(element('p', '', `오늘 누적복습 ${done}/${review.keys.length}장`));
        }
        memberList.append(row);
    }
    if (!memberList.childElementCount) memberList.append(element('p', '', '표시할 회원이 없어요.'));
    syncAdminResetSelection();
}

let adminPasswordResetRunning = false;
function memberPasswordResetUrl() {
    const configured = document.querySelector('meta[name="stackup-password-reset-url"]')?.content.trim();
    if (!configured) return null;
    try {
        const url = new URL(configured);
        return url.protocol === 'https:' && url.hostname.endsWith('.workers.dev') &&
            !url.username && !url.password && !url.port && !url.search && !url.hash &&
            url.pathname === '/reset' ? url.href : null;
    } catch {
        return null;
    }
}

async function callMemberWorker(route, body) {
    const endpoint = memberPasswordResetUrl();
    const operator = auth.currentUser;
    if (!endpoint || !adminAllowed || testMode || !adminDialog.open || operator?.uid !== currentUserUid) {
        throw new Error('Worker unavailable');
    }
    const token = await operator.getIdToken();
    if (operator.uid !== currentUserUid || !adminAllowed || testMode || !adminDialog.open) {
        throw new Error('Admin session changed');
    }
    const response = await fetch(new URL(route, endpoint), {
        method: 'POST',
        credentials: 'omit',
        headers: {'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json'},
        body: JSON.stringify(body)
    });
    const data = await response.json();
    if (!response.ok) {
        const error = new Error('Worker request failed');
        error.code = data.code;
        throw error;
    }
    return data;
}

async function resetAdminMemberPassword(uid, name, button) {
    if (!adminAllowed || testMode || !adminDialog.open || !uid || uid === currentUserUid ||
        adminPasswordResetRunning || adminMemberAccessRunning || adminResetRunning ||
        !adminResetDialog.open || button.hidden || button.disabled || !memberPasswordResetUrl()) return;
    if (!confirm(name + ' 회원의 비밀번호를 초기화하고 새 임시 비밀번호를 발급할까요?')) return;

    adminResetDialog.close();

    const admin = currentUserUid;
    const close = document.getElementById('admin-close');
    const stillOpen = () => admin === currentUserUid && adminAllowed && adminDialog.open && !testMode;
    adminPasswordResetRunning = true;
    button.disabled = true;
    close.disabled = true;
    clearAdminCredential();
    adminMessage.textContent = '임시 비밀번호를 발급하는 중이에요.';
    try {
        const data = await callMemberWorker('/reset', {uid});
        if (!stillOpen()) return;
        if (typeof data?.temporaryPassword !== 'string' || !data.temporaryPassword) throw new Error('Missing password');
        credentialInput.value = data.temporaryPassword;
        credentialBox.hidden = false;
        adminMessage.textContent = data.profilePending
            ? name + ' 회원의 임시 비밀번호를 발급했어요. 다음 로그인에서 비밀번호 변경 화면이 뜨는지 확인해 주세요.'
            : name + ' 회원에게 아래 임시 비밀번호를 개인 메시지로 전달해 주세요.';
        credentialBox.scrollIntoView({block: 'nearest'});
        credentialInput.focus({preventScroll: true});
        credentialInput.select();
    } catch (error) {
        if (!stillOpen()) return;
        const messages = {
            'permission-denied': '관리자 권한을 확인할 수 없어요. 관리자 계정과 서버 설정을 확인해 주세요.',
            'unauthenticated': '관리자 계정으로 다시 로그인해 주세요.',
            'aborted': '이미 초기화 중이에요. 잠시 뒤 확인해 주세요.',
            'not-found': '회원 계정 또는 비밀번호 초기화 기능을 찾을 수 없어요. 배포 상태를 확인해 주세요.',
            'failed-precondition': '회원의 로그인 상태를 확인해 주세요.',
            'uncertain': '초기화 결과를 확인하지 못했어요. 2분 뒤 다시 초기화한 뒤 새로 발급된 비밀번호를 전달해 주세요.',
            'unavailable': '초기화 서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.'
        };
        adminMessage.textContent = messages[error.code] || '비밀번호 초기화를 확인할 수 없어요. 잠시 뒤 다시 시도해 주세요.';
    } finally {
        adminPasswordResetRunning = false;
        button.disabled = false;
        close.disabled = false;
    }
}

async function updateAdminMemberAccess(uid, name, disabled, button) {
    if (!adminAllowed || !adminDialog.open || !uid || uid === currentUserUid ||
        adminMemberAccessRunning || adminLoading || adminPasswordResetRunning || button.disabled) return;
    const action = disabled ? '사용 중지' : '다시 활성화';
    if (!confirm(`${name} 회원의 로그인을 ${action}할까요? 학습 기록은 보관돼요.`)) return;
    if (testMode) {
        const member = members.find(candidate => candidate.id === uid);
        if (!member) return;
        saveAdminTestMembers({ ...readAdminTestMembers(), [uid]: { ...member.data(), loginDisabled: disabled } });
        refreshAdminMemberList();
        adminMessage.textContent = `테스트 목록에서 ${name} 회원을 ${action}했어요.`;
        document.getElementById('admin-access-' + uid)?.focus({preventScroll: true});
        return;
    }
    const admin = currentUserUid;
    const close = document.getElementById('admin-close');
    const stillOpen = () => admin === currentUserUid && adminAllowed && adminDialog.open && !testMode;
    adminMemberAccessRunning = true;
    close.disabled = true;
    renderAdminMembers();
    adminMessage.textContent = '회원 로그인 상태를 변경하는 중이에요.';
    let reload = false;
    try {
        const result = await callMemberWorker('/members/access', {uid, disabled});
        if (result.disabled !== disabled) throw new Error('Access status unavailable');
        if (!stillOpen()) return;
        adminMemberStatuses.set(uid, disabled);
        adminMessage.textContent = `${name} 회원을 ${action}했어요.`;
    } catch {
        if (!stillOpen()) return;
        adminMemberStatuses.delete(uid);
        adminMessage.textContent = '변경 결과를 확인하지 못했어요. 회원의 로그인 상태를 다시 확인할게요.';
        reload = true;
    } finally {
        adminMemberAccessRunning = false;
        close.disabled = false;
        if (stillOpen()) {
            renderAdminMembers();
            if (reload) void loadAdminMembers();
            else document.getElementById('admin-access-' + uid)?.focus({preventScroll: true});
        }
    }
}

const adminResetDialog = document.getElementById('admin-reset-dialog');

function syncAdminResetSelection() {
    const count = selectedAdminMembers.size;
    document.getElementById('admin-reset-count').textContent = `${count}명 선택`;
    document.getElementById('admin-reset-open').disabled = !count || adminResetRunning;
}

function toggleVisibleAdminMembers() {
    const controls = [...memberList.querySelectorAll('[data-member-reset]')];
    const select = controls.some(control => !control.checked);
    for (const control of controls) {
        control.checked = select;
        if (select) selectedAdminMembers.add(control.value);
        else selectedAdminMembers.delete(control.value);
    }
    syncAdminResetSelection();
}

async function openAdminReset(scope = 'selected', memberId = '') {
    if (!adminAllowed || adminResetRunning || adminPasswordResetRunning ||
        adminMemberAccessRunning || adminResetDialog.open) return;
    let targets = scope === 'member' ? [memberId] : [...selectedAdminMembers];
    if (scope === 'all' && testMode) {
        targets = members.map(member => member.id);
    } else if (scope === 'all') {
        const uid = currentUserUid;
        const button = document.getElementById('admin-reset-all');
        if (button.disabled) return;
        button.disabled = true;
        try {
            const snapshot = await db.collection('studyUsers').get({ source: 'server' });
            if (uid !== currentUserUid || !adminAllowed || testMode || !adminDialog.open || adminResetDialog.open) return;
            targets = snapshot.docs.map(doc => doc.id);
        } catch {
            adminMessage.textContent = '전체 회원을 불러오지 못했어요. 다시 시도해 주세요.';
            return;
        } finally {
            button.disabled = false;
        }
    }
    if (!targets.length) return;
    adminResetTargets = targets;
    const passwordButton = document.getElementById('admin-reset-password');
    const member = scope !== 'all' && targets.length === 1 && targets[0] !== currentUserUid
        ? members.find(candidate => candidate.id === targets[0]) : null;
    passwordButton.hidden = !member || testMode || !memberPasswordResetUrl() ||
        adminMemberStatuses.get(member.id) === true;
    passwordButton.onclick = passwordButton.hidden ? null : () => {
        const data = member.data();
        void resetAdminMemberPassword(member.id, data.userId || data.email || '선택한', passwordButton);
    };
    const options = progressResetDialog.querySelector('.reset-options').cloneNode(true);
    for (const choice of options.querySelectorAll('input')) choice.checked = false;
    document.getElementById('admin-reset-options').replaceChildren(options);
    document.getElementById('admin-reset-title').textContent = scope === 'all'
        ? `⚠️ 전체 회원 데이터 초기화 (${targets.length}명)` : `선택한 회원 ${targets.length}명 초기화`;
    adminResetDialog.querySelector('[role=alert]').textContent = '';
    adminResetDialog.showModal();
}

adminResetDialog.addEventListener('cancel', event => {
    if (adminResetRunning) event.preventDefault();
});

async function resetSelectedAdminMembers(event) {
    event.preventDefault();
    if (!adminAllowed || adminResetRunning) return;
    const form = event.currentTarget;
    const targets = [...adminResetTargets];
    const selected = [...form.querySelectorAll('input:checked')];
    const options = new Set(selected.map(input => input.name));
    const message = form.querySelector('[role=alert]');
    if (!targets.length || !options.size) {
        message.textContent = '회원과 초기화 항목을 하나 이상 선택해 주세요.';
        return;
    }
    const names = selected.map(input => input.closest('label').querySelector('strong').textContent);
    if (!confirm(`${testMode ? '테스트 기록 ' : ''}${targets.length}명의 ${names.join(', ')} 기록을 초기화할까요? 이 작업은 되돌릴 수 없어요.`)) return;
    const uid = currentUserUid;
    const failed = [];
    let updated = 0;
    adminResetRunning = true;
    setSettingsFormBusy(form, true);
    try {
        for (const target of targets) {
            if (uid !== currentUserUid || !adminAllowed) return;
            try {
                if (testMode) {
                    if (target === uid) {
                        const next = progressAfterReset(readTestProgress(), options);
                        localStorage.setItem(testStorageKey('progress'), JSON.stringify(next));
                    } else {
                        const data = members.find(member => member.id === target)?.data();
                        if (!data) throw new Error('테스트 회원 기록을 찾지 못했어요.');
                        saveAdminTestMembers({ ...readAdminTestMembers(), [target]: progressAfterReset(data, options) });
                    }
                } else {
                    const ref = userDocument(target);
                    await db.runTransaction(async transaction => {
                        const data = (await transaction.get(ref)).data();
                        if (!data) throw new Error('회원 기록을 찾지 못했어요.');
                        transaction.set(ref, progressAfterReset(data, options));
                    });
                }
                if (uid !== currentUserUid || !adminAllowed) return;
                selectedAdminMembers.delete(target);
                updated++;
            } catch { failed.push(target); }
        }
        if (uid !== currentUserUid || !adminAllowed) return;
        if (targets.includes(uid) && !failed.includes(uid)) {
            await fetchUserProgressFromFirestore();
        }
        if (testMode) refreshAdminMemberList();
        else await loadAdminMembers();
        if (failed.length) {
            adminResetTargets = failed;
            message.textContent = `${updated}명 완료 · ${failed.length}명 미처리. 다시 실행하면 미처리 회원만 처리해요.`;
        } else {
            adminResetDialog.close();
            adminMessage.textContent = `${updated}명의 선택한 항목을 초기화했어요.`;
        }
    } finally {
        adminResetRunning = false;
        setSettingsFormBusy(form, false);
        syncAdminResetSelection();
    }
}

document.getElementById('admin-create').addEventListener('submit', async event => {
    event.preventDefault();
    if (!adminAllowed) return;
    const form = event.currentTarget;
    const button = form.querySelector('button');
    if (button.disabled) return;
    const id = document.getElementById('admin-new-id').value.trim();
    if (!id) return;
    const email = convertIdToEmail(id);
    if (testMode) {
        if (members.some(member => member.data().email?.toLowerCase() === email.toLowerCase())) {
            adminMessage.textContent = '같은 이메일의 테스트 회원이 이미 있어요.';
            return;
        }
        saveAdminTestMembers({ ...readAdminTestMembers(), [`test-${crypto.randomUUID()}`]: { userId: id, email } });
        refreshAdminMemberList();
        form.reset();
        adminMessage.textContent = '이 브라우저에 테스트 회원을 추가했어요.';
        return;
    }
    const password = '123456';
    const uid = currentUserUid;
    let secondaryApp;
    let createdUser;
    button.disabled = true;
    clearAdminCredential();
    adminMessage.textContent = '계정을 만드는 중이에요.';
    try {
        await db.collection('studyUsers').limit(1).get({ source: 'server' });
        if (uid !== currentUserUid || !adminAllowed) return;
        secondaryApp = firebase.initializeApp(firebase.app().options, 'stackup-member-creation');
        const secondaryAuth = secondaryApp.auth();
        await secondaryAuth.setPersistence(firebase.auth.Auth.Persistence.NONE);
        ({ user: createdUser } = await secondaryAuth.createUserWithEmailAndPassword(email, password));
        await userDocument(createdUser.uid).set({ userId: id, email, passwordChanged: false }, { merge: true });
        if (uid === currentUserUid && adminDialog.open) form.reset();
    } catch (error) {
        if (createdUser && error.code === 'permission-denied') {
            try {
                await createdUser.delete();
                createdUser = null;
            } catch { /* Show the created account credentials for recovery. */ }
        }
        if (uid === currentUserUid && adminDialog.open) adminMessage.textContent = createdUser
            ? '계정은 만들었지만 학습 기록을 등록하지 못했어요. Firebase 콘솔에서 계정을 확인해 주세요.'
            : error.message;
        if (!createdUser) return;
    } finally {
        if (secondaryApp) await secondaryApp.delete().catch(() => {});
        button.disabled = false;
    }
    if (uid !== currentUserUid || !adminDialog.open) return;
    if (adminMessage.textContent === '계정을 만드는 중이에요.') adminMessage.textContent = email + ' 계정을 만들었어요.';
    credentialInput.value = password;
    credentialBox.hidden = false;
    credentialInput.select();
    await loadAdminMembers();
});

document.getElementById('admin-filter').addEventListener('input', renderAdminMembers);
adminDialog.addEventListener('cancel', event => {
    if (adminPasswordResetRunning || adminMemberAccessRunning) event.preventDefault();
});
adminDialog.addEventListener('close', () => {
    clearAdminCredential();
    adminMessage.textContent = '';
});

;
/* jub-collection.js */
const jubCollection = document.getElementById('jub-collection');
const jubPuzzleDialog = document.getElementById('jub-puzzle-dialog');
const grapesPerHarvest = 5;
const bunchesPerHarvest = 2;
const grapesPerBoard = 10;
const jubQuizPositions = [3, 6, 9];
const jubPuzzleSize = 10;
const jubHarvestInvite = document.getElementById('jub-harvest-invite');
let jubHarvestInvitePending = false;
let selectedJubChapter = '01';
const additionsPerGrape = 3;
let jubRewards = {};
let jubHarvestPending = false;
let jubRewardDisplayDay;
let jubPuzzle;

function applyJubAddition(progress, day, english) {
    const collected = progress.days?.[day] || [];
    const sentence = english.normalize('NFKC').toLowerCase()
        .replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}'\s]/gu, '').replace(/\s+/g, ' ').trim();
    if (!sentence || collected.length >= additionsPerGrape) return progress;
    // A fingerprint lets the daily counter detect re-additions without storing a second copy of the sentence.
    let hash = 0xcbf29ce484222325n;
    for (const character of sentence) {
        hash = BigInt.asUintN(64, (hash ^ BigInt(character.codePointAt(0))) * 0x100000001b3n);
    }
    const key = hash.toString(16);
    if (collected.includes(key)) return progress;
    return { ...progress, days: { ...progress.days, [day]: [...collected, key] } };
}

function earnedJubGrapes(progress) {
    return Object.values(progress.days || {}).filter(day => day.length === additionsPerGrape).length;
}

function availableJubGrapes(progress) {
    return Math.max(0, earnedJubGrapes(progress) - spentJubGrapes(progress));
}

function jubGrapeBoardStart(progress) {
    return Math.floor(spentJubGrapes(progress) / grapesPerBoard) * grapesPerBoard;
}

function jubQuizForSlot(progress, position) {
    const reward = jubGrapeBoardStart(progress) + position;
    if (progress.completedQuizSlots?.[reward]) return null;
    return { reward, ready: earnedJubGrapes(progress) >= reward };
}

function totalJubBunches(progress) {
    // The base credit is one bunch per harvest, including harvests from previous versions.
    return (progress.harvests || 0) + (progress.bonusBunches || 0);
}

function currentJubBunches(progress) {
    const used = Object.keys(progress.subMissionDays || {}).length;
    return Math.max(0, totalJubBunches(progress) - used);
}

function canStartJubSubMission(date) {
    return Boolean(jubRewards.subMissionDays?.[date]) || currentJubBunches(jubRewards) > 0;
}

async function claimJubSubMissionDay(uid, date) {
    const result = await transactProgress(uid, data => {
        const progress = data.jubRewards || {};
        if (progress.subMissionDays?.[date]) return { value: { progress, allowed: true } };
        if (currentJubBunches(progress) <= 0) return { value: { progress, allowed: false } };
        const patch = { subMissionDays: { [date]: true } };
        return {
            patch: { jubRewards: patch },
            value: { progress: mergeMissionMaps(progress, patch), allowed: true }
        };
    });
    if (uid !== currentUserUid) return false;
    jubRewards = result.progress;
    return result.allowed;
}

function spentJubGrapes(progress) {
    // Earliest harvest records did not store how many grapes were used (ten per harvest).
    return progress.spentGrapes ?? (progress.harvests || 0) * 10;
}

function flagJubHarvestInvite(before, after) {
    if (availableJubGrapes(before) < grapesPerHarvest && availableJubGrapes(after) >= grapesPerHarvest) {
        jubHarvestInvitePending = true;
    }
}

function offerJubHarvestInvite() {
    if (!jubHarvestInvitePending || jubHarvestInvite.open || document.querySelector('dialog[open]') ||
        availableJubGrapes(jubRewards) < grapesPerHarvest) return;
    jubHarvestInvitePending = false;
    if (currentAppMode === 'jub') return;
    jubHarvestInvite.returnValue = '';
    jubHarvestInvite.showModal();
}

jubHarvestInvite.addEventListener('close', () => {
    if (jubHarvestInvite.returnValue === 'yes') {
        switchMainMode('jub');
        document.querySelector('.jub-harvest-marker:not(:disabled)')?.focus();
    }
});

function jubPuzzleCandidates(jubs) {
    return jubs.filter(jub => jub.kor && new Set(jub.eng?.trim().split(/\s+/).map(jubPuzzleWord)).size > 1);
}

function renderJubRewards() {
    if (jubCollection.hidden) return;
    jubRewardDisplayDay = kstDay();
    const today = jubRewards.days?.[jubRewardDisplayDay]?.length || 0;
    const available = availableJubGrapes(jubRewards);
    const spent = spentJubGrapes(jubRewards);
    const boardStart = jubGrapeBoardStart(jubRewards);
    const nextHarvest = nextJubHarvestMilestone(jubRewards);
    const slots = document.getElementById('jub-grape-slots');
    const hasPuzzleCards = jubPuzzleCandidates(savedJubs).length > 0;
    slots.replaceChildren(...Array.from({ length: grapesPerBoard }, (_, index) => {
        const position = index + 1;
        const harvested = boardStart + position <= spent;
        const filled = boardStart + position <= spent + available;
        const slot = element('li', filled ? 'filled' : '');
        const quiz = jubQuizPositions.includes(position) ? jubQuizForSlot(jubRewards, position) : null;
        if (quiz) {
            const marker = missionButton('Q', 'jub-quiz-marker', () => startJubPuzzle(position));
            marker.setAttribute('aria-label', `${position}번째 포도알 문장 배열 퀴즈`);
            marker.disabled = !quiz.ready || !progressReady || !hasPuzzleCards;
            marker.title = !quiz.ready ? `${position}번째 포도알을 모으면 열려요.`
                : !hasPuzzleCards ? '퀴즈를 열려면 줍줍 문장을 담아 주세요.' : '';
            marker.classList.toggle('quiz-waiting', !quiz.ready);
            slot.classList.toggle('quiz-ready', !marker.disabled);
            slot.append(marker);
        } else if (position % grapesPerHarvest === 0 && !harvested) {
            const milestone = boardStart + position;
            const ready = milestone === nextHarvest && available >= grapesPerHarvest;
            const marker = missionButton('', 'jub-harvest-marker', event =>
                harvestJubGrapes(milestone, event.detail === 0));
            const icon = element('span', 'jub-harvest-icon', '🍇');
            icon.setAttribute('aria-hidden', 'true');
            marker.append(icon);
            marker.disabled = !progressReady || jubHarvestPending || milestone !== nextHarvest || !ready;
            marker.classList.toggle('harvest-ready', !marker.disabled);
            slot.classList.toggle('harvest-ready', !marker.disabled);
            marker.setAttribute('aria-label', `${position}번째 포도알 · 포도 ${bunchesPerHarvest}송이 수확`);
            if (marker.disabled) marker.title = '포도알 5개가 모이면 수확할 수 있어요.';
            slot.append(marker);
        } else {
            slot.setAttribute('aria-label', harvested && position % grapesPerHarvest === 0 ? '수확 완료' : filled ? '모은 포도알' : '빈칸');
        }
        return slot;
    }));
    document.getElementById('jub-grape-status').textContent =
        `오늘 ${today}/${additionsPerGrape} 문장 · 총 수확 ${totalJubBunches(jubRewards)}송이 · 현재 ${currentJubBunches(jubRewards)}송이`;
}

function cardsInJubChapter() {
    return savedJubs.filter(jub => jub.ch === selectedJubChapter).reverse().sort((a, b) =>
        (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
}

function renderJubCollection() {
    if (jubCollection.hidden) return;
    renderJubRewards();
    const chapters = [...new Set([
        ...Array.from({ length: 12 }, (_, index) => String(index + 1).padStart(2, '0')),
        ...savedJubs.map(jub => jub.ch).filter(Boolean)
    ])].sort();
    const tabs = document.getElementById('jub-chapter-buttons');
    const focusedChapter = tabs.contains(document.activeElement) ? document.activeElement.dataset.chapter : null;
    tabs.replaceChildren(...chapters.map(chapter => {
        const selected = chapter === selectedJubChapter;
        const count = savedJubs.filter(jub => jub.ch === chapter).length;
        const button = missionButton('', 'chapter-chk-btn' + (selected ? ' active' : ''), () => {
            selectedJubChapter = chapter;
            renderJubCollection();
        });
        button.dataset.chapter = chapter;
        button.setAttribute('aria-pressed', selected);
        button.append(element('strong', '', 'Ch ' + chapter), element('span', '', count + '문장'));
        return button;
    }));
    if (focusedChapter) [...tabs.children].find(button => button.dataset.chapter === focusedChapter)?.focus({ preventScroll: true });

    const cards = cardsInJubChapter();
    document.getElementById('jub-collection-count').textContent = `챕터 ${selectedJubChapter} · ${cards.length}문장`;
    document.getElementById('jub-pdf-button').disabled = !progressReady;
    document.getElementById('jub-chapter-study').disabled = !cards.some(card => card.eng && card.kor);
    const list = document.getElementById('jub-collection-list');
    if (!cards.length) {
        list.replaceChildren(element('p', 'mission-empty', progressReady ? '이 챕터에 담아둔 문장이 없어요.' : '줍줍 문장을 불러오는 중이에요.'));
        return;
    }
    list.replaceChildren(...cards.map(card => jubSentenceBlock(card)));
}

function jubCollectionMemoCard(card) {
    return { wk: card.ch, type: 'jubjub', idx: card.id, data: { text: card.eng } };
}

function jubCollectionMemo(card) {
    return cardMemos[cardKey(jubCollectionMemoCard(card))] ?? cardMemos[card.ch + '_' + card.eng] ?? '';
}

function jubSentenceBlock(card) {
    const row = element('article', 'jub-collection-chapter');
    const text = element('div', 'jub-collection-text');
    text.append(element('strong', '', card.eng), element('p', '', card.kor));
    if (card.ipa) text.append(element('p', 'jub-collection-ipa', card.ipa));
    const memo = jubCollectionMemo(card);
    const memoButton = missionButton('', 'study-context-button', () => {
        openCardMemo(jubCollectionMemoCard(card), memoButton, jubCollectionMemo(card));
    });
    memoButton.title = '메모';
    memoButton.setAttribute('aria-label', '메모');
    const info = element('span', '', 'i');
    info.setAttribute('aria-hidden', 'true');
    memoButton.append(info);
    memoButton.classList.toggle('has-memo', Boolean(memo));
    const edit = jubIconButton('수정', () => openJubDraft(collectionJubDraft(card, edit), card));
    const remove = jubIconButton('삭제', () => {
        if (remove.disabled) return;
        deleteJubEntry(card, { ...collectionJubDraft(card, remove), collectionAction: true });
    });
    const actions = element('div', 'jub-collection-actions');
    actions.append(edit, remove);
    const tools = element('div', 'jub-collection-tools');
    tools.append(memoButton, actions);
    row.append(text, tools, element('p', 'study-context-memo', memo));
    return row;
}

function startJubChapterQuiz() {
    if (!cardsInJubChapter().some(card => card.eng && card.kor)) return;
    const origin = { view: 'jub', scrollTop: document.getElementById('main-scroll-area').scrollTop };
    switchMainMode('quiz');
    quizOrigin = origin;
    startQuizPool(null, { chapters: [selectedJubChapter], types: ['jubjub'], includeStudied: true });
}

function printJubCollection() {
    if (!progressReady) return;
    const chapter = selectedJubChapter;
    const cards = cardsInJubChapter().map(card => ({
        ...card, memo: jubCollectionMemo(card), source: card.section || PART_LABELS[card.baseType] || 'MS'
    }));
    openSentencePrintDocument(cards, `Stack Up - 줍줍 · 챕터 ${chapter} · ${cards.length}문장`);
}

const sentencePrintPreview = document.getElementById('sentence-print-preview');
const sentencePrintScroll = document.getElementById('sentence-print-scroll');
const sentencePrintStatus = document.getElementById('sentence-print-status');
const sentencePrintStart = document.getElementById('sentence-print-start');
const sentencePdfSaveDialog = document.getElementById('sentence-pdf-save');
const sentencePdfSaveStatus = document.getElementById('sentence-pdf-save-status');
const sentencePdfShare = document.getElementById('sentence-pdf-share');
let sentencePdfSession;

async function openSentencePrintDocument(cards, title) {
    if (sentencePrintPreview.open) return;
    sentencePdfSession?.controller.abort();
    const session = { focus: document.activeElement, controller: new AbortController() };
    sentencePdfSession = session;
    const { signal } = session.controller;
    sentencePrintStart.disabled = true;
    sentencePrintScroll.replaceChildren();
    sentencePrintStatus.textContent = 'A4 PDF를 만드는 중이에요…';
    sentencePrintPreview.showModal();
    sentencePrintScroll.scrollTop = 0;

    if (location.protocol === 'file:') {
        sentencePrintStatus.textContent = 'PDF 미리보기와 저장은 Stack Up 웹 주소에서 이용할 수 있어요.';
        return;
    }

    try {
        const { createSentencePdf, renderSentencePdf } = await import('./pdf-assets/sentence-pdf.mjs');
        if (signal.aborted) return;
        const blob = await createSentencePdf(cards, title);
        if (signal.aborted) return;
        const name = title.replace(/[<>:"/\\|?*\x00-\x1F]+/g, '-').slice(0, 110).trim() + '.pdf';
        session.file = new File([blob], name, { type: 'application/pdf' });
        sentencePrintStart.disabled = false;
        const count = await renderSentencePdf(session.file, sentencePrintScroll, signal, () => {
            sentencePrintStatus.textContent = '일부 페이지를 표시하지 못했어요. PDF 파일은 저장할 수 있어요.';
        });
        if (!signal.aborted) sentencePrintStatus.textContent = `A4 · ${count}쪽`;
    } catch (error) {
        if (signal.aborted) return;
        console.error('PDF 미리보기 오류:', error);
        sentencePrintStatus.textContent = session.file
            ? '미리보기를 표시하지 못했어요. PDF 파일은 저장할 수 있어요.'
            : 'PDF를 만들지 못했어요. 미리보기를 닫고 다시 열어 주세요.';
    }
}

sentencePrintStart.addEventListener('click', () => {
    const file = sentencePdfSession?.file;
    if (!file || sentencePdfSaveDialog.open) return;
    const canShare = Boolean(navigator.share && navigator.canShare?.({ files: [file] }));
    document.getElementById('sentence-pdf-name').textContent = file.name;
    sentencePdfShare.hidden = !canShare;
    sentencePdfSaveStatus.textContent = canShare
        ? '공유 메뉴를 열고 ‘파일에 저장’을 선택하면 폴더를 고를 수 있어요.'
        : '다운로드를 누른 뒤 브라우저의 다운로드 목록에서 확인할 수 있어요.';
    sentencePdfSaveDialog.showModal();
});

sentencePdfShare.addEventListener('click', async () => {
    const file = sentencePdfSession?.file;
    if (!file) return;
    try {
        await navigator.share({ files: [file] });
    } catch (error) {
        if (error.name !== 'AbortError' && sentencePdfSaveDialog.open && sentencePdfSession?.file === file) {
            sentencePdfSaveStatus.textContent = '공유 메뉴를 열지 못했어요. 다운로드를 눌러 저장해 주세요.';
        }
    }
});

document.getElementById('sentence-pdf-download').addEventListener('click', () => {
    const file = sentencePdfSession?.file;
    if (!file) return;
    downloadMissionFile({ file });
    sentencePdfSaveStatus.textContent = '다운로드를 요청했어요. 브라우저의 다운로드 목록에서 확인해 주세요.';
});

sentencePrintPreview.addEventListener('close', () => {
    if (sentencePrintPreview.open) return;
    if (sentencePdfSaveDialog.open) sentencePdfSaveDialog.close();
    const session = sentencePdfSession;
    sentencePdfSession = undefined;
    session?.controller.abort();
    sentencePrintScroll.replaceChildren();
    session?.focus?.focus({ preventScroll: true });
});

function nextJubHarvestMilestone(progress) {
    return (Math.floor(spentJubGrapes(progress) / grapesPerHarvest) + 1) * grapesPerHarvest;
}

async function harvestJubGrapes(milestone, restoreFocus) {
    if (jubHarvestPending || !progressReady || !currentUserUid) return;
    jubHarvestPending = true;
    renderJubRewards();
    const uid = currentUserUid;
    try {
        const result = await transactProgress(uid, data => {
            const progress = data.jubRewards || {};
            const available = availableJubGrapes(progress);
            if (milestone !== nextJubHarvestMilestone(progress) || available < grapesPerHarvest) {
                return { patch: null, value: { progress, harvested: false } };
            }
            const credit = {
                harvests: (progress.harvests || 0) + 1,
                bonusBunches: (progress.bonusBunches || 0) + bunchesPerHarvest - 1,
                spentGrapes: spentJubGrapes(progress) + grapesPerHarvest
            };
            return { patch: { jubRewards: credit }, value: { progress: { ...progress, ...credit }, harvested: true } };
        });
        if (uid !== currentUserUid) return;
        jubRewards = result.progress;
        if (result.harvested) {
            renderStackUpHome();
            showAppNotice(`포도 ${bunchesPerHarvest}송이를 수확했어요! 🍇 서브미션에 사용할 수 있어요.`);
        }
    } catch {
        showAppNotice('포도를 수확하지 못했어요. 다시 시도해 주세요.');
    } finally {
        jubHarvestPending = false;
        renderJubRewards();
        if (restoreFocus && uid === currentUserUid && !jubCollection.hidden) {
            const marker = jubCollection.querySelector('.jub-harvest-marker:not(:disabled)');
            (marker || document.getElementById('jub-grape-slots')).focus({ preventScroll: true });
        }
    }
}

function jubPuzzleWord(word) {
    return word.toLowerCase().replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}']/gu, '');
}

function shuffleJubPuzzle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
        const swap = Math.floor(Math.random() * (index + 1));
        [copy[index], copy[swap]] = [copy[swap], copy[index]];
    }
    return copy;
}

function roundJubPuzzleCards(cards, round) {
    // The same round can be revisited. Give each round its own stable sample
    // from the current collection, even if chapters are shown in another order.
    function score(card) {
        let hash = 2166136261;
        for (const char of `${round}:${card.ch}:${card.id ?? card.eng}`) {
            hash = Math.imul(hash ^ char.codePointAt(0), 16777619);
        }
        hash ^= hash >>> 16;
        hash = Math.imul(hash, 0x85ebca6b);
        return (hash ^ hash >>> 13) >>> 0;
    }
    return cards.map(card => ({ card, score: score(card) }))
        .sort((a, b) => a.score - b.score).slice(0, jubPuzzleSize).map(entry => entry.card);
}

function startJubPuzzle(position) {
    if (!jubQuizPositions.includes(position)) return;
    const eligible = jubPuzzleCandidates(savedJubs);
    const quiz = jubQuizForSlot(jubRewards, position);
    if (!quiz?.ready || !eligible.length || jubPuzzleDialog.open) return;
    const { reward } = quiz;
    jubPuzzle = { cards: roundJubPuzzleCards(eligible, reward), index: 0, reward };
    loadJubPuzzleQuestion();
    jubPuzzleDialog.showModal();
}

function loadJubPuzzleQuestion() {
    const card = jubPuzzle.cards[jubPuzzle.index];
    jubPuzzle.words = card.eng.trim().split(/\s+/);
    jubPuzzle.order = shuffleJubPuzzle(jubPuzzle.words.map((_, index) => index));
    if (jubPuzzle.order.every((value, index) => jubPuzzleWord(jubPuzzle.words[value]) === jubPuzzleWord(jubPuzzle.words[index]))) {
        const different = jubPuzzle.order.findIndex(value => jubPuzzleWord(jubPuzzle.words[value]) !== jubPuzzleWord(jubPuzzle.words[0]));
        [jubPuzzle.order[0], jubPuzzle.order[different]] = [jubPuzzle.order[different], jubPuzzle.order[0]];
    }
    jubPuzzle.selected = [];
    jubPuzzle.solved = false;
    document.getElementById('jub-puzzle-progress').textContent = `${jubPuzzle.index + 1} / ${jubPuzzle.cards.length}`;
    document.getElementById('jub-puzzle-prompt').textContent = card.kor;
    document.getElementById('jub-puzzle-feedback').textContent = '';
    document.getElementById('jub-puzzle-next').hidden = true;
    document.getElementById('jub-puzzle-check').hidden = false;
    renderJubPuzzleChoices();
}

function renderJubPuzzleChoices() {
    const { words, order, selected, solved } = jubPuzzle;
    const answer = document.getElementById('jub-puzzle-answer');
    const choices = document.getElementById('jub-puzzle-words');
    function wordButton(index, chosen) {
        const button = missionButton(words[index], 'study-action', () => {
            if (chosen) selected.splice(selected.indexOf(index), 1);
            else selected.push(index);
            document.getElementById('jub-puzzle-feedback').textContent = '';
            renderJubPuzzleChoices();
            (chosen ? choices : answer).querySelector(`[data-word-index="${index}"]`)?.focus();
        });
        button.dataset.wordIndex = index;
        button.classList.add('jub-word-tile');
        button.disabled = solved;
        return button;
    }
    answer.replaceChildren(...selected.map(index => wordButton(index, true)));
    choices.replaceChildren(...order.filter(index => !selected.includes(index)).map(index => wordButton(index, false)));
    document.getElementById('jub-puzzle-check').disabled = selected.length !== words.length;
}

let puzzleDrag = null;
let suppressPuzzleClick = false;

jubPuzzleDialog.addEventListener('pointerdown', event => {
    suppressPuzzleClick = false;
    const tile = event.target.closest('.jub-word-tile');
    if (!tile || !event.isPrimary || event.button !== 0 || jubPuzzle?.solved) return;
    puzzleDrag = { tile, id: event.pointerId, x: event.clientX, y: event.clientY };
});

jubPuzzleDialog.addEventListener('pointermove', event => {
    const drag = puzzleDrag;
    if (!drag || drag.id !== event.pointerId) return;
    if (!drag.active) {
        if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 7) return;
        drag.active = true;
        suppressPuzzleClick = true;
        jubPuzzleDialog.setPointerCapture(event.pointerId);
        drag.tile.classList.add('is-dragging');
    }
    const target = puzzleDropTarget(event);
    jubPuzzleDialog.querySelector('.jub-drop-target')?.classList.remove('jub-drop-target');
    (target?.anchor || target?.zone)?.classList.add('jub-drop-target');
});

function puzzleDropTarget(event) {
    const element = document.elementFromPoint(event.clientX, event.clientY);
    const zone = element?.closest('#jub-puzzle-answer, #jub-puzzle-words');
    if (!zone) return null;
    return { zone, anchor: element.closest('.jub-word-tile') };
}

function finishPuzzleDrag(event, drop) {
    const drag = puzzleDrag;
    if (!drag || drag.id !== event.pointerId) return;
    puzzleDrag = null;
    if (!drag.active) return;
    drag.tile.classList.remove('is-dragging');
    jubPuzzleDialog.querySelector('.jub-drop-target')?.classList.remove('jub-drop-target');
    if (!drop || !jubPuzzle || jubPuzzle.solved) return;
    const target = puzzleDropTarget(event);
    if (!target || target.anchor === drag.tile) return;
    const moved = Number(drag.tile.dataset.wordIndex);
    const selected = jubPuzzle.selected.filter(index => index !== moved);
    if (target.zone.id === 'jub-puzzle-answer') {
        const anchor = target.anchor && Number(target.anchor.dataset.wordIndex);
        const index = selected.indexOf(anchor);
        const box = target.anchor?.getBoundingClientRect();
        const after = box && event.clientX >= box.left + box.width / 2;
        selected.splice(index < 0 ? selected.length : index + Number(after), 0, moved);
    }
    jubPuzzle.selected = selected;
    document.getElementById('jub-puzzle-feedback').textContent = '';
    renderJubPuzzleChoices();
}

jubPuzzleDialog.addEventListener('pointerup', event => finishPuzzleDrag(event, true));
jubPuzzleDialog.addEventListener('pointercancel', event => finishPuzzleDrag(event, false));
jubPuzzleDialog.addEventListener('lostpointercapture', event => {
    if (event.target === jubPuzzleDialog) finishPuzzleDrag(event, false);
});
jubPuzzleDialog.addEventListener('click', event => {
    if (!suppressPuzzleClick || event.detail === 0) return;
    suppressPuzzleClick = false;
    event.preventDefault();
    event.stopPropagation();
}, true);

function checkJubPuzzle() {
    if (!jubPuzzle || jubPuzzle.selected.length !== jubPuzzle.words.length) return;
    const { words, selected } = jubPuzzle;
    const correct = selected.every((wordIndex, index) => jubPuzzleWord(words[wordIndex]) === jubPuzzleWord(words[index]));
    document.getElementById('jub-puzzle-feedback').textContent = correct ? '정답이에요!' : '단어 순서를 다시 살펴보세요.';
    if (!correct) return;
    jubPuzzle.solved = true;
    renderJubPuzzleChoices();
    document.getElementById('jub-puzzle-check').hidden = true;
    const next = document.getElementById('jub-puzzle-next');
    next.textContent = jubPuzzle.index + 1 === jubPuzzle.cards.length ? '완료' : '다음 문장';
    next.hidden = false;
    next.focus();
}

async function nextJubPuzzle() {
    if (!jubPuzzle?.solved || jubPuzzle.saving) return;
    if (jubPuzzle.index + 1 < jubPuzzle.cards.length) {
        jubPuzzle.index++;
        loadJubPuzzleQuestion();
        document.querySelector('#jub-puzzle-words button')?.focus();
        return;
    }
    const puzzle = jubPuzzle;
    const button = document.getElementById('jub-puzzle-next');
    const uid = currentUserUid;
    puzzle.saving = true;
    button.disabled = true;
    try {
        const progress = await transactProgress(uid, data => {
            const rewards = data.jubRewards || {};
            if (rewards.completedQuizSlots?.[puzzle.reward] || earnedJubGrapes(rewards) < puzzle.reward) {
                return { value: rewards };
            }
            const patch = { completedQuizSlots: { [puzzle.reward]: true } };
            return { patch: { jubRewards: patch }, value: mergeMissionMaps(rewards, patch) };
        });
        if (uid !== currentUserUid) return;
        jubRewards = progress;
        if (jubPuzzle === puzzle) jubPuzzleDialog.close();
        renderJubRewards();
        showAppNotice('문장 배열 퀴즈를 완료했어요.');
    } catch {
        document.getElementById('jub-puzzle-feedback').textContent = '완료 기록을 저장하지 못했어요. 다시 눌러 주세요.';
    } finally {
        puzzle.saving = false;
        button.disabled = false;
    }
}

setInterval(() => {
    if (!jubCollection.hidden && jubRewardDisplayDay !== kstDay()) renderJubRewards();
}, 1000);

;
/* jub-editor.js */
const jubEditorDialog = document.getElementById('jub-edit-dialog');
const jubSaveChoice = document.getElementById('jub-save-choice');
const jubEditorForm = jubEditorDialog.querySelector('form');
const jubEnglish = jubEditorForm.elements.english;
const jubKorean = jubEditorForm.elements.korean;
const jubIpa = jubEditorForm.elements.ipa;
const jubIpaPreview = document.getElementById('jub-ipa-preview');
const jubGeneratedFields = document.getElementById('jub-generated-fields');
const jubStatus = document.getElementById('jub-edit-status');
const jubGenerate = document.getElementById('jub-generate');
const jubDictionaryDialog = document.getElementById('jub-dictionary-dialog');
const jubDictionaryQuery = document.getElementById('jub-dictionary-query');
const jubDictionaryStatus = document.getElementById('jub-dictionary-status');
const jubDictionaryResults = document.getElementById('jub-dictionary-results');
let jubDraft;
let jubDictionaryRequest;
let jubLookupRequest;

function jubsForOriginal(chapter, english) {
    return savedJubs.filter(jub => jub.ch === chapter && (jub.originalEng || jub.eng) === english);
}

function hasJubFromOriginal(chapter, english) {
    return jubsForOriginal(chapter, english).length > 0;
}

function openJubEditor(chapter, part, index, sourceButton) {
    const item = partItems(chapter, part)[index];
    if (!item || !progressReady || !currentUserUid || !sourceButton || sourceButton.disabled || jubSaveChoice.open) return;
    const original = sentenceText(item);
    if (!original) return;
    const uid = currentUserUid;
    const draft = { chapter, part, item, original, sourceButton };
    jubSaveChoice.returnValue = '';
    jubSaveChoice.addEventListener('close', async () => {
        if (uid !== currentUserUid || !progressReady) return;
        if (jubSaveChoice.returnValue === 'edit') {
            openJubDraft(draft);
        } else if (jubSaveChoice.returnValue === 'save') {
            const result = await saveJubEntry({ ...draft, quickAdd: true }, original, item.trans || '', item.ipa || '');
            if (result && uid === currentUserUid) {
                showAppNotice(result.earnedGrape ? '문장을 담았어요. 포도알 1개를 받았어요! 🍇' : '문장 그대로 줍줍했어요.');
            }
        }
    }, { once: true });
    jubSaveChoice.showModal();
}

function openQuizJubEditor(sourceButton) {
    const card = quizPool[currentQuizIndex];
    if (!card || dailyReview || activeCapture) return;
    if (isAutoQuizMode) {
        endAutoQuiz();
        stopAll();
        renderQuizCard();
        toggleQuizCardFields();
        sourceButton = document.querySelector('.quiz-basket');
    }
    if (card.type !== 'jubjub') {
        openJubEditor(card.wk, card.type, card.idx, sourceButton);
        return;
    }
    const existing = savedJubs.find(jub => jub.ch === card.wk && String(jub.id) === String(card.idx));
    const source = partItems(card.wk, card.sourcePart).find(item => sentenceText(item) === card.sourceOriginal);
    openJubDraft({
        chapter: card.wk, part: card.sourcePart, item: source,
        original: card.sourceOriginal, sourceButton, quizCard: card
    }, existing);
}

function collectionJubDraft(entry, sourceButton) {
    const chapter = entry.ch;
    const part = entry.baseType;
    const original = entry.originalEng || entry.eng;
    const item = partItems(chapter, part).find(card => sentenceText(card) === original);
    return { chapter, part, original, item, sourceButton };
}

function openJubDraft(draft, existing) {
    if (!progressReady || !currentUserUid || !draft.original) return;
    jubDraft = draft;
    jubEditorDialog.querySelector('details').open = false;
    fillJubDraft(draft, existing);
    renderJubHistory(draft);
    jubEditorDialog.showModal();
}

function fillJubDraft(draft, existing) {
    draft.generation?.abort();
    draft.generation = null;
    draft.editing = existing || null;
    jubEnglish.value = existing?.eng || draft.original;
    resetJubGeneratedFields(draft);
    jubStatus.textContent = '';
    jubGenerate.disabled = false;
    document.getElementById('jub-edit-title').textContent = existing ? '🧺 줍줍 문장 수정' : '문장 변형하기';
    jubEditorForm.querySelector('[type="submit"]').textContent = existing ? '수정 완료' : '추가';
}

function resetJubGeneratedFields(draft) {
    draft.generatedEnglish = null;
    jubGeneratedFields.hidden = true;
    jubIpaPreview.hidden = true;
    for (const field of [jubKorean, jubIpa]) {
        field.value = '';
        field.disabled = true;
    }
}

function openJubDictionary() {
    jubLookupRequest?.abort();
    jubDictionaryQuery.value = jubEnglish.value.slice(jubEnglish.selectionStart, jubEnglish.selectionEnd).trim().slice(0, 80);
    jubDictionaryStatus.textContent = '';
    jubDictionaryResults.hidden = true;
    jubDictionaryDialog.showModal();
    jubDictionaryQuery.select();
}

jubDictionaryDialog.addEventListener('close', () => {
    if (!jubDictionaryDialog.open) jubLookupRequest?.abort();
});

const jubDictionaryParts = new Map([
    ['자', '자동사', 'vi.', 'Intransitive verb', 'intransitive'],
    ['타', '타동사', 'vt.', 'Transitive verb', 'transitive'],
    ['동', '동사', 'v.', 'Verb', 'verb'],
    ['명', '명사', 'n.', 'Noun', '고유명사', '고유_명사', '의존명사', '의존_명사', 'noun', 'proper_noun'],
    ['형', '형용사', 'adj.', 'Adjective', 'adjective'],
    ['부', '부사', 'adv.', 'Adverb', 'adverb'],
    ['대', '대명사', 'pron.', 'Pronoun', 'pronoun'],
    ['한', '한정사', 'det.', 'Determiner', '관형사', 'determiner'],
    ['감', '감탄사', 'interj.', 'Interjection', 'interjection'],
    ['전', '전치사', 'prep.', 'Preposition', 'preposition'],
    ['후', '후치사', 'postp.', 'Postposition', 'postposition'],
    ['접', '접속사', 'conj.', 'Conjunction', 'conjunction'],
    ['조', '조사', 'part.', 'Particle', 'particle'],
    ['수', '수사', 'num.', 'Numeral', 'numeral', 'classifier', 'counter'],
    ['약', '약어', 'abbr.', 'Abbreviation', 'abbreviation'],
    ['표현', '표현', 'phr.', 'Phrase', '합성어', '관용구', '숙어', '속담', 'phrase', 'proverb', 'idiom'],
    ['접사', '접사', 'aff.', 'Affix', '접두사', '접미사', 'prefix', 'suffix', 'affix']
].flatMap(([short, label, englishShort, englishLabel, ...aliases]) => {
    const part = { short, label, englishShort, englishLabel };
    return [label, ...aliases].map(alias => [alias, part]);
}));

function jubDictionaryDefinitions(html, language, edition) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const languageMarker = template.content.getElementById(language);
    const heading = languageMarker?.closest('h2');
    if (!heading) return [];

    const definitions = new Map();
    let partOfSpeech;
    let definitionHeadingLevel = 0;
    for (let block = (heading.closest('.mw-heading') || heading).nextElementSibling; block; block = block.nextElementSibling) {
        const title = block.matches('h2,h3,h4,h5,h6') ? block
            : block.matches('.mw-heading') ? block.querySelector('h2,h3,h4,h5,h6') : null;
        if (title?.tagName === 'H2') break;
        if (title) {
            const level = Number(title.tagName[1]);
            const id = title.id || title.querySelector('.mw-headline')?.id || '';
            const part = jubDictionaryParts.get(id.replace(/_\d+$/, '').toLowerCase());
            if (part) {
                definitionHeadingLevel = level;
                partOfSpeech = part;
            } else if (edition !== 'ko' || level <= definitionHeadingLevel) {
                definitionHeadingLevel = 0;
                partOfSpeech = undefined;
            }
        }
        if (!partOfSpeech || !block.matches('ol')) continue;
        for (const item of block.children) {
            if (!item.matches('li')) continue;
            const definition = item.cloneNode(true);
            definition.querySelectorAll('dl, ul, ol, style, script, sup.reference').forEach(child => child.remove());
            const senseParts = new Set();
            let text = definition.textContent.replace(/\s+/g, ' ').trim().replace(/^\(([^)]+)\)\s*/, (prefix, labels) => {
                const remaining = labels.split(/[,·]/).map(label => label.trim()).filter(label => {
                    const part = jubDictionaryParts.get(label.toLowerCase());
                    if (part?.short !== '자' && part?.short !== '타') return true;
                    senseParts.add(part);
                    return false;
                });
                if (!senseParts.size) return prefix;
                return remaining.length ? '(' + remaining.join(', ') + ') ' : '';
            });
            const parts = senseParts.size ? [...senseParts] : [partOfSpeech];
            if (edition === 'en' && language === 'Korean') {
                // Korean headwords use short English equivalents in the popup.
                if (parts.some(part => ['동', '자', '타'].includes(part.short))) {
                    text = text.replace(/^((?:\([^()]+\)\s+)*)to\s+(?=[a-z])/i, '$1');
                } else if (partOfSpeech.short === '형') {
                    text = text.replace(/^\(to be\)\s+/i, '');
                }
            }
            const key = parts.map(part => part.short).join(',') + ':' + text;
            if (text) definitions.set(key, { text, parts });
            if (definitions.size === 8) return [...definitions.values()];
        }
    }
    return [...definitions.values()];
}

async function fetchJubDictionary(term, language, edition, signal) {
    const params = new URLSearchParams({
        action: 'parse', prop: 'text', format: 'json', formatversion: '2',
        origin: '*', redirects: '1', disableeditsection: '1', page: term
    });
    const response = await fetch(`https://${edition}.wiktionary.org/w/api.php?` + params, {
        signal, credentials: 'omit', referrerPolicy: 'no-referrer'
    });
    if (!response.ok) throw new Error('Dictionary request failed');
    const data = await response.json();
    if (data.error?.code === 'missingtitle' || data.error?.code === 'invalidtitle') return null;
    if (!data.parse?.text) throw new Error('Dictionary entry unavailable');
    const definitions = jubDictionaryDefinitions(data.parse.text, language, edition);
    return definitions.length ? {
        url: `https://${edition}.wiktionary.org/wiki/` + encodeURIComponent(data.parse.title || term),
        definitions
    } : null;
}

async function searchJubDictionary(event) {
    event.preventDefault();
    jubLookupRequest?.abort();
    jubLookupRequest = null;
    jubDictionaryResults.hidden = true;
    const term = jubDictionaryQuery.value.trim().normalize('NFC');
    if (!term) {
        jubDictionaryStatus.textContent = '검색할 단어를 입력해 주세요.';
        jubDictionaryQuery.focus();
        return;
    }
    const request = new AbortController();
    jubLookupRequest = request;
    jubDictionaryStatus.textContent = '검색 중…';
    const timeout = setTimeout(() => request.abort(), 10000);

    const koreanTerm = /\p{Script=Hangul}/u.test(term);
    const koreanStem = /^([가-힣]+?)(?:한|하는|합니다|해요|해서|했다|했어요|했던)$/.exec(term)?.[1];
    const fallback = koreanStem && koreanStem + '하다';
    const editions = [
        { code: 'ko', language: koreanTerm ? '한국어' : '영어' },
        { code: 'en', language: koreanTerm ? 'Korean' : 'English' }
    ];
    const lookUp = word => Promise.allSettled(editions.map(async ({ code, language }) => {
        const entry = await fetchJubDictionary(word, language, code, request.signal);
        if (entry || koreanTerm || word.toLowerCase() === word) return entry;
        return fetchJubDictionary(word.toLowerCase(), language, code, request.signal);
    }));
    let results = await lookUp(term);
    let matchedTerm = term;
    if (!request.signal.aborted && fallback && fallback !== term &&
        !results.some(result => result.status === 'fulfilled' && result.value)) {
        const fallbackResults = await lookUp(fallback);
        if (fallbackResults.some(result => result.status === 'fulfilled' && result.value)) {
            results = fallbackResults;
            matchedTerm = fallback;
        }
    }
    clearTimeout(timeout);
    if (request !== jubLookupRequest || !jubDictionaryDialog.open) return;
    jubLookupRequest = null;
    document.getElementById('jub-dictionary-result-title').textContent = term + '의 검색결과';
    results.forEach((result, index) => {
        const { code } = editions[index];
        const section = document.getElementById('jub-dictionary-' + code);
        const entry = result.status === 'fulfilled' ? result.value : null;
        section.querySelector('ol').replaceChildren(
            ...(entry?.definitions || []).map(({ text, parts }) => {
                const row = element('li');
                for (const part of parts) {
                    const short = code === 'en' ? part.englishShort : part.short;
                    const label = code === 'en' ? part.englishLabel : part.label;
                    const badge = element('span', 'jub-dictionary-badge', short);
                    badge.lang = code;
                    badge.title = label;
                    badge.setAttribute('role', 'img');
                    badge.setAttribute('aria-label', label);
                    row.append(badge);
                }
                row.append(document.createTextNode(text));
                return row;
            })
        );
        section.querySelector('.jub-dictionary-entry-status').textContent = entry ? ''
            : result.status === 'rejected' ? '사전 결과를 불러오지 못했어요.' : '이 사전에 등록된 뜻을 찾지 못했어요.';
        const link = section.querySelector('.jub-dictionary-source-link');
        link.hidden = !entry;
        if (entry) link.href = entry.url;
    });
    jubDictionaryStatus.textContent = matchedTerm !== term ? '사전 기본형 ‘' + matchedTerm + '’의 뜻이에요.' : '';
    jubDictionaryResults.hidden = false;
}

function jubIconButton(label, action) {
    const deleting = label === '삭제';
    const button = missionButton('', 'jub-icon-action' + (deleting ? ' delete' : ''), action);
    button.title = label;
    button.setAttribute('aria-label', label);
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', deleting
        ? 'M9 3h6l1 2h4v2H4V5h4l1-2ZM6 9h12v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9Zm3 2v7h2v-7H9Zm4 0v7h2v-7h-2Z'
        : 'M14 5l5 5L9 20l-6 1 1-6L14 5Zm1.4-1.4 1.4-1.4a2 2 0 0 1 2.8 0l2.2 2.2a2 2 0 0 1 0 2.8l-1.4 1.4-5-5Z');
    svg.append(path);
    button.append(svg);
    return button;
}

function renderJubHistory(draft) {
    const history = document.getElementById('jub-edit-existing');
    const list = history.querySelector('ul');
    const scrollTop = list.scrollTop;
    // Entries without a saved date keep their reverse insertion order.
    const rows = jubsForOriginal(draft.chapter, draft.original).reverse().sort((a, b) =>
        (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0));
    list.replaceChildren(...rows.map(jub => {
        const row = element('li');
        const actions = element('div', 'jub-history-actions');
        actions.append(
            jubIconButton('수정', () => {
                if (draft.mutating) return;
                fillJubDraft(draft, jub);
                jubEnglish.focus();
            }),
            jubIconButton('삭제', () => deleteJubEntry(jub))
        );
        row.append(element('strong', '', jub.eng), element('span', '', jub.kor), actions);
        return row;
    }));
    history.hidden = rows.length === 0;
    list.scrollTop = scrollTop;
}

jubEnglish.addEventListener('input', () => {
    if (!jubDraft) return;
    jubDraft.generation?.abort();
    jubDraft.generation = null;
    jubGenerate.disabled = false;
    resetJubGeneratedFields(jubDraft);
    jubStatus.textContent = '';
});

jubIpa.addEventListener('input', () => { jubIpaPreview.hidden = true; });

jubEditorDialog.addEventListener('close', () => {
    if (jubEditorDialog.open) return;
    const draft = jubDraft;
    draft?.generation?.abort();
    jubDraft = null;
    if (draft?.refreshQuizCard && quizPool[currentQuizIndex] === draft.quizCard &&
        quizPlayArea.style.display === 'block') {
        const revealed = document.getElementById('quiz-card-element')?.dataset.step === 'english';
        renderQuizCard();
        if (revealed) toggleQuizCardFields();
        document.querySelector('.quiz-basket')?.focus();
    }
});

async function translateJubEnglish(english, signal) {
    if (new TextEncoder().encode(english).length > 500) throw new Error('영어 문장이 너무 길어요.');
    const query = new URLSearchParams({ q: english, langpair: 'en|ko' });
    const response = await fetch('https://api.mymemory.translated.net/get?' + query, { signal });
    if (!response.ok) throw new Error('해석을 가져오지 못했어요.');
    const data = await response.json();
    const translated = data.responseData?.translatedText?.trim();
    if (Number(data.responseStatus) >= 400 || !translated || /MYMEMORY WARNING/i.test(translated)) {
        throw new Error('해석을 가져오지 못했어요.');
    }
    return translated;
}

function loadJubDictionary() {
    if (!jubDictionaryRequest) {
        jubDictionaryRequest = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = 'ipa-dictionary.js';
            script.onload = () => typeof STACKUP_CMU_DICTIONARY !== 'undefined'
                ? resolve(STACKUP_CMU_DICTIONARY) : reject(new Error('발음 사전을 열지 못했어요.'));
            script.onerror = () => {
                script.remove();
                reject(new Error('발음 사전을 열지 못했어요.'));
            };
            document.head.append(script);
        }).catch(error => {
            jubDictionaryRequest = null;
            throw error;
        });
    }
    return jubDictionaryRequest;
}

const jubIpaSounds = {
    AA: 'ɑ:', AE: 'æ', AH: 'ʌ', AO: 'ɑ:', AW: 'aʊ', AY: 'aɪ', EH: 'e',
    EY: 'eɪ', IH: 'ɪ', IY: 'i:', OW: 'oʊ', OY: 'ɔɪ', UH: 'ʊ', UW: 'u:',
    B: 'b', CH: 'tʃ', D: 'd', DH: 'ð', F: 'f', G: 'ɡ', HH: 'h', JH: 'dʒ',
    K: 'k', L: 'l', M: 'm', N: 'n', NG: 'ŋ', P: 'p', R: 'r', S: 's',
    SH: 'ʃ', T: 't', TH: 'θ', V: 'v', W: 'w', Y: 'j', Z: 'z', ZH: 'ʒ'
};
// Keep the project's agreed stress for words with a different CMUdict entry.
const jubPronunciationOverrides = new Map([['underpaid', 'AH2 N D ER0 P EY1 D']]);
const jubRColored = { AA: 'ɑ:r', AO: 'ɔ:r', EH: 'er', IH: 'ɪr' };

// CMUdict supplies vowel stress, but no syllable boundaries. Use English onset
// clusters to place each mark at the start of its syllable.
const jubOnsetClusters = new Set([
    'P L', 'P R', 'B L', 'B R', 'T R', 'D R', 'K L', 'K R', 'G L', 'G R',
    'F L', 'F R', 'TH R', 'SH R', 'S P', 'S T', 'S K', 'S L', 'S M', 'S N',
    'S W', 'T W', 'D W', 'K W', 'G W', 'S P L', 'S P R', 'S T R', 'S K R', 'S K W'
]);

function renderJubWordIpa(pronunciation) {
    const sounds = pronunciation.split(' ');
    const nuclei = sounds.flatMap((sound, index) => /[012]$/.test(sound) ? [index] : []);
    const marks = new Map();
    if (nuclei.length > 1) nuclei.forEach((nucleus, index) => {
        const strength = sounds[nucleus].at(-1);
        if (strength === '0') return;
        let onset = 0;
        if (index) {
            const previousNucleus = nuclei[index - 1];
            const previousBase = sounds[previousNucleus].slice(0, -1);
            const first = previousNucleus + (sounds[previousNucleus + 1] === 'R' && jubRColored[previousBase] ? 2 : 1);
            onset = nucleus;
            for (let start = first; start < nucleus; start++) {
                const cluster = sounds.slice(start, nucleus);
                const singleOnset = cluster.length === 1 && cluster[0] !== 'NG';
                const yOnset = cluster.length === 2 && cluster[1] === 'Y' && cluster[0] !== 'NG';
                if (singleOnset || yOnset || jubOnsetClusters.has(cluster.join(' '))) {
                    onset = start;
                    break;
                }
            }
        }
        marks.set(onset, strength === '1' ? 'ˈ' : 'ˌ');
    });

    let result = '';
    for (let index = 0; index < sounds.length; index++) {
        const sound = sounds[index];
        const base = sound.replace(/[012]$/, '');
        result += marks.get(index) || '';
        if (sounds[index + 1] === 'R' && jubRColored[base]) {
            result += jubRColored[base];
            index++;
        } else if (base === 'ER') {
            result += sound === 'ER0' ? 'ər' : 'ɜ:r';
        } else {
            result += sound === 'AH0' ? 'ə' : jubIpaSounds[base];
        }
    }
    return result;
}

const jubWeakModals = { can: 'kən', could: 'kəd', should: 'ʃəd', would: 'wəd' };
const jubInvertedSubjects = new Set(['i', 'you', 'he', 'she', 'it', 'we', 'they', 'there']);
const jubQuestionWords = new Set(['what', 'where', 'when', 'why', 'how', 'who', 'which']);
const jubPreVerbAdverbs = new Set(['also', 'always', 'ever', 'even', 'just', 'never', 'only', 'really', 'still', 'too', 'usually']);
const jubObjectIntroducers = new Set(['a', 'an', 'the', 'this', 'that', 'these', 'those', 'my', 'your', 'his', 'her', 'our', 'their']);

function jubWeakAuxiliary(english, tokens, words, index) {
    const word = words[index];
    if (word !== 'do' && !Object.hasOwn(jubWeakModals, word)) return '';

    const token = tokens[index][0];
    if (/[a-z]/.test(english) && token === token.toUpperCase()) return '';

    function follows(previous) {
        const next = tokens[previous + 1];
        if (!next) return false;
        const gap = english.slice(tokens[previous].index + tokens[previous][0].length, next.index);
        return /^\s+$/.test(gap);
    }

    if (!follows(index)) return '';
    let complement = index + 1;
    if (word === 'do') {
        const questionStart = index === 0 || !follows(index - 1) || jubQuestionWords.has(words[index - 1]);
        if (!questionStart || !jubInvertedSubjects.has(words[complement]) || !follows(complement)) return '';
        complement++;
    } else if (jubInvertedSubjects.has(words[complement])) {
        if (!follows(complement)) return '';
        complement++;
    }
    while (jubPreVerbAdverbs.has(words[complement]) && follows(complement)) complement++;

    const mainVerb = words[complement];
    if (!mainVerb || mainVerb === 'not' || jubPreVerbAdverbs.has(mainVerb) || jubObjectIntroducers.has(mainVerb)) return '';
    return word === 'do' ? 'də' : jubWeakModals[word];
}

async function makeJubIpa(english) {
    const tokens = [...english.matchAll(/[\p{L}\p{M}\p{N}]+(?:['’][\p{L}\p{M}\p{N}]+)*|[\p{S}\u200d\ufe0f]+/gu)];
    const words = tokens.map(token => token[0].toLowerCase().replaceAll('’', "'"));
    const dictionary = words.some(word => /[a-z]/.test(word)) ? await loadJubDictionary() : {};
    const parts = tokens.map(([text], index) => {
        const word = words[index];
        const pronunciation = jubPronunciationOverrides.get(word) ||
            (Object.hasOwn(dictionary, word) ? dictionary[word] : '');
        return pronunciation
            ? { text: jubWeakAuxiliary(english, tokens, words, index) || renderJubWordIpa(pronunciation), unresolved: false }
            : { text, unresolved: true };
    });
    if (!parts.length && english.trim()) parts.push({ text: english.trim(), unresolved: true });
    return parts;
}

async function generateJubEditorDetails() {
    const draft = jubDraft;
    const english = jubEnglish.value.trim();
    if (!draft || draft.mutating || !english || jubGenerate.disabled) {
        if (!english) jubEnglish.reportValidity();
        return;
    }

    const generation = new AbortController();
    draft.generation = generation;
    jubGenerate.disabled = true;
    jubStatus.textContent = '생성 중…';
    const timer = setTimeout(() => generation.abort(), 10000);
    const [translation, pronunciation] = await Promise.allSettled([
        translateJubEnglish(english, generation.signal), makeJubIpa(english)
    ]);
    clearTimeout(timer);
    if (!jubEditorDialog.open || jubDraft !== draft || draft.generation !== generation) return;

    const translated = translation.status === 'fulfilled' ? translation.value : '';
    const parts = pronunciation.status === 'fulfilled' ? pronunciation.value : [];
    const ipa = parts.length ? '/' + parts.map(part => part.text).join(' ') + '/' : '';
    const hasUnresolved = parts.some(part => part.unresolved);
    const saved = draft.editing?.eng.trim() === english ? draft.editing : null;
    jubKorean.value = translated || jubKorean.value || saved?.kor || '';
    jubIpa.value = ipa || jubIpa.value || saved?.ipa || '';
    jubIpaPreview.hidden = !hasUnresolved;
    jubIpaPreview.replaceChildren();
    if (hasUnresolved) {
        jubIpaPreview.append('/');
        parts.forEach(({ text, unresolved }, index) => {
            if (index) jubIpaPreview.append(' ');
            jubIpaPreview.append(unresolved ? element('span', 'jub-ipa-unresolved', text) : text);
        });
        jubIpaPreview.append('/');
    }
    draft.generatedEnglish = english;
    jubGeneratedFields.hidden = false;
    jubKorean.disabled = false;
    jubIpa.disabled = false;
    jubStatus.textContent = [
        jubKorean.value ? '' : '해석을 가져오지 못했어요. 직접 입력해 주세요.',
        hasUnresolved ? '색으로 표시된 단어는 사전에서 찾지 못해 입력한 그대로 남겼어요.'
            : jubIpa.value ? '' : '사전에서 확인하지 못한 발음기호는 직접 입력할 수 있어요.'
    ].filter(Boolean).join(' ');
    jubGenerate.disabled = false;
}

async function mutateJubHistory(draft, transform) {
    const uid = currentUserUid;
    if (!draft || !progressReady || !uid || draft.mutating) return null;
    const usesEditor = !draft.collectionAction && !draft.quickAdd;
    if (usesEditor && jubGenerate.disabled) return null;
    draft.mutating = true;
    const submit = usesEditor ? jubEditorForm.querySelector('[type="submit"]') : draft.sourceButton;
    submit.disabled = true;
    try {
        const addedDay = kstDay();
        const result = await transactProgress(uid, data => {
            const jubs = Array.isArray(data.jubs) ? data.jubs : [];
            const updated = transform(jubs);
            if (updated.error) return { patch: null, value: updated };
            const previous = data.jubRewards || {};
            const rewards = updated.added ? applyJubAddition(previous, addedDay, updated.added.eng) : previous;
            const activity = updated.added ? studyActivityPatch(data.stackUpHome || {}, addedDay,
                {[isVariantJub(updated.added) ? 'variant' : 'jub']:[cardEvaluationKey(makeJubCard(updated.added))]}) : null;
            return {
                patch: {
                    jubs: updated.jubs,
                    ...(rewards !== previous && {jubRewards:rewards}),
                    ...(activity && Object.keys(activity).length && {stackUpHome:activity})
                },
                value: { ...updated, activity, previousRewards: previous, rewards,
                    earnedGrape: (previous.days?.[addedDay]?.length || 0) < 3 && rewards.days?.[addedDay]?.length === 3 }
            };
        });
        if (uid !== currentUserUid) return null;
        if (result.error) {
            if (!usesEditor) showAppNotice(result.error);
            else if (jubDraft === draft) jubStatus.textContent = result.error;
            return null;
        }
        savedJubs = result.jubs;
        if (result.activity) missionState = mergeMissionMaps(missionState, result.activity);
        jubRewards = result.rewards;
        flagJubHarvestInvite(result.previousRewards, result.rewards);
        renderJubCollection();
        const count = jubsForOriginal(draft.chapter, draft.original).length;
        draft.sourceButton.classList.toggle('active', Boolean(count));
        if (draft.sourceButton.matches('.quiz-basket')) draft.sourceButton.querySelector('span').textContent = count;
        if (draft.quizCard) {
            const refreshed = makeJubCards([draft.chapter]).find(card => String(card.idx) === String(draft.quizCard.idx));
            if (refreshed) {
                Object.assign(draft.quizCard, refreshed);
                draft.refreshQuizCard = true;
            }
        }
        updateMyPageStatisticsUI();
        if (jubDraft === draft && jubEditorDialog.open) renderJubHistory(draft);
        return result;
    } catch {
        if (draft.collectionAction) showAppNotice('삭제하지 못했어요. 다시 시도해 주세요.');
        else if (draft.quickAdd) showAppNotice('저장하지 못했어요. 다시 시도해 주세요.');
        else if (jubDraft === draft) jubStatus.textContent = '저장하지 못했어요. 다시 시도해 주세요.';
        return null;
    } finally {
        draft.mutating = false;
        submit.disabled = false;
    }
}

async function saveJubEditor(event) {
    event.preventDefault();
    const draft = jubDraft;
    if (!draft || draft.mutating || jubGenerate.disabled) return;

    const english = jubEnglish.value.trim();
    if ((!draft.editing || isVariantJub(draft.editing)) &&
        !isVariantJub({ originalEng: draft.original, eng: english })) {
        jubStatus.textContent = '원문과 다르게 영어 문장을 바꿔 주세요.';
        jubEnglish.focus();
        return;
    }
    if (draft.generatedEnglish !== english) {
        jubStatus.textContent = '해석/발음기호 자동 생성 버튼을 먼저 눌러 주세요.';
        jubGenerate.focus();
        return;
    }
    const korean = jubKorean.value.trim();
    if (!english || !korean) {
        jubStatus.textContent = '영어 문장과 한글 뜻을 입력해 주세요.';
        return;
    }
    const result = await saveJubEntry(draft, english, korean, jubIpa.value.trim());
    if (!result || jubDraft !== draft || !jubEditorDialog.open) return;
    if (draft.editing) {
        fillJubDraft(draft, result.entry);
        jubStatus.textContent = '수정했어요.';
    } else {
        fillJubDraft(draft);
        const list = document.querySelector('#jub-edit-existing ul');
        list.scrollTop = 0;
        list.firstElementChild?.scrollIntoView({ block: 'nearest' });
        jubStatus.textContent = result.earnedGrape ? '추가했어요. 포도알 1개를 받았어요! 🍇' : '추가했어요.';
    }
}

async function saveJubEntry(draft, english, korean, ipa) {
    const { chapter, part, item, original, editing } = draft;
    const originalAudio = english === original && item ? studyCatalog[chapter]?.[part]?.audio : '';
    const keepAudio = Boolean(editing && english === editing.eng && editing.audio);
    const entry = {
        id: editing?.id ?? (crypto.randomUUID?.() || Date.now() + '-' + Math.random().toString(36).slice(2)),
        ch: chapter, baseType: part || '', section: PART_LABELS[part] || editing?.section || '',
        eng: english, kor: korean, ipa, originalEng: original,
        audio: keepAudio ? editing.audio : originalAudio || '',
        ...(!editing ? { createdAt: new Date().toISOString(), jubReviewDay: kstDay() } : {}),
        start: (keepAudio ? editing.start : originalAudio ? item.start : 0) || 0,
        end: (keepAudio ? editing.end : originalAudio ? item.end : 0) || 0
    };

    const result = await mutateJubHistory(draft, jubs => {
        const index = editing ? jubs.findIndex(jub => jub.ch === chapter && String(jub.id) === String(editing.id)) : -1;
        if (editing && index === -1) return { error: '이미 삭제된 문장이에요.' };
        const duplicate = jubs.some((jub, i) => i !== index && jub.ch === chapter &&
            (jub.originalEng || jub.eng) === original && jub.eng === english);
        if (duplicate) return { error: '이미 장바구니에 담아둔 문장이에요.' };
        const next = [...jubs];
        if (editing) next[index] = { ...jubs[index], ...entry };
        else next.push(entry);
        return { jubs: next, added: editing ? null : entry };
    });
    return result ? { ...result, entry } : null;
}

async function deleteJubEntry(entry, draft = jubDraft) {
    if (!draft || draft.mutating || (!draft.collectionAction && jubGenerate.disabled) ||
        !confirm('이 줍줍 문장을 삭제할까요?')) return;
    const result = await mutateJubHistory(draft, jubs => ({
        jubs: jubs.filter(jub => jub.ch !== entry.ch || String(jub.id) !== String(entry.id))
    }));
    if (!result) return;
    if (draft.collectionAction) { showAppNotice('삭제했어요.'); return; }
    if (jubDraft !== draft || !jubEditorDialog.open) return;
    if (draft.editing && String(draft.editing.id) === String(entry.id)) fillJubDraft(draft);
    jubStatus.textContent = '삭제했어요.';
}

;
/* mypage-settings.js */
const myPageSettingsDialog = document.getElementById('mypage-settings');
const progressResetDialog = document.getElementById('progress-reset-dialog');
const passwordDialog = document.getElementById('password-dialog');
let firstPasswordChange = false;

function setFirstPasswordChange(required) {
    firstPasswordChange = required;
    document.getElementById('password-title').textContent = required ? '첫 로그인 · 임시 비밀번호 변경' : '비밀번호 변경';
    document.getElementById('first-password-note').hidden = !required;
    document.getElementById('password-back').hidden = required;
    if (required && !passwordDialog.open) passwordDialog.showModal();
}

const reviewSettingsDialog = document.getElementById('review-settings-dialog');

function backToMyPageSettings(dialog) {
    const busy = dialog.querySelector('[type=submit]').disabled;
    if (busy) return;
    dialog.close();
    myPageSettingsDialog.showModal();
}

function openMyPageSetting(setting) {
    myPageSettingsDialog.close();
    if (setting === 'review') {
        openReviewSettings();
        return;
    }
    const dialog = setting === 'reset' ? progressResetDialog : passwordDialog;
    dialog.showModal();
}

for (const dialog of [progressResetDialog, passwordDialog]) {
    dialog.addEventListener('close', () => {
        dialog.querySelector('form').reset();
        dialog.querySelector('[role=alert]').textContent = '';
    });
}
for (const dialog of [reviewSettingsDialog, progressResetDialog, passwordDialog]) {
    dialog.addEventListener('cancel', event => {
        event.preventDefault();
        if (dialog !== passwordDialog || !firstPasswordChange) backToMyPageSettings(dialog);
    });
}

function setSettingsFormBusy(form, busy) {
    for (const control of form.elements) control.disabled = busy;
}

function isVariantJub(entry) {
    return Boolean(entry?.originalEng && entry.eng &&
        normalizeExpressionSearch(entry.originalEng) !== normalizeExpressionSearch(entry.eng));
}

function originalJubEvaluationKey(entry) {
    const english = entry.eng?.trim();
    if (!english || !entry.ch) return null;
    const source = entry.originalEng;
    if (source) return source.trim() === english ? entry.ch + '_' + source : null;
    const match = makeChapterCards(entry.ch).find(card => sentenceText(card.data).trim() === english);
    return match ? cardKey(match) : null;
}

function withSharedJubProgress(data) {
    const state = data.stackUpHome || {};
    const cardStats = { ...data.cardStats };
    const memory = { ...state.memory };
    const saved = Array.isArray(data.jubs) ? data.jubs : [];
    for (const entry of saved) {
        if (!entry?.ch || !entry.eng) continue;
        const legacyKey = cardKey({ wk: entry.ch, type: 'jubjub', idx: entry.id, data: { text: entry.eng } });
        const oldStatus = cardStats[legacyKey];
        const oldMemory = memory[legacyKey];
        if (!oldStatus && !oldMemory) continue;
        const key = originalJubEvaluationKey(entry);
        if (!key) continue;
        if (!cardStats[key] && oldStatus) cardStats[key] = oldStatus;
        if (!memory[key] && oldMemory) memory[key] = oldMemory;
    }
    return { ...data, cardStats, stackUpHome: { ...state, memory } };
}

function progressAfterReset(data, options) {
    const next = { ...data };
    const home = { ...data.stackUpHome };
    if (options.has('rounds')) {
        home.rounds = {};
        home.roundsReset = true;
    }
    if (options.has('achievement')) {
        next.cardStats = {};
        delete home.memory;
        delete home.practiceReviews;
        delete home.ratingHistory;
        delete home.ratingHistoryStart;
        delete home.ratingActivity;
        delete home.ratingActivityStart;
        home.recordingRatingsResetAt = new Date(simulatedNow()).toISOString();
    }
    if (options.has('jubs') || options.has('variants')) {
        next.jubs = (Array.isArray(data.jubs) ? data.jubs : [])
            .filter(entry => !options.has(isVariantJub(entry) ? 'variants' : 'jubs'));
    }
    if (options.has('memos')) next.cardMemos = {};
    if (options.has('rounds') || options.has('achievement')) next.stackUpHome = home;
    return next;
}

async function resetMyProgress(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const error = form.querySelector('[role=alert]');
    error.textContent = '';
    if (!progressReady || !currentUserUid || activeCapture) {
        error.textContent = '회원 기록을 불러오고 녹음을 마친 뒤 다시 시도해 주세요.';
        return;
    }
    const options = new Set(new FormData(form).keys());
    if (!options.size) {
        error.textContent = '초기화할 항목을 하나 이상 선택해 주세요.';
        return;
    }
    const names = Array.from(form.querySelectorAll('input:checked'), input => input.labels[0].querySelector('strong').textContent);
    if (!confirm(`${names.join(', ')}을(를) 초기화할까요? 이 작업은 되돌릴 수 없어요.`)) return;

    const uid = currentUserUid;
    setSettingsFormBusy(form, true);
    try {
        if (testMode) {
            const next = progressAfterReset(readTestProgress(), options);
            localStorage.setItem(testStorageKey('progress'), JSON.stringify(next));
        } else {
            const ref = userDocument(uid);
            await db.runTransaction(async transaction => {
                const data = (await transaction.get(ref)).data();
                if (data) transaction.set(ref, progressAfterReset(data, options));
            });
        }
        progressResetDialog.close();
        if (uid !== currentUserUid) return;
        await fetchUserProgressFromFirestore();
        if (uid === currentUserUid && progressReady) showAppNotice('선택한 학습 기록을 초기화했어요');
    } catch {
        error.textContent = '학습 기록을 초기화하지 못했어요. 다시 시도해 주세요.';
    } finally {
        setSettingsFormBusy(form, false);
    }
}

async function changeMyPassword(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const error = form.querySelector('[role=alert]');
    const { currentPassword, newPassword, repeatPassword } = Object.fromEntries(new FormData(form));
    const user = auth.currentUser;
    error.textContent = '';
    if (testMode && !firstPasswordChange) {
        error.textContent = '운영 모드에서 비밀번호를 변경할 수 있어요.';
        return;
    }
    if (!user?.email || user.uid !== currentUserUid) {
        error.textContent = '다시 로그인한 뒤 비밀번호를 변경해 주세요.';
        return;
    }
    if (newPassword !== repeatPassword) {
        error.textContent = '새 비밀번호와 확인 비밀번호를 같게 입력해 주세요.';
        return;
    }

    if (firstPasswordChange && newPassword === currentPassword) {
        error.textContent = '임시 비밀번호와 다른 비밀번호를 입력해 주세요.';
        return;
    }
    setSettingsFormBusy(form, true);
    try {
        const credential = firebase.auth.EmailAuthProvider.credential(user.email, currentPassword);
        await user.reauthenticateWithCredential(credential);
        await user.updatePassword(newPassword);
        if (firstPasswordChange) {
            await userDocument(user.uid).set({ passwordChanged: true }, { merge: true });
            if (user.uid !== currentUserUid) return;
            setFirstPasswordChange(false);
        }
        passwordDialog.close();
        showAppNotice('비밀번호를 변경했어요');
    } catch (failure) {
        const messages = {
            'auth/wrong-password': '현재 비밀번호를 확인해 주세요.',
            'auth/invalid-credential': '현재 비밀번호를 확인해 주세요.',
            'auth/invalid-login-credentials': '현재 비밀번호를 확인해 주세요.',
            'auth/weak-password': '비밀번호는 6자 이상으로 입력해 주세요.',
            'auth/too-many-requests': '잠시 뒤에 다시 시도해 주세요.'
        };
        error.textContent = messages[failure.code] || '비밀번호를 변경하지 못했어요. 다시 시도해 주세요.';
    } finally {
        setSettingsFormBusy(form, false);
    }
}

;
/* expression-search.js */
const stackUpPredicatePattern = (() => {
const bareEndings = /(?:고(?:는|도|서|있(?:어(?:요)?|는|었다|었어(?:요)?|다))?|거나|든지|지만|지(?:만|는|도|요)?|네요|네|는(?:지|데|군요|다고|대요|다며|답니다|게|건|걸|거(?:야|예요)?|(?:시간|날)(?:에|이|도|은|을|이야)?)?|자(?:고|는)?|자마자|게|기에|기로|기(?:가|는|도|를|만)?|다가|도록|잖아(?:요)?|더라(?:고(?:요)?|도)?|더니|던|던데|니(?:까)?|냐(?:고)?|니라|으?면(?:서|서도)?|으?니(?:까)?|으?려고(?:요)?|으?려면|으?며|으?세요|으?시(?:고|면|니까|죠|나요|더라)?|습니다|습니까|으?십시오)/u.source;
const connectedEndings = /(?:요|서(?:는|도)?|도|야(?:지|죠|만|요)?|라(?:고|도)?|서야|주(?:다|고|는|면|세요|요)|보(?:다|고|는|면|세요|자|니))?/u.source;
const pastEndings = /(?:다(?:가|고|면|는|며|니까|는지)?|어(?:요|서(?:는|도)?|도|야(?:지|죠|만)?)?|고(?:는|도)?|지만|지(?:요|만|도)?|죠|네(?:요)?|나(?:요)?|는데|으?니(?:까)?|으?면(?:서)?|을(?:까(?:요)?|지|걸|텐데|지라도)?|던(?:데|가)?|습니다|습니까|겠(?:다|어(?:요)?|네(?:요)?)|더라(?:고(?:요)?|도)?)/u.source;
const nounEndings = /(?:은|는|이|가|을|를|도|만|까지|부터)?/u.source;
const futureEndings = /(?:까(?:요)?|래(?:요)?|게(?:요)?|지|수|걸(?:요)?|텐데|뿐|거(?:야|예요|고|라서))?/u.source;
const likelyNominals = new Set(['가나다', '바다', '마다', '사이다', '소다', '캐나다', '우간다', '판다', '파파야다']);
const irregularStem = new Map([
    ['듣','들'], ['걷','걸'], ['묻','물'], ['싣','실'], ['깨닫','깨달'],
    ['짓','지'], ['낫','나'], ['붓','부'], ['잇','이'],
    ['돕','도우'], ['곱','고우'], ['덥','더우'], ['춥','추우'], ['어렵','어려우'],
    ['쉽','쉬우'], ['아름답','아름다우'], ['귀엽','귀여우'], ['고맙','고마우'],
    ['무섭','무서우'], ['눕','누우'], ['줍','주우'], ['가깝','가까우'], ['즐겁','즐거우']
]);
const specialConnections = new Map([
    ['돕',['도와']], ['곱',['고와']], ['짓',['지어']], ['낫',['나아']], ['붓',['부어']], ['잇',['이어']],
    ['그렇',['그래']], ['이렇',['이래']], ['저렇',['저래']], ['어떻',['어때']], ['빨갛',['빨개']],
    ['푸르',['푸르러']], ['이르',['이르러','일러']], ['모르',['몰라']], ['부르',['불러']],
    ['다르',['달라']], ['고르',['골라']], ['빠르',['빨라']], ['오르',['올라']], ['흐르',['흘러']]
]);

function lastSyllable(word) {
    const code = word.charCodeAt(word.length - 1) - 0xac00;
    return {head: word.slice(0, -1), onset: Math.floor(code / 588), vowel: Math.floor(code / 28) % 21, coda: code % 28};
}
function syllable({head, onset, vowel, coda}) {
    return head + String.fromCharCode(0xac00 + onset * 588 + vowel * 28 + coda);
}
function withCoda(word, coda) {
    const last = lastSyllable(word);
    return syllable({...last, coda});
}

function connectedForms(stem) {
    const {head, onset, vowel, coda} = lastSyllable(stem);
    if (specialConnections.has(stem)) return specialConnections.get(stem);
    if (stem.endsWith('하')) return [head + '해', head + '하여'];
    const vowelEnding = vowel === 0 || vowel === 8 ? '아' : '어';
    if (coda) return [stem + vowelEnding];
    if ([0, 1, 4, 5, 6].includes(vowel)) return [stem];
    if (vowel === 18) {
        const previous = head && lastSyllable(head).vowel;
        return [syllable({head, onset, vowel: previous === 0 || previous === 8 ? 0 : 4, coda: 0})];
    }
    const contracted = {8: 9, 11: 10, 13: 14, 20: 6}[vowel];
    return contracted === undefined ? [stem + vowelEnding] :
        [syllable({head, onset, vowel: contracted, coda: 0}), stem + vowelEnding];
}

function predicatePattern(term) {
    const match = /^(?:(.*\S)\s+)?([가-힣]+)다$/u.exec(term);
    if (!match || likelyNominals.has(match[2] + '다')) return null;
    const [, prefix, stem] = match;
    const changedStem = irregularStem.get(stem) || stem;
    const last = lastSyllable(changedStem);
    const honorific = last.coda === 8 && changedStem === stem ? withCoda(changedStem, 0) + '시'
        : changedStem + (last.coda ? '으시' : '시');
    const stems = [...new Set([stem, changedStem, honorific])];
    const connected = [...new Set(stems.flatMap(connectedForms))];
    const patterns = [
        ...stems.flatMap(form => {
            const coda = lastSyllable(form).coda;
            const open = coda === 8 ? withCoda(form, 0) : form;
            const nForm = coda && coda !== 8 ? form + '은' : withCoda(form, 4);
            const lForm = coda === 8 ? form : coda ? form + '을' : withCoda(form, 8);
            const mForm = coda ? form + '음' : withCoda(form, 16);
            return [
                form + bareEndings, form + '겠' + pastEndings,
                nForm + '(?:다|데|지|다고|다며|답니다|줄)?',
                lForm + futureEndings, mForm + nounEndings,
                ...(coda === 0 || coda === 8 ? [withCoda(open, 17) + '(?:니다|니까)', open + '는(?:데|지)?'] : [])
            ];
        }),
        ...connected.flatMap(form => [form + connectedEndings, withCoda(form, 20) + pastEndings])
    ];
    const escapedPrefix = prefix?.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
    return new RegExp('(?<![가-힣])' + (escapedPrefix ? escapedPrefix + '\\s+' : '')
        + '(?:' + patterns.map(pattern => '(?:' + pattern + ')').join('|') + ')(?![가-힣])', 'u');
}


return predicatePattern;
})();

const expressionSearchDialog = document.getElementById('expression-search-dialog');
const expressionSearchInput = document.getElementById('expression-search-input');
const expressionSearchStatus = document.getElementById('expression-search-status');
const expressionSearchResults = document.getElementById('expression-search-results');
const expressionSearchMore = document.getElementById('expression-search-more');
const expressionSearchActions = document.getElementById('expression-search-actions');
const expressionSearchStudy = document.getElementById('expression-search-study');
const expressionSearchPageSize = 40;
let expressionSearchCatalog;
let expressionSearchMatches = [];
let learningListKind = '';
function registerTextareaResizers(root) {
    for (const field of root.querySelectorAll('textarea[id]')) {
        const handle = document.createElement('button');
        handle.type = 'button';
        handle.className = 'text-area-resize';
        handle.setAttribute('aria-controls', field.id);
        const label = [...(field.labels || [])].map(label => label.textContent.trim()).join(' ')
            || root.getElementById(field.getAttribute('aria-labelledby'))?.textContent.trim();
        handle.setAttribute('aria-label', (label || '텍스트 입력칸') + ' 높이 조절');
        handle.title = '위아래로 끌어 높이 조절';
        const frame = document.createElement('div');
        frame.className = 'text-area-frame';
        field.before(frame);
        frame.append(field, handle);
        enableTextResize(field, handle);
    }
}

function enableTextResize(field, handle) {
    let drag;
    function resize(height) {
        const maximum = Math.max(180, Math.round(window.innerHeight * .75));
        field.style.height = Math.min(maximum, Math.max(60, height)) + 'px';
    }
    const key = 'stackup-height-' + field.id;
    try {
        const saved = Number(localStorage.getItem(key));
        if (saved > 0 && Number.isFinite(saved)) resize(saved);
    } catch {}
    function saveHeight() {
        if (key && field.style.height) {
            try { localStorage.setItem(key, String(parseFloat(field.style.height))); } catch {}
        }
    }
    // Native desktop resize handles update the inline height directly.
    if (typeof MutationObserver === 'function') {
        let lastHeight = field.style.height;
        new MutationObserver(() => {
            if (field.style.height === lastHeight) return;
            lastHeight = field.style.height;
            if (!drag && /^\d+(?:\.\d+)?px$/.test(lastHeight)) saveHeight();
        }).observe(field, {attributes:true, attributeFilter:['style']});
    }
    handle.addEventListener('pointerdown', event => {
        if (event.button !== 0 || drag) return;
        drag = {pointer:event.pointerId, y:event.clientY, height:field.getBoundingClientRect().height};
        handle.setPointerCapture(event.pointerId);
        event.preventDefault();
    });
    handle.addEventListener('pointermove', event => {
        if (drag?.pointer === event.pointerId) resize(drag.height + event.clientY - drag.y);
    });
    for (const eventName of ['pointerup', 'pointercancel', 'lostpointercapture']) {
        handle.addEventListener(eventName, event => {
            if (drag?.pointer === event.pointerId) { drag = undefined; saveHeight(); }
        });
    }
    handle.addEventListener('keydown', event => {
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
        event.preventDefault();
        resize(field.getBoundingClientRect().height + (event.key === 'ArrowDown' ? 28 : -28));
        saveHeight();
    });
}


registerTextareaResizers(document);

function writingHasAnswer(text) {
    return typeof text === 'string' &&
        text.split('\n').some(line => /[A-Za-z]+\s+[A-Za-z]/.test(line) && !line.includes('___'));
}

function readWritingCache(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
}

function latestWritingField(a, b) {
    if (!a) return b;
    if (!b) return a;
    return b.time > a.time || b.time === a.time && b.token > a.token ? b : a;
}

// Keep each editable field separate so a later edit wins without replacing unrelated drafts.
function createWritingCloud(uid, chapters) {
    const ref = userDocument(uid);
    const journalKey = 'stackup.writing.pending.v1:' + uid;
    const migrationKey = 'stackup.writing.imported.v1:' + uid;
    const listeners = new Set();
    let remote = {};
    let ready = false;
    let failed = false;
    let closed = false;
    let busy = false;
    let timer;
    let sequence = 0;
    let lastEditTime = 0;
    let pending = readWritingCache(journalKey, {});
    let imported = readWritingCache(migrationKey, false);
    const legacy = imported ? {} : legacyDrafts();

    function writeLocal(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); }
        catch { /* Cloud sync can still proceed without a local journal. */ }
    }
    function legacyDrafts() {
        const result = {};
        for (const chapter of Object.keys(chapters)) {
            const data = readWritingCache('stackup.writing.v1:' + uid + ':' + chapter, null);
            if (!data) continue;
            const fields = {};
            const drafts = {english: data.monologue, ...data.monologueAnswers, ...data.answers};
            for (const [id, draft] of Object.entries(drafts)) {
                if (!draft) continue;
                const input = Array.isArray(draft.sentences)
                    ? [...draft.sentences, draft.input].filter(Boolean).join('\n') : draft.input;
                const templates = draft.templates || (draft.refs?.length ? [draft.refs.filter(ref => typeof ref.english === 'string')] : []);
                for (const [name, value] of Object.entries({input, memo: draft.memo, templates})) {
                    if (value?.length) fields[id + ':' + name] = {value: JSON.stringify(value), time: 0, token: 'legacy'};
                }
            }
            if (data.personalHints?.length) fields.hints = {value: JSON.stringify(data.personalHints), time: 0, token: 'legacy'};
            if (Object.keys(fields).length) result[chapter] = fields;
        }
        return result;
    }
    function notify() {
        for (const {chapter, receive} of listeners) {
            const cached = remote[chapter] || {};
            const queue = pending[chapter] || {};
            const view = {};
            for (const key of new Set([...Object.keys(cached), ...Object.keys(queue)])) {
                const item = latestWritingField(cached[key], queue[key]);
                try { view[key] = JSON.parse(item.value); } catch { /* Skip unreadable values. */ }
            }
            receive(view, failed ? '동기화하지 못했어요. 연결되면 다시 시도해요.' : '');
        }
    }

    function schedule(delay = 450) {
        clearTimeout(timer);
        if (!closed && !busy && (Object.keys(pending).length || !imported)) timer = setTimeout(flush, delay);
    }

    async function flush() {
        if (busy || closed || auth.currentUser?.uid !== uid) return;
        busy = true;
        const queue = pending;
        const importing = !imported;
        const importFields = importing ? legacy : {};
        try {
            const accepted = await db.runTransaction(async tx => {
                const stored = (await tx.get(ref)).data()?.stackUpWriting || {};
                const patch = {};
                for (const chapter of new Set([...Object.keys(importFields), ...Object.keys(queue)])) {
                    const updates = {};
                    const server = stored[chapter] || {};
                    for (const [key, item] of Object.entries(importFields[chapter] || {})) {
                        if (!Object.hasOwn(server, key)) updates[key] = item;
                    }
                    for (const [key, item] of Object.entries(queue[chapter] || {})) {
                        const previous = updates[key] || server[key];
                        if (latestWritingField(previous, item) === item) updates[key] = item;
                    }
                    if (Object.keys(updates).length) patch[chapter] = updates;
                }
                if (Object.keys(patch).length) tx.set(ref, {stackUpWriting: patch}, {merge: true});
                return {stored, patch};
            });
            for (const [chapter, fields] of Object.entries({...accepted.stored, ...accepted.patch})) {
                const current = {...accepted.stored[chapter], ...accepted.patch[chapter]};
                remote[chapter] ||= {};
                for (const [key, item] of Object.entries(current)) {
                    remote[chapter][key] = latestWritingField(remote[chapter][key], item);
                }
            }
            const remaining = {};
            for (const [chapter, fields] of Object.entries(pending)) {
                const unacknowledged = Object.fromEntries(Object.entries(fields).filter(([key, item]) => queue[chapter]?.[key] !== item));
                if (Object.keys(unacknowledged).length) remaining[chapter] = unacknowledged;
            }
            pending = remaining;
            writeLocal(journalKey, pending);
            if (importing) {
                imported = true;
                writeLocal(migrationKey, true);
            }
            failed = false;
            ready = true;
        } catch {
            failed = true;
        } finally {
            busy = false;
            notify();
            schedule(failed ? 8000 : 0);
        }
    }

    const stop = ref.onSnapshot(snapshot => {
        if (closed || snapshot.metadata.hasPendingWrites) return;
        const next = snapshot.data()?.stackUpWriting || {};
        for (const [chapter, fields] of Object.entries(next)) {
            const current = remote[chapter] ||= {};
            for (const [key, item] of Object.entries(fields)) current[key] = latestWritingField(current[key], item);
        }
        ready ||= !snapshot.metadata.fromCache;
        if (ready) schedule(0);
        notify();
    }, () => { failed = true; notify(); schedule(8000); });
    const online = () => schedule(0);
    window.addEventListener('online', online);
    schedule();

    return {
        watch(chapter, receive) {
            const listener = {chapter, receive};
            listeners.add(listener);
            notify();
            return () => listeners.delete(listener);
        },
        edit(chapter, changes) {
            lastEditTime = Math.max(Date.now(), lastEditTime + 1);
            const token = crypto.randomUUID?.() || String(++sequence) + Math.random();
            const items = Object.fromEntries(Object.entries(changes).map(([key, value]) =>
                [key, {value: JSON.stringify(value), time: lastEditTime, token}]));
            pending = {...pending, [chapter]: {...pending[chapter], ...items}};
            writeLocal(journalKey, pending);
            schedule();
        },
        close() {
            closed = true;
            stop();
            clearTimeout(timer);
            window.removeEventListener('online', online);
            listeners.clear();
        }
    };
}

// LHT writing workspace
const initStackUpWriting = (() => {
    'use strict';
    return function initStackUpWriting({host, accountId, catalog, workbook, markup, registerTextareaResizers}) {
        const root = host.attachShadow({mode:'open'});
        let account = '';
        let chapter = '01';
        let cloud, stopWatching;
        const unsaved = new Map();
        function visit(next) {
            stopWatching?.();
            chapter = next;
            root.innerHTML = markup;
            if (!unsaved.has(chapter)) unsaved.set(chapter, new Map());
            stopWatching = renderChapter(root, account, chapter, catalog, workbook, visit, cloud, unsaved.get(chapter));
        }
        function hide() {
            root.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
            host.hidden = true;
        }
        return {
            show(requestedChapter) {
                const nextAccount = accountId();
                if (!nextAccount) return;
                const target = Object.hasOwn(workbook, requestedChapter) ? requestedChapter : null;
                host.hidden = false;
                try {
                    if (nextAccount === account) {
                        if (target && target !== chapter) visit(target);
                        return;
                    }
                    cloud?.close();
                    unsaved.clear();
                    account = nextAccount;
                    cloud = account.startsWith('test:') ? null : createWritingCloud(account, workbook);
                    visit(target || '01');
                } catch (error) {
                    stopWatching?.();
                    cloud?.close();
                    cloud = null;
                    account = '';
                    throw error;
                }
            },
            hide,
            reset() {
                hide();
                account = '';
                stopWatching?.();
                cloud?.close();
                cloud = null;
                unsaved.clear();
                root.replaceChildren();
            }
        };

        function renderChapter(root, account, chapter, catalog, workbook, visit, cloud, unsaved) {
            const el = id => root.getElementById(id);
            const storageKey = 'stackup.writing.v1:' + account + ':' + chapter;
            const blank = () => ({ memo: '', input: '', templates: [] });
            const {monologueQuestions, questions, workbookReferences} = workbook[chapter];
            el('chapter-caption').replaceChildren(document.createTextNode('CHAPTER ' + chapter + ' '), element('span', workbook[chapter].title));
            const stages = [
                ...monologueQuestions.map((question, index) => ({ ...question, step: 1, name: 'Q' + (index + 1) })),
                ...questions.map((question, index) => ({ ...question, step: 2, name: 'LHT' + (index + 1) }))
            ];
            const defaults = {
                step: 1, monologueQuestion: 'english',
                monologue: blank(), monologueAnswers: {}, question: questions[0].id,
                answers: {}, personalHints: []
            };
            let state = defaults;
            try {
                const saved = JSON.parse(localStorage.getItem(storageKey));
                if (saved) {
                    state = { ...defaults, ...saved };
                    delete state.completed;
                    delete state.finished;
                    delete state.unlocked;
                    for (const item of [state.monologue, ...Object.values(state.monologueAnswers), ...Object.values(state.answers)]) {
                        if (Array.isArray(item.sentences)) item.input = [...item.sentences, item.input].filter(Boolean).join('\n');
                        if (!Array.isArray(item.templates)) {
                            const refs = (item.refs || []).filter(ref => typeof ref.english === 'string' && /[.!?…]/.test(ref.english));
                            item.templates = refs.length ? [refs] : [];
                        }
                        delete item.sentences;
                        delete item.refs;
                    }
                }
            } catch {}
            if (!questions.some(question => question.id === state.question)) state.question = questions[0].id;

            const composer = el('english');
            const templateDialog = el('template-dialog');
            const searchDialog = el('search-dialog');
            const searchQuery = el('query');
            const confirmation = el('confirm-dialog');
            let selectedTemplate = -1;
            let visibleResults = 16;
            let deleteIndex = -1;

            function cacheDrafts() {
                try {
                    localStorage.setItem(storageKey, JSON.stringify(state));
                } catch { /* Account synchronization handles storage errors separately. */ }
            }

            function save(name) {
                cacheDrafts();
                if (name === 'hints') cloud?.edit(chapter, {hints: state.personalHints});
                else cloud?.edit(chapter, {[activeStage().id + ':' + name]: draft()[name]});
            }

            function draftFor(id) {
                if (id === 'english') return state.monologue;
                return monologueQuestions.some(question => question.id === id) ? state.monologueAnswers[id] : state.answers[id];
            }

            function draft() {
                if (state.step === 2) return state.answers[state.question] ||= blank();
                return state.monologueQuestion === 'english' ? state.monologue : (state.monologueAnswers[state.monologueQuestion] ||= blank());
            }

            function element(tag, value) {
                const output = document.createElement(tag);
                if (value != null) output.textContent = value;
                return output;
            }

            function button(label, callback, accessibleName) {
                const output = element('button', label);
                output.type = 'button';
                if (accessibleName) output.setAttribute('aria-label', accessibleName);
                if (callback) output.addEventListener('click', callback);
                return output;
            }

            function confirmChange(message, label, callback, returnFocus) {
                el('confirm-message').textContent = message;
                el('confirm-action').textContent = label;
                confirmation.returnValue = '';
                confirmation.addEventListener('close', () => {
                    if (confirmation.returnValue === 'confirm') callback();
                    else returnFocus?.focus();
                }, { once: true });
                confirmation.showModal();
            }

            function answerVisible(visible) {
                composer.hidden = !visible;
                const toggle = el('answer-toggle');
                const label = visible ? '가리고 말해보기' : '답변 다시 보기';
                toggle.setAttribute('aria-expanded', String(visible));
                toggle.setAttribute('aria-label', label);
                el('answer-toggle-tip').textContent = label;
            }

            registerTextareaResizers(root);

            const stopButtons = stages.map(stage => {
                const stop = button(stage.name, () => goTo(stage));
                el('progress-stops').append(stop);
                return stop;
            });

            function activeStage() {
                const id = state.step === 2 ? state.question : state.monologueQuestion;
                return stages.find(stage => stage.id === id) || stages[0];
            }

            function renderStageButtons() {
                const current = activeStage();
                for (const [index, stage] of stages.entries()) {
                    const stop = stopButtons[index];
                    const complete = writingHasAnswer(draftFor(stage.id)?.input);
                    stop.classList.toggle('is-complete', complete);
                    if (stage === current) stop.setAttribute('aria-current', 'step');
                    else stop.removeAttribute('aria-current');
                    stop.setAttribute('aria-label', stage.name + (complete ? ' 완료' : ''));
                }
            }

            function render() {
                const current = activeStage();
                renderStageButtons();
                el('question-number').textContent = current.name;
                el('question-text').textContent = current.text;
                refreshDraftInputs();
                answerVisible(true);
            }

            function goTo(stage) {
                state.step = stage.step;
                if (stage.step === 1) state.monologueQuestion = stage.id;
                else state.question = stage.id;
                cacheDrafts();
                render();
            }

            const saveAnswer = el('writing-save');
            function refreshDraftInputs() {
                const buffered = unsaved.get(activeStage().id) || {};
                const record = draft();
                const memo = buffered.memo ?? record.memo;
                const input = buffered.input ?? record.input;
                if (el('memo').value !== memo) el('memo').value = memo;
                if (composer.value !== input) composer.value = input;
                saveAnswer.disabled = !Object.keys(buffered).length;
            }

            function bufferEdit(name, value) {
                const id = activeStage().id;
                const buffered = unsaved.get(id) || {};
                if (draft()[name] === value) delete buffered[name];
                else buffered[name] = value;
                if (Object.keys(buffered).length) unsaved.set(id, buffered);
                else unsaved.delete(id);
                saveAnswer.disabled = !unsaved.has(id);
            }

            saveAnswer.onclick = () => {
                const id = activeStage().id;
                const buffered = unsaved.get(id);
                if (!buffered) return;
                Object.assign(draft(), buffered);
                unsaved.delete(id);
                cacheDrafts();
                cloud?.edit(chapter, Object.fromEntries(Object.entries(buffered).map(([key, value]) => [id + ':' + key, value])));
                saveAnswer.disabled = true;
                renderStageButtons();
            };

            el('answer-toggle').onclick = () => answerVisible(composer.hidden);
            el('memo').oninput = () => bufferEdit('memo', el('memo').value);
            composer.oninput = () => bufferEdit('input', composer.value);

            function workbookLines() {
                return (monologueQuestions.find(question => question.id === state.monologueQuestion) || monologueQuestions[0]).templates;
            }

            function workbookTemplateLine(stem) {
                const line = stem.includes('___') ? stem.trim() : stem.trim() + ' ___';
                return /[.!?]$/.test(line) ? line : line + '.';
            }

            function activeTemplate() {
                return draft().templates[selectedTemplate];
            }

            // Both hold interactions use the pointer so a finger drag and a mouse drag behave the same.
            function onHold(target, callbacks) {
                let pointer = null, start, timer, held = false, suppress = false;
                target.addEventListener('pointerdown', event => {
                    if (event.button !== 0 || pointer !== null) return;
                    suppress = false;
                    pointer = event.pointerId;
                    start = { x: event.clientX, y: event.clientY };
                    target.setPointerCapture(pointer);
                    timer = setTimeout(() => {
                        held = suppress = true;
                        callbacks.start();
                    }, 380);
                });
                target.addEventListener('pointermove', event => {
                    if (event.pointerId !== pointer) return;
                    if (held) callbacks.move?.(event);
                    else if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10) clearTimeout(timer);
                });
                const stop = event => {
                    if (event.pointerId !== pointer) return;
                    clearTimeout(timer);
                    pointer = null;
                    if (held) callbacks.end?.(event.type === 'pointerup');
                    held = false;
                };
                for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) target.addEventListener(type, stop);
                target.addEventListener('contextmenu', event => event.preventDefault());
                target.addEventListener('click', event => {
                    if (suppress && event.detail) {
                        event.preventDefault();
                        event.stopImmediatePropagation();
                        suppress = false;
                    }
                }, true);
            }

            function renderTemplates() {
                const tabs = el('template-tabs');
                tabs.replaceChildren();
                const base = button('기본 템플릿', () => selectTemplate(-1, true));
                base.setAttribute('aria-pressed', String(selectedTemplate === -1));
                tabs.append(base);
                draft().templates.forEach((_, index) => {
                    const wrapper = element('div');
                    wrapper.className = 'template-tab';
                    const tab = button('템플릿 ' + (index + 1), () => selectTemplate(index, true));
                    tab.setAttribute('aria-pressed', String(selectedTemplate === index));
                    const remove = button('×', () => confirmChange('이 템플릿을 정말 삭제할까요?', '삭제', () => {
                        const templates = draft().templates;
                        templates.splice(index, 1);
                        if (selectedTemplate === index) selectedTemplate = -1;
                        else if (selectedTemplate > index) selectedTemplate -= 1;
                        deleteIndex = -1;
                        save('templates');
                        selectTemplate(selectedTemplate, true);
                    }, remove), '템플릿 ' + (index + 1) + ' 삭제');
                    remove.className = 'remove-template';
                    remove.hidden = deleteIndex !== index;
                    const reveal = () => {
                        deleteIndex = index;
                        tabs.querySelectorAll('.remove-template').forEach(other => { other.hidden = other !== remove; });
                    };
                    onHold(tab, {start: reveal});
                    tab.addEventListener('keydown', event => {
                        if (event.key !== 'Delete') return;
                        event.preventDefault();
                        reveal();
                        remove.focus();
                    });
                    wrapper.append(tab, remove);
                    tabs.append(wrapper);
                });
                const list = el('template-list');
                list.hidden = selectedTemplate !== -1;
                list.replaceChildren(...workbookLines().map(([stem, hint]) => {
                    const line = element('li', workbookTemplateLine(stem));
                    line.append(element('small', hint));
                    return line;
                }));
                el('personal-template').hidden = selectedTemplate === -1;
                renderPins();
            }

            function selectTemplate(index, focus = false) {
                selectedTemplate = index;
                deleteIndex = -1;
                renderTemplates();
                if (focus) el('template-tabs').querySelector('[aria-pressed="true"]').focus();
            }

            function addTemplate() {
                draft().templates.push([]);
                selectedTemplate = draft().templates.length - 1;
                save('templates');
                renderTemplates();
            }

            function pinButton(eng, active, action) {
                const pin = button('📍', action, (active ? '핀 해제: ' : '핀 고정: ') + eng);
                pin.className = 'pin';
                pin.setAttribute('aria-pressed', String(active));
                return pin;
            }

            function togglePin(ref, focus) {
                const refs = activeTemplate();
                const index = refs?.findIndex(item => item.english === ref.english) ?? -1;
                if (index >= 0) {
                    confirmChange('이 문장의 핀을 해제할까요?', '핀 해제', () => {
                        refs.splice(index, 1);
                        refreshPins(ref);
                    }, focus);
                    return;
                }
                if (!refs) addTemplate();
                activeTemplate().push(ref);
                refreshPins(ref);
            }

            function refreshPins(ref) {
                save('templates');
                renderPins();
                if (searchDialog.open) {
                    renderSearch();
                    const pin = [...el('results').querySelectorAll('.pin')].find(button => button.dataset.english === ref.english);
                    (pin || searchQuery).focus({preventScroll:true});
                } else {
                    (el('saved-refs').querySelector('.pin') || el('search-open')).focus({preventScroll:true});
                }
            }

            function enableDrag(list, handle, row, index, move) {
                let pointer = null;
                let origin, preview, liftOffset, previewLeft;
                let destination = index;

                handle.addEventListener('pointerdown', event => {
                    if (event.button !== 0 || pointer !== null || list.children.length < 2) return;
                    pointer = event.pointerId;
                    origin = {x: event.clientX, y: event.clientY};
                    destination = index;
                    handle.setPointerCapture(pointer);
                });

                function markPosition(y) {
                    const rows = Array.from(list.children);
                    const position = rows.findIndex(item => {
                        const box = item.getBoundingClientRect();
                        return y < box.top + box.height / 2;
                    });
                    const slot = position < 0 ? rows.length : position;
                    destination = slot > index ? slot - 1 : slot;
                    const marker = slot === rows.length ? rows[rows.length - 1] : rows[slot];
                    rows.forEach(item => {
                        item.classList.toggle('drop-before', destination !== index && item === marker && slot !== rows.length);
                        item.classList.toggle('drop-after', destination !== index && item === marker && slot === rows.length);
                    });
                }

                handle.addEventListener('pointermove', event => {
                    if (event.pointerId !== pointer) return;
                    const distance = Math.hypot(event.clientX - origin.x, event.clientY - origin.y);
                    if (!preview) {
                        if (distance < 3) return;
                        const box = row.getBoundingClientRect();
                        liftOffset = origin.y - box.top;
                        previewLeft = box.left;
                        preview = element('div', row.querySelector('strong').textContent);
                        preview.className = 'drag-preview';
                        preview.setAttribute('aria-hidden', 'true');
                        preview.style.width = box.width + 'px';
                        templateDialog.append(preview);
                        row.classList.add('is-dragging');
                    }
                    preview.style.left = previewLeft + 'px';
                    preview.style.top = (event.clientY - liftOffset) + 'px';
                    const bounds = templateDialog.getBoundingClientRect();
                    if (event.clientY > bounds.bottom - 25) templateDialog.scrollTop += 14;
                    if (event.clientY < bounds.top + 25) templateDialog.scrollTop -= 14;
                    markPosition(event.clientY);
                });

                function finish(event) {
                    if (event.pointerId !== pointer) return;
                    pointer = null;
                    if (!preview) return;
                    preview.remove();
                    preview = null;
                    row.classList.remove('is-dragging');
                    list.querySelector('.drop-before,.drop-after')?.classList.remove('drop-before','drop-after');
                    if (event.type === 'pointerup') move(destination);
                }
                for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) handle.addEventListener(type, finish);
                handle.addEventListener('contextmenu', event => event.preventDefault());
            }

            function renderPins() {
                const refs = activeTemplate() || [];
                const list = el('saved-refs');
                el('insert-template').disabled = selectedTemplate !== -1 && !refs.length;
                list.replaceChildren(...refs.map((ref, index) => {
                    const row = element('li');
                    const handle = button('⠿', null, '문장 ' + (index + 1) + ' 이동. 끌거나 위아래 방향키를 사용하세요.');
                    handle.className = 'drag-handle';
                    function move(nextIndex) {
                        if (nextIndex < 0 || nextIndex >= refs.length || nextIndex === index) return;
                        refs.splice(nextIndex, 0, refs.splice(index, 1)[0]);
                        save('templates');
                        renderPins();
                        list.children[nextIndex].querySelector('.drag-handle').focus({preventScroll:true});
                    }
                    handle.addEventListener('keydown', event => {
                        if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
                        event.preventDefault();
                        move(index + (event.key === 'ArrowUp' ? -1 : 1));
                    });
                    enableDrag(list, handle, row, index, move);
                    const pin = pinButton(ref.english, true, () => togglePin(ref, pin));
                    row.append(handle, pin, element('strong', ref.english));
                    return row;
                }));
            }

            function normalize(value) {
                return value.trim().normalize('NFKC').toLowerCase();
            }
            // Expand Korean dictionary-form queries with common endings, at word boundaries.
            function findSentences(term) {
                if (!term) return [];
                const pattern = stackUpPredicatePattern(term);
                const exact = [];
                const inflected = [];
                for (const ref of catalog()) {
                    const korean = normalize(ref.korean);
                    if (normalize(ref.english).includes(term) || korean.includes(term)) exact.push(ref);
                    else if (pattern?.test(korean)) inflected.push(ref);
                }
                return [...exact, ...inflected];
            }

            function renderSearch() {
                const term = normalize(searchQuery.value);
                const matches = findSentences(term);
                el('result-status').textContent = !term ? ''
                    : matches.length ? '영어 문장 ' + matches.length + '개' : '일치하는 영어 문장이 없어요.';
                el('more').hidden = matches.length <= visibleResults;
                const refs = activeTemplate() || [];
                el('results').replaceChildren(...matches.slice(0, visibleResults).map(ref => {
                    const row = element('li');
                    const active = refs.some(item => item.english === ref.english);
                    const pin = pinButton(ref.english, active, () => togglePin(ref, pin));
                    pin.dataset.english = ref.english;
                    const copy = element('div');
                    copy.append(element('strong', ref.english), element('p', ref.korean + ' (CH' + ref.chapter + ' ' + ref.part + ')'));
                    row.append(pin, copy);
                    return row;
                }));
            }
            el('search-open').onclick = () => {
                visibleResults = 16;
                searchQuery.value = '';
                renderSearch();
                searchDialog.showModal();
            };
            searchQuery.oninput = () => { visibleResults = 16; renderSearch(); };
            el('more').onclick = () => {
                visibleResults += 16;
                renderSearch();
                el('results').children[visibleResults - 16]?.querySelector('.pin').focus();
            };
            el('template-open').onclick = () => {
                selectTemplate(-1);
                templateDialog.showModal();
            };
            el('add-template').onclick = () => {
                addTemplate();
                el('template-tabs').querySelector('[aria-pressed="true"]').focus();
            };
            el('insert-template').onclick = () => {
                const template = selectedTemplate === -1 ? workbookLines().map(([stem]) => workbookTemplateLine(stem))
                    : activeTemplate().map(ref => ref.english);
                const prior = composer.value.trimEnd();
                const lines = new Set(prior.split('\n').map(line => line.trim()));
                composer.value = [prior, template.filter(line => !lines.has(line)).join('\n')].filter(Boolean).join('\n\n');
                bufferEdit('input', composer.value);
                templateDialog.close();
                answerVisible(true);
                composer.focus();
                const blankAt = composer.value.indexOf('___', prior.length);
                if (blankAt >= 0) composer.setSelectionRange(blankAt, blankAt + 3);
            };
            const hintDialog = el('hint-dialog');
            const hintForm = el('hint-form');
            const hintEnglish = el('hint-english');
            const hintKorean = el('hint-korean');
            const hintList = el('workbook-refs');
            const hintAdd = el('hint-add');
            const hintEntryDialog = el('hint-entry-dialog');

            function hintCard(ref, personal = false) {
                const row = element('li');
                if (personal) row.className = 'personal-hint';
                const term = element('strong', ref.english);
                term.lang = 'en';
                row.append(term);
                if (ref.korean) row.append(element('span', ref.korean));
                return row;
            }

            function renderHintList() {
                hintList.replaceChildren(
                    ...[...state.personalHints].reverse().map(ref => hintCard(ref, true)),
                    ...workbookReferences.map(ref => hintCard(ref))
                );
            }
            renderHintList();

            el('hint-open').onclick = () => hintDialog.showModal();
            hintAdd.onclick = () => {
                hintForm.reset();
                hintEnglish.setCustomValidity('');
                hintEntryDialog.showModal();
            };
            el('hint-cancel').onclick = () => hintEntryDialog.close();
            hintEnglish.oninput = () => hintEnglish.setCustomValidity('');
            hintKorean.oninput = () => hintEnglish.setCustomValidity('');
            hintForm.onsubmit = event => {
                event.preventDefault();
                const ref = {english: hintEnglish.value.trim(), korean: hintKorean.value.trim()};
                if (!ref.english) {
                    hintEnglish.setCustomValidity('영어 단어나 표현을 입력해 주세요.');
                    hintEnglish.reportValidity();
                    return;
                }
                const duplicate = [...workbookReferences, ...state.personalHints].some(item =>
                    normalize(item.english) === normalize(ref.english) && normalize(item.korean) === normalize(ref.korean));
                if (duplicate) {
                    hintEnglish.setCustomValidity('이미 추가된 참고단어예요.');
                    hintEnglish.reportValidity();
                    return;
                }
                state.personalHints.push(ref);
                hintList.prepend(hintCard(ref, true));
                save('hints');
                hintEntryDialog.close();
                hintDialog.scrollTop = 0;
            };

            const colors = ['#c2e5fc','#afc9fb','#798de2','#c7e293','#a4d39f','#b2e4dd'];
            for (const [index, id] of Object.keys(workbook).sort().entries()) {
                const tab = button('', () => visit(id), 'Chapter ' + id);
                tab.append(element('span', 'CH ' + id));
                tab.style.setProperty('--cover', colors[index % colors.length]);
                if (id === chapter) tab.setAttribute('aria-current', 'page');
                el('chapter-index').append(tab);
            }
            render();
            return cloud?.watch(chapter, (fields, error) => {
                const current = activeStage();
                let templatesChanged = false;
                for (const stage of stages) {
                    const group = stage.step === 2 ? state.answers : state.monologueAnswers;
                    for (const name of ['input', 'memo', 'templates']) {
                        const key = stage.id + ':' + name;
                        if (!Object.hasOwn(fields, key)) continue;
                        const record = stage.id === 'english' ? state.monologue : (group[stage.id] ||= blank());
                        if (JSON.stringify(record[name]) === JSON.stringify(fields[key])) continue;
                        record[name] = fields[key];
                        if (stage !== current) continue;
                        if (name === 'templates') templatesChanged = true;
                    }
                }
                if (fields.hints && JSON.stringify(state.personalHints) !== JSON.stringify(fields.hints)) {
                    state.personalHints = fields.hints;
                    renderHintList();
                }
                if (templatesChanged && templateDialog.open) {
                    if (selectedTemplate >= draft().templates.length) selectedTemplate = -1;
                    renderTemplates();
                    if (searchDialog.open) renderSearch();
                }
                el('save-status').textContent = error;
                refreshDraftInputs();
                renderStageButtons();
                cacheDrafts();
            });
        }
    };
})();

const writingHost = document.getElementById('stackup-writing');
let writingWorkspace;
let writingLoad;

function loadWritingScript(file) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = file + '?v=20261207-jub-harvest';
        script.onload = () => {
            if (typeof stackUpWritingWorkbook !== 'undefined') resolve();
            else {
                script.remove();
                reject(new Error(file + ' 교재 데이터를 찾지 못했어요.'));
            }
        };
        script.onerror = () => {
            script.remove();
            reject(new Error(file + ' 로딩 실패'));
        };
        document.head.append(script);
    });
}

async function getWritingWorkbook() {
    if (typeof stackUpWritingWorkbook === 'undefined') {
        writingLoad ??= loadWritingScript('lht-workbook.js').catch(error => {
            writingLoad = null;
            throw error;
        });
        await writingLoad;
    }
    return stackUpWritingWorkbook;
}

function writingCompletionByChapter(workbook, remote, account, localOnly = false) {
    const pending = localOnly ? {} : readWritingCache('stackup.writing.pending.v1:' + account, {});
    const useLocal = localOnly || !readWritingCache('stackup.writing.imported.v1:' + account, false);
    return Object.keys(workbook).sort().map(chapter => {
        const {monologueQuestions, questions} = workbook[chapter];
        const ids = new Set([...monologueQuestions, ...questions].map(question => question.id));
        const cached = useLocal ? readWritingCache('stackup.writing.v1:' + account + ':' + chapter, {}) : {};
        const drafts = {english: cached.monologue, ...cached.monologueAnswers, ...cached.answers};
        let completed = 0;
        for (const id of ids) {
            const key = id + ':input';
            const field = latestWritingField(remote[chapter]?.[key], pending[chapter]?.[key]);
            if (field) {
                try { if (writingHasAnswer(JSON.parse(field.value))) completed++; }
                catch { /* Unreadable cloud entries do not count as completed. */ }
                continue;
            }
            const draft = drafts[id];
            const input = Array.isArray(draft?.sentences)
                ? [...draft.sentences, draft.input].filter(Boolean).join('\n') : draft?.input;
            if (writingHasAnswer(input)) completed++;
        }
        const total = ids.size;
        return {chapter, completed, total, percent: total ? Math.round(completed / total * 100) : 0};
    });
}

let writingProgressRequest = 0;
async function renderMyWritingProgress() {
    const uid = currentUserUid;
    if (!uid) return;
    const localOnly = testMode;
    const account = localOnly ? 'test:' + uid : uid;
    const request = ++writingProgressRequest;
    const list = document.getElementById('writing-progress-list');
    const status = document.getElementById('writing-progress-status');
    const summary = document.getElementById('writing-progress-summary');
    const current = () => request === writingProgressRequest && currentUserUid === uid && localOnly === testMode &&
        mypageArea.style.display === 'block';
    status.textContent = '작문 기록을 불러오는 중이에요.';
    summary.textContent = '';
    list.replaceChildren();
    try {
        const [workbook, data] = await Promise.all([
            getWritingWorkbook(), localOnly ? {} : readProgressDocument(uid)
        ]);
        if (!current()) return;
        const rows = writingCompletionByChapter(workbook, data.stackUpWriting || {}, account, localOnly);
        let completedCount = 0;
        let questionCount = 0;
        for (const {chapter, completed, total, percent} of rows) {
            completedCount += completed;
            questionCount += total;
            const row = element('li');
            const button = missionButton('', 'ch-rate-box writing-progress-chapter', () => switchMainMode('lht', false, chapter));
            button.setAttribute('aria-label', `챕터 ${chapter} 작문 연습장 열기, 답변 ${total}개 중 ${completed}개 완료 (${percent}%)`);
            button.append(element('span', 'writing-chapter-label', 'CH ' + chapter),
                element('strong', 'rate-val', percent + '%'),
                element('span', 'rate-count', `${completed}/${total}`));
            row.append(button);
            list.append(row);
        }
        const percent = questionCount ? Math.round(completedCount / questionCount * 100) : 0;
        summary.textContent = `(${percent}%, ${completedCount}/${questionCount})`;
        status.textContent = '';
    } catch {
        if (current()) status.textContent = '작문 기록을 불러오지 못했어요. 마이페이지를 다시 열어 주세요.';
    }
}

async function openWritingWorkspace(chapter) {
    writingHost.hidden = false;
    try {
        if (writingWorkspace) {
            writingWorkspace.show(chapter);
            return;
        }
        writingHost.textContent = '작문 연습장을 준비하고 있어요.';
        const workbook = await getWritingWorkbook();
        if (currentAppMode !== 'lht' || !currentUserUid || writingHost.hidden) return;
        writingHost.textContent = '';
        writingWorkspace ??= initStackUpWriting({
            host: writingHost,
            accountId: () => currentUserUid && (testMode ? 'test:' + currentUserUid : currentUserUid),
            workbook,
            registerTextareaResizers,
            markup: document.getElementById('stackup-writing-view').innerHTML,
            catalog: () => {
                const entries = [...getExpressionSearchCatalog(), ...savedJubs.filter(jub => jub?.ch)
                    .map(jub => expressionSearchEntry(makeJubCard(jub), '줍줍'))];
                const seen = new Set();
                return entries.flatMap(entry => {
                    if (!entry.english || !entry.korean || seen.has(entry.english)) return [];
                    seen.add(entry.english);
                    return [{english: entry.english, korean: entry.korean, chapter: entry.card.wk, part: entry.area}];
                });
            }
        });
        writingWorkspace.show(chapter);
    } catch (error) {
        if (currentAppMode !== 'lht' || writingHost.hidden) return;
        const output = writingHost.shadowRoot || writingHost;
        const message = typeof stackUpWritingWorkbook === 'undefined'
            ? '교재 파일(lht-workbook.js)을 불러오지 못했어요. LHT 탭을 다시 눌러 주세요.'
            : '작문 연습장을 열지 못했어요. LHT 탭을 다시 눌러 주세요.';
        output.replaceChildren(element('p', '', message));
        console.error(error);
    }
}
function hideWritingWorkspace() {
    writingWorkspace?.hide();
    writingHost.hidden = true;
}
const learningListNames = { originals: '줍줍 문장', variants: '변형 문장', memos: '상황 메모' };

function normalizeExpressionSearch(text) {
    return String(text ?? '').normalize('NFKC').toLowerCase()
        .replace(/['’]/gu, '').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
}

function expressionSearchEntry(card, area) {
    const english = sentenceText(card.data);
    const korean = card.data.trans || '';
    return {
        card, area, english, korean,
        englishSearch: normalizeExpressionSearch(english),
        koreanSearch: normalizeExpressionSearch(korean)
    };
}

function openExpressionSearch() {
    if (!currentUserUid || expressionSearchDialog.open) return;
    if (learningListKind) expressionSearchInput.value = '';
    learningListKind = '';
    setExpressionListHeading();
    refreshExpressionSearch();
    expressionSearchDialog.showModal();
}

function openLearningList(kind) {
    if (!currentUserUid || !progressReady || expressionSearchDialog.open || !Object.hasOwn(learningListNames, kind)) return;
    learningListKind = kind;
    expressionSearchInput.value = '';
    setExpressionListHeading();
    refreshExpressionSearch();
    expressionSearchDialog.showModal();
    expressionSearchDialog.querySelector('.jub-editor-close').focus();
    expressionSearchDialog.scrollTop = 0;
}

function setExpressionListHeading() {
    const title = learningListNames[learningListKind];
    document.getElementById('expression-search-title').textContent = title || '단어·표현 검색';
    expressionSearchResults.setAttribute('aria-label', title ? title + ' 목록' : '검색 결과');
    expressionSearchInput.placeholder = learningListKind === 'memos' ? '문장 또는 메모로 찾기' : '한글 또는 영어로 검색';
    expressionSearchInput.setAttribute('aria-label', expressionSearchInput.placeholder);
    expressionSearchInput.autofocus = !title;
    expressionSearchStudy.textContent = title ? '🔥 툭탁 연습' : '🔥 문장카드 학습';
}

function clearExpressionSearch() {
    if (expressionSearchDialog.open) expressionSearchDialog.close();
    learningListKind = '';
    expressionSearchInput.value = '';
    expressionSearchMatches = [];
    expressionSearchResults.replaceChildren();
}

function refreshExpressionSearch() {
    const query = normalizeExpressionSearch(expressionSearchInput.value);
    expressionSearchResults.replaceChildren();
    expressionSearchMore.hidden = true;
    expressionSearchActions.hidden = true;
    expressionSearchMatches = [];

    if (!query && !learningListKind) {
        expressionSearchStatus.textContent = '예: take a break, 쉬다';
        return;
    }

    const entries = learningListKind ? getLearningListEntries(learningListKind) : [
        ...getExpressionSearchCatalog(), ...savedJubs.filter(jub => jub?.ch).map(jub =>
            expressionSearchEntry(makeJubCard(jub), '줍줍'))
    ];
    const alternate = typeof stackUpPredicatePattern === 'function' ? stackUpPredicatePattern(query) : null;
    const exact = [];
    const inflected = [];
    for (const entry of entries) {
        const memo = learningListKind === 'memos' ? normalizeExpressionSearch(entry.memo) : '';
        if (!query || entry.englishSearch.includes(query) || entry.koreanSearch.includes(query) || memo.includes(query)) exact.push(entry);
        else if (alternate && (alternate.test(entry.koreanSearch) || alternate.test(memo))) inflected.push(entry);
    }
    expressionSearchMatches = [...exact, ...inflected];
    const count = expressionSearchMatches.length.toLocaleString('ko-KR');
    expressionSearchStatus.textContent = learningListKind
        ? (expressionSearchMatches.length ? `${count}${learningListKind === 'memos' ? '개' : '문장'}`
            : query ? '일치하는 기록이 없어요.' : '아직 저장한 기록이 없어요.')
        : expressionSearchMatches.length ? `검색 결과 ${count}건` : '일치하는 문장이 없어요.';
    expressionSearchActions.hidden = !expressionSearchMatches.length;
    expressionSearchStudy.disabled = !expressionSearchMatches.some(entry => entry.card && entry.english && entry.korean);
    appendExpressionSearchResults();
}

function getExpressionSearchCatalog() {
    return expressionSearchCatalog ??= Object.keys(studyCatalog).sort().flatMap(chapter =>
        Object.entries(PART_LABELS).flatMap(([type, area]) =>
            partItems(chapter, type).flatMap((data, idx) => !data || data.type === 'note' ? [] : [
                expressionSearchEntry({
                    wk: chapter, type, idx, data, typeBadge: area, audio: studyCatalog[chapter][type].audio || ''
                }, area)
            ])
        )
    );
}

function getLearningListEntries(kind) {
    const collected = savedJubs.filter(jub => jub?.ch && jub.eng);
    if (kind === 'originals' || kind === 'variants') {
        const isVariant = kind === 'variants';
        return collected.filter(jub => isVariantJub(jub) === isVariant).map(jub => ({
            ...expressionSearchEntry(makeJubCard(jub), isVariant ? '변형' : '줍줍'),
            memo: jubCollectionMemo(jub)
        }));
    }
    const byKey = new Map();
    for (const entry of getExpressionSearchCatalog()) {
        const key = cardKey(entry.card);
        if (!byKey.has(key)) byKey.set(key, entry);
    }
    for (const jub of collected) {
        const entry = expressionSearchEntry(makeJubCard(jub), isVariantJub(jub) ? '변형' : '줍줍');
        byKey.set(cardKey(entry.card), entry);
        const oldKey = jub.ch + '_' + jub.eng;
        if (!byKey.has(oldKey)) byKey.set(oldKey, entry);
    }
    return Object.entries(cardMemos).filter(([, memo]) => Boolean(memo)).map(([key, memo]) => ({
        ...(byKey.get(key) || { card: null, area: '저장된 메모', english: '', korean: '', englishSearch: '', koreanSearch: '' }),
        memo
    }));
}

function expressionSearchLocation(card, area) {
    return card ? `챕터 ${card.wk} · ${area}` : area;
}

function appendExpressionSearchResults() {
    const start = expressionSearchResults.childElementCount;
    const end = start + expressionSearchPageSize;
    for (const { card, area, english, korean, memo } of expressionSearchMatches.slice(start, end)) {
        const result = element('li', 'jub-collection-chapter expression-search-item');
        const text = element('div', 'jub-collection-text');
        text.append(element('p', 'expression-search-location', expressionSearchLocation(card, area)));
        if (english) {
            const sentence = element('strong', 'expression-search-english', english);
            sentence.lang = 'en';
            text.append(sentence);
        }
        if (korean) text.append(element('p', 'expression-search-korean', korean));
        if (card?.data.ipa) text.append(element('p', 'jub-collection-ipa', card.data.ipa));
        if (memo) text.append(element('p', 'expression-list-memo', memo));
        if (learningListKind && card && english && korean) {
            const rating = cardStatus(card) || '미평가';
            const badge = element('span', 'expression-list-rating', rating);
            badge.dataset.status = rating;
            text.append(badge);
        }
        result.append(text);
        expressionSearchResults.append(result);
    }
    expressionSearchMore.hidden = end >= expressionSearchMatches.length;
}

function studyExpressionSearch() {
    const cards = expressionSearchMatches.filter(entry => entry.card && entry.english && entry.korean).map(entry => entry.card);
    if (!cards.length) return;
    if (!progressReady) {
        expressionSearchStatus.textContent = '학습 기록을 불러오는 중이에요.';
        return;
    }
    const previousMode = currentAppMode;
    const wasMyPage = mypageArea.style.display === 'block';
    const scrollArea = document.getElementById('main-scroll-area');
    const scrollTop = scrollArea.scrollTop;
    const searchScroll = expressionSearchDialog.scrollTop;
    const listKind = learningListKind;
    expressionSearchDialog.close();
    switchMainMode('quiz');
    quizOrigin = {
        view: listKind ? 'learning-list' : 'search',
        restore() {
            if (previousMode === 'home') showEntryScreen();
            else switchMainMode(previousMode);
            if (wasMyPage) toggleMyPageView();
            scrollArea.scrollTop = scrollTop;
            document.getElementById(listKind ? 'my-learning-list-' + listKind : 'expression-search-button')?.focus({ preventScroll: true });
            if (listKind) refreshExpressionSearch();
            expressionSearchDialog.showModal();
            expressionSearchStudy.focus({ preventScroll: true });
            expressionSearchDialog.scrollTop = searchScroll;
        }
    };
    showQuizCards(cards);
}

function printExpressionSearch() {
    if (!expressionSearchMatches.length) return;
    const cards = expressionSearchMatches.map(({ card, area, english, korean, memo }) => ({
        eng: english, kor: korean, ipa: card?.data.ipa, memo: memo ?? (card && cardMemos[cardKey(card)]),
        source: expressionSearchLocation(card, area)
    }));
    const name = learningListNames[learningListKind] || '검색 결과';
    const query = expressionSearchInput.value.trim();
    const title = `Stack Up - ${name}${query ? ' · ' + query : ''} · ${cards.length}${learningListKind === 'memos' ? '개' : '문장'}`;
    void openSentencePrintDocument(cards, title);
}

expressionSearchInput.addEventListener('input', refreshExpressionSearch);
expressionSearchMore.addEventListener('click', () => {
    const start = expressionSearchResults.childElementCount;
    appendExpressionSearchResults();
    const firstNewResult = expressionSearchResults.children[start];
    if (firstNewResult) {
        firstNewResult.tabIndex = -1;
        firstNewResult.focus();
    }
});

;
/* app.js */
// ==========================================
    // 1. FIREBASE 초기화 및 엔진 가동
    // ==========================================
    const studyCatalog = typeof studyData === 'undefined' ? {} : studyData;
    const firebaseConfig = {
            apiKey: "AIzaSyDa1T4SCiHKrWjE077VE027eJMfSa4LKcQ", authDomain: "study-koboogy.firebaseapp.com",
            projectId: "study-koboogy", storageBucket: "study-koboogy.firebasestorage.app",
            messagingSenderId: "886555559774", appId: "1:886555559774:web:7eec83679a72d9fedd31cf"
        };

    let auth, db;
    try {
        if (!firebase.apps.length) { firebase.initializeApp(firebaseConfig); }
        auth = firebase.auth(); 
        db = firebase.firestore();

        auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL);

        auth.onAuthStateChanged(async (user) => {
            if (user) {
                await initializeSignedInHome(user);
            } else {
                closeQuizMic();
                testMode = false;
                writingWorkspace?.reset();
                hideWritingWorkspace();
                currentUserUid = null;
                currentMemberId = '';
                missionPromptOwner = '';
                promptedMissionDate = '';
                shownMissionDay = '';
                if (missionDayDialog.open) missionDayDialog.close();
                setFirstPasswordChange(false);
                if (passwordDialog.open) passwordDialog.close();
                headerActions.hidden = true;
                clearExpressionSearch();
                progressReady = false;
                hideMemberAdmin();
                document.getElementById('test-controls').hidden = true;
                clearMissionState();
                sessionRecordCache.forEach(releaseQuizRecordingSource);
                sessionRecordCache.clear();
                pendingQuizRatings.clear();
                loginScreen.style.display = 'flex';
                document.querySelector('.main-content').inert = false;
                document.getElementById('app-startup-error').hidden = true;
                document.body.classList.remove('app-starting');
                clearHomePreview();
                const savedId = localStorage.getItem('stackup_v2_saved_id');
                if (savedId) {
                    document.getElementById('user-id').value = savedId;
                    document.getElementById('remember-id').checked = true;
                }
            }
        });
    } catch (error) {
        showStartupError(error);
    }

    function showStartupError(error) {
        console.error('스택업 시작 오류:', error);
        document.getElementById('app-startup-error').hidden = false;
    }

    async function initializeSignedInHome(user) {
        currentUserUid = user.uid;
        currentMemberId = '';
        progressReady = false;
        document.body.classList.add('app-starting');
        const main = document.querySelector('.main-content');
        try {
            const preview = requestedTestMode ? null : readHomePreview(user.uid);
            if (!requestedTestMode) {
                main.inert = true;
                const pending = element('p', 'mission-empty', '학습 기록을 불러오고 있어요.');
                showEntryScreen(preview || [[pending], []]);
                headerActions.hidden = false;
                loginScreen.style.display = 'none';
                document.body.classList.remove('app-starting');
            }
            let recordings = requestedTestMode ? null : restoreMissionRecordings(user.uid);
            const adminAccess = checkAdminAccess(user.uid);
            const profile = await userDocument(user.uid).get({ source: 'server' });
            const allowed = requestedTestMode ? await adminAccess : false;
            if (auth.currentUser?.uid !== user.uid) return;
            if (requestedTestMode && !allowed) {
                switchTestMode(false);
                return;
            }
            testMode = requestedTestMode;
            loadTestDate();
            recordings ||= restoreMissionRecordings(user.uid);
            initialMissionRecordings = recordings;
            const profileData = profile.data() || {};
            currentMemberId = typeof profileData.userId === 'string' ? profileData.userId : '';
            const progress = testMode ? readTestProgress() : profileData;
            applyLoadedProgress(progress);
            if (!requestedTestMode) renderStackUpHome();
            else showEntryScreen();
            main.inert = false;
            headerActions.hidden = false;
            loginScreen.style.display = 'none';
            document.body.classList.remove('app-starting');
            setFirstPasswordChange(profileData.passwordChanged === false);
            void recordings.then(() => {
                if (initialMissionRecordings === recordings) initialMissionRecordings = null;
                if (auth.currentUser?.uid !== user.uid) return;
                syncProgressRecorder();
                if (entryScreen.style.display === 'flex' && missionRecordings.size) {
                    renderHomeMissionRecording();
                }
            });

            if (profile.exists && !testMode) {
                void profile.ref.set({ lastLoginAt: new Date().toISOString() }, { merge: true }).catch(() => {});
            }
        } catch (error) {
            if (auth.currentUser?.uid === user.uid) showStartupError(error);
        }
    }

    let isShadowing = localStorage.getItem('stackup_v2_shadowing') === 'true', 
        isQuizMode = false,
        currentRepeat = 0, stopTime = 0, isAutoPlaying = false,
        currentUserUid = null, currentMemberId = '', cardStats = {}, savedJubs = [], progressReady = false;

    let studyListeningRange = null;
    let studyPlaybackRows = [];
    let studyPlaybackIndex = -1;
    let studySegment = null;
    let studyAudioFrame = 0;
    let studyRepeatLimit = Number(localStorage.getItem('stackup_v2_repeat')) || 2;
    const studyPlaybackSpeeds = [0.2, 0.5, 0.7, 1];
    const savedStudyPlaybackSpeed = Number(localStorage.getItem('stackup_v2_study_speed') || localStorage.getItem('stackup_v2_speed'));
    let studyPlaybackSpeed = studyPlaybackSpeeds.includes(savedStudyPlaybackSpeed)
        ? savedStudyPlaybackSpeed : (savedStudyPlaybackSpeed === 0.3 ? 0.2 : 1);
    let lastStudyChapter = localStorage.getItem('stackup_v2_last_study_ch') || null;
    let lastStudyType = localStorage.getItem('stackup_v2_last_study_type') || null;



    let quizRoundCards = new Set();
    const pendingQuizRatings = new Map();
    let savingQuizRound = null;
    let quizOrigin = null;
    let currentAppMode = 'study'; // 학습과 툭탁
    let activeQuizTypes = ['mystory', 'useful_mystory', 'live_mystory', 'grammar', 'realconvo', 'useful_realconvo', 'live_realconvo'];
    let activeQuizChapters = [];
    let quizPool = [];
    let currentQuizIndex = 0;
    
    let shuffledQuizIndices = []; // 섞어둔 카드 순서(재생목록)를 기억할 배열
    let currentRandomStep = 0;    // 현재 재생목록의 몇 번째를 보고 있는지 추적



    let isAutoQuizMode = false;
    let autoStepTimer1, autoStepTimer2;

    let isRandomQuiz = false;

    let recordedAudioUrl = null;
    let sessionRecordCache = new Map();
    let cardMemos = {};
    let quizMemoMode = false;
    let memoEditor = null;
    let autoQuizPace = 1.5;
    const MAX_RECORDING_MS = 5 * 60 * 1000;
    let activeCapture = null;
    let quizMic = null;
    window.addEventListener('pagehide', closeQuizMic);
    let playbackRequest = 0;

    const loginScreen = document.getElementById('login-screen'),
          entryScreen = document.getElementById('entry-screen'),
          headerActions = document.getElementById('header-actions'),
          mypageArea = document.getElementById('mypage-area'),
          mainStudyContainer = document.getElementById('main-study-container'),
          quizSetupArea = document.getElementById('quiz-setup-area'),
          quizPlayArea = document.getElementById('quiz-play-area'),
          quizCardRenderZone = document.getElementById('quiz-card-render-zone'),
          statusIcon = document.getElementById('global-status-icon'),
          studySentenceNav = document.getElementById('study-sentence-nav'),
          previousStudySentence = document.getElementById('study-sentence-previous'),
          nextStudySentence = document.getElementById('study-sentence-next'),
          player = document.getElementById('player'),
          practiceBarSection = document.getElementById('practice-bar-section'),
          sidebar = document.getElementById('sidebar');

    function convertIdToEmail(pureId) { return pureId.includes("@") ? pureId : `${pureId}@study.com`; }

    function handleLoginSubmit() {
        if (!auth) { alert("Firebase 세팅을 확인해 주세요!"); return; }
        const idInput = document.getElementById('user-id').value.trim();
        const pwInput = document.getElementById('user-pw').value;
        const rememberChk = document.getElementById('remember-id').checked;

        if (!idInput || !pwInput) { alert("아이디와 비밀번호를 입력해 주세요!"); return; }

        if (rememberChk) {
            localStorage.setItem('stackup_v2_saved_id', idInput);
        } else {
            localStorage.removeItem('stackup_v2_saved_id');
        }

        auth.signInWithEmailAndPassword(convertIdToEmail(idInput), pwInput)
            .catch((err) => alert("로그인 실패: " + err.message));
    }
    
    document.getElementById('user-pw').addEventListener('keypress', e => { if (e.key === 'Enter') handleLoginSubmit(); });
    async function handleLogout() {
        closeQuizMic();
        endAutoQuiz();
        stopAll();
        if (!auth) return;
        await auth.signOut();
        clearHomePreview();
        location.reload();
    }

    // 💡 첫 진입 화면 제어 (엔트리 화면 모드 탭 완벽 숨김 + 스크롤 최상단 3단 리셋)
    function syncMainModeTabs(mode) {
        for (const tab of ['study', 'quiz', 'jub', 'lht']) {
            const button = document.getElementById('btn-' + tab + '-mode');
            button.classList.toggle('active', mode === tab);
            button.setAttribute('aria-pressed', mode === tab);
        }
    }

    function showEntryScreen(preview = null, trackerReturn = null) {
        closeQuizMic();
        const entryId = ++homeEntryId;
        setTrackerStudyOrigin(null);
        currentAppMode = 'home';
        isQuizMode = false;
        syncMainModeTabs('home');
        document.getElementById('jub-collection').hidden = true;
        hideWritingWorkspace();
        quizOrigin = null;
        endAutoQuiz();
        dailyReview = null;
        quizRoundCards = new Set();
        restoreStudyDisplayAfterMission();
        document.body.classList.remove('mission-study', 'mission-quiz');
        document.getElementById('home-mission-notice').hidden = true;
        document.body.classList.add('stack-home');
        if (preview) {
            document.getElementById('today-heading').textContent = '🔥 오늘의 미션';
            document.getElementById('mission-back-today').hidden = true;
            document.getElementById('home-mission-audio').hidden = true;
            HOME_PREVIEW_SECTIONS.forEach((id, index) => document.getElementById(id).replaceChildren(...preview[index]));
        } else {
            renderStackUpHome();
        }
        // 엔트리 화면 진입 시 상단 모드 탭 보이지 않게 숨기기
        const topLeftModes = document.getElementById('top-left-modes');
        if (topLeftModes) topLeftModes.style.display = 'flex';

        entryScreen.style.display = 'flex'; 
        
        mainStudyContainer.style.display = 'none';
        quizSetupArea.style.display = 'none';
        quizPlayArea.style.display = 'none';
        mypageArea.style.display = 'none';
        practiceBarSection.style.display = 'none';
        closeStudySidebar();
        
        document.body.classList.remove('quiz-mode-active');
        stopAll();

        // 🔝 엔트리 화면 진입 시 탑 버튼 무조건 강제 숨김
        const topBtn = document.getElementById('scrollTopBtn');
        if (topBtn) topBtn.style.display = 'none';

        // 💡 화면 렌더링 딜레이를 완벽히 뚫고 스크롤을 무조건 0으로 끌어올림!
        // 💡 1048번째 줄 에러 완벽 해결 (document.gif(...) 오타 제거)
        const resetScroll = () => {
            if (entryId !== homeEntryId || !document.body.classList.contains('stack-home')) return;
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
            document.body.scrollTop = 0; 
            document.documentElement.scrollTop = 0;
            
            const scrollArea = document.getElementById('main-scroll-area');
            if (scrollArea) {
                scrollArea.scrollTo({ top: 0, left: 0, behavior: 'instant' });
                scrollArea.scrollTop = 0;
            }
        };

        if (trackerReturn) {
            document.getElementById('main-scroll-area').scrollTo({ top: trackerReturn.scrollTop, behavior: 'instant' });
            document.getElementById(trackerReturn.partId)?.focus({ preventScroll: true });
            return;
        }
        resetScroll();
        setTimeout(resetScroll, 50);
        setTimeout(resetScroll, 300);
        setTimeout(resetScroll, 600);
    }


    function userDocument(uid = currentUserUid) {
        return db.collection('studyUsers').doc(uid);
    }

    function applyLoadedProgress(data) {
        data = withSharedJubProgress(data);
        cardStats = data.cardStats || {};
        cardMemos = data.cardMemos || {};
        savedJubs = Array.isArray(data.jubs) ? data.jubs : [];
        jubRewards = data.jubRewards || {};
        loadMissionState(data);
        progressReady = true;
    }

    async function fetchUserProgressFromFirestore() {
        const uid = currentUserUid;
        progressReady = false;
        cardStats = {};
        cardMemos = {};
        savedJubs = [];
        jubRewards = {};
        try {
            const data = await readProgressDocument(uid);
            if (uid !== currentUserUid) return;
            await restoreMissionRecordings(uid);
            if (uid !== currentUserUid) return;
            applyLoadedProgress(data);
            renderStackUpHome();
            updateMyPageStatisticsUI();
            renderJubCollection();
            if (expressionSearchDialog.open) refreshExpressionSearch();
            if (currentAppMode === 'study' && mainStudyContainer.style.display === 'block' && lastStudyChapter) {
                loadContent(lastStudyChapter, lastStudyType, document.querySelector('.sub-item.active'));
            }
        } catch (error) {
            console.error('회원 기록을 불러오지 못했습니다.', error);
            alert('회원 기록을 불러오지 못했어요. 새로고침해서 다시 연결해 주세요.');
        }
    }

    function setStudyToolbarVisible(visible) {
        practiceBarSection.style.display = 'block';
        practiceBarSection.inert = !visible;
    }

    function toggleMyPageView() {
        closeQuizMic();
        quizOrigin = null;
        endAutoQuiz();
        dailyReview = null;
        quizRoundCards = new Set();
        restoreStudyDisplayAfterMission();
        setTrackerStudyOrigin(null);
        document.body.classList.remove('stack-home', 'mission-study', 'mission-quiz');
        stopAll();
        entryScreen.style.display = 'none';
        if (mypageArea.style.display === 'block') { 
            mypageArea.style.display = 'none'; 
            if (currentAppMode === 'home') showEntryScreen();
            else switchMainMode(currentAppMode); 
        } else {
            updateMyPageStatisticsUI();
            document.getElementById('jub-collection').hidden = true;
            hideWritingWorkspace();
            mainStudyContainer.style.display = 'none';
            quizSetupArea.style.display = 'none';
            quizPlayArea.style.display = 'none';
            setStudyToolbarVisible(false);
            closeStudySidebar();
            mypageArea.style.display = 'block';
            void renderMyWritingProgress();
            document.getElementById('main-scroll-area').scrollTop = 0;
            
            document.getElementById('top-left-modes').style.display = 'flex';
            syncMainModeTabs('mypage');
            
            document.body.classList.remove('quiz-mode-active');
        }
    }

    const RATINGS = { '술술': '🔵', '버벅': '🟡', '막힘': '🔴' };

    function cardStatus(card) {
        const value = cardStats[cardEvaluationKey(card)];
        return Object.hasOwn(RATINGS, value) ? value : null;
    }

    function statsFor(cards) {
        const counts = { '술술': 0, '버벅': 0, '막힘': 0 };
        for (const card of new Map(cards.map(card => [cardKey(card), card])).values()) {
            const rating = cardStatus(card);
            if (rating) counts[rating]++;
        }
        return counts;
    }

    async function saveSentenceStatusToCloud(card, status) {
        if (!progressReady || !currentUserUid) throw new Error('회원 기록을 불러오는 중이에요.');
        const key = cardEvaluationKey(card);
        const now = simulatedNow();
        const day = kstDay(now);
        const effectiveDay = isoDay(utcDay(day) + DAY_MS);
        await updateMissionState((state, data) => {
            const stored = state.practiceReviews?.[key];
            const memory = reviewMemoryForDate(state, day)[key] ||
                scheduledReviewInputs(day, new Map([[key, card]]), state).memory[key];
            if ((stored?.memory.last_review ?? -Infinity) > now || (memory?.last_review ?? -Infinity) > now) {
                throw new Error('이 카드에는 더 최근의 평가가 저장되어 있어요.');
            }
            const result = StackUpFsrs.rate(memory, status, now, getReviewSettings(state.reviewSettings).retention / 100);
            const priorStatus = stored?.effectiveDay === effectiveDay ? stored.priorStatus : data.cardStats?.[key] ?? null;
            return {
                cardStats: { [key]: status },
                stackUpHome: { practiceReviews: { [key]: { effectiveDay, priorStatus, memory: result } } }
            };
        }, { refreshHome: false });
        if (mypageArea.style.display === 'block') updateMyPageStatisticsUI();
    }

    function fsrsDashboard(date, state, ratings) {
        const evaluated = { '술술': 0, '버벅': 0, '막힘': 0 };
        const memory = reviewMemoryForDate(state, date);
        const cards = priorCards(isoDay(utcDay(date) + DAY_MS));
        let total = 0, first = 0, repeated = 0, unclassified = 0;
        for (const key of cards.keys()) {
            const rating = ratings[key];
            if (!Object.hasOwn(evaluated, rating)) continue;
            total++;
            evaluated[rating]++;
            const reps = Math.max(memory[key]?.reps || 0, state.practiceReviews?.[key]?.memory?.reps || 0);
            if (reps > 1) repeated++;
            else if (reps === 1) first++;
            else unclassified++;
        }
        return {evaluated, total, first, repeated, unclassified};
    }

    function fsrsReevaluationDue(date, state) {
        const {cards, memory} = scheduledReviewInputs(date, priorCards(date), state);
        const done = state.days?.[date]?.review?.done || {};
        return [...cards.keys()].filter(key => !done[key] &&
            Number.isFinite(memory[key]?.due) && kstDay(memory[key].due) <= date).length;
    }

    function renderDailyStudyChart(today) {
        const data = dailyStudiedCards(missionState, today, savedJubs);
        const totals = data.filter(day => day.tracked);
        const total = totals.reduce((sum, day) => sum + day.count, 0);
        const labels = ['미션', '학습', '툭탁', '줍줍', '변형'];
        const modeTotals = labels.map((_, index) => totals.reduce((sum, day) => sum + day.byMode[index], 0));
        document.getElementById('fsrs-daily-modes').textContent =
            labels.map((label, index) => `${label} ${modeTotals[index]}`).join(' · ');
        const max = Math.max(1, ...totals.map(day => day.count));
        const average = totals.length ? total / totals.length : 0;
        document.getElementById('fsrs-daily-average').textContent =
            `주간 ${total}문장 / 하루평균 ${average.toLocaleString('ko-KR', {minimumFractionDigits:1, maximumFractionDigits:1})}문장`;
        document.getElementById('fsrs-daily-chart').replaceChildren(...data.map(({date, count, byMode}) => {
            const bar = element('li');
            const label = `${Number(date.slice(5, 7))}/${Number(date.slice(8))}`;
            const graph = element('span', 'fsrs-daily-column');
            const fill = element('span', 'fsrs-daily-fill');
            graph.setAttribute('aria-hidden', 'true');
            fill.style.height = `${(count || 0) / max * 100}%`;
            graph.append(fill);
            bar.append(element('strong', '', String(count ?? 0)), graph,
                element('time', '', label));
            bar.querySelector('time').dateTime = date;
            bar.title = count == null ? '집계 시작 전' : labels.map((label, index) => `${label} ${byMode[index]}장`).join(' · ');
            return bar;
        }));
        const points = data.flatMap(({count}, index) =>
            count == null ? [] : [[50 + index * 100, 100 - count / max * 100]]);
        document.getElementById('fsrs-daily-trend').setAttribute('points', points.length > 1 ? points.join(' ') : '');
        document.getElementById('fsrs-daily-points').replaceChildren(...points.map(([x, y]) => {
            const point = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
            point.setAttribute('cx', x);
            point.setAttribute('cy', y);
            point.setAttribute('rx', 5);
            point.setAttribute('ry', 4);
            return point;
        }));
    }

    const fsrsTransitionTypes = [
        {label:'막힘·버벅 → 술술', from:['막힘', '버벅'], to:'술술'},
        {label:'버벅 → 술술', from:['버벅'], to:'술술'},
        {label:'술술 → 버벅', from:['술술'], to:'버벅'},
        {label:'술술·버벅 → 막힘', from:['술술', '버벅'], to:'막힘'}
    ];

    function fsrsTransitions(cards, previous, current) {
        const result = fsrsTransitionTypes.map(type => ({...type, cards:[], base:0}));
        for (const [key, card] of cards) {
            const before = previous[key], after = current[key];
            if (!Object.hasOwn(RATINGS, before) || !Object.hasOwn(RATINGS, after)) continue;
            for (const transition of result) {
                if (!transition.from.includes(before)) continue;
                transition.base++;
                if (after === transition.to) transition.cards.push(card);
            }
        }
        return result;
    }

    function fsrsTransitionFeedback(comparison) {
        if (!comparison) return '전환율을 보려면 학습 데이터가 더 쌓여야 해요.';
        const {label, transitions} = comparison;
        const [improved, , hesitant, blocked] = transitions.map(item => item.cards.length);
        const summary = `${label}보다 술술로 바뀐 카드 ${improved}장, 더 어려워진 카드 ${hesitant + blocked}장이에요.`;
        if (blocked) return `${summary} 막힘으로 바뀐 문장부터 원어민 음성을 한 청크씩 듣고, 가린 뒤 문장 전체를 말해 보세요.`;
        if (hesitant) return `${summary} 버벅으로 바뀐 문장은 답을 가리고 먼저 말해 본 뒤, 멈춘 청크만 다시 연습해 보세요.`;
        if (improved) return `${summary} 술술로 바뀐 문장을 다음 복습 때 답을 가리고 한 번 더 말해 보세요.`;
        return `${label}과 비교해 네 가지 전환에 해당하는 카드가 없어요. 버벅·막힘 목록에서 한 문장을 골라, 청크를 듣고 바로 따라 말해 보세요.`;
    }

    function fsrsTodayChanges(cards, state, ratings, today) {
        if (!state.ratingHistoryStart || state.ratingHistoryStart > today) return null;
        let changed = 0;
        for (const {key, rating} of state.ratingHistory?.[today] || []) {
            const current = ratings[key];
            if (cards.has(key) && Object.hasOwn(RATINGS, rating) &&
                Object.hasOwn(RATINGS, current) && rating !== current) changed++;
        }
        return changed;
    }

    function fsrsReviewPending(date, state) {
        if (!SCHEDULE.has(date) || date < FIRST_REVIEW_MISSION) return false;
        const review = state.days?.[date]?.review;
        if (review?.completedAt) return false;
        const plan = cumulativeReviewPlan(date, priorCards(date), state);
        return plan.keys.some(key => !review?.done?.[key]);
    }

    let fsrsHistoryInitialization;
    function renderFsrsDashboard() {
        const today = kstDay();
        const current = displayedHomeMission();
        const date = current && !current.makeup ? current.date : today;
        const reviewPending = progressReady && fsrsReviewPending(date, missionState);
        const stats = fsrsDashboard(date, missionState, cardStats);
        const cards = priorCards(isoDay(utcDay(date) + DAY_MS));
        const list = document.getElementById('fsrs-rating-bar');
        const table = document.getElementById('fsrs-comparison');
        const bars = [], rows = [];
        let feedbackComparison;
        const grades = Object.keys(stats.evaluated);
        function openGrade(label, grade, ratings) {
            const selected = [...cards].filter(([key]) => ratings[key] === grade).map(([, card]) => card);
            if (selected.length) openFsrsCardList(`${label} · ${grade} ${selected.length}장`, selected);
        }
        document.getElementById('fsrs-legend').replaceChildren(...grades.map((grade, index) => {
            const button = missionButton(grade, 'fsrs-regressed-button', () => openGrade('현재', grade, cardStats));
            button.dataset.grade = index;
            button.disabled = !stats.evaluated[grade];
            return button;
        }));
        for (const offset of [0, 3, 7]) {
            const label = offset ? `${offset}일 전` : '현재';
            const day = isoDay(utcDay(today) - offset * DAY_MS);
            const ratings = offset ? ratingsAtDay(missionState, cardStats, day) : cardStats;
            const counts = ratings ? fsrsDashboard(date, missionState, ratings) : null;
            const bar = element('li');
            const track = element('span', 'fsrs-bar-track');
            const row = element('tr');
            const heading = element('th', '', label);
            heading.scope = 'row';
            row.append(heading);
            bar.append(element('span', '', label), track);
            if (counts?.total) {
                track.setAttribute('aria-label', grades.map(grade => `${grade} ${counts.evaluated[grade]}장`).join(', '));
                track.setAttribute('role', 'group');
                grades.forEach((grade, index) => {
                    const count = counts.evaluated[grade];
                    if (!count) return;
                    const percent = Math.round(count / counts.total * 100);
                    const fill = missionButton('', 'fsrs-bar-fill', () => openGrade(label, grade, ratings));
                    fill.append(element('span', '', `${percent}%`), element('span', '', `(${count}장)`));
                    fill.dataset.grade = index;
                    fill.style.width = `${count / counts.total * 100}%`;
                    fill.setAttribute('aria-label', `${label} ${grade} ${percent}%, ${count}장 목록 열기`);
                    fill.title = `${grade} ${percent}%(${count}장)`;
                    track.append(fill);
                });
            } else {
                track.append(element('span', 'fsrs-bar-empty', counts ? '평가 없음' : '기록 수집 중'));
            }
            if (offset) {
                const transitions = ratings && !reviewPending ? fsrsTransitions(cards, ratings, cardStats) : fsrsTransitionTypes;
                if (!feedbackComparison && transitions.some(item => item.base)) feedbackComparison = {label, transitions};
                transitions.forEach(({cards:selected = [], base, label:direction}) => {
                    const cell = element('td', '', base ? `0/${base}장 (0%)` : '—');
                    if (selected.length) {
                        const value = `${selected.length}/${base}장 (${Math.round(selected.length / base * 100)}%)`;
                        const button = missionButton(value, 'fsrs-regressed-button',
                            () => openFsrsCardList(`${label} → 현재 · ${direction} ${selected.length}장`, selected));
                        button.setAttribute('aria-label', `${label} → 현재, ${direction} ${value}, 문장 목록 열기`);
                        cell.replaceChildren(button);
                    }
                    row.append(cell);
                });
            } else if (reviewPending) {
                const message = element('td', 'fsrs-review-pending', '오늘의 누적 복습을 완료해 주세요.');
                message.colSpan = fsrsTransitionTypes.length;
                row.append(message);
            } else {
                row.append(...fsrsTransitionTypes.map(() => element('td', '', '—')));
            }
            rows.push(row);
            bars.push(bar);
        }
        list.replaceChildren(...bars);
        table.replaceChildren(...rows);
        const feedback = document.getElementById('fsrs-transition-feedback');
        const historyAvailable = [3, 7].some(offset =>
            missionState.ratingHistoryStart && missionState.ratingHistoryStart <= isoDay(utcDay(today) - offset * DAY_MS));
        feedback.hidden = reviewPending && historyAvailable;
        feedback.textContent = feedback.hidden ? '' : fsrsTransitionFeedback(feedbackComparison);
        const changedToday = fsrsTodayChanges(cards, missionState, cardStats, today);
        document.getElementById('fsrs-today-changes').textContent = changedToday == null
            ? '오늘 평가 변화 집계 준비 중' : `오늘 기존 평가가 바뀐 카드 ${changedToday}장`;
        const due = fsrsReevaluationDue(date, missionState);
        document.getElementById('fsrs-mission-summary').textContent =
            `최초 평가완료 ${stats.first}장 · 재평가 완료 ${stats.repeated}장 · 재평가 대상 ${due}장`;
        renderDailyStudyChart(today);
        if (progressReady && currentUserUid && (!missionState.ratingHistoryStart || !missionState.studyActivityStart) &&
            !fsrsHistoryInitialization) {
            const owner = currentUserUid;
            fsrsHistoryInitialization = updateMissionState(state => {
                if (state.ratingHistoryStart && state.studyActivityStart) return null;
                const day = kstDay();
                return {stackUpHome:{
                    ...ratingHistoryPatch(state, {}, null, day, true),
                    ...studyActivityPatch(state, day)
                }};
            }, {refreshHome:false}).then(() => {
                if (owner === currentUserUid && mypageArea.style.display === 'block') renderFsrsDashboard();
            }).catch(error => console.warn('FSRS 비교 기록 시작 실패:', error))
                .finally(() => { fsrsHistoryInitialization = null; });
        }
    }

    function openFsrsCardList(title, cards) {
        const dialog = document.getElementById('fsrs-regressed-dialog');
        document.getElementById('fsrs-regressed-title').textContent = title;
        const start = selected => {
            const origin = {view:'mypage', previousMode:currentAppMode,
                scrollTop:document.getElementById('main-scroll-area').scrollTop};
            dialog.close();
            switchMainMode('quiz');
            quizOrigin = origin;
            quizRoundCards = new Set();
            showQuizCards(selected);
        };
        document.getElementById('fsrs-regressed-list').replaceChildren(...cards.map(card => {
            const row = element('li');
            const sentence = sentenceText(card.data);
            row.append(element('span', '', sentence), missionButton('연습', 'study-action', () => start([card])));
            return row;
        }));
        document.getElementById('fsrs-regressed-start').onclick = () => start(cards);
        dialog.showModal();
    }

    function updateMyPageStatisticsUI() {
        const chapters = Object.keys(studyCatalog).sort();
        function cardProgress(cards) {
            const counts = statsFor(cards);
            const reviewed = Object.values(counts).reduce((sum, count) => sum + count, 0);
            const total = new Set(cards.map(cardKey)).size;
            return { counts, reviewed, total, percent: total ? Math.round(reviewed / total * 100) : 0 };
        }
        function statsRow(title, { counts, total, reviewed, percent }, start, filter, isJub = false) {
            const container = element('article', 'chapter-stat-item' + (isJub ? ' chapter-stat-jubs' : ''));
            const heading = element('h4');
            heading.append(missionButton(title, 'ch-title-row', start));
            const row = element('div', 'ch-main-row');
            const rate = missionButton('', 'ch-rate-box', start);
            rate.append(element('strong', 'rate-val', percent + '%'), element('span', 'rate-count', `${reviewed} / ${total}`));
            rate.setAttribute('aria-label', `${title} 전체 연습 · 평가 완료 ${reviewed}/${total}장 (${percent}%)`);
            rate.disabled = total === 0;
            heading.firstElementChild.disabled = total === 0;
            row.append(rate);
            for (const [rating, count] of [...Object.entries(counts), ['unrated', total - reviewed]]) {
                const label = rating === 'unrated' ? '미평가' : rating;
                const button = missionButton('', 'stat-click-btn', () => filter(rating));
                button.dataset.rating = rating;
                button.append(element('span', 'stat-label', label), element('strong', 'stat-count', count));
                button.setAttribute('aria-label', label + ' ' + count + '장');
                button.disabled = count === 0;
                row.append(button);
            }
            container.append(heading, row);
            return container;
        }
        const jubs = makeJubCards([...new Set(savedJubs.map(jub => jub.ch))]);
        const cards = [...chapters.flatMap(wk => makeChapterCards(wk)), ...jubs];
        const overall = cardProgress(cards);
        const { penalties, completed, totalMissions, jubs: originals, variants, memos } =
            learningRecordSummary(missionState, savedJubs, cardMemos, simulatedNow());
        const missionPercent = totalMissions ? Math.round(completed / totalMissions * 100) : 0;
        const metrics = [
            ['패널티', `${penalties}회`, 'my-learning-penalties'],
            ['미션 완료', `${completed}/${totalMissions}일 (${missionPercent}%)`, 'my-learning-missions'],
            ['줍줍 완료', `${earnedJubGrapes(jubRewards)}일`, ''],
            ['누적 🍇', `${totalJubBunches(jubRewards)}송이`, 'my-learning-grapes'],
            ['줍줍', `${originals}문장`, '', 'originals'],
            ['변형', `${variants}문장`, '', 'variants'],
            ['메모', `${memos}개`, '', 'memos']
        ];
        document.getElementById('my-learning-summary').replaceChildren(...metrics.map(([label, value, className, kind]) => {
            const metric = element('div', className);
            const count = element('dd');
            if (kind) {
                const button = missionButton(value, 'my-learning-list-button', () => openLearningList(kind));
                button.id = 'my-learning-list-' + kind;
                button.setAttribute('aria-label', `${label} ${value}, 목록 열기`);
                button.setAttribute('aria-haspopup', 'dialog');
                button.setAttribute('aria-controls', 'expression-search-dialog');
                count.append(button);
            } else {
                count.textContent = value;
            }
            metric.append(element('dt', '', label), count);
            return metric;
        }));
        document.getElementById('overall-stats').replaceChildren(
            statsRow('전체 문장 (줍줍 포함)', overall, () => startGlobalQuizByStatus(), startGlobalQuizByStatus)
        );
        renderFsrsDashboard();
        document.getElementById('chapter-stats-list').replaceChildren(
            statsRow('🧺 줍줍문장 모음', cardProgress(jubs), startDirectJubJubQuiz, startJubJubQuizByStatus, true),
            ...chapters.map(wk => statsRow('Chapter ' + wk, cardProgress(makeChapterCards(wk)), () => startDirectChapterQuiz(wk),
                status => startChapterQuizByStatus(wk, status)))
        );
    }

    function openQuizFromStats(chapters, types, rating) {
        const origin = { view: 'mypage', previousMode: currentAppMode, scrollTop: document.getElementById('main-scroll-area').scrollTop };
        switchMainMode('quiz');
        quizOrigin = origin;
        startQuizPool(rating, { chapters, types });
    }

    function startDirectChapterQuiz(wk) {
        openQuizFromStats([wk], Object.keys(PART_LABELS));
    }
    function startChapterQuizByStatus(wk, status) {
        openQuizFromStats([wk], Object.keys(PART_LABELS), status);
    }
    function startGlobalQuizByStatus(status) {
        openQuizFromStats([...new Set([...Object.keys(studyCatalog), ...savedJubs.map(jub => jub.ch)])],
            [...Object.keys(PART_LABELS), 'jubjub'], status);
    }
    function startDirectJubJubQuiz() {
        openQuizFromStats([...new Set(savedJubs.map(jub => jub.ch))], ['jubjub']);
    }
    function startJubJubQuizByStatus(status) {
        openQuizFromStats([...new Set(savedJubs.map(jub => jub.ch))], ['jubjub'], status);
    }

    function closeStudySidebar() {
        sidebar.style.display = 'none';
        sidebar.classList.remove('open');
        document.getElementById('study-menu-toggle').setAttribute('aria-expanded', 'false');
    }

    function toggleSidebar() {
        if (document.body.classList.contains('mission-study')) return;
        if (sidebar.classList.contains('open')) {
            closeStudySidebar();
            return;
        }
        updateSidebarTop();
        sidebar.style.display = 'block';
        sidebar.classList.add('open');
        sidebar.scrollTop = 0;
        document.getElementById('study-menu-toggle').setAttribute('aria-expanded', 'true');
    }

    function updateSidebarTop() {
        const toolbarBottom = practiceBarSection.getBoundingClientRect().bottom;
        const headerBottom = document.querySelector('.sticky-header').getBoundingClientRect().bottom;
        sidebar.style.setProperty('--study-sidebar-top', Math.ceil(Math.max(toolbarBottom, headerBottom)) + 'px');
    }

    function repositionOpenSidebar() {
        if (sidebar.classList.contains('open')) updateSidebarTop();
    }

    window.addEventListener('resize', repositionOpenSidebar);
    if (typeof ResizeObserver === 'function') {
        const studySidebarObserver = new ResizeObserver(repositionOpenSidebar);
        studySidebarObserver.observe(practiceBarSection);
        studySidebarObserver.observe(document.querySelector('.sticky-header'));
    }

    let studyDisplayBeforeMission = null;

    function setStudyDisplay(korean, hideDetails) {
        document.body.classList.toggle('lang-ko', korean);
        document.body.classList.toggle('hide-details', hideDetails);
        document.getElementById('btn-lang-toggle').classList.toggle('active', korean);
        document.getElementById('btn-detail-toggle').classList.toggle('active', !hideDetails);
    }

    function setRecordingMissionDisplay() {
        studyDisplayBeforeMission = {
            korean: document.body.classList.contains('lang-ko'),
            hideDetails: document.body.classList.contains('hide-details')
        };
        setStudyDisplay(true, true);
    }

    function restoreStudyDisplayAfterMission() {
        if (!studyDisplayBeforeMission) return;
        setStudyDisplay(studyDisplayBeforeMission.korean, studyDisplayBeforeMission.hideDetails);
        studyDisplayBeforeMission = null;
    }

    function toggleLangMode() {
        document.body.classList.toggle('lang-ko');
        document.getElementById('btn-lang-toggle').classList.toggle('active');
        if (!studyDisplayBeforeMission) {
            localStorage.setItem('stackup_v2_lang_ko', document.body.classList.contains('lang-ko'));
        }
    }

    function toggleDetailMode() {
        document.body.classList.toggle('hide-details');
        const hidden = document.body.classList.contains('hide-details');
        document.getElementById('btn-detail-toggle').classList.toggle('active', !hidden);
        document.querySelectorAll('.card.details-on, .card.details-off').forEach(card => {
            card.classList.remove('details-on', 'details-off');
        });
        if (!studyDisplayBeforeMission) localStorage.setItem('stackup_v2_hide_details', hidden);
    }

    // 💡 메인 모드 스위처 (학습 / 툭탁 연습)
    function switchMainMode(mode, skipRestore = false, writingChapter) {
        closeQuizMic();
        quizOrigin = null;
        endAutoQuiz();
        dailyReview = null;
        quizRoundCards = new Set();
        restoreStudyDisplayAfterMission();
        setTrackerStudyOrigin(null);
        document.body.classList.remove('stack-home', 'mission-study', 'mission-quiz');
        currentAppMode = mode;
        quizMemoMode = false;
        isQuizMode = (mode === 'quiz');
        
        entryScreen.style.display = 'none';
        document.getElementById('top-left-modes').style.display = 'flex'; 
        
        syncMainModeTabs(mode);
        document.getElementById('jub-collection').hidden = mode !== 'jub';
        
        document.body.classList.toggle('quiz-mode-active', isQuizMode);
        
        mypageArea.style.display = 'none';
        setStudyToolbarVisible(mode === 'study');

        stopAll();

        hideWritingWorkspace();
        if (mode === 'lht') {
            closeStudySidebar();
            mainStudyContainer.style.display = 'none';
            quizPlayArea.style.display = 'none';
            quizSetupArea.style.display = 'none';
            document.getElementById('main-scroll-area').scrollTop = 0;
            void openWritingWorkspace(writingChapter);
            return;
        }
        if (mode === 'jub') {
            closeStudySidebar();
            mainStudyContainer.style.display = 'none';
            quizPlayArea.style.display = 'none';
            quizSetupArea.style.display = 'none';
            document.getElementById('main-scroll-area').scrollTop = 0;
            renderJubCollection();
            return;
        }

        document.getElementById('main-scroll-area').scrollTop = 0;
        if (mode === 'quiz') {
            closeStudySidebar();
            mainStudyContainer.style.display = 'none';
            quizPlayArea.style.display = 'none';
            quizSetupArea.style.display = 'block';
            

            // 🔥 [핵심 해결] 상단 탭을 눌러서 세팅 화면으로 들어올 때마다, 
            loadSavedQuizSetup();


        } else {
            syncStudySpeedButtons();
            updateStudyToolbar(null, null, false);
            closeStudySidebar();
            quizSetupArea.style.display = 'none';
            quizPlayArea.style.display = 'none';
            mainStudyContainer.style.display = 'block';
            
                        // 💡 [핵심 추가] 학습 모드로 진입 시 마지막 위치 자동 렌더링
            if (skipRestore) return;
            if (lastStudyChapter && lastStudyType && studyCatalog[lastStudyChapter] && studyCatalog[lastStudyChapter][lastStudyType]) {
                const group = document.getElementById('group-' + lastStudyChapter);
                const selected = group?.querySelector('[data-part="' + lastStudyType + '"]');
                if (selected) toggleAccordion(lastStudyChapter, true);
                loadContent(lastStudyChapter, lastStudyType, selected);
            } else {
                // 기록이 없으면 첫인사 화면 노출
                mainStudyContainer.replaceChildren(element('h2', 'section-title', '학습'),
                    element('p', '', Object.keys(studyCatalog).length ? '왼쪽 메뉴에서 학습할 챕터를 선택해 주세요.' : '학습 데이터를 불러오지 못했어요. data.js를 확인해 주세요.'));
            }

        }
    }

    // 세팅창에서 [시작하기] 버튼을 누를 때 현재 모드에 따라 분기
    function startSelectedMode() {
        // 💡 [추가] 시작하기 버튼을 누를 때 현재 체크된 값을 영구 저장!
        localStorage.setItem('stackup_v2_saved_types', JSON.stringify(activeQuizTypes));
        localStorage.setItem('stackup_v2_saved_chapters', JSON.stringify(activeQuizChapters));

        if (currentAppMode === 'quiz') startQuizPool();
    }

    function toggleAccordion(wk, forceOpen = false) {
        const group = document.getElementById(`group-${wk}`), expanded = group.classList.contains('expanded');
        document.querySelectorAll('.menu-group').forEach(g => g.classList.remove('expanded'));
        if (forceOpen || !expanded) group.classList.add('expanded');
    }

function toggleAutoQuizMode() {
    if (dailyReview || activeCapture) return;
    if (isAutoQuizMode) {
        endAutoQuiz();
        stopAll();
        renderQuizCard();
        return;
    }
    document.getElementById('quiz-auto-dialog').showModal();
}

function startQuizAutoStudy(event) {
    event.preventDefault();
    if (dailyReview || activeCapture || !quizPool.length) return;
    autoQuizPace = Number(document.querySelector('input[name="quiz-auto-pace"]:checked').value);
    document.getElementById('quiz-auto-dialog').close();
    stopAll();
    isAutoQuizMode = true;
    if (quizPool[currentQuizIndex]?.audio) player.play().then(() => player.pause()).catch(() => {});
    renderQuizCard();
}

function runAutoQuizSequence() {
    const card = quizPool[currentQuizIndex];
    if (!isAutoQuizMode || !card) return;
    const item = card.data;
    const audioDuration = card.audio && item.end > item.start
        ? item.end - item.start : Math.max(2, sentenceText(item).trim().split(/\s+/).length / 2.5);
    const thinkSeconds = Math.min(24, Math.max(5, audioDuration * autoQuizPace + 2));
    autoStepTimer1 = setTimeout(() => {
        if (!isAutoQuizMode || quizPool[currentQuizIndex] !== card) return;
        const cardEl = document.getElementById('quiz-card-element');
        if (cardEl?.dataset.step === 'korean') toggleQuizCardFields();
        if (card.audio) playQuizSentence(item.start || 0, item.end || 0);
        autoStepTimer2 = setTimeout(() => {
            if (isAutoQuizMode && quizPool[currentQuizIndex] === card) navigateQuiz(1, true);
        }, 3000 + audioDuration * 1000 / Math.max(0.3, player.playbackRate));
    }, thinkSeconds * 1000);
}

function setQuizMemoMode(enabled) {
    if (dailyReview || activeCapture || quizMemoMode === enabled) return;
    quizMemoMode = enabled;
    const toggle = document.querySelector('.quiz-script-switch');
    toggle.classList.toggle('memo-mode', enabled);
    document.getElementById('quiz-mode-script').setAttribute('aria-pressed', !enabled);
    document.getElementById('quiz-mode-memo').setAttribute('aria-pressed', enabled);
    const card = quizPool[currentQuizIndex];
    const memo = enabled && cardMemos[cardKey(card)];
    document.querySelector('#quiz-card-element .trans-text').textContent = memo || card.data.trans;
}

function openQuizMemo() {
    const card = quizPool[currentQuizIndex];
    if (dailyReview || activeCapture || !card) return;
    if (isAutoQuizMode) {
        endAutoQuiz();
        stopAll();
        renderQuizCard();
    }
    openCardMemo(card);
}

function openCardMemo(card, studyButton = null, initialMemo) {
    const key = cardKey(card);
    memoEditor = { key, studyButton };
    document.getElementById('quiz-memo-script').textContent = sentenceText(card.data);
    document.getElementById('quiz-memo-text').value = initialMemo ?? cardMemos[key] ?? '';
    document.getElementById('quiz-memo-error').textContent = '';
    document.getElementById('quiz-memo-dialog').showModal();
}

async function saveCardMemo(event) {
    event.preventDefault();
    const button = event.currentTarget.querySelector('[type=submit]');
    if (button.disabled || !memoEditor || !currentUserUid) return;
    const editor = memoEditor;
    const { key, studyButton } = editor;
    const uid = currentUserUid;
    const memo = document.getElementById('quiz-memo-text').value.trim();
    button.disabled = true;
    try {
        await saveProgressFields(uid, { cardMemos: { [key]: memo } });
        if (uid !== currentUserUid) return;
        cardMemos[key] = memo;
        if (studyButton?.isConnected) {
            studyButton.classList.toggle('has-memo', Boolean(memo));
            studyButton.closest('.card, .jub-collection-chapter').querySelector('.study-context-memo').textContent = memo;
        }
        if (memoEditor !== editor) return;
        document.getElementById('quiz-memo-dialog').close();
        if (!studyButton && quizPool[currentQuizIndex] && cardKey(quizPool[currentQuizIndex]) === key &&
            quizPlayArea.style.display === 'block') {
            renderQuizCard();
            document.getElementById('quiz-memo-edit')?.focus();
        }
    } catch (error) {
        if (memoEditor === editor) {
            document.getElementById('quiz-memo-error').textContent = '메모를 저장하지 못했어요. 다시 시도해 주세요.';
        }
    } finally {
        button.disabled = false;
    }
}

function studyContextMarkup(wk, type, item, index) {
    if (!sentenceText(item)) return '';
    const memo = cardMemos[cardKey({ wk, type, data: item })] || '';
    return `
        <button type="button" class="study-context-button${memo ? ' has-memo' : ''}" data-study-memo-index="${index}"
            title="상황 이해 훈련 카드" aria-label="상황 이해 훈련 카드"><span aria-hidden="true">i</span></button>
        <p class="study-context-memo">${escapeCardText(memo)}</p>`;
}

function loadContent(wk, type, el) {
    if (isQuizMode) return; 
    const data = studyCatalog[wk]?.[type]; if (!data) return;
    
    // 💡 [핵심 추가] 사용자가 방금 클릭한 챕터와 파트를 영구 저장소에 찰칵! 기록합니다.
    localStorage.setItem('stackup_v2_last_study_ch', wk);
    localStorage.setItem('stackup_v2_last_study_type', type);
    lastStudyChapter = wk;
    lastStudyType = type;

    document.querySelectorAll('.sub-item').forEach(s => s.classList.remove('active')); 
    if(el) el.classList.add('active'); // 💡 el이 있을 때만 활성화 (자동 진입 대비)
    if (window.innerWidth <= 1024) closeStudySidebar();
        
        const hasAudio = !!(data.audio && data.audio.trim() !== "");

        let html = `<h2 class="section-title" onclick="toggleAutoPlayAll()"><span>${wk}</span>| ${data.title || type} ${hasAudio ? '' : '<span style="font-size:14px; color:#888; font-weight:normal;">(🔇 텍스트 전용 세션)</span>'}</h2>`;
        
        const items = partItems(wk, type);
        const hasGroups = items && items.length > 0 && items.some(item => item.group !== undefined);

        if (hasGroups) {
            let groupedMap = {};
            let currentGroup = "Expressions";
            
            items.forEach((item, idx) => {
                let gName = item.group || (item.type === "note" ? currentGroup : "Expressions");
                currentGroup = gName;
                
                if (!groupedMap[gName]) groupedMap[gName] = [];
                groupedMap[gName].push({ item, idx });
            });

            Object.keys(groupedMap).forEach(groupName => {
                let engTitle = groupName;
                let korTitle = "";
                if(groupName.includes("|")) {
                    const parts = groupName.split("|");
                    engTitle = parts[0].trim();
                    korTitle = parts[1].trim();
                } else if (groupName.includes(" - ")) {
                    const parts = groupName.split(" - ");
                    engTitle = parts[0].trim();
                    korTitle = parts[1].trim();
                }
                
                html += `
                    <div style="display: flex; align-items: center; gap: 12px; margin: 35px 0 14px 0;">
                        <span style="background: #5ba4ff; color: white; padding: 6px 16px; border-radius: 6px; font-size: 20px; font-weight: 800;">${engTitle}</span>
                        ${korTitle ? `<span style="color: #5ba4ff; font-size: 18px; font-weight: 700;">${korTitle}</span>` : ''}
                    </div>
                `;

                groupedMap[groupName].forEach(obj => {
                    const item = obj.item;
                    
                    // 💡 [회색 톤 패치] 은은하고 깔끔한 차콜/회색 가이드 박스로 변경!
                    if (item.type === "note") {
                        html += `
                            <div class="note-guide-box" style="background: #f1f3f5; border-left: 5px solid #868e96; padding: 14px 18px; margin: 10px 0 20px 0; border-radius: 6px; display: flex; align-items: flex-start; gap: 12px; box-shadow: 0 2px 5px rgba(0,0,0,0.03);">
                                <span style="font-size: 18px; line-height: 1.4;">💡</span>
                                <div style="font-size: 15px; color: #495057; line-height: 1.5; font-weight: 500;">${item.text}</div>
                            </div>
                        `;
                        return;
                    }

                    const isJub = hasJubFromOriginal(wk, sentenceText(item));
                    const jubBtn = `
                    <button type="button" class="jub-side-btn ${isJub ? 'active' : ''}" aria-label="줍줍 장바구니" onclick="openJubEditor('${wk}','${type}',${obj.idx},this)">
                        <span class="jub-icon">🧺</span>
                        <span class="jub-text">줍줍</span>
                    </button>`;
                    
                    const chunks = item.chunks?.length ? item.chunks.map(c => `<span class="chunk" ${hasAudio ? `data-s="${c.s || 0}" data-e="${c.e || 0}"` : ''}>${escapeCardText(c.text)}</span>`).join(' ') : escapeCardText(sentenceText(item));
                    const content = `
                        <div class="text-content">
                            <div class="sentence-eng">${chunks}</div>
                            ${item.ipa ? `<div class="ipa-text">${escapeCardText(item.ipa)}</div>` : ''}
                            ${item.trans ? `<div class="trans-text">${escapeCardText(item.trans)}</div>` : ''}
                        </div>`;
                        
                    html += `
                    <div class="card-with-jub">
                        <div class="card ${hasAudio ? '' : 'no-audio'}" ${hasAudio ? `data-start="${item.start || 0}" data-end="${item.end || 0}"` : ''} style="${hasAudio ? '' : 'cursor:default;'}">
                            <div class="card-main-row">${hasAudio ? '<div class="play-btn"></div>' : ''}${content}</div>
                            ${studyContextMarkup(wk, type, item, obj.idx)}
                        </div>
                        ${jubBtn}
                    </div>`;
                });
            });

        } else {
            items.forEach((item, idx) => {
                
                // 💡 [회색 톤 패치] 은은하고 깔끔한 차콜/회색 가이드 박스로 변경!
                if (item.type === "note") {
                    html += `
                        <div class="note-guide-box" style="background: #f1f3f5; border-left: 5px solid #868e96; padding: 14px 18px; margin: 10px 0 20px 0; border-radius: 6px; display: flex; align-items: flex-start; gap: 12px; box-shadow: 0 2px 5px rgba(0,0,0,0.03);">
                            <span style="font-size: 18px; line-height: 1.4;">💡</span>
                            <div style="font-size: 15px; color: #495057; line-height: 1.5; font-weight: 500;">${item.text}</div>
                        </div>
                    `;
                    return;
                }

                const isJub = hasJubFromOriginal(wk, sentenceText(item));
                const jubBtn = `
                <button type="button" class="jub-side-btn ${isJub ? 'active' : ''}" aria-label="줍줍 장바구니" onclick="openJubEditor('${wk}','${type}',${idx},this)">
                    <span class="jub-icon">🧺</span>
                    <span class="jub-text">줍줍</span>
                </button>`;

                const chunks = item.chunks?.length ? item.chunks.map(c => `<span class="chunk" ${hasAudio ? `data-s="${c.s || 0}" data-e="${c.e || 0}"` : ''}>${escapeCardText(c.text)}</span>`).join(' ') : escapeCardText(sentenceText(item));
                const content = `
                    <div class="text-content">
                        <div class="sentence-eng">${chunks}</div>
                        ${item.ipa ? `<div class="ipa-text">${escapeCardText(item.ipa)}</div>` : ''}
                        ${item.trans ? `<div class="trans-text">${escapeCardText(item.trans)}</div>` : ''}
                    </div>`;
                    
                if(type === 'realconvo') { 
                    html += `
                    <div class="chat-row ${hasAudio ? '' : 'no-audio'}" data-speaker="${item.speaker}" ${hasAudio ? `data-start="${item.start || 0}" data-end="${item.end || 0}"` : ''}>
                        <div class="chat-main-wrapper card-with-jub">
                            <div class="badge badge-${item.speaker}">${item.speaker}</div>
                            <div class="card" style="margin:0; ${hasAudio ? '' : 'cursor:default;'}"><div class="card-main-row">${content}</div>${studyContextMarkup(wk, type, item, idx)}</div>
                            ${jubBtn}
                        </div>
                    </div>`; 
                } else {
                    html += `
                    <div class="card-with-jub">
                        <div class="card ${hasAudio ? '' : 'no-audio'}" ${hasAudio ? `data-start="${item.start || 0}" data-end="${item.end || 0}"` : ''} style="${hasAudio ? '' : 'cursor:default;'}">
                            <div class="card-main-row">${hasAudio ? '<div class="play-btn"></div>' : ''}${content}</div>
                            ${studyContextMarkup(wk, type, item, idx)}
                        </div>
                        ${jubBtn}
                    </div>`; 
                }
            });
        }
        
        mainStudyContainer.innerHTML = html; 
        
        if (hasAudio) {
            player.src = data.audio; 
            player.load(); 
            player.playbackRate = studyPlaybackSpeed;
            if (player.src && document.body.classList.contains('mission-study') && !isDesktopRecordingDevice()) void prepareMissionAudio(player.src);
        } else {
            player.removeAttribute('src');
            player.load();
        }
        stopAll();
        updateStudyToolbar(wk, type, hasAudio);
        attachStudyTools(wk, type);
    }

    // 화면의 버튼 상태(색상) & 4개의 그룹 체크박스를 동기화해주는 함수
    function syncTypeButtons() {
        const allTypes = ['mystory', 'useful_mystory', 'live_mystory', 'grammar', 'realconvo', 'useful_realconvo', 'live_realconvo', 'jubjub'];
        allTypes.forEach(t => {
            const btn = document.getElementById(`f-${t}`);
            if (btn) btn.classList.toggle('active', activeQuizTypes.includes(t));
        });
        
        const msAll = ['mystory', 'useful_mystory', 'live_mystory'].every(t => activeQuizTypes.includes(t));
        const rcAll = ['realconvo', 'useful_realconvo', 'live_realconvo'].every(t => activeQuizTypes.includes(t));
        const gfAll = activeQuizTypes.includes('grammar');
        const jubAll = activeQuizTypes.includes('jubjub');
        const isAll = activeQuizTypes.length === 8;

        if (document.getElementById('chk-all-modes')) document.getElementById('chk-all-modes').checked = isAll;
        if (document.getElementById('chk-ms-modes')) document.getElementById('chk-ms-modes').checked = msAll;
        if (document.getElementById('chk-rc-modes')) document.getElementById('chk-rc-modes').checked = rcAll;
        if (document.getElementById('chk-gf-modes')) document.getElementById('chk-gf-modes').checked = gfAll;
        if (document.getElementById('chk-jub-modes')) document.getElementById('chk-jub-modes').checked = jubAll;
    }

    // 💡 개별 파트 버튼 (MS본문, RC Live 등) 클릭 시
    function toggleQuizTypeMulti(type) {
        if (activeQuizTypes.includes(type)) {
            activeQuizTypes = activeQuizTypes.filter(t => t !== type);
        } else {
            activeQuizTypes.push(type);
        }
        syncTypeButtons();
    }

    // 💡 4가지 그룹 체크박스 (전체, MS, RC, GF) 클릭 시
    function toggleQuizTypeGroup(group) {
        const ms = ['mystory', 'useful_mystory', 'live_mystory'];
        const rc = ['realconvo', 'useful_realconvo', 'live_realconvo'];
        
        if (group === 'all') {
            const chkAll = document.getElementById('chk-all-modes');
            if (chkAll.checked) {
                activeQuizTypes = ['mystory', 'useful_mystory', 'live_mystory', 'grammar', 'realconvo', 'useful_realconvo', 'live_realconvo', 'jubjub'];
            } else {
                activeQuizTypes = [];
            }
        } else if (group === 'ms') {
            const chkMs = document.getElementById('chk-ms-modes');
            if (chkMs.checked) {
                ms.forEach(t => { if(!activeQuizTypes.includes(t)) activeQuizTypes.push(t); });
            } else {
                activeQuizTypes = activeQuizTypes.filter(t => !ms.includes(t));
            }
        } else if (group === 'rc') {
            const chkRc = document.getElementById('chk-rc-modes');
            if (chkRc.checked) {
                rc.forEach(t => { if(!activeQuizTypes.includes(t)) activeQuizTypes.push(t); });
            } else {
                activeQuizTypes = activeQuizTypes.filter(t => !rc.includes(t));
            }
        } else if (group === 'gf') {
            const chkGf = document.getElementById('chk-gf-modes');
            if (chkGf.checked) {
                if (!activeQuizTypes.includes('grammar')) activeQuizTypes.push('grammar');
            } else {
                activeQuizTypes = activeQuizTypes.filter(t => t !== 'grammar');
            }
        } else if (group === 'jub') {
            const chkJub = document.getElementById('chk-jub-modes');
            if (chkJub.checked) {
                if (!activeQuizTypes.includes('jubjub')) activeQuizTypes.push('jubjub');
            } else {
                activeQuizTypes = activeQuizTypes.filter(t => t !== 'jubjub');
            }
        }
        syncTypeButtons();
    }

    // 💡 개별 챕터(Ch 01 등) 버튼 클릭 시
    function toggleQuizChapter(wk, btnEl) {
        if (activeQuizChapters.includes(wk)) {
            activeQuizChapters = activeQuizChapters.filter(ch => ch !== wk);
            btnEl.classList.remove('active');
        } else {
            activeQuizChapters.push(wk);
            btnEl.classList.add('active');
        }
        
        // 챕터 한 개라도 빠지면 챕터 '전체 선택' 체크박스도 자동 해제
        const totalChapters = Object.keys(studyCatalog);
        const chkAllChapters = document.getElementById('chk-all-chapters');
        if (chkAllChapters) chkAllChapters.checked = (activeQuizChapters.length === totalChapters.length && totalChapters.length > 0);
    }

    // 💡 '전체 선택' 체크박스 클릭 시 (챕터 선택 부분)
    function toggleAllChapters() {
        const totalChapters = Object.keys(studyCatalog);
        const chkAllChapters = document.getElementById('chk-all-chapters');
        
        if (chkAllChapters.checked) {
            activeQuizChapters = [...totalChapters]; 
        } else {
            activeQuizChapters = []; 
        }
        
        document.querySelectorAll('.chapter-chk-btn').forEach(btn => {
            const wk = btn.innerText.replace('Ch ', '');
            if (activeQuizChapters.includes(wk)) btn.classList.add('active');
            else btn.classList.remove('active');
        });
    }

    const PART_LABELS = {
        mystory: 'MS', useful_mystory: 'MS UE', live_mystory: 'MS Live',
        grammar: 'GR', realconvo: 'RC', useful_realconvo: 'RC UE', live_realconvo: 'RC Live'
    };

    function partItems(wk, type) {
        const part = studyCatalog[wk]?.[type];
        return part?.sentences || part?.chat || [];
    }

    function sentenceText(item) {
        return item.chunks?.length ? item.chunks.map(chunk => chunk.text).join(' ') : (item.text || '');
    }

    function escapeCardText(value) {
        return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    }

    function cardKey(card) {
        if (card.type === 'jubjub') {
            return 'jub_' + card.wk + '_' + String(card.idx ?? sentenceText(card.data));
        }
        return card.wk + '_' + sentenceText(card.data);
    }

    function cardEvaluationKey(card) {
        return card.originalEvaluationKey || cardKey(card);
    }

    function makeChapterCards(wk, types = Object.keys(PART_LABELS)) {
        return types.flatMap(type => partItems(wk, type).flatMap((data, idx) =>
            data.type === 'note' || !data.trans || !sentenceText(data) ? [] : [{
                wk, type, idx, data, typeBadge: PART_LABELS[type], audio: studyCatalog[wk][type].audio || ''
            }]));
    }

    function makeJubCards(chapters) {
        return savedJubs.filter(jub => chapters.includes(jub.ch) && jub.kor && jub.eng)
            .map(makeJubCard);
    }

    function makeJubCard(jub) {
        return {
            wk: jub.ch, type: 'jubjub', idx: jub.id, typeBadge: '🧺 CH ' + jub.ch,
            originalEvaluationKey: originalJubEvaluationKey(jub),
            sourceOriginal: jub.originalEng || jub.eng, sourcePart: jub.baseType, jubReviewDay: jub.jubReviewDay,
            audio: jub.audio || '', data: {
                trans: jub.kor, text: jub.eng, ipa: jub.ipa,
                start: jub.start || 0, end: jub.end || 0
            }
        };
    }

    function buildFullQuizPool(chapters, types) {
        const sortedChapters = [...chapters].sort();
        const studyParts = types.filter(type => type !== 'jubjub');
        const candidates = sortedChapters.flatMap(wk => makeChapterCards(wk, studyParts));
        if (types.includes('jubjub')) candidates.push(...makeJubCards(sortedChapters));
        return [...new Map(candidates.map(card => [cardKey(card), card])).values()];
    }

    function startQuizPool(rating, { chapters = activeQuizChapters, types = activeQuizTypes, includeStudied = false } = {}) {
        quizRoundCards = new Set();
        if (!progressReady) { alert('회원 기록을 불러오는 중이에요.'); return; }
        if (chapters.length === 0) { alert("학습할 챕터를 1개 이상 선택해 주세요!"); return; }

        const allCards = buildFullQuizPool(chapters, types);
        const cards = rating ? allCards.filter(card => cardStatus(card) === (rating === 'unrated' ? null : rating)) : allCards;
        if (!cards.length) {
            alert(rating ? '해당 성취도의 카드가 없어요.' : '선택한 챕터/모드에 해당하는 데이터가 없습니다.');
            return;
        }

        const unstudiedCards = rating || includeStudied ? [] : cards.filter(card => !cardStatus(card));
        const useUnstudied = unstudiedCards.length > 0 && unstudiedCards.length < cards.length &&
            confirm(`아직 성취도 체크를 하지 않은(미학습) 카드가 ${unstudiedCards.length}장 있습니다.
미학습 카드만 먼저 집중적으로 학습하시겠습니까?`);
        showQuizCards(useUnstudied ? unstudiedCards : cards);
    }

    function showQuizCards(cards) {
        quizPool = cards;

        recordedAudioUrl = null;
        // 💡 랜덤 모드가 켜져 있다면 첫 문제도 무작위로 뽑고 바구니 새로 채우기!
        if (isRandomQuiz) {
            currentQuizIndex = Math.floor(Math.random() * quizPool.length);
            initQuizRandom();
        } else {
            currentQuizIndex = 0;
        }

        quizSetupArea.style.display = 'none';
        quizPlayArea.style.display = 'block';
        // REC-FIX: 미리 마이크를 열지 않아 iOS 연속 녹음의 입력 스트림 충돌 방지
        renderQuizCard();

        document.getElementById('main-scroll-area').scrollTop = 0;
    }

    // ==========================================
    // ==========================================
    function initQuizRandom() {
    // 1. 전체 카드 번호를 배열로 만듭니다.
    let temp = Array.from({length: quizPool.length}, (_, i) => i);
    // 2. 현재 화면에 띄워둔 카드는 제외합니다.
    temp = temp.filter(i => i !== currentQuizIndex);
    
    // 3. 남은 카드들을 무작위로 마구 섞어줍니다.
    for (let index = temp.length - 1; index > 0; index--) {
        const swap = Math.floor(Math.random() * (index + 1));
        [temp[index], temp[swap]] = [temp[swap], temp[index]];
    }
    
    // 4. [현재 카드, 섞인 카드들...] 순서로 확정된 재생목록을 만듭니다.
    shuffledQuizIndices = [currentQuizIndex, ...temp];
    currentRandomStep = 0; // 시작 위치는 0번
}



    // 💡 랜덤 버튼 토글 함수
    function toggleRandomQuiz() {
        if (dailyReview || activeCapture || !quizPool.length) return;
        stopAll();
        isRandomQuiz = !isRandomQuiz;
        currentQuizIndex = isRandomQuiz ? Math.floor(Math.random() * quizPool.length) : 0;
        if (isRandomQuiz) initQuizRandom();
        renderQuizCard();
        document.getElementById('quiz-random-toggle')?.focus();
    }

function resetQuizSetup() {
    if (savingQuizRound === quizRoundCards) return;
    closeQuizMic();
    if (quizOrigin) {
        const { view, scrollTop, previousMode, restore, trackerOrigin } = quizOrigin;
        if (view === 'search' || view === 'learning-list') {
            restore();
            return;
        }
        if (view === 'study' || view === 'jub') {
            switchMainMode(view);
            if (trackerOrigin) setTrackerStudyOrigin(trackerOrigin);
        } else {
            currentAppMode = previousMode;
            toggleMyPageView();
        }
        document.getElementById('main-scroll-area').scrollTop = scrollTop;
        return;
    }

    quizRoundCards = new Set();
    endAutoQuiz();
    stopAll();
    quizPlayArea.style.display = 'none';
    quizSetupArea.style.display = 'block';
    loadSavedQuizSetup();
}

function updateQuizStatusBadge(badge, status) {
    if (!badge) return;
    const label = status || '미평가';
    badge.textContent = label;
    badge.dataset.status = label;
}

function renderQuizCard() {
    if (quizPool.length === 0) {
        quizCardRenderZone.innerHTML = `<div style="text-align:center; padding: 40px; color:var(--gray-text);">해당 조건의 카드가 없습니다.<br><br>필터를 변경하거나 챕터를 다시 선택해주세요.</div>`;
        return;
    }

    if (currentQuizIndex >= quizPool.length) currentQuizIndex = 0;
    if (currentQuizIndex < 0) currentQuizIndex = quizPool.length - 1;
    
    const qItem = quizPool[currentQuizIndex];
    const item = qItem.data;
    const wk = qItem.wk;
    
    const progressKey = cardKey(qItem);

    // 💡 세팅 화면을 나갔다 와도 기존 녹음 파일이 유지되도록 캐시에서 복구!
    const savedRecording = sessionRecordCache.get(progressKey);
    const savedStatus = cardStatus(qItem);
    const englishFullText = escapeCardText(sentenceText(item));
    const jubReview = dailyReview?.kind === 'jubReview';
    const reviewDone = jubReview || dailyReview?.practiceOnly ? dailyReview.done : dailyReview && missionState.days?.[dailyReview.date]?.review?.done;
    const alreadyReviewed = !!reviewDone?.[progressKey];
    const missionRating = alreadyReviewed
        ? dailyReview?.ratings?.[progressKey] || missionState.days?.[dailyReview.date]?.review?.ratings?.[progressKey]
        : null;
    const activeRating = dailyReview ? missionRating : pendingQuizRatings.get(cardEvaluationKey(qItem))?.status ?? savedStatus;
    const displayedRating = activeRating || savedStatus;
    const currentSpeed = parseFloat(localStorage.getItem('stackup_v2_speed')) || 1.0;
    const getSpeedClass = (s) => currentSpeed === s ? 'active' : '';

    const memo = cardMemos[progressKey] || '';
    const prompt = !dailyReview && quizMemoMode && memo ? memo : item.trans;
    const jubCount = dailyReview ? 0 : jubsForOriginal(wk, qItem.sourceOriginal || sentenceText(item)).length;
    const hasAudio = !!qItem.audio?.trim();
    const closeLabel = quizOrigin?.view === 'learning-list' ? '학습 목록으로 돌아가기'
        : quizOrigin?.view === 'search' ? '검색 결과로 돌아가기'
        : quizOrigin?.view === 'study' ? '학습 화면으로 돌아가기'
        : quizOrigin?.view === 'mypage' ? '마이페이지로 돌아가기' : quizOrigin?.view === 'jub' ? '줍줍으로 돌아가기' : '연습 세팅으로 돌아가기';
    const shownIndex = isRandomQuiz && !dailyReview ? currentRandomStep : currentQuizIndex;
    const playbackButton = `<button class="quiz-bar-action-btn" id="play-record-btn" onclick="playRecording()" ${savedRecording ? '' : 'disabled'}><span id="record-btn-text">🎧 내 발음 듣기</span></button>`;
    const speedControls = `
        <div class="quiz-speed-panel">
            <div class="speed-controls-row">
                <span class="quiz-speed-label">오디오 배속</span>
                <div class="btn-grp">
                    <button class="btn ${getSpeedClass(0.3)}" onclick="setSpeed(0.3, this)">x0.3</button>
                    <button class="btn ${getSpeedClass(0.5)}" onclick="setSpeed(0.5, this)">x0.5</button>
                    <button class="btn ${getSpeedClass(0.7)}" onclick="setSpeed(0.7, this)">x0.7</button>
                    <button class="btn ${getSpeedClass(1.0)}" onclick="setSpeed(1.0, this)">x1.0</button>
                </div>
            </div>
        </div>`;
    const audioControls = `
        <div class="quiz-audio-action-row">
            ${dailyReview && hasAudio ? `<button class="quiz-bar-action-btn native-sound" onclick="playQuizSentence(${item.start || 0}, ${item.end || 0})"><span id="native-btn-text">🔊 원어민 음성 듣기</span></button>` : ''}
            ${!dailyReview ? playbackButton : ''}
            <button class="quiz-bar-action-btn" id="start-record-btn" onclick="startRecording()" style="display: flex;">🎤 녹음 시작</button>
            <button class="quiz-bar-action-btn recording-active" id="stop-record-btn" onclick="stopRecording()" style="display:none;">⏹️ 녹음 중지</button>
            ${dailyReview ? playbackButton : ''}
        </div>`;
    let html = `
        <div class="quiz-container${dailyReview ? ' daily-review' : ' stack-quiz-card'}${isAutoQuizMode ? ' auto-quiz-active' : ''}">
            <div class="quiz-card-meta-row">
                <div class="quiz-card-counter-group">
                    <div class="quiz-type-badge">${qItem.typeBadge} ${wk}</div>
                    <div class="quiz-pagination-counter">${shownIndex + 1} / ${quizPool.length}${dailyReview ? ' · 평가 ' + Object.keys(reviewDone || {}).filter(key => quizPool.some(card => cardKey(card) === key)).length + '장' : ''}</div>
                </div>
                ${dailyReview ? '<button class="quiz-close" type="button" onclick="closeDailyReview()" aria-label="홈으로 돌아가기">×</button>'
                    : `<button class="quiz-close" type="button" onclick="closeQuizCard()" aria-label="${closeLabel}">×</button>`}
            </div>
            ${!dailyReview ? `<div class="quiz-card-meta-row quiz-tools-row">
                <div class="quiz-status-badge" id="quiz-status-badge"></div>
                <div class="quiz-card-tools">
                    <div class="quiz-script-switch${quizMemoMode ? ' memo-mode' : ''}" role="group" aria-label="카드 보기">
                        <span class="quiz-switch-slider" aria-hidden="true"></span>
                        <button id="quiz-mode-script" type="button" aria-pressed="${!quizMemoMode}" onclick="setQuizMemoMode(false)">스크립트</button>
                        <button id="quiz-mode-memo" type="button" aria-pressed="${quizMemoMode}" onclick="setQuizMemoMode(true)">📝 메모</button>
                    </div>
                    <button id="quiz-random-toggle" class="quiz-icon-tool quiz-random-tool" type="button" title="랜덤 셔플" aria-label="랜덤" aria-pressed="${isRandomQuiz}" onclick="toggleRandomQuiz()">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h3c4 0 7 12 11 12h4m-4-4 4 4-4 4M3 18h3c4 0 7-12 11-12h4m-4-4 4 4-4 4"/></svg>
                    </button>
                    <button class="quiz-icon-tool quiz-auto-tool" type="button" title="자동학습 모드" aria-label="${isAutoQuizMode ? '자동 중지' : '자동 모드'}" aria-pressed="${isAutoQuizMode}" onclick="toggleAutoQuizMode()">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M1 11v4m22-4v4m-15-3h.1m7.9 0h.1M9 16h6"/></svg>
                    </button>
                </div>
            </div>` : '<div class="quiz-card-meta-row"><div class="quiz-status-badge" id="quiz-status-badge"></div></div>'}
            <div class="quiz-split-card" id="quiz-card-element" data-step="korean" onclick="toggleQuizCardFields(true)">
                <div class="quiz-card-top-korean-zone">
                    ${!dailyReview ? `<button class="quiz-memo-edit${memo ? ' has-memo' : ''}" id="quiz-memo-edit" type="button" title="${memo ? '메모 수정' : '메모 쓰기'}" aria-label="${memo ? '메모 수정' : '메모 쓰기'}" onclick="event.stopPropagation(); openQuizMemo()">ⓘ</button>` : ''}
                    <div class="trans-text quiz-card-copy">${escapeCardText(prompt)}</div>
                </div>
            <div class="quiz-card-bottom-english-zone">
                <div id="quiz-english-fields-box" style="display: none; width:100%;">
                    ${!dailyReview ? `<div class="quiz-answer-tools">
                        <button type="button" class="quiz-basket${jubCount ? ' active' : ''}" aria-label="줍줍 장바구니" aria-haspopup="dialog" onclick="event.stopPropagation(); openQuizJubEditor(this)">🧺 <span>${jubCount}</span></button>
                    </div>` : ''}
                    <div class="sentence-eng quiz-card-copy">${englishFullText}</div>
                    ${item.ipa ? (hasAudio && !dailyReview
                        ? `<button type="button" class="ipa-text quiz-ipa-play" title="원어민 음성 듣기" onclick="event.stopPropagation(); playQuizSentence(${item.start || 0}, ${item.end || 0})">${escapeCardText(item.ipa)}</button>`
                        : `<div class="ipa-text">${escapeCardText(item.ipa)}</div>`) : ''}
                </div>
                <div id="quiz-tap-guide-lbl">${dailyReview ? '💡 카드를 터치하면 영어 정답과 발음기호가 나옵니다.' : '💡 터치해서 영어 정답 확인'}</div>

                <div class="quiz-in-card-nav">
                    <button class="quiz-nav-arrow" aria-label="이전 카드" ${dailyReview && currentQuizIndex === 0 ? 'disabled' : ''} onclick="event.stopPropagation(); navigateQuiz(-1)">◀</button>
                    <button class="quiz-nav-arrow" aria-label="다음 카드" onclick="event.stopPropagation(); navigateQuiz(1)">▶</button>
                </div>
            </div>
        </div>

        ${dailyReview ? audioControls + speedControls : speedControls + audioControls}
        <div class="quiz-status-panel" style="width:100%; text-align:center;">
            <h4 style="text-align: left; font-size: 14px; color: var(--gray-text); margin: 0 0 12px 0; font-weight: 700;">${alreadyReviewed ? '✓ 오늘 평가 완료' : dailyReview ? '🎯 성취도 현황 선택' : '🎯 성취도 체크'}</h4>
            <div class="status-choice-grp" id="status-choice-grp">
                <button class="status-badge-btn tg${activeRating === '술술' ? '' : ' disabled-gray'}" aria-pressed="${activeRating === '술술'}" ${alreadyReviewed ? 'disabled' : ''} onclick="submitStatusClick('술술', this)">술술</button>
                <button class="status-badge-btn bb${activeRating === '버벅' ? '' : ' disabled-gray'}" aria-pressed="${activeRating === '버벅'}" ${alreadyReviewed ? 'disabled' : ''} onclick="submitStatusClick('버벅', this)">버벅</button>
                <button class="status-badge-btn bg${activeRating === '막힘' ? '' : ' disabled-gray'}" aria-pressed="${activeRating === '막힘'}" ${alreadyReviewed ? 'disabled' : ''} onclick="submitStatusClick('막힘', this)">막힘</button>
            </div>
        </div>
    </div>`;

    quizCardRenderZone.innerHTML = html;

    updateQuizStatusBadge(document.getElementById('quiz-status-badge'), displayedRating);

    setQuizRecordingSource(savedRecording);



    const currentSrc = decodeURI(player.src);
    if (qItem.audio && qItem.audio.trim() !== "") {
        if (!currentSrc.endsWith(qItem.audio)) {
            player.src = qItem.audio;
            player.load();
        }
    } else {
        player.removeAttribute('src');
        player.load();
    }


    player.playbackRate = currentSpeed;

    // 💡 카드가 새로 렌더링될 때 자동 모드면 시퀀스 재시작
    syncMicButtons();
    if (isAutoQuizMode) {
        clearTimeout(autoStepTimer1);
        clearTimeout(autoStepTimer2);
        runAutoQuizSequence();
    }
}




    function toggleQuizCardFields(userOpened = false) {
        const card = document.getElementById('quiz-card-element'); if (!card) return;
        const currentStep = card.getAttribute('data-step');
        const item = quizPool[currentQuizIndex];
        if (userOpened && currentStep === 'korean' && item) noteQuizStudyActivity(item);
        const engFieldsBox = document.getElementById('quiz-english-fields-box'), guideLbl = document.getElementById('quiz-tap-guide-lbl');
        
        if (currentStep === 'korean') { card.setAttribute('data-step', 'english'); engFieldsBox.style.display = 'block'; guideLbl.style.display = 'none'; } 
        else { card.setAttribute('data-step', 'korean'); engFieldsBox.style.display = 'none'; guideLbl.style.display = 'block'; }
    }

function playQuizSentence(s, e) {
        const nativeBtnText = document.getElementById('native-btn-text');
        
        // 💡 현재 재생 중이면서 버튼을 눌러서 끄려는 경우
        if (!player.paused && player.currentTime > 0 && stopTime > 0) {
            stopAll();
            return;
        }

        if (activeCapture) return;
        stopAll(); // 다른 액션 끄기
        if (nativeBtnText) nativeBtnText.innerText = "⏹️ 재생 정지";
        
        const executePlay = () => {
            player.currentTime = Math.max(0, s - 0.15);
            stopTime = e > s ? e : 0;
            player.play().catch(() => {
                if (nativeBtnText) nativeBtnText.textContent = '🔊 원어민 음성 듣기';
                stopTime = 0;
            });
        };

        if (player.readyState >= 1) {
            executePlay();
        } else {
            player.onloadedmetadata = () => {
                executePlay();
                player.onloadedmetadata = null;
            };
        }
    }

    
async function finishQuizRound() {
    const completed = quizRoundCards;
    if (savingQuizRound === completed) return;
    savingQuizRound = completed;
    endAutoQuiz();
    try {
        const results = await Promise.all([...pendingQuizRatings.values()].map(entry => entry.finished));
        if (results.includes(false) || completed !== quizRoundCards) return;
        const recorded = await recordCompletedQuizRounds(quizPool, completed);
        if (quizRoundCards === completed) {
            savingQuizRound = null;
            if (quizOrigin) {
                resetQuizSetup();
            } else {
                switchMainMode('quiz');
                document.getElementById('main-scroll-area').scrollTop = 0;
            }
            showAppNotice(recorded ? ROUND_RECORDED_MESSAGE : '툭탁 연습을 마쳤어요.', { square: recorded });
            setTimeout(offerJubHarvestInvite, 2000);
        }
    } catch (error) {
        if (quizRoundCards === completed) {
            showAppNotice('회독 저장에 실패했어요. 다음 버튼을 눌러 다시 시도해 주세요.');
            renderQuizCard();
        }
    } finally {
        if (savingQuizRound === completed) savingQuizRound = null;
    }
}

function closeQuizCard() {
    if (savingQuizRound === quizRoundCards || document.getElementById('status-choice-grp')?.dataset.saving) return;
    const card = quizPool[currentQuizIndex];
    const isLast = isRandomQuiz && quizPool.length > 1
        ? currentRandomStep === shuffledQuizIndices.length - 1
        : currentQuizIndex === quizPool.length - 1;
    if (card && isLast && !dailyReview && quizPool.every(item =>
        item === card || quizRoundCards.has(partRoundKey(item) + '_' + cardKey(item)))) {
        quizRoundCards.add(partRoundKey(card) + '_' + cardKey(card));
        noteQuizStudyActivity(card);
        stopAll();
        finishQuizRound();
        return;
    }
    resetQuizSetup();
    offerJubHarvestInvite();
}

const quizRatingDialog = document.getElementById('quiz-rating-dialog');

function requestRatingBeforeNext(card) {
    if (quizRatingDialog.open) return;
    const session = dailyReview;
    quizRatingDialog.returnValue = '';
    quizRatingDialog.addEventListener('close', async () => {
        const rating = quizRatingDialog.returnValue;
        if (!Object.hasOwn(RATINGS, rating) || dailyReview !== session || quizPlayArea.style.display !== 'block'
            || quizPool[currentQuizIndex] !== card) return;
        const button = [...document.querySelectorAll('#status-choice-grp button')].find(item => item.textContent === rating);
        if (!button || button.disabled) return;
        const saving = submitStatusClick(rating, button);
        if (!session && pendingQuizRatings.has(cardEvaluationKey(card))) {
            navigateQuiz(1);
            return;
        }
        const saved = await saving;
        if (!saved || dailyReview !== session || quizPlayArea.style.display !== 'block') return;
        if (session?.kind === 'jubReview') {
            await completeJubReview();
        } else if (quizPool[currentQuizIndex] === card) navigateQuiz(1);
    }, { once: true });
    quizRatingDialog.showModal();
}

function navigateQuiz(dir, isAuto = false) {
    const qItem = quizPool[currentQuizIndex];
    if (!qItem || activeCapture || savingQuizRound === quizRoundCards || document.getElementById('status-choice-grp')?.dataset.saving) return;
    if (dailyReview) {
        if (dailyReview.finishing) return;
        const done = dailyReview.done || missionState.days?.[dailyReview.date]?.review?.done;
        if (dir > 0 && !done?.[cardKey(qItem)]) {
            requestRatingBeforeNext(qItem);
            return;
        }
        if (dir > 0) noteQuizStudyActivity(qItem);
        let destination = currentQuizIndex + dir;
        if (destination >= quizPool.length) {
            destination = quizPool.findIndex(card => !done?.[cardKey(card)]);
            if (destination < 0) {
                if (dailyReview.kind === 'jubReview') {
                    void completeJubReview();
                    return;
                }
                showMissionResult(dailyReview.makeup ? '지난 미션의 누적 복습을 완료했어요.'
                    : dailyReview.practiceOnly ? '오늘 누적 복습을 다시 완료했어요.' : '오늘 누적 복습을 완료했어요.');
                return;
            }
        }
        if (destination < 0) return;
        stopAll();
        currentQuizIndex = destination;
        renderQuizCard();
        return;
    }
    const mark = partRoundKey(qItem) + '_' + cardKey(qItem);
    const saving = pendingQuizRatings.get(cardEvaluationKey(qItem));
    if (dir > 0 && !saving && !isAutoQuizMode && !quizRoundCards.has(mark) && !cardStatus(qItem)) {
        requestRatingBeforeNext(qItem);
        return;
    }

    if (dir > 0) {
        quizRoundCards.add(mark);
        noteQuizStudyActivity(qItem);
    }
    stopAll();
    clearTimeout(autoStepTimer1);
    clearTimeout(autoStepTimer2);

    if (isRandomQuiz && quizPool.length > 1) {
        const destination = currentRandomStep + dir;
        if (destination >= shuffledQuizIndices.length) { finishQuizRound(); return; }
        if (destination < 0) { alert("첫 번째 카드입니다."); return; }
        currentRandomStep = destination;
        currentQuizIndex = shuffledQuizIndices[destination];
    } else {
        const destination = currentQuizIndex + dir;
        if (destination >= quizPool.length) { finishQuizRound(); return; }
        currentQuizIndex = destination < 0 ? quizPool.length - 1 : destination;
    }

    renderQuizCard();
}


    function endAutoQuiz() {
        isAutoQuizMode = false;
        clearTimeout(autoStepTimer1);
        clearTimeout(autoStepTimer2);
    }

    function syncMicButtons() {
        syncProgressRecorder();
        const start = document.getElementById('start-record-btn');
        const stop = document.getElementById('stop-record-btn');
        const play = document.getElementById('play-record-btn');
        if (!start || !stop || !play) return;
        const recording = activeCapture?.recorder?.state === 'recording' && activeCapture.started && !activeCapture.stopping;
        start.style.display = recording ? 'none' : 'flex';
        stop.style.display = recording ? 'flex' : 'none';
        start.textContent = activeCapture ? (activeCapture.stopping ? '녹음 저장 중…' : '마이크 준비 중…') : dailyReview ? '🎙️ 녹음 시작' : '🎤 녹음 시작';
        start.disabled = !!activeCapture;
        play.disabled = !!activeCapture || !recordedAudioUrl;
    }

    function startRecording() {
        if (activeCapture) return;
        const card = quizPool[currentQuizIndex];
        if (!card) return;
        const key = cardKey(card);
        const uid = currentUserUid;
        const start = () => {
            if (uid !== currentUserUid || quizPool[currentQuizIndex] !== card || quizPlayArea.style.display !== 'block') return;
            beginCardRecording(key);
        };
        if (sessionRecordCache.has(key)) showAppNotice('재녹음이 완료되면 이전 녹음을 교체해요.');
        start();
    }

    function setQuizRecordingSource(url) {
        recordedAudioUrl = url || null;
        const recording = document.getElementById('record-player');
        if (recording.getAttribute('src') === recordedAudioUrl) return;
        if (recordedAudioUrl) recording.src = recordedAudioUrl;
        else recording.removeAttribute('src');
        recording.load();
    }

    function releaseQuizRecordingSource(url) {
        if (url?.startsWith('blob:')) URL.revokeObjectURL(url);
    }

    function readQuizRecordingDataUrl(recording) {
        return new Promise(resolve => {
            const reader = new FileReader();
            reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : null);
            reader.onerror = reader.onabort = () => resolve(null);
            reader.readAsDataURL(recording);
        }).catch(() => null);
    }

    function beginCardRecording(key) {
        return beginCapture({
            regularQuiz: !dailyReview,
            accept: (blob, dataUrl) => {
                const previous = sessionRecordCache.get(key);
                const next = dataUrl || URL.createObjectURL(blob);
                sessionRecordCache.set(key, next);
                const current = quizPool[currentQuizIndex];
                if (current && cardKey(current) === key && quizPlayArea.style.display === 'block') {
                    setQuizRecordingSource(next);
                }
                releaseQuizRecordingSource(previous);
            }
        });
    }

    function isDesktopRecordingDevice() {
        return window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    }

    function prepareQuizMic(audio = true) {
        if (quizMic || !navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) return;
        const mic = {stream: null, pending: null};
        quizMic = mic;
        mic.pending = navigator.mediaDevices.getUserMedia({audio})
            .then(stream => {
                if (quizMic === mic) {
                    mic.stream = stream;
                    return stream;
                }
                stream.getTracks().forEach(track => track.stop());
                return null;
            })
            .catch(() => null)
            .finally(() => { mic.pending = null; });
    }

    function closeQuizMic() {
        const stream = quizMic?.stream;
        quizMic = null;
        if (!stream) return;
        if (activeCapture?.stream === stream) stopRecording();
        else stream.getTracks().forEach(track => track.stop());
    }

    function releaseCapture(capture) {
        if (capture.context) {
            clearInterval(capture.levelTimer);
            capture.reference?.stop();
            capture.micSource?.disconnect();
            capture.voiceMeter?.disconnect();
            capture.micGain?.disconnect();
            capture.mix?.stream.getTracks().forEach(track => track.stop());
            void capture.context.close().catch(() => {});
            capture.context = null;
        }
        clearTimeout(capture.limitTimer);
        const stream = capture.stream;
        capture.stream = null;
        if (stream) stream.getTracks().forEach(track => track.stop());
    }

    function measureRecordingChannel(samples) {
        let energy = 0;
        for (const sample of samples) energy += sample * sample;
        return {samples, energy};
    }

    function encodeRecordingWav(samples, sampleRate) {
        const bytes = new ArrayBuffer(44 + samples.length * 2);
        const view = new DataView(bytes);
        for (const [offset, text] of [[0, 'RIFF'], [8, 'WAVEfmt '], [36, 'data']]) {
            for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
        }
        view.setUint32(4, bytes.byteLength - 8, true);
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true); // PCM
        view.setUint16(22, 1, true); // Mono
        view.setUint32(24, sampleRate, true);
        view.setUint32(28, sampleRate * 2, true);
        view.setUint16(32, 2, true);
        view.setUint16(34, 16, true);
        view.setUint32(40, samples.length * 2, true);
        for (let i = 0; i < samples.length; i++) {
            const sample = Math.max(-1, Math.min(1, samples[i]));
            view.setInt16(44 + i * 2, Math.round(sample * 32767), true);
        }
        return new Blob([bytes], {type: 'audio/wav'});
    }

    async function centerOneSidedRecording(blob, settings) {
        const Decoder = window.OfflineAudioContext || window.webkitOfflineAudioContext;
        if (!Decoder) return blob;
        let timer;
        try {
            // Offline decoding does not open or change a live Bluetooth/audio output route.
            const inputRate = settings.sampleRate;
            const sampleRate = inputRate >= 8000 && inputRate <= 96000 ? inputRate : 48000;
            const decoder = new Decoder(1, 1, sampleRate);
            const bytes = await blob.arrayBuffer();
            const audio = await Promise.race([
                decoder.decodeAudioData(bytes),
                new Promise(resolve => { timer = setTimeout(() => resolve(null), 4000); })
            ]);
            if (!audio?.length || audio.numberOfChannels < 2) return blob;
            const channels = Array.from({length: audio.numberOfChannels}, (_, index) =>
                measureRecordingChannel(audio.getChannelData(index))).sort((a, b) => b.energy - a.energy);
            const [main, other] = channels;
            // Keep balanced stereo and center a clearly one-sided recording at its original level.
            return main.energy > other.energy * 10
                ? encodeRecordingWav(main.samples, audio.sampleRate) : blob;
        } catch {
            return blob;
        } finally {
            clearTimeout(timer);
        }
    }

    // Mobile mission: gently lift quiet mic input; leave the desktop mixer untouched.
    // Only measured speech changes the gain, and changes are smoothed to avoid pumping.
    function monitorMissionVoice(capture) {
        const meter = capture.context.createAnalyser();
        meter.fftSize = 2048;
        capture.micSource.connect(meter);
        capture.voiceMeter = meter;
        const frame = new Float32Array(meter.fftSize);
        const levels = capture.voiceLevels = [];
        capture.levelTimer = setInterval(() => {
            if (capture.stopping) return;
            if (capture.reference) {
                const levels = capture.voiceLevels;
                if (levels.length && capture.referenceMeter) {
                    capture.referenceMeter.getFloatTimeDomainData(frame);
                    const rms = Math.sqrt(measureRecordingChannel(frame).energy / frame.length);
                    if (rms > .02) {
                        const speech = levels.slice().sort((a,b) => a-b)[Math.floor(levels.length * .75)];
                        const target = Math.min(.16, Math.max(.07, speech * capture.micGain.gain.value * 1.15));
                        capture.referenceGain.gain.setTargetAtTime(Math.max(.4, Math.min(1, target/rms)), capture.context.currentTime, .12);
                    }
                }
                return;
            }
            meter.getFloatTimeDomainData(frame);
            const level = Math.sqrt(measureRecordingChannel(frame).energy / frame.length);
            if (level < 0.01) return; // Ignore silence and low noise.
            levels.push(level);
            if (levels.length > 80) levels.shift();
            if (levels.length < 5 || !capture.micGain) return;
            const ordered = levels.slice().sort((a, b) => a - b);
            const speechLevel = ordered[Math.floor(ordered.length * .75)];
            const gain = Math.max(1, Math.min(1.65, .09 / speechLevel));
            capture.micGain.gain.setTargetAtTime(gain, capture.context.currentTime, .25);
        }, 80);
    }

    function missionReferenceGain(levels, buffer, from, duration) {
        if (!levels) return 1;
        const recent = levels.slice().sort((a, b) => a - b);
        const target = recent[Math.floor(recent.length * .75)] || .06;
        const data = buffer.getChannelData(0);
        const start = Math.floor(from * buffer.sampleRate);
        const end = Math.min(data.length, Math.ceil((from + duration) * buffer.sampleRate));
        let energy = 0, count = 0;
        for (let i = start; i < end; i += 8) {
            if (Math.abs(data[i]) < .005) continue;
            energy += data[i] * data[i];
            count++;
        }
        return count ? Math.min(1, target / Math.sqrt(energy / count)) : 1;
    }

    async function playDesktopMissionReference(capture, start, end, leadIn) {
        const request = ++playbackRequest;
        const context = capture.context;
        try {
            if (context.state !== 'running') await context.resume();
            const buffer = await prepareMissionAudio(player.src, context);
            if (request !== playbackRequest || activeCapture !== capture || capture.stopping || context.state === 'closed') return;
            const source = context.createBufferSource();
            source.buffer = buffer;
            source.playbackRate.value = studyPlaybackSpeed;
            source.connect(context.destination);
            const from = Math.max(0, start - leadIn);
            const duration = Math.max(0, Math.min(end - studyEndTrim(start, end), buffer.duration) - from);
            if (!duration) {
                source.disconnect();
                throw new Error('원어민 음원에 지정된 구간이 없어요.');
            }
            const gain = context.createGain();
            gain.gain.value = missionReferenceGain(capture.voiceLevels, buffer, from, duration);
            source.connect(gain);
            gain.connect(capture.mix);
            capture.reference = source;
            source.onended = () => {
                source.disconnect();
                gain.disconnect();
                if (capture.reference !== source) return;
                capture.reference = null;
                mainStudyContainer.querySelectorAll('.playing, .active-play, .chunk.active')
                    .forEach(el => el.classList.remove('playing', 'active-play', 'active'));
            };
            source.start(0, from, duration);
        } catch (error) {
            if (request !== playbackRequest || activeCapture !== capture || capture.stopping) return;
            console.warn('PC 미션 원어민 음성을 녹음에 연결하지 못했어요:', player.src, error);
            stopAll({keepRecording: true});
            void playStudyMediaSegment(start, end, leadIn, true, () => {
                showAppNotice('원어민 음성은 재생 중이에요. 이번 문장은 녹음 파일에서 빠질 수 있어요.');
            });
        }
    }

    let missionAudio;
    function prepareMissionAudio(url, context) {
        if (!url) return Promise.reject(new Error('원어민 음원 주소가 없어요.'));
        if (missionAudio?.url !== url) {
            const entry = {url};
            missionAudio = entry;
            entry.bytes = fetch(url).then(response => {
                if (!response.ok) throw new Error('원어민 음원 다운로드 실패 (HTTP ' + response.status + ')');
                return response.arrayBuffer();
            });
            entry.bytes.catch(() => {
                if (missionAudio === entry) missionAudio = null;
            });
            const Decoder = window.OfflineAudioContext || window.webkitOfflineAudioContext;
            if (Decoder) {
                entry.decoding = entry.bytes.then(data => new Decoder(1, 1, 44100).decodeAudioData(data.slice(0)))
                    .catch(() => null);
            }
        }
        const entry = missionAudio;
        if (!context) return entry.decoding || entry.bytes.catch(() => null);
        return Promise.resolve(entry.decoding).then(buffer => buffer ||
            entry.bytes.then(bytes => context.decodeAudioData(bytes.slice(0)).catch(error => {
                console.warn('미션 원어민 음원 준비 실패:', error);
                throw new Error('원어민 음원 파일을 읽지 못했어요.');
            })));
    }

    async function playMissionClip(capture, start, end, leadIn) {
        const context = capture.context;
        const request = ++playbackRequest;
        let source, gain, meter;
        const reference = {stop() {
            if (source) {
                source.onended = null;
                if (reference.started) source.stop();
                source.disconnect();
            }
            gain?.disconnect();
            meter?.disconnect();
            capture.referenceMeter = capture.referenceGain = null;
            capture.reference = null;
        }};
        capture.reference = reference;
        const isCurrent = () => request === playbackRequest && capture === activeCapture && capture.reference === reference && !capture.stopping;
        const finish = () => {
            if (isCurrent()) stopAll({keepRecording:true});
        };
        try {
            const ready = context.state === 'running' ? undefined : context.resume().catch(() => {
                throw new Error('브라우저 오디오를 시작하지 못했어요.');
            });
            const [buffer] = await Promise.all([prepareMissionAudio(player.src, context), ready]);
            if (!isCurrent()) return;
            const from = Math.max(0, start - leadIn);
            const until = Math.min(buffer.duration, end - studyEndTrim(start, end));
            if (until <= from) throw new Error('지정한 원어민 음성 구간이 비어 있어요.');

            source = context.createBufferSource();
            source.buffer = buffer;
            source.playbackRate.value = studyPlaybackSpeed;
            source.connect(context.destination);
            if (capture.voiceLevels) {
                gain = context.createGain();
                meter = context.createAnalyser();
                meter.fftSize = 2048;
                source.connect(meter);
                source.connect(gain);
                gain.connect(capture.mix);
                capture.referenceMeter = meter;
                capture.referenceGain = gain;
            } else {
                source.connect(capture.mix);
            }
            reference.speed = source.playbackRate;
            source.onended = finish;
            source.start(0, from, until - from);
            reference.started = true;
        } catch (error) {
            if (!isCurrent()) return;
            console.warn('미션 원어민 구간 재생 실패:', error);
            finish();
            showAppNotice((error.message || '원어민 음성을 재생하지 못했어요.') + ' 내 녹음은 계속됩니다.');
        }
    }

    function createAudioRecorder(stream, preferM4a) {
        if (preferM4a && MediaRecorder.isTypeSupported?.('audio/mp4')) {
            try {
                return new MediaRecorder(stream, {mimeType: 'audio/mp4'});
            } catch (error) {
                if (error.name !== 'NotSupportedError') throw error;
            }
        }
        return new MediaRecorder(stream);
    }

    async function waitForMobileInput(capture, track) {
        const context = capture.context;
        if (context.state !== 'running') await context.resume();
        const start = context.currentTime;
        const deadline = performance.now() + 2500;
        while (activeCapture === capture && performance.now() < deadline) {
            if (track.readyState === 'ended') break;
            if (!track.muted && context.currentTime - start >= .15) return;
            await new Promise(resolve => setTimeout(resolve, 25));
        }
        throw new Error('마이크 입력이 준비되지 않았어요. 녹음을 다시 눌러 주세요.');
    }

    async function beginCapture({ accept, preferM4a = false, regularQuiz = false, includeSpeakerAudio = false }) {
        if (activeCapture) return;
        stopAll();
        const capture = { uid: currentUserUid, recorder: null, stream: null, started: false, stopping: false };
        activeCapture = capture;
        syncMicButtons();
        const chunks = [];
        const failure = message => {
            releaseCapture(capture);
            if (activeCapture !== capture) return;
            activeCapture = null;
            syncMicButtons();
            if (capture.afterStop) capture.afterStop();
            else alert(message);
        };
        try {
            if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
                throw new Error('마이크를 사용할 수 있는 HTTPS 브라우저에서 열어 주세요.');
            }
            const desktop = isDesktopRecordingDevice();
            const Context = window.AudioContext || window.webkitAudioContext;
            // 원어민 음원을 녹음에 합치는 미션에서만 Web Audio 사용.
            // 툭탁/누적 복습은 iOS에서도 마이크를 MediaRecorder에 직접 연결.
            if (includeSpeakerAudio && Context) {
                capture.context = new Context();
                capture.contextReady = capture.context.resume().then(() => true, () => false);
            }
            const mic = desktop && includeSpeakerAudio ? quizMic : null;
            const readyStream = mic?.pending ? await mic.pending : mic?.stream;
            if (activeCapture !== capture) return;
            capture.stream = readyStream?.getAudioTracks().some(track => track.readyState === 'live' && track.enabled && !track.muted)
                ? readyStream : await navigator.mediaDevices.getUserMedia({audio:true});
            if (activeCapture !== capture) { releaseCapture(capture); return; }
            if (mic && quizMic === mic) {
                if (readyStream && readyStream !== capture.stream) readyStream.getTracks().forEach(track => track.stop());
                quizMic = null;
            }
            const track = capture.stream.getAudioTracks()[0];
            const settings = track?.getSettings?.() || {};
            console.info('Stack Up 녹음 설정', {
                inputDevice: track?.label || '브라우저 미보고',
                inputChannels: settings.channelCount ?? '브라우저 미보고',
                autoGainControl: settings.autoGainControl ?? '브라우저 미보고',
                noiseSuppression: settings.noiseSuppression ?? '브라우저 미보고',
                echoCancellation: settings.echoCancellation ?? '브라우저 미보고'
            });
            let inputStream = capture.stream;
            if (includeSpeakerAudio || capture.context) {
                if (!capture.context || !await capture.contextReady) throw new Error('녹음용 오디오를 열지 못했어요. 다시 시도해 주세요.');
                if (activeCapture !== capture) { releaseCapture(capture); return; }
                capture.mix = capture.context.createMediaStreamDestination();
                capture.micSource = capture.context.createMediaStreamSource(capture.stream);
                if (!desktop && includeSpeakerAudio) {
                    capture.micGain = capture.context.createGain();
                    capture.micSource.connect(capture.micGain);
                    capture.micGain.connect(capture.mix);
                    monitorMissionVoice(capture);
                } else {
                    capture.micSource.connect(capture.mix);
                }
                inputStream = capture.mix.stream;
                if (!desktop) await waitForMobileInput(capture, track);
                if (activeCapture !== capture) { releaseCapture(capture); return; }
            }
            const recorder = createAudioRecorder(inputStream, preferM4a);
            capture.recorder = recorder;
            recorder.onstart = () => {
                if (activeCapture !== capture || capture.stopping) return;
                capture.started = true;
                capture.limitTimer = setTimeout(() => {
                    if (activeCapture === capture && !capture.stopping) stopRecording();
                }, MAX_RECORDING_MS);
                syncMicButtons();
            };
            recorder.ondataavailable = event => { if (event.data?.size) chunks.push(event.data); };
            recorder.onerror = () => failure('녹음 장치에서 오류가 발생했어요.');
            recorder.onstop = async () => {
                releaseCapture(capture);
                if (activeCapture !== capture) return;
                capture.stopping = true;
                syncMicButtons();
                const raw = new Blob(chunks, { type: recorder.mimeType || chunks[0]?.type || '' });
                const recording = raw.size && desktop && !includeSpeakerAudio ? await centerOneSidedRecording(raw, settings) : raw;
                // 직접 녹음한 카드 음성은 모바일 PWA에서도 안정적인 Data URL 우선.
                // 용량이 큰 파일은 메모리 사용을 제한하기 위해 기존 blob URL 유지.
                const dataUrl = recording.size && !includeSpeakerAudio && recording.size <= 8 * 1024 * 1024
                    ? await readQuizRecordingDataUrl(recording) : null;
                if (activeCapture !== capture) return;
                activeCapture = null;
                if (capture.uid !== currentUserUid) return;
                if (recording.size) {
                    accept(recording, dataUrl);
                } else {
                    alert('녹음 데이터가 비어 있어요. 마이크 입력을 확인한 뒤 다시 녹음해 주세요.');
                }
                syncMicButtons();
                capture.afterStop?.();
            };
            recorder.start();
        } catch (error) {
            failure(error.name === 'NotAllowedError' ? '브라우저에서 마이크 사용을 허용해 주세요.' :
                '녹음을 시작하지 못했어요. ' + error.message);
        }
    }

    function stopRecording(afterStop) {
        const capture = activeCapture;
        if (!capture) { afterStop?.(); return; }
        if (afterStop) capture.afterStop = afterStop;
        if (!capture.recorder) {
            activeCapture = null;
            releaseCapture(capture);
            syncMicButtons();
            afterStop?.();
            return;
        }
        if (capture.stopping || capture.recorder.state === 'inactive') return;
        capture.stopping = true;
        clearTimeout(capture.limitTimer);
        syncMicButtons();
        try {
            capture.recorder.stop();
        } catch (error) {
            releaseCapture(capture);
            activeCapture = null;
            syncMicButtons();
            capture.afterStop?.();
        }
    }

    async function playRecording() {
        const recording = document.getElementById('record-player');
        if (!recordedAudioUrl || activeCapture) return;
        if (!recording.paused) { stopAll(); return; }
        stopAll();
        const request = playbackRequest;
        const button = document.getElementById('play-record-btn');
        const label = document.getElementById('record-btn-text');
        try {
            recording.playbackRate = player.playbackRate;
            await recording.play();
            if (request !== playbackRequest || recording.paused || !button.isConnected) return;
            label.textContent = '⏹️ 재생 정지';
            button.style.background = '#a8e6cf';
            recording.onended = () => {
                button.style.background = '';
                label.textContent = '🎧 내 발음 듣기';
            };
        } catch (error) {
            if (request === playbackRequest) alert('녹음을 재생하지 못했어요. 이어폰 연결을 확인하거나 다시 녹음해 주세요.');
        }
    }

    function syncQuizRatingSelection(key, status) {
        const current = quizPool[currentQuizIndex];
        if (dailyReview || quizPlayArea.style.display !== 'block' || !current || cardEvaluationKey(current) !== key) return;
        updateQuizStatusBadge(document.getElementById('quiz-status-badge'), status);
        document.getElementById('status-choice-grp')?.querySelectorAll('.status-badge-btn').forEach(candidate => {
            const selected = candidate.textContent.trim() === status;
            candidate.classList.toggle('disabled-gray', !selected);
            candidate.setAttribute('aria-pressed', String(selected));
        });
    }

    async function submitStatusClick(status, button) {
        const card = quizPool[currentQuizIndex];
        if (!card || dailyReview?.finishing || button.parentElement.dataset.saving) return;
        const group = button.parentElement;
        const key = cardEvaluationKey(card);
        const review = dailyReview;
        if (!review && pendingQuizRatings.has(key)) return;

        const round = quizRoundCards;
        const pending = {status};
        if (review) group.dataset.saving = 'true';
        else {
            pending.finished = new Promise(resolve => { pending.resolve = resolve; });
            pendingQuizRatings.set(key, pending);
            syncQuizRatingSelection(key, status);
        }

        try {
            if (review?.kind === 'jubReview') await scoreJubDailyReview(review, card, status);
            else if (review) await scoreDailyReview(review, card, status);
            else {
                await saveSentenceStatusToCloud(card, status);
                pending.resolve(true);
            }
            return true;
        } catch (error) {
            pending.resolve?.(false);
            if (!review) round.delete(partRoundKey(card) + '_' + cardKey(card));
            if (pendingQuizRatings.get(key) === pending) syncQuizRatingSelection(key, cardStatus(card));
            alert('성취도를 저장하지 못했어요. ' + error.message);
        } finally {
            if (pendingQuizRatings.get(key) === pending) pendingQuizRatings.delete(key);
            if (review) delete group.dataset.saving;
        }
    }

    function scrollToActive(el, topOffset = 0.25) {
        if (!el) return;
        const container = document.getElementById('main-scroll-area');
        const top = el.getBoundingClientRect().top - container.getBoundingClientRect().top +
            container.scrollTop - container.clientHeight * topOffset;
        container.scrollTo({ top, behavior: 'smooth' });
    }

    mainStudyContainer.addEventListener('click', event => {
        const recordingMission = document.body.classList.contains('mission-study');
        if (isQuizMode || (activeCapture && !recordingMission)) return;
        const contextButton = event.target.closest('[data-study-memo-index]');
        if (contextButton) {
            if (activeCapture) return;
            const wk = lastStudyChapter;
            const type = lastStudyType;
            const data = partItems(wk, type)[Number(contextButton.dataset.studyMemoIndex)];
            if (data) openCardMemo({ wk, type, data }, contextButton);
            return;
        }
        if (event.target.closest('button, a, input, textarea, select, label')) return;

        const row = event.target.closest('.card[data-start], .chat-row[data-start]');
        const chunk = event.target.closest('.chunk');
        const chunkStart = Number(chunk?.dataset.s);
        const chunkEnd = Number(chunk?.dataset.e);

        const playbackOptions = {keepRecording: recordingMission};
        if (row && chunkEnd > chunkStart) {
            if (isAutoPlaying) showAppNotice('듣기모드 OFF', { square: true });
            stopAll(playbackOptions);
            chunk.classList.add('active');
            playPart(chunkStart, chunkEnd, undefined, playbackOptions);
            return;
        }

        const start = Number(row?.dataset.start);
        const end = Number(row?.dataset.end);
        if (event.target.closest('.play-btn, .badge') && end > start) {
            const shouldStop = !isAutoPlaying && row.classList.contains('playing');
            if (isAutoPlaying) showAppNotice('듣기모드 OFF', { square: true });
            stopAll(playbackOptions);
            if (!shouldStop) {
                row.classList.add('playing', 'active-play');
                scrollToActive(row);
                playPart(start, end, undefined, playbackOptions);
            }
            return;
        }

        const card = event.target.closest('.card');
        if (!card) return;
        const hidden = document.body.classList.contains('hide-details');
        card.classList.toggle(hidden ? 'details-on' : 'details-off');
        card.classList.remove(hidden ? 'details-off' : 'details-on');
    });

    function studyAudioRows() {
        return [...mainStudyContainer.querySelectorAll('.card[data-start], .chat-row[data-start]')]
            .filter(row => Number(row.dataset.end) > Number(row.dataset.start));
    }

    function updateStudyToolbar(chapter, part, hasAudio) {
        const tuktak = document.getElementById('study-tuktak-button');
        const recordingMission = document.body.classList.contains('mission-study');
        tuktak.disabled = recordingMission || !chapter || !part || !makeChapterCards(chapter, [part]).length;
        statusIcon.disabled = recordingMission || !hasAudio || !studyAudioRows().length;
    }

    function openStudyPartQuiz() {
        if (activeCapture || isQuizMode || document.body.classList.contains('mission-study') ||
            !lastStudyChapter || !lastStudyType || document.getElementById('study-tuktak-button').disabled) return;

        const scrollTop = document.getElementById('main-scroll-area').scrollTop;
        const trackerOrigin = trackerStudyOrigin;
        switchMainMode('quiz');
        quizOrigin = { view: 'study', scrollTop, trackerOrigin };
        startQuizPool(null, { chapters: [lastStudyChapter], types: [lastStudyType], includeStudied: true });
    }

    function syncStudySpeedButtons() {
        document.querySelectorAll('[data-study-speed]').forEach(button => {
            const selected = Number(button.dataset.studySpeed) === studyPlaybackSpeed;
            button.classList.toggle('active', selected);
            button.setAttribute('aria-pressed', selected);
        });
    }

    function setStudySpeed(speed) {
        studyPlaybackSpeed = speed;
        player.playbackRate = speed;
        localStorage.setItem('stackup_v2_study_speed', speed);
        const referenceSpeed = activeCapture?.reference?.speed;
        if (referenceSpeed) referenceSpeed.value = speed;
        if (studySegment && stopTime && !studyListeningRange) {
            stopTime = studySegment.end - studyEndTrim(studySegment.start, studySegment.end);
        }
        syncStudySpeedButtons();
    }

    function toggleAutoPlayAll() {
        if (isAutoPlaying) { stopAll(); return; }
        if (statusIcon.disabled || activeCapture || isQuizMode || document.body.classList.contains('mission-study')) return;

        const dialog = document.getElementById('study-listen-dialog');
        const settings = dialog.querySelector('form').elements;
        settings.mode.value = isShadowing ? 'shadow' : 'listen';
        settings.repeat.value = String(studyRepeatLimit);
        settings.speed.value = studyPlaybackSpeed.toFixed(1);
        dialog.showModal();
    }

    function startConfiguredStudyPlayback(event) {
        event.preventDefault();
        if (activeCapture || isQuizMode || statusIcon.disabled || document.body.classList.contains('mission-study')) return;
        const rows = studyAudioRows();
        if (!rows.length) return;
        const settings = new FormData(event.currentTarget);
        isShadowing = settings.get('mode') === 'shadow';
        studyRepeatLimit = Number(settings.get('repeat'));
        setStudySpeed(Number(settings.get('speed')));
        localStorage.setItem('stackup_v2_shadowing', isShadowing);
        localStorage.setItem('stackup_v2_repeat', studyRepeatLimit);
        event.currentTarget.closest('dialog').close();

        stopAll();
        isAutoPlaying = true;
        statusIcon.textContent = '⏹️';
        statusIcon.setAttribute('aria-label', '전체듣기 중지');
        statusIcon.title = '전체듣기 중지';
        studyPlaybackRows = rows;
        if (!isShadowing) {
            studyPlaybackRows.sort((a, b) => Number(a.dataset.start) - Number(b.dataset.start));
            studyListeningRange = {
                end: Math.max(...studyPlaybackRows.map(row => Number(row.dataset.end))),
                bySentence: lastStudyType === 'useful_mystory' || lastStudyType === 'useful_realconvo'
            };
        }
        playStudySentence(0);
    }

    function syncStudySentenceNav() {
        studySentenceNav.hidden = !isAutoPlaying || studyPlaybackRows.length < 2;
        previousStudySentence.setAttribute('aria-disabled', String(studyPlaybackIndex <= 0));
        nextStudySentence.setAttribute('aria-disabled', String(studyPlaybackIndex >= studyPlaybackRows.length - 1));
    }

    function highlightStudySentence(index) {
        if (index === studyPlaybackIndex) return;
        studyPlaybackRows[studyPlaybackIndex]?.classList.remove('active-play', 'playing');
        studyPlaybackIndex = index;
        const row = studyPlaybackRows[index];
        row.classList.add('active-play', 'playing');
        syncStudySentenceNav();
        scrollToActive(row, 0.08);
    }

    function playStudySentence(index, leadIn) {
        const row = studyPlaybackRows[index];
        const start = Number(row.dataset.start);
        highlightStudySentence(index);
        if (studyListeningRange?.bySentence) {
            const end = Number(row.dataset.end);
            const trim = Math.min(0.5, (end - start) / 4);
            playPart(start, end - trim, 1);
            return;
        }
        if (studyListeningRange) studyListeningRange.holdHighlightUntil = leadIn > 0 ? start : 0;
        playPart(start, studyListeningRange?.end ?? Number(row.dataset.end), leadIn);
    }

    function moveStudySentence(offset) {
        const index = studyPlaybackIndex + offset;
        if (!isAutoPlaying || studyPlaybackIndex < 0 || index < 0 || index >= studyPlaybackRows.length) return;
        if (studyListeningRange) {
            playStudySentence(index, 0.5);
            return;
        }
        currentRepeat = 0;
        playStudySentence(index);
    }

    function finishListeningPassIfNeeded() {
        if (player.seeking || (player.currentTime < studyListeningRange.end && !player.ended)) return false;

        currentRepeat++;
        if (currentRepeat < studyRepeatLimit) playStudySentence(0);
        else stopAll();
        return true;
    }

    function finishUsefulListeningSentence() {
        if (stopTime <= 0 || (player.currentTime < stopTime && !player.ended)) return;
        player.pause();
        stopTime = 0;
        const next = studyPlaybackIndex + 1;
        if (next === studyPlaybackRows.length && ++currentRepeat >= studyRepeatLimit) {
            stopAll();
            return;
        }
        window.shadowTimer = setTimeout(() => playStudySentence(next % studyPlaybackRows.length), 1000);
    }

    function checkStudyAudioEnd() {
        studyAudioFrame = 0;
        if (stopTime > 0 && (player.currentTime >= stopTime || player.ended)) finishAudioSegment();
        if (!studyAudioFrame && stopTime > 0) studyAudioFrame = requestAnimationFrame(checkStudyAudioEnd);
    }

    function studyEndTrim(start, end) {
        return Math.min(0.32 * studyPlaybackSpeed, (end - start) / 4);
    }

    function playPart(start, end, leadIn = 0.17 * studyPlaybackSpeed, {keepRecording = false} = {}) {
        if (activeCapture && studySession?.mission && !keepRecording) return;
        clearTimeout(window.shadowTimer);
        if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) { stopAll({keepRecording}); return; }

        if (keepRecording && activeCapture) {
            if (activeCapture.mix && activeCapture.started && !activeCapture.stopping) {
                if (isDesktopRecordingDevice()) void playDesktopMissionReference(activeCapture, start, end, leadIn);
                else void playMissionClip(activeCapture, start, end, leadIn);
                return;
            }
            if (!activeCapture.started || !isDesktopRecordingDevice()) return;
        }
        void playStudyMediaSegment(start, end, leadIn, keepRecording);
    }

    function playStudyMediaSegment(start, end, leadIn, keepRecording, onPlaying) {
        player.playbackRate = studyPlaybackSpeed;
        // Keep most of short chunks even when the speed-based trim exceeds their length.
        studySegment = { start, end };
        const endTrim = studyListeningRange ? 0 : studyEndTrim(start, end);
        stopTime = end - endTrim;
        player.currentTime = Math.max(0, start - leadIn);
        cancelAnimationFrame(studyAudioFrame);
        studyAudioFrame = requestAnimationFrame(checkStudyAudioEnd);
        const request = ++playbackRequest;
        // 실제 플레이 버튼 이벤트 안에서 play()를 먼저 호출해 iOS 사용자 제스처를 유지한다.
        // 첫 버퍼 해독이 느려도 원어민 음성은 바로 들리도록 한다.
        return player.play().then(() => {
            if (request === playbackRequest) onPlaying?.();
        }).catch(error => {
            if (request !== playbackRequest || error.name === 'AbortError') return;
            console.warn('Stack Up 원어민 플레이어 재생 실패:', error);
            stopAll({keepRecording});
            showAppNotice(player.error?.code === 4 ? '원어민 음원 파일을 찾지 못했거나 이 형식을 재생할 수 없어요.' : '원어민 음성을 재생하지 못했어요. 다시 눌러 주세요.');
        });
    }

    function stopAll({keepRecording = false} = {}) {
        if (activeCapture?.reference) {
            activeCapture.reference.stop();
            activeCapture.reference = null;
        }
        player.onloadedmetadata = null;
        player.pause(); isAutoPlaying = false; stopTime = 0; clearTimeout(window.shadowTimer);
        currentRepeat = 0;
        studyListeningRange = null;
        studyPlaybackRows = [];
        studyPlaybackIndex = -1;
        syncStudySentenceNav();
        studySegment = null;
        cancelAnimationFrame(studyAudioFrame);
        studyAudioFrame = 0;
        statusIcon.textContent = '🎧';
        statusIcon.setAttribute('aria-label', '전체듣기 모드 설정');
        statusIcon.title = '전체듣기 모드 설정';
        
        // 💡 1. 내 녹음 플레이어 완벽 정지 및 초기화
        const recordPlayer = document.getElementById('record-player');
        if (recordPlayer) {
            recordPlayer.pause();
            recordPlayer.currentTime = 0;
        }


        playbackRequest++;
        if (activeCapture && !keepRecording) stopRecording();

        // 💡 3. 토글되었던 버튼 텍스트와 색상 원래대로 복구
        const nativeBtnText = document.getElementById('native-btn-text');
        if (nativeBtnText) nativeBtnText.innerText = "🔊 원어민 음성 듣기";
        
        const playBtnText = document.getElementById('record-btn-text');
        const playBtn = document.getElementById('play-record-btn');
        if (playBtnText) playBtnText.innerText = "🎧 내 발음 듣기";
        if (playBtn) playBtn.style.background = '';
        
        document.querySelectorAll('.playing, .active-play, .chunk.active').forEach(el => el.classList.remove('playing', 'active-play', 'active'));
    }



    function finishAudioSegment() {
        if (player.seeking) return;
        if (studyListeningRange?.bySentence) {
            finishUsefulListeningSentence();
            return;
        }
        if (studyListeningRange) {
            if (!finishListeningPassIfNeeded() && player.currentTime >= studyListeningRange.holdHighlightUntil) {
                const index = studyPlaybackRows.findLastIndex(row => Number(row.dataset.start) <= player.currentTime);
                if (index >= 0) highlightStudySentence(index);
            }
            return;
        }

        if (stopTime > 0 && (player.currentTime >= stopTime || player.ended)) {
            player.pause(); stopTime = 0;
            
            // 💡 오디오가 끝나면 버튼 글씨 복구
            const nativeBtnText = document.getElementById('native-btn-text');
            if (nativeBtnText) nativeBtnText.innerText = "🔊 원어민 음성 듣기";

            if (isQuizMode) return;
            const active = studyPlaybackRows[studyPlaybackIndex];
            if (isAutoPlaying && active) handleRepeatProcess(active);
            else mainStudyContainer.querySelectorAll('.playing, .chunk.active').forEach(el => el.classList.remove('playing', 'active'));
        }
    }
    let trackedStudySegment;
    let trackedStudyRows;
    function trackStudyPlayback() {
        if (player.seeking || !studySegment || isQuizMode || studySession?.mission) return;
        if (trackedStudySegment !== studySegment) {
            trackedStudySegment = studySegment;
            const continuous = studyListeningRange && !studyListeningRange.bySentence;
            trackedStudyRows = (continuous ? studyPlaybackRows : studyAudioRows()).filter(row => {
                const start = Number(row.dataset.start), end = Number(row.dataset.end);
                return continuous ? start >= studySegment.start : start <= studySegment.start && end > studySegment.start;
            }).map(row => ({row, end:continuous ? Number(row.dataset.end) : stopTime}));
        }
        const at = player.currentTime;
        while (trackedStudyRows.length && (at >= trackedStudyRows[0].end || player.ended)) {
            const {row} = trackedStudyRows.shift();
            const index = Number(row.querySelector('[data-study-memo-index]')?.dataset.studyMemoIndex);
            const item = partItems(lastStudyChapter, lastStudyType)[index];
            if (item) noteStudyActivity(cardKey({wk:lastStudyChapter, type:lastStudyType, idx:index, data:item}));
        }
    }
    player.addEventListener('playing', () => {
        if (isQuizMode && quizPlayArea.style.display === 'block') noteQuizStudyActivity(quizPool[currentQuizIndex]);
    });
    document.getElementById('record-player').addEventListener('playing', () => {
        if (quizPlayArea.style.display === 'block') noteQuizStudyActivity(quizPool[currentQuizIndex]);
    });
    player.addEventListener('timeupdate', trackStudyPlayback);
    player.addEventListener('ended', trackStudyPlayback);
    player.addEventListener('timeupdate', finishAudioSegment);
    player.addEventListener('ended', finishAudioSegment);

    function handleRepeatProcess(el) {
        const start = Number(el.dataset.start);
        const end = Number(el.dataset.end);
        const duration = (end - start) / studyPlaybackSpeed;
        const pauseTime = isShadowing ? (duration + 1.5) * 1000 : 800;
        currentRepeat++;
        if (currentRepeat < studyRepeatLimit) {
            window.shadowTimer = setTimeout(() => playPart(start, end), pauseTime);
        } else {
            currentRepeat = 0;
            window.shadowTimer = setTimeout(() => {
                const index = studyPlaybackIndex + 1;
                if (studyPlaybackRows[index]) playStudySentence(index);
                else stopAll();
            }, pauseTime);
        }
    }

    function setSpeed(s, btn) {
        player.playbackRate = s;
        document.getElementById('record-player').playbackRate = s;
        document.querySelectorAll('#quiz-play-area .btn-grp .btn').forEach(b => { if(b.innerText.includes('x')) b.classList.remove('active'); });
        if(btn) {
            btn.classList.add('active');
        } else {
            // 버튼 없이 함수만 실행됐을 때 해당 배속 버튼에 불 켜주기
            document.querySelectorAll('#quiz-play-area .btn-grp .btn').forEach(b => {
                const label = 'x' + (Number.isInteger(s) ? s + '.0' : s);
                if (b.innerText === label) b.classList.add('active');
            });
        }
        // 💡 배속 설정 폰에 저장!
        localStorage.setItem('stackup_v2_speed', s);
    }


    window.onload = () => {
        const savedId = localStorage.getItem('stackup_v2_saved_id');
        if (savedId) {
            document.getElementById('user-id').value = savedId;
            document.getElementById('remember-id').checked = true;
        }

        const menuItems = [
            "01 Work", "02 Introducing", "03 Personality", "04 How was your day", 
            "05 Catching up", "06 Directions", "07 Dating", "08 Health", 
            "09 Favorite Food", "10 Travel", "11 Boot camp", "12 Beautiful Memories"
        ];
        
        const navList = document.getElementById('nav-list');
        const quizGrid = document.getElementById('quiz-chapter-grid');

        if (navList && quizGrid) {
            if (!Object.keys(studyCatalog).length) {
                mainStudyContainer.textContent = '학습 데이터를 불러오지 못했어요. data.js를 확인해 주세요.';
            }
            Object.keys(studyCatalog).sort().filter(wk => /^\d{2}$/.test(wk)).forEach(wk => {
                const name = menuItems[Number(wk) - 1] || 'Chapter ' + wk;
                
                const subMenuHtml = `
                    <div class="sub-item" data-part="mystory" onclick="loadContent('${wk}', 'mystory', this)">1. My Story</div>
                    <div class="sub-item" data-part="useful_mystory" onclick="loadContent('${wk}', 'useful_mystory', this)">1-1. Useful (MS)</div>
                    <div class="sub-item" data-part="live_mystory" onclick="loadContent('${wk}', 'live_mystory', this)">1-2. Live (MS)</div>
                    <div class="sub-item" data-part="grammar" onclick="loadContent('${wk}', 'grammar', this)">2. Grammar Focus</div>
                    <div class="sub-item" data-part="realconvo" onclick="loadContent('${wk}', 'realconvo', this)">3. Real Conversations</div>
                    <div class="sub-item" data-part="useful_realconvo" onclick="loadContent('${wk}', 'useful_realconvo', this)">3-1. Useful (RC)</div>
                    <div class="sub-item" data-part="live_realconvo" onclick="loadContent('${wk}', 'live_realconvo', this)">3-2. Live (RC)</div>
                `;

                navList.insertAdjacentHTML('beforeend', `
                    <div class="menu-group" id="group-${wk}">
                        <div class="menu-item" onclick="toggleAccordion('${wk}')">
                            <span class="arrow">▶</span> ${name}
                        </div>
                        <div class="sub-menu">
                            ${subMenuHtml}
                        </div>
                    </div>
                `);
                
                quizGrid.insertAdjacentHTML('beforeend', `<button class="chapter-chk-btn" onclick="toggleQuizChapter('${wk}', this)">Ch ${wk}</button>`);
            });
        }
loadSavedQuizSetup();
    };


    // 💡 화면 빈 공간 클릭 시 왼쪽 네비게이션 닫기 기능 (모바일/좁은 화면 전용)
    document.addEventListener('click', function(event) {
        const sidebarEl = document.getElementById('sidebar');
        
        const isMenuBtn = event.target.closest('.mobile-menu-btn') || 
                          (event.target.closest('.btn') && event.target.closest('.btn').getAttribute('onclick') === 'toggleSidebar()');
        
        if (window.innerWidth <= 1024 && sidebarEl.classList.contains('open')) {
            // 💡 사이드바 영역 '바깥쪽(!contains)'을 클릭했을 때만 닫히도록 수정!
            if (!sidebarEl.contains(event.target) && !isMenuBtn) {
                closeStudySidebar();
            }
        }
    });


// 💡 퀴즈 세팅(파트 및 챕터) 마지막 저장값 불러오기 엔진
    function loadSavedQuizSetup() {
        // --- 1. 회색 컨트롤 바 5종 토글 마지막 세팅 불러오기 ---
        const savedLang = localStorage.getItem('stackup_v2_lang_ko');
        if (savedLang !== null) {
            if (savedLang === 'true') {
                document.body.classList.add('lang-ko');
                document.getElementById('btn-lang-toggle').classList.add('active');
            } else {
                document.body.classList.remove('lang-ko');
                document.getElementById('btn-lang-toggle').classList.remove('active');
            }
        }

        const savedDetail = localStorage.getItem('stackup_v2_hide_details');
        if (savedDetail !== null) {
            if (savedDetail === 'true') {
                document.body.classList.add('hide-details');
                document.getElementById('btn-detail-toggle').classList.remove('active');
            } else {
                document.body.classList.remove('hide-details');
                document.getElementById('btn-detail-toggle').classList.add('active');
            }
        }

        const savedSpeed = localStorage.getItem('stackup_v2_speed');
        if (savedSpeed !== null) {
            setSpeed(parseFloat(savedSpeed));
        }

        // --- 2. 챕터 및 파트 세팅 불러오기 ---
        const savedTypes = localStorage.getItem('stackup_v2_saved_types');
        const savedChapters = localStorage.getItem('stackup_v2_saved_chapters');
        
        if (savedTypes) activeQuizTypes = JSON.parse(savedTypes);
        if (savedChapters) activeQuizChapters = JSON.parse(savedChapters);
        
        syncTypeButtons(); // 파트 버튼 UI 동기화
        
        // 챕터 버튼 UI 동기화
        document.querySelectorAll('.chapter-chk-btn').forEach(btn => {
            const wk = btn.innerText.replace('Ch ', '');
            if (activeQuizChapters.includes(wk)) btn.classList.add('active');
            else btn.classList.remove('active');
        });
        
        // '전체' 체크박스 상태 동기화
        const totalChapters = Object.keys(typeof studyCatalog !== 'undefined' ? studyCatalog : {});
        const chkAllChapters = document.getElementById('chk-all-chapters');
        if (chkAllChapters && totalChapters.length > 0) {
            chkAllChapters.checked = (activeQuizChapters.length === totalChapters.length);
        }
    }




// ==========================================
// 🔝 탑 버튼 전용 스크롤 감지 로직 (하단 노출 제어)
// ==========================================
window.addEventListener('DOMContentLoaded', function() {
    const mainScrollArea = document.getElementById('main-scroll-area');
    const topBtn = document.getElementById('scrollTopBtn');
    const entryScreen = document.getElementById('entry-screen');
    const mypageArea = document.getElementById('mypage-area');

    if (mainScrollArea && topBtn) {
        mainScrollArea.addEventListener('scroll', function() {
            // 엔트리 화면이나 마이페이지 화면일 때는 탑 버튼 작동 금지!
            if ((entryScreen && entryScreen.style.display !== 'none') || 
                (mypageArea && mypageArea.style.display !== 'none')) {
                topBtn.style.display = 'none';
                return;
            }
            
            // 실제 학습 화면에서 200px 이상 내려갔을 때만 우측 하단에 노출
            if (mainScrollArea.scrollTop > 200) {
                topBtn.style.display = 'flex';
            } else {
                topBtn.style.display = 'none';
            }
        });

        topBtn.addEventListener('click', function() {
            mainScrollArea.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
