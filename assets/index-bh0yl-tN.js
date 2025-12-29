(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const c of o)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function n(o){const c={};return o.integrity&&(c.integrity=o.integrity),o.referrerPolicy&&(c.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?c.credentials="include":o.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(o){if(o.ep)return;o.ep=!0;const c=n(o);fetch(o.href,c)}})();var Yh={exports:{}},Ko={};var Nv;function tM(){if(Nv)return Ko;Nv=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(a,o,c){var u=null;if(c!==void 0&&(u=""+c),o.key!==void 0&&(u=""+o.key),"key"in o){c={};for(var h in o)h!=="key"&&(c[h]=o[h])}else c=o;return o=c.ref,{$$typeof:r,type:a,key:u,ref:o!==void 0?o:null,props:c}}return Ko.Fragment=t,Ko.jsx=n,Ko.jsxs=n,Ko}var Ov;function eM(){return Ov||(Ov=1,Yh.exports=tM()),Yh.exports}var K=eM(),qh={exports:{}},oe={};var Pv;function nM(){if(Pv)return oe;Pv=1;var r=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),_=Symbol.iterator;function S(z){return z===null||typeof z!="object"?null:(z=_&&z[_]||z["@@iterator"],typeof z=="function"?z:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,M={};function x(z,nt,gt){this.props=z,this.context=nt,this.refs=M,this.updater=gt||E}x.prototype.isReactComponent={},x.prototype.setState=function(z,nt){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,nt,"setState")},x.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function U(){}U.prototype=x.prototype;function D(z,nt,gt){this.props=z,this.context=nt,this.refs=M,this.updater=gt||E}var w=D.prototype=new U;w.constructor=D,T(w,x.prototype),w.isPureReactComponent=!0;var O=Array.isArray;function I(){}var N={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function A(z,nt,gt){var Et=gt.ref;return{$$typeof:r,type:z,key:nt,ref:Et!==void 0?Et:null,props:gt}}function L(z,nt){return A(z.type,nt,z.props)}function H(z){return typeof z=="object"&&z!==null&&z.$$typeof===r}function J(z){var nt={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(gt){return nt[gt]})}var $=/\/+/g;function ut(z,nt){return typeof z=="object"&&z!==null&&z.key!=null?J(""+z.key):nt.toString(36)}function lt(z){switch(z.status){case"fulfilled":return z.value;case"rejected":throw z.reason;default:switch(typeof z.status=="string"?z.then(I,I):(z.status="pending",z.then(function(nt){z.status==="pending"&&(z.status="fulfilled",z.value=nt)},function(nt){z.status==="pending"&&(z.status="rejected",z.reason=nt)})),z.status){case"fulfilled":return z.value;case"rejected":throw z.reason}}throw z}function B(z,nt,gt,Et,It){var rt=typeof z;(rt==="undefined"||rt==="boolean")&&(z=null);var ht=!1;if(z===null)ht=!0;else switch(rt){case"bigint":case"string":case"number":ht=!0;break;case"object":switch(z.$$typeof){case r:case t:ht=!0;break;case g:return ht=z._init,B(ht(z._payload),nt,gt,Et,It)}}if(ht)return It=It(z),ht=Et===""?"."+ut(z,0):Et,O(It)?(gt="",ht!=null&&(gt=ht.replace($,"$&/")+"/"),B(It,nt,gt,"",function(Vt){return Vt})):It!=null&&(H(It)&&(It=L(It,gt+(It.key==null||z&&z.key===It.key?"":(""+It.key).replace($,"$&/")+"/")+ht)),nt.push(It)),1;ht=0;var Dt=Et===""?".":Et+":";if(O(z))for(var Wt=0;Wt<z.length;Wt++)Et=z[Wt],rt=Dt+ut(Et,Wt),ht+=B(Et,nt,gt,rt,It);else if(Wt=S(z),typeof Wt=="function")for(z=Wt.call(z),Wt=0;!(Et=z.next()).done;)Et=Et.value,rt=Dt+ut(Et,Wt++),ht+=B(Et,nt,gt,rt,It);else if(rt==="object"){if(typeof z.then=="function")return B(lt(z),nt,gt,Et,It);throw nt=String(z),Error("Objects are not valid as a React child (found: "+(nt==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":nt)+"). If you meant to render a collection of children, use an array instead.")}return ht}function G(z,nt,gt){if(z==null)return z;var Et=[],It=0;return B(z,Et,"","",function(rt){return nt.call(gt,rt,It++)}),Et}function st(z){if(z._status===-1){var nt=z._result;nt=nt(),nt.then(function(gt){(z._status===0||z._status===-1)&&(z._status=1,z._result=gt)},function(gt){(z._status===0||z._status===-1)&&(z._status=2,z._result=gt)}),z._status===-1&&(z._status=0,z._result=nt)}if(z._status===1)return z._result.default;throw z._result}var St=typeof reportError=="function"?reportError:function(z){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var nt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof z=="object"&&z!==null&&typeof z.message=="string"?String(z.message):String(z),error:z});if(!window.dispatchEvent(nt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",z);return}console.error(z)},yt={map:G,forEach:function(z,nt,gt){G(z,function(){nt.apply(this,arguments)},gt)},count:function(z){var nt=0;return G(z,function(){nt++}),nt},toArray:function(z){return G(z,function(nt){return nt})||[]},only:function(z){if(!H(z))throw Error("React.Children.only expected to receive a single React element child.");return z}};return oe.Activity=v,oe.Children=yt,oe.Component=x,oe.Fragment=n,oe.Profiler=o,oe.PureComponent=D,oe.StrictMode=a,oe.Suspense=m,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=N,oe.__COMPILER_RUNTIME={__proto__:null,c:function(z){return N.H.useMemoCache(z)}},oe.cache=function(z){return function(){return z.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(z,nt,gt){if(z==null)throw Error("The argument must be a React element, but you passed "+z+".");var Et=T({},z.props),It=z.key;if(nt!=null)for(rt in nt.key!==void 0&&(It=""+nt.key),nt)!W.call(nt,rt)||rt==="key"||rt==="__self"||rt==="__source"||rt==="ref"&&nt.ref===void 0||(Et[rt]=nt[rt]);var rt=arguments.length-2;if(rt===1)Et.children=gt;else if(1<rt){for(var ht=Array(rt),Dt=0;Dt<rt;Dt++)ht[Dt]=arguments[Dt+2];Et.children=ht}return A(z.type,It,Et)},oe.createContext=function(z){return z={$$typeof:u,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null},z.Provider=z,z.Consumer={$$typeof:c,_context:z},z},oe.createElement=function(z,nt,gt){var Et,It={},rt=null;if(nt!=null)for(Et in nt.key!==void 0&&(rt=""+nt.key),nt)W.call(nt,Et)&&Et!=="key"&&Et!=="__self"&&Et!=="__source"&&(It[Et]=nt[Et]);var ht=arguments.length-2;if(ht===1)It.children=gt;else if(1<ht){for(var Dt=Array(ht),Wt=0;Wt<ht;Wt++)Dt[Wt]=arguments[Wt+2];It.children=Dt}if(z&&z.defaultProps)for(Et in ht=z.defaultProps,ht)It[Et]===void 0&&(It[Et]=ht[Et]);return A(z,rt,It)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(z){return{$$typeof:h,render:z}},oe.isValidElement=H,oe.lazy=function(z){return{$$typeof:g,_payload:{_status:-1,_result:z},_init:st}},oe.memo=function(z,nt){return{$$typeof:p,type:z,compare:nt===void 0?null:nt}},oe.startTransition=function(z){var nt=N.T,gt={};N.T=gt;try{var Et=z(),It=N.S;It!==null&&It(gt,Et),typeof Et=="object"&&Et!==null&&typeof Et.then=="function"&&Et.then(I,St)}catch(rt){St(rt)}finally{nt!==null&&gt.types!==null&&(nt.types=gt.types),N.T=nt}},oe.unstable_useCacheRefresh=function(){return N.H.useCacheRefresh()},oe.use=function(z){return N.H.use(z)},oe.useActionState=function(z,nt,gt){return N.H.useActionState(z,nt,gt)},oe.useCallback=function(z,nt){return N.H.useCallback(z,nt)},oe.useContext=function(z){return N.H.useContext(z)},oe.useDebugValue=function(){},oe.useDeferredValue=function(z,nt){return N.H.useDeferredValue(z,nt)},oe.useEffect=function(z,nt){return N.H.useEffect(z,nt)},oe.useEffectEvent=function(z){return N.H.useEffectEvent(z)},oe.useId=function(){return N.H.useId()},oe.useImperativeHandle=function(z,nt,gt){return N.H.useImperativeHandle(z,nt,gt)},oe.useInsertionEffect=function(z,nt){return N.H.useInsertionEffect(z,nt)},oe.useLayoutEffect=function(z,nt){return N.H.useLayoutEffect(z,nt)},oe.useMemo=function(z,nt){return N.H.useMemo(z,nt)},oe.useOptimistic=function(z,nt){return N.H.useOptimistic(z,nt)},oe.useReducer=function(z,nt,gt){return N.H.useReducer(z,nt,gt)},oe.useRef=function(z){return N.H.useRef(z)},oe.useState=function(z){return N.H.useState(z)},oe.useSyncExternalStore=function(z,nt,gt){return N.H.useSyncExternalStore(z,nt,gt)},oe.useTransition=function(){return N.H.useTransition()},oe.version="19.2.3",oe}var zv;function Pp(){return zv||(zv=1,qh.exports=nM()),qh.exports}var Ht=Pp(),jh={exports:{}},Jo={},Zh={exports:{}},Kh={};var Bv;function iM(){return Bv||(Bv=1,(function(r){function t(B,G){var st=B.length;B.push(G);t:for(;0<st;){var St=st-1>>>1,yt=B[St];if(0<o(yt,G))B[St]=G,B[st]=yt,st=St;else break t}}function n(B){return B.length===0?null:B[0]}function a(B){if(B.length===0)return null;var G=B[0],st=B.pop();if(st!==G){B[0]=st;t:for(var St=0,yt=B.length,z=yt>>>1;St<z;){var nt=2*(St+1)-1,gt=B[nt],Et=nt+1,It=B[Et];if(0>o(gt,st))Et<yt&&0>o(It,gt)?(B[St]=It,B[Et]=st,St=Et):(B[St]=gt,B[nt]=st,St=nt);else if(Et<yt&&0>o(It,st))B[St]=It,B[Et]=st,St=Et;else break t}}return G}function o(B,G){var st=B.sortIndex-G.sortIndex;return st!==0?st:B.id-G.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;r.unstable_now=function(){return c.now()}}else{var u=Date,h=u.now();r.unstable_now=function(){return u.now()-h}}var m=[],p=[],g=1,v=null,_=3,S=!1,E=!1,T=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function w(B){for(var G=n(p);G!==null;){if(G.callback===null)a(p);else if(G.startTime<=B)a(p),G.sortIndex=G.expirationTime,t(m,G);else break;G=n(p)}}function O(B){if(T=!1,w(B),!E)if(n(m)!==null)E=!0,I||(I=!0,J());else{var G=n(p);G!==null&&lt(O,G.startTime-B)}}var I=!1,N=-1,W=5,A=-1;function L(){return M?!0:!(r.unstable_now()-A<W)}function H(){if(M=!1,I){var B=r.unstable_now();A=B;var G=!0;try{t:{E=!1,T&&(T=!1,U(N),N=-1),S=!0;var st=_;try{e:{for(w(B),v=n(m);v!==null&&!(v.expirationTime>B&&L());){var St=v.callback;if(typeof St=="function"){v.callback=null,_=v.priorityLevel;var yt=St(v.expirationTime<=B);if(B=r.unstable_now(),typeof yt=="function"){v.callback=yt,w(B),G=!0;break e}v===n(m)&&a(m),w(B)}else a(m);v=n(m)}if(v!==null)G=!0;else{var z=n(p);z!==null&&lt(O,z.startTime-B),G=!1}}break t}finally{v=null,_=st,S=!1}G=void 0}}finally{G?J():I=!1}}}var J;if(typeof D=="function")J=function(){D(H)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,ut=$.port2;$.port1.onmessage=H,J=function(){ut.postMessage(null)}}else J=function(){x(H,0)};function lt(B,G){N=x(function(){B(r.unstable_now())},G)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(B){B.callback=null},r.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<B?Math.floor(1e3/B):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_next=function(B){switch(_){case 1:case 2:case 3:var G=3;break;default:G=_}var st=_;_=G;try{return B()}finally{_=st}},r.unstable_requestPaint=function(){M=!0},r.unstable_runWithPriority=function(B,G){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var st=_;_=B;try{return G()}finally{_=st}},r.unstable_scheduleCallback=function(B,G,st){var St=r.unstable_now();switch(typeof st=="object"&&st!==null?(st=st.delay,st=typeof st=="number"&&0<st?St+st:St):st=St,B){case 1:var yt=-1;break;case 2:yt=250;break;case 5:yt=1073741823;break;case 4:yt=1e4;break;default:yt=5e3}return yt=st+yt,B={id:g++,callback:G,priorityLevel:B,startTime:st,expirationTime:yt,sortIndex:-1},st>St?(B.sortIndex=st,t(p,B),n(m)===null&&B===n(p)&&(T?(U(N),N=-1):T=!0,lt(O,st-St))):(B.sortIndex=yt,t(m,B),E||S||(E=!0,I||(I=!0,J()))),B},r.unstable_shouldYield=L,r.unstable_wrapCallback=function(B){var G=_;return function(){var st=_;_=G;try{return B.apply(this,arguments)}finally{_=st}}}})(Kh)),Kh}var Iv;function aM(){return Iv||(Iv=1,Zh.exports=iM()),Zh.exports}var Jh={exports:{}},In={};var Fv;function sM(){if(Fv)return In;Fv=1;var r=Pp();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)p+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function c(m,p,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:v==null?null:""+v,children:m,containerInfo:p,implementation:g}}var u=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return In.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,In.createPortal=function(m,p){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(m,p,null,g)},In.flushSync=function(m){var p=u.T,g=a.p;try{if(u.T=null,a.p=2,m)return m()}finally{u.T=p,a.p=g,a.d.f()}},In.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,a.d.C(m,p))},In.prefetchDNS=function(m){typeof m=="string"&&a.d.D(m)},In.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var g=p.as,v=h(g,p.crossOrigin),_=typeof p.integrity=="string"?p.integrity:void 0,S=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;g==="style"?a.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:v,integrity:_,fetchPriority:S}):g==="script"&&a.d.X(m,{crossOrigin:v,integrity:_,fetchPriority:S,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},In.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var g=h(p.as,p.crossOrigin);a.d.M(m,{crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&a.d.M(m)},In.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var g=p.as,v=h(g,p.crossOrigin);a.d.L(m,g,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},In.preloadModule=function(m,p){if(typeof m=="string")if(p){var g=h(p.as,p.crossOrigin);a.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:g,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else a.d.m(m)},In.requestFormReset=function(m){a.d.r(m)},In.unstable_batchedUpdates=function(m,p){return m(p)},In.useFormState=function(m,p,g){return u.H.useFormState(m,p,g)},In.useFormStatus=function(){return u.H.useHostTransitionStatus()},In.version="19.2.3",In}var Gv;function rM(){if(Gv)return Jh.exports;Gv=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),Jh.exports=sM(),Jh.exports}var Hv;function oM(){if(Hv)return Jo;Hv=1;var r=aM(),t=Pp(),n=rM();function a(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var i=e,s=e;if(e.alternate)for(;i.return;)i=i.return;else{e=i;do i=e,(i.flags&4098)!==0&&(s=i.return),e=i.return;while(e)}return i.tag===3?s:null}function u(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function h(e){if(e.tag===31){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function m(e){if(c(e)!==e)throw Error(a(188))}function p(e){var i=e.alternate;if(!i){if(i=c(e),i===null)throw Error(a(188));return i!==e?null:e}for(var s=e,l=i;;){var f=s.return;if(f===null)break;var d=f.alternate;if(d===null){if(l=f.return,l!==null){s=l;continue}break}if(f.child===d.child){for(d=f.child;d;){if(d===s)return m(f),e;if(d===l)return m(f),i;d=d.sibling}throw Error(a(188))}if(s.return!==l.return)s=f,l=d;else{for(var y=!1,C=f.child;C;){if(C===s){y=!0,s=f,l=d;break}if(C===l){y=!0,l=f,s=d;break}C=C.sibling}if(!y){for(C=d.child;C;){if(C===s){y=!0,s=d,l=f;break}if(C===l){y=!0,l=d,s=f;break}C=C.sibling}if(!y)throw Error(a(189))}}if(s.alternate!==l)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?e:i}function g(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=g(e),i!==null)return i;e=e.sibling}return null}var v=Object.assign,_=Symbol.for("react.element"),S=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),x=Symbol.for("react.profiler"),U=Symbol.for("react.consumer"),D=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),I=Symbol.for("react.suspense_list"),N=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),A=Symbol.for("react.activity"),L=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var $=Symbol.for("react.client.reference");function ut(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===$?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case x:return"Profiler";case M:return"StrictMode";case O:return"Suspense";case I:return"SuspenseList";case A:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case D:return e.displayName||"Context";case U:return(e._context.displayName||"Context")+".Consumer";case w:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case N:return i=e.displayName||null,i!==null?i:ut(e.type)||"Memo";case W:i=e._payload,e=e._init;try{return ut(e(i))}catch{}}return null}var lt=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,st={pending:!1,data:null,method:null,action:null},St=[],yt=-1;function z(e){return{current:e}}function nt(e){0>yt||(e.current=St[yt],St[yt]=null,yt--)}function gt(e,i){yt++,St[yt]=e.current,e.current=i}var Et=z(null),It=z(null),rt=z(null),ht=z(null);function Dt(e,i){switch(gt(rt,i),gt(It,e),gt(Et,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?nv(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=nv(i),e=iv(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}nt(Et),gt(Et,e)}function Wt(){nt(Et),nt(It),nt(rt)}function Vt(e){e.memoizedState!==null&&gt(ht,e);var i=Et.current,s=iv(i,e.type);i!==s&&(gt(It,e),gt(Et,s))}function ge(e){It.current===e&&(nt(Et),nt(It)),ht.current===e&&(nt(ht),Yo._currentValue=st)}var en,ye;function ve(e){if(en===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);en=i&&i[1]||"",ye=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+en+e+ye}var De=!1;function le(e,i){if(!e||De)return"";De=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(ct){var at=ct}Reflect.construct(e,[],vt)}else{try{vt.call()}catch(ct){at=ct}e.call(vt.prototype)}}else{try{throw Error()}catch(ct){at=ct}(vt=e())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(ct){if(ct&&at&&typeof ct.stack=="string")return[ct.stack,at.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var d=l.DetermineComponentFrameRoot(),y=d[0],C=d[1];if(y&&C){var F=y.split(`
`),et=C.split(`
`);for(f=l=0;l<F.length&&!F[l].includes("DetermineComponentFrameRoot");)l++;for(;f<et.length&&!et[f].includes("DetermineComponentFrameRoot");)f++;if(l===F.length||f===et.length)for(l=F.length-1,f=et.length-1;1<=l&&0<=f&&F[l]!==et[f];)f--;for(;1<=l&&0<=f;l--,f--)if(F[l]!==et[f]){if(l!==1||f!==1)do if(l--,f--,0>f||F[l]!==et[f]){var dt=`
`+F[l].replace(" at new "," at ");return e.displayName&&dt.includes("<anonymous>")&&(dt=dt.replace("<anonymous>",e.displayName)),dt}while(1<=l&&0<=f);break}}}finally{De=!1,Error.prepareStackTrace=s}return(s=e?e.displayName||e.name:"")?ve(s):""}function nn(e,i){switch(e.tag){case 26:case 27:case 5:return ve(e.type);case 16:return ve("Lazy");case 13:return e.child!==i&&i!==null?ve("Suspense Fallback"):ve("Suspense");case 19:return ve("SuspenseList");case 0:case 15:return le(e.type,!1);case 11:return le(e.type.render,!1);case 1:return le(e.type,!0);case 31:return ve("Activity");default:return""}}function V(e){try{var i="",s=null;do i+=nn(e,s),s=e,e=e.return;while(e);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Je=Object.prototype.hasOwnProperty,be=r.unstable_scheduleCallback,Oe=r.unstable_cancelCallback,Zt=r.unstable_shouldYield,P=r.unstable_requestPaint,b=r.unstable_now,q=r.unstable_getCurrentPriorityLevel,pt=r.unstable_ImmediatePriority,xt=r.unstable_UserBlockingPriority,ft=r.unstable_NormalPriority,Jt=r.unstable_LowPriority,Rt=r.unstable_IdlePriority,Yt=r.log,ie=r.unstable_setDisableYieldValue,bt=null,Tt=null;function Ft(e){if(typeof Yt=="function"&&ie(e),Tt&&typeof Tt.setStrictMode=="function")try{Tt.setStrictMode(bt,e)}catch{}}var zt=Math.clz32?Math.clz32:Y,wt=Math.log,ue=Math.LN2;function Y(e){return e>>>=0,e===0?32:31-(wt(e)/ue|0)|0}var Lt=256,At=262144,Bt=4194304;function Mt(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function _t(e,i,s){var l=e.pendingLanes;if(l===0)return 0;var f=0,d=e.suspendedLanes,y=e.pingedLanes;e=e.warmLanes;var C=l&134217727;return C!==0?(l=C&~d,l!==0?f=Mt(l):(y&=C,y!==0?f=Mt(y):s||(s=C&~e,s!==0&&(f=Mt(s))))):(C=l&~d,C!==0?f=Mt(C):y!==0?f=Mt(y):s||(s=l&~e,s!==0&&(f=Mt(s)))),f===0?0:i!==0&&i!==f&&(i&d)===0&&(d=f&-f,s=i&-i,d>=s||d===32&&(s&4194048)!==0)?i:f}function Ct(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function se(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ze(){var e=Bt;return Bt<<=1,(Bt&62914560)===0&&(Bt=4194304),e}function Ae(e){for(var i=[],s=0;31>s;s++)i.push(e);return i}function Bn(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ti(e,i,s,l,f,d){var y=e.pendingLanes;e.pendingLanes=s,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=s,e.entangledLanes&=s,e.errorRecoveryDisabledLanes&=s,e.shellSuspendCounter=0;var C=e.entanglements,F=e.expirationTimes,et=e.hiddenUpdates;for(s=y&~s;0<s;){var dt=31-zt(s),vt=1<<dt;C[dt]=0,F[dt]=-1;var at=et[dt];if(at!==null)for(et[dt]=null,dt=0;dt<at.length;dt++){var ct=at[dt];ct!==null&&(ct.lane&=-536870913)}s&=~vt}l!==0&&wl(e,l,0),d!==0&&f===0&&e.tag!==0&&(e.suspendedLanes|=d&~(y&~i))}function wl(e,i,s){e.pendingLanes|=i,e.suspendedLanes&=~i;var l=31-zt(i);e.entangledLanes|=i,e.entanglements[l]=e.entanglements[l]|1073741824|s&261930}function io(e,i){var s=e.entangledLanes|=i;for(e=e.entanglements;s;){var l=31-zt(s),f=1<<l;f&i|e[l]&i&&(e[l]|=i),s&=~f}}function Ys(e,i){var s=i&-i;return s=(s&42)!==0?1:ao(s),(s&(e.suspendedLanes|i))!==0?0:s}function ao(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function qs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function so(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:Av(e.type))}function Ii(e,i){var s=G.p;try{return G.p=e,i()}finally{G.p=s}}var fi=Math.random().toString(36).slice(2),un="__reactFiber$"+fi,Tn="__reactProps$"+fi,Ai="__reactContainer$"+fi,js="__reactEvents$"+fi,Zs="__reactListeners$"+fi,Dl="__reactHandles$"+fi,ro="__reactResources$"+fi,ds="__reactMarker$"+fi;function oo(e){delete e[un],delete e[Tn],delete e[js],delete e[Zs],delete e[Dl]}function wa(e){var i=e[un];if(i)return i;for(var s=e.parentNode;s;){if(i=s[Ai]||s[un]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(e=uv(e);e!==null;){if(s=e[un])return s;e=uv(e)}return i}e=s,s=e.parentNode}return null}function Da(e){if(e=e[un]||e[Ai]){var i=e.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return e}return null}function ps(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(a(33))}function Ua(e){var i=e[ro];return i||(i=e[ro]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function R(e){e[ds]=!0}var j=new Set,ot={};function it(e,i){Q(e,i),Q(e+"Capture",i)}function Q(e,i){for(ot[e]=i,e=0;e<i.length;e++)j.add(i[e])}var Ut=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Gt={},Nt={};function kt(e){return Je.call(Nt,e)?!0:Je.call(Gt,e)?!1:Ut.test(e)?Nt[e]=!0:(Gt[e]=!0,!1)}function qt(e,i,s){if(kt(i))if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,""+s)}}function te(e,i,s){if(s===null)e.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,""+s)}}function jt(e,i,s,l){if(l===null)e.removeAttribute(s);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(s);return}e.setAttributeNS(i,s,""+l)}}function ee(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ue(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Qe(e,i,s){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,i);if(!e.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var f=l.get,d=l.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return f.call(this)},set:function(y){s=""+y,d.call(this,y)}}),Object.defineProperty(e,i,{enumerable:l.enumerable}),{getValue:function(){return s},setValue:function(y){s=""+y},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function qe(e){if(!e._valueTracker){var i=Ue(e)?"checked":"value";e._valueTracker=Qe(e,i,""+e[i])}}function Pe(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return e&&(l=Ue(e)?e.checked?"true":"false":e.value),e=l,e!==s?(i.setValue(e),!0):!1}function Qt(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var Le=/[\n"\\]/g;function re(e){return e.replace(Le,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function An(e,i,s,l,f,d,y,C){e.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?e.type=y:e.removeAttribute("type"),i!=null?y==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+ee(i)):e.value!==""+ee(i)&&(e.value=""+ee(i)):y!=="submit"&&y!=="reset"||e.removeAttribute("value"),i!=null?Cn(e,y,ee(i)):s!=null?Cn(e,y,ee(s)):l!=null&&e.removeAttribute("value"),f==null&&d!=null&&(e.defaultChecked=!!d),f!=null&&(e.checked=f&&typeof f!="function"&&typeof f!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?e.name=""+ee(C):e.removeAttribute("name")}function ta(e,i,s,l,f,d,y,C){if(d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"&&(e.type=d),i!=null||s!=null){if(!(d!=="submit"&&d!=="reset"||i!=null)){qe(e);return}s=s!=null?""+ee(s):"",i=i!=null?""+ee(i):s,C||i===e.value||(e.value=i),e.defaultValue=i}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=C?e.checked:!!l,e.defaultChecked=!!l,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(e.name=y),qe(e)}function Cn(e,i,s){i==="number"&&Qt(e.ownerDocument)===e||e.defaultValue===""+s||(e.defaultValue=""+s)}function hi(e,i,s,l){if(e=e.options,i){i={};for(var f=0;f<s.length;f++)i["$"+s[f]]=!0;for(s=0;s<e.length;s++)f=i.hasOwnProperty("$"+e[s].value),e[s].selected!==f&&(e[s].selected=f),f&&l&&(e[s].defaultSelected=!0)}else{for(s=""+ee(s),i=null,f=0;f<e.length;f++){if(e[f].value===s){e[f].selected=!0,l&&(e[f].defaultSelected=!0);return}i!==null||e[f].disabled||(i=e[f])}i!==null&&(i.selected=!0)}}function Be(e,i,s){if(i!=null&&(i=""+ee(i),i!==e.value&&(e.value=i),s==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=s!=null?""+ee(s):""}function Rn(e,i,s,l){if(i==null){if(l!=null){if(s!=null)throw Error(a(92));if(lt(l)){if(1<l.length)throw Error(a(93));l=l[0]}s=l}s==null&&(s=""),i=s}s=ee(i),e.defaultValue=s,l=e.textContent,l===s&&l!==""&&l!==null&&(e.value=l),qe(e)}function vn(e,i){if(i){var s=e.firstChild;if(s&&s===e.lastChild&&s.nodeType===3){s.nodeValue=i;return}}e.textContent=i}var wn=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Dn(e,i,s){var l=i.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?l?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":l?e.setProperty(i,s):typeof s!="number"||s===0||wn.has(i)?i==="float"?e.cssFloat=s:e[i]=(""+s).trim():e[i]=s+"px"}function Ks(e,i,s){if(i!=null&&typeof i!="object")throw Error(a(62));if(e=e.style,s!=null){for(var l in s)!s.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var f in i)l=i[f],i.hasOwnProperty(f)&&s[f]!==l&&Dn(e,f,l)}else for(var d in i)i.hasOwnProperty(d)&&Dn(e,d,i[d])}function Ci(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Kx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Jx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ul(e){return Jx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ea(){}var Vu=null;function ku(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Js=null,Qs=null;function em(e){var i=Da(e);if(i&&(e=i.stateNode)){var s=e[Tn]||null;t:switch(e=i.stateNode,i.type){case"input":if(An(e,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),i=s.name,s.type==="radio"&&i!=null){for(s=e;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+re(""+i)+'"][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==e&&l.form===e.form){var f=l[Tn]||null;if(!f)throw Error(a(90));An(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(i=0;i<s.length;i++)l=s[i],l.form===e.form&&Pe(l)}break t;case"textarea":Be(e,s.value,s.defaultValue);break t;case"select":i=s.value,i!=null&&hi(e,!!s.multiple,i,!1)}}}var Xu=!1;function nm(e,i,s){if(Xu)return e(i,s);Xu=!0;try{var l=e(i);return l}finally{if(Xu=!1,(Js!==null||Qs!==null)&&(_c(),Js&&(i=Js,e=Qs,Qs=Js=null,em(i),e)))for(i=0;i<e.length;i++)em(e[i])}}function lo(e,i){var s=e.stateNode;if(s===null)return null;var l=s[Tn]||null;if(l===null)return null;s=l[i];t:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(s&&typeof s!="function")throw Error(a(231,i,typeof s));return s}var na=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wu=!1;if(na)try{var co={};Object.defineProperty(co,"passive",{get:function(){Wu=!0}}),window.addEventListener("test",co,co),window.removeEventListener("test",co,co)}catch{Wu=!1}var La=null,Yu=null,Ll=null;function im(){if(Ll)return Ll;var e,i=Yu,s=i.length,l,f="value"in La?La.value:La.textContent,d=f.length;for(e=0;e<s&&i[e]===f[e];e++);var y=s-e;for(l=1;l<=y&&i[s-l]===f[d-l];l++);return Ll=f.slice(e,1<l?1-l:void 0)}function Nl(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function Ol(){return!0}function am(){return!1}function Wn(e){function i(s,l,f,d,y){this._reactName=s,this._targetInst=f,this.type=l,this.nativeEvent=d,this.target=y,this.currentTarget=null;for(var C in e)e.hasOwnProperty(C)&&(s=e[C],this[C]=s?s(d):d[C]);return this.isDefaultPrevented=(d.defaultPrevented!=null?d.defaultPrevented:d.returnValue===!1)?Ol:am,this.isPropagationStopped=am,this}return v(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Ol)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Ol)},persist:function(){},isPersistent:Ol}),i}var ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Pl=Wn(ms),uo=v({},ms,{view:0,detail:0}),Qx=Wn(uo),qu,ju,fo,zl=v({},uo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ku,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==fo&&(fo&&e.type==="mousemove"?(qu=e.screenX-fo.screenX,ju=e.screenY-fo.screenY):ju=qu=0,fo=e),qu)},movementY:function(e){return"movementY"in e?e.movementY:ju}}),sm=Wn(zl),$x=v({},zl,{dataTransfer:0}),ty=Wn($x),ey=v({},uo,{relatedTarget:0}),Zu=Wn(ey),ny=v({},ms,{animationName:0,elapsedTime:0,pseudoElement:0}),iy=Wn(ny),ay=v({},ms,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),sy=Wn(ay),ry=v({},ms,{data:0}),rm=Wn(ry),oy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ly={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uy(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=cy[e])?!!i[e]:!1}function Ku(){return uy}var fy=v({},uo,{key:function(e){if(e.key){var i=oy[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=Nl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ly[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ku,charCode:function(e){return e.type==="keypress"?Nl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Nl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),hy=Wn(fy),dy=v({},zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),om=Wn(dy),py=v({},uo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ku}),my=Wn(py),gy=v({},ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),vy=Wn(gy),_y=v({},zl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),xy=Wn(_y),yy=v({},ms,{newState:0,oldState:0}),Sy=Wn(yy),My=[9,13,27,32],Ju=na&&"CompositionEvent"in window,ho=null;na&&"documentMode"in document&&(ho=document.documentMode);var Ey=na&&"TextEvent"in window&&!ho,lm=na&&(!Ju||ho&&8<ho&&11>=ho),cm=" ",um=!1;function fm(e,i){switch(e){case"keyup":return My.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function hm(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var $s=!1;function by(e,i){switch(e){case"compositionend":return hm(i);case"keypress":return i.which!==32?null:(um=!0,cm);case"textInput":return e=i.data,e===cm&&um?null:e;default:return null}}function Ty(e,i){if($s)return e==="compositionend"||!Ju&&fm(e,i)?(e=im(),Ll=Yu=La=null,$s=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return lm&&i.locale!=="ko"?null:i.data;default:return null}}var Ay={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dm(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!Ay[e.type]:i==="textarea"}function pm(e,i,s,l){Js?Qs?Qs.push(l):Qs=[l]:Js=l,i=Tc(i,"onChange"),0<i.length&&(s=new Pl("onChange","change",null,s,l),e.push({event:s,listeners:i}))}var po=null,mo=null;function Cy(e){K0(e,0)}function Bl(e){var i=ps(e);if(Pe(i))return e}function mm(e,i){if(e==="change")return i}var gm=!1;if(na){var Qu;if(na){var $u="oninput"in document;if(!$u){var vm=document.createElement("div");vm.setAttribute("oninput","return;"),$u=typeof vm.oninput=="function"}Qu=$u}else Qu=!1;gm=Qu&&(!document.documentMode||9<document.documentMode)}function _m(){po&&(po.detachEvent("onpropertychange",xm),mo=po=null)}function xm(e){if(e.propertyName==="value"&&Bl(mo)){var i=[];pm(i,mo,e,ku(e)),nm(Cy,i)}}function Ry(e,i,s){e==="focusin"?(_m(),po=i,mo=s,po.attachEvent("onpropertychange",xm)):e==="focusout"&&_m()}function wy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Bl(mo)}function Dy(e,i){if(e==="click")return Bl(i)}function Uy(e,i){if(e==="input"||e==="change")return Bl(i)}function Ly(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var Qn=typeof Object.is=="function"?Object.is:Ly;function go(e,i){if(Qn(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var s=Object.keys(e),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var f=s[l];if(!Je.call(i,f)||!Qn(e[f],i[f]))return!1}return!0}function ym(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Sm(e,i){var s=ym(e);e=0;for(var l;s;){if(s.nodeType===3){if(l=e+s.textContent.length,e<=i&&l>=i)return{node:s,offset:i-e};e=l}t:{for(;s;){if(s.nextSibling){s=s.nextSibling;break t}s=s.parentNode}s=void 0}s=ym(s)}}function Mm(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?Mm(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function Em(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=Qt(e.document);i instanceof e.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)e=i.contentWindow;else break;i=Qt(e.document)}return i}function tf(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var Ny=na&&"documentMode"in document&&11>=document.documentMode,tr=null,ef=null,vo=null,nf=!1;function bm(e,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;nf||tr==null||tr!==Qt(l)||(l=tr,"selectionStart"in l&&tf(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),vo&&go(vo,l)||(vo=l,l=Tc(ef,"onSelect"),0<l.length&&(i=new Pl("onSelect","select",null,i,s),e.push({event:i,listeners:l}),i.target=tr)))}function gs(e,i){var s={};return s[e.toLowerCase()]=i.toLowerCase(),s["Webkit"+e]="webkit"+i,s["Moz"+e]="moz"+i,s}var er={animationend:gs("Animation","AnimationEnd"),animationiteration:gs("Animation","AnimationIteration"),animationstart:gs("Animation","AnimationStart"),transitionrun:gs("Transition","TransitionRun"),transitionstart:gs("Transition","TransitionStart"),transitioncancel:gs("Transition","TransitionCancel"),transitionend:gs("Transition","TransitionEnd")},af={},Tm={};na&&(Tm=document.createElement("div").style,"AnimationEvent"in window||(delete er.animationend.animation,delete er.animationiteration.animation,delete er.animationstart.animation),"TransitionEvent"in window||delete er.transitionend.transition);function vs(e){if(af[e])return af[e];if(!er[e])return e;var i=er[e],s;for(s in i)if(i.hasOwnProperty(s)&&s in Tm)return af[e]=i[s];return e}var Am=vs("animationend"),Cm=vs("animationiteration"),Rm=vs("animationstart"),Oy=vs("transitionrun"),Py=vs("transitionstart"),zy=vs("transitioncancel"),wm=vs("transitionend"),Dm=new Map,sf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");sf.push("scrollEnd");function Ri(e,i){Dm.set(e,i),it(i,[e])}var Il=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},di=[],nr=0,rf=0;function Fl(){for(var e=nr,i=rf=nr=0;i<e;){var s=di[i];di[i++]=null;var l=di[i];di[i++]=null;var f=di[i];di[i++]=null;var d=di[i];if(di[i++]=null,l!==null&&f!==null){var y=l.pending;y===null?f.next=f:(f.next=y.next,y.next=f),l.pending=f}d!==0&&Um(s,f,d)}}function Gl(e,i,s,l){di[nr++]=e,di[nr++]=i,di[nr++]=s,di[nr++]=l,rf|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function of(e,i,s,l){return Gl(e,i,s,l),Hl(e)}function _s(e,i){return Gl(e,null,null,i),Hl(e)}function Um(e,i,s){e.lanes|=s;var l=e.alternate;l!==null&&(l.lanes|=s);for(var f=!1,d=e.return;d!==null;)d.childLanes|=s,l=d.alternate,l!==null&&(l.childLanes|=s),d.tag===22&&(e=d.stateNode,e===null||e._visibility&1||(f=!0)),e=d,d=d.return;return e.tag===3?(d=e.stateNode,f&&i!==null&&(f=31-zt(s),e=d.hiddenUpdates,l=e[f],l===null?e[f]=[i]:l.push(i),i.lane=s|536870912),d):null}function Hl(e){if(50<Fo)throw Fo=0,gh=null,Error(a(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var ir={};function By(e,i,s,l){this.tag=e,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $n(e,i,s,l){return new By(e,i,s,l)}function lf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ia(e,i){var s=e.alternate;return s===null?(s=$n(e.tag,i,e.key,e.mode),s.elementType=e.elementType,s.type=e.type,s.stateNode=e.stateNode,s.alternate=e,e.alternate=s):(s.pendingProps=i,s.type=e.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=e.flags&65011712,s.childLanes=e.childLanes,s.lanes=e.lanes,s.child=e.child,s.memoizedProps=e.memoizedProps,s.memoizedState=e.memoizedState,s.updateQueue=e.updateQueue,i=e.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=e.sibling,s.index=e.index,s.ref=e.ref,s.refCleanup=e.refCleanup,s}function Lm(e,i){e.flags&=65011714;var s=e.alternate;return s===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=s.childLanes,e.lanes=s.lanes,e.child=s.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=s.memoizedProps,e.memoizedState=s.memoizedState,e.updateQueue=s.updateQueue,e.type=s.type,i=s.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function Vl(e,i,s,l,f,d){var y=0;if(l=e,typeof e=="function")lf(e)&&(y=1);else if(typeof e=="string")y=VS(e,s,Et.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case A:return e=$n(31,s,i,f),e.elementType=A,e.lanes=d,e;case T:return xs(s.children,f,d,i);case M:y=8,f|=24;break;case x:return e=$n(12,s,i,f|2),e.elementType=x,e.lanes=d,e;case O:return e=$n(13,s,i,f),e.elementType=O,e.lanes=d,e;case I:return e=$n(19,s,i,f),e.elementType=I,e.lanes=d,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case D:y=10;break t;case U:y=9;break t;case w:y=11;break t;case N:y=14;break t;case W:y=16,l=null;break t}y=29,s=Error(a(130,e===null?"null":typeof e,"")),l=null}return i=$n(y,s,i,f),i.elementType=e,i.type=l,i.lanes=d,i}function xs(e,i,s,l){return e=$n(7,e,l,i),e.lanes=s,e}function cf(e,i,s){return e=$n(6,e,null,i),e.lanes=s,e}function Nm(e){var i=$n(18,null,null,0);return i.stateNode=e,i}function uf(e,i,s){return i=$n(4,e.children!==null?e.children:[],e.key,i),i.lanes=s,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var Om=new WeakMap;function pi(e,i){if(typeof e=="object"&&e!==null){var s=Om.get(e);return s!==void 0?s:(i={value:e,source:i,stack:V(i)},Om.set(e,i),i)}return{value:e,source:i,stack:V(i)}}var ar=[],sr=0,kl=null,_o=0,mi=[],gi=0,Na=null,Fi=1,Gi="";function aa(e,i){ar[sr++]=_o,ar[sr++]=kl,kl=e,_o=i}function Pm(e,i,s){mi[gi++]=Fi,mi[gi++]=Gi,mi[gi++]=Na,Na=e;var l=Fi;e=Gi;var f=32-zt(l)-1;l&=~(1<<f),s+=1;var d=32-zt(i)+f;if(30<d){var y=f-f%5;d=(l&(1<<y)-1).toString(32),l>>=y,f-=y,Fi=1<<32-zt(i)+f|s<<f|l,Gi=d+e}else Fi=1<<d|s<<f|l,Gi=e}function ff(e){e.return!==null&&(aa(e,1),Pm(e,1,0))}function hf(e){for(;e===kl;)kl=ar[--sr],ar[sr]=null,_o=ar[--sr],ar[sr]=null;for(;e===Na;)Na=mi[--gi],mi[gi]=null,Gi=mi[--gi],mi[gi]=null,Fi=mi[--gi],mi[gi]=null}function zm(e,i){mi[gi++]=Fi,mi[gi++]=Gi,mi[gi++]=Na,Fi=i.id,Gi=i.overflow,Na=e}var Un=null,Ze=null,Ee=!1,Oa=null,vi=!1,df=Error(a(519));function Pa(e){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xo(pi(i,e)),df}function Bm(e){var i=e.stateNode,s=e.type,l=e.memoizedProps;switch(i[un]=e,i[Tn]=l,s){case"dialog":xe("cancel",i),xe("close",i);break;case"iframe":case"object":case"embed":xe("load",i);break;case"video":case"audio":for(s=0;s<Ho.length;s++)xe(Ho[s],i);break;case"source":xe("error",i);break;case"img":case"image":case"link":xe("error",i),xe("load",i);break;case"details":xe("toggle",i);break;case"input":xe("invalid",i),ta(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":xe("invalid",i);break;case"textarea":xe("invalid",i),Rn(i,l.value,l.defaultValue,l.children)}s=l.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||i.textContent===""+s||l.suppressHydrationWarning===!0||tv(i.textContent,s)?(l.popover!=null&&(xe("beforetoggle",i),xe("toggle",i)),l.onScroll!=null&&xe("scroll",i),l.onScrollEnd!=null&&xe("scrollend",i),l.onClick!=null&&(i.onclick=ea),i=!0):i=!1,i||Pa(e,!0)}function Im(e){for(Un=e.return;Un;)switch(Un.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:Un=Un.return}}function rr(e){if(e!==Un)return!1;if(!Ee)return Im(e),Ee=!0,!1;var i=e.tag,s;if((s=i!==3&&i!==27)&&((s=i===5)&&(s=e.type,s=!(s!=="form"&&s!=="button")||Uh(e.type,e.memoizedProps)),s=!s),s&&Ze&&Pa(e),Im(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));Ze=cv(e)}else if(i===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(317));Ze=cv(e)}else i===27?(i=Ze,Za(e.type)?(e=zh,zh=null,Ze=e):Ze=i):Ze=Un?xi(e.stateNode.nextSibling):null;return!0}function ys(){Ze=Un=null,Ee=!1}function pf(){var e=Oa;return e!==null&&(Zn===null?Zn=e:Zn.push.apply(Zn,e),Oa=null),e}function xo(e){Oa===null?Oa=[e]:Oa.push(e)}var mf=z(null),Ss=null,sa=null;function za(e,i,s){gt(mf,i._currentValue),i._currentValue=s}function ra(e){e._currentValue=mf.current,nt(mf)}function gf(e,i,s){for(;e!==null;){var l=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),e===s)break;e=e.return}}function vf(e,i,s,l){var f=e.child;for(f!==null&&(f.return=e);f!==null;){var d=f.dependencies;if(d!==null){var y=f.child;d=d.firstContext;t:for(;d!==null;){var C=d;d=f;for(var F=0;F<i.length;F++)if(C.context===i[F]){d.lanes|=s,C=d.alternate,C!==null&&(C.lanes|=s),gf(d.return,s,e),l||(y=null);break t}d=C.next}}else if(f.tag===18){if(y=f.return,y===null)throw Error(a(341));y.lanes|=s,d=y.alternate,d!==null&&(d.lanes|=s),gf(y,s,e),y=null}else y=f.child;if(y!==null)y.return=f;else for(y=f;y!==null;){if(y===e){y=null;break}if(f=y.sibling,f!==null){f.return=y.return,y=f;break}y=y.return}f=y}}function or(e,i,s,l){e=null;for(var f=i,d=!1;f!==null;){if(!d){if((f.flags&524288)!==0)d=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var y=f.alternate;if(y===null)throw Error(a(387));if(y=y.memoizedProps,y!==null){var C=f.type;Qn(f.pendingProps.value,y.value)||(e!==null?e.push(C):e=[C])}}else if(f===ht.current){if(y=f.alternate,y===null)throw Error(a(387));y.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(e!==null?e.push(Yo):e=[Yo])}f=f.return}e!==null&&vf(i,e,s,l),i.flags|=262144}function Xl(e){for(e=e.firstContext;e!==null;){if(!Qn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ms(e){Ss=e,sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ln(e){return Fm(Ss,e)}function Wl(e,i){return Ss===null&&Ms(e),Fm(e,i)}function Fm(e,i){var s=i._currentValue;if(i={context:i,memoizedValue:s,next:null},sa===null){if(e===null)throw Error(a(308));sa=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else sa=sa.next=i;return s}var Iy=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(s,l){e.push(l)}};this.abort=function(){i.aborted=!0,e.forEach(function(s){return s()})}},Fy=r.unstable_scheduleCallback,Gy=r.unstable_NormalPriority,fn={$$typeof:D,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _f(){return{controller:new Iy,data:new Map,refCount:0}}function yo(e){e.refCount--,e.refCount===0&&Fy(Gy,function(){e.controller.abort()})}var So=null,xf=0,lr=0,cr=null;function Hy(e,i){if(So===null){var s=So=[];xf=0,lr=Mh(),cr={status:"pending",value:void 0,then:function(l){s.push(l)}}}return xf++,i.then(Gm,Gm),i}function Gm(){if(--xf===0&&So!==null){cr!==null&&(cr.status="fulfilled");var e=So;So=null,lr=0,cr=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function Vy(e,i){var s=[],l={status:"pending",value:null,reason:null,then:function(f){s.push(f)}};return e.then(function(){l.status="fulfilled",l.value=i;for(var f=0;f<s.length;f++)(0,s[f])(i)},function(f){for(l.status="rejected",l.reason=f,f=0;f<s.length;f++)(0,s[f])(void 0)}),l}var Hm=B.S;B.S=function(e,i){b0=b(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&Hy(e,i),Hm!==null&&Hm(e,i)};var Es=z(null);function yf(){var e=Es.current;return e!==null?e:Ye.pooledCache}function Yl(e,i){i===null?gt(Es,Es.current):gt(Es,i.pool)}function Vm(){var e=yf();return e===null?null:{parent:fn._currentValue,pool:e}}var ur=Error(a(460)),Sf=Error(a(474)),ql=Error(a(542)),jl={then:function(){}};function km(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Xm(e,i,s){switch(s=e[s],s===void 0?e.push(i):s!==i&&(i.then(ea,ea),i=s),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,Ym(e),e;default:if(typeof i.status=="string")i.then(ea,ea);else{if(e=Ye,e!==null&&100<e.shellSuspendCounter)throw Error(a(482));e=i,e.status="pending",e.then(function(l){if(i.status==="pending"){var f=i;f.status="fulfilled",f.value=l}},function(l){if(i.status==="pending"){var f=i;f.status="rejected",f.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,Ym(e),e}throw Ts=i,ur}}function bs(e){try{var i=e._init;return i(e._payload)}catch(s){throw s!==null&&typeof s=="object"&&typeof s.then=="function"?(Ts=s,ur):s}}var Ts=null;function Wm(){if(Ts===null)throw Error(a(459));var e=Ts;return Ts=null,e}function Ym(e){if(e===ur||e===ql)throw Error(a(483))}var fr=null,Mo=0;function Zl(e){var i=Mo;return Mo+=1,fr===null&&(fr=[]),Xm(fr,e,i)}function Eo(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function Kl(e,i){throw i.$$typeof===_?Error(a(525)):(e=Object.prototype.toString.call(i),Error(a(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function qm(e){function i(Z,k){if(e){var tt=Z.deletions;tt===null?(Z.deletions=[k],Z.flags|=16):tt.push(k)}}function s(Z,k){if(!e)return null;for(;k!==null;)i(Z,k),k=k.sibling;return null}function l(Z){for(var k=new Map;Z!==null;)Z.key!==null?k.set(Z.key,Z):k.set(Z.index,Z),Z=Z.sibling;return k}function f(Z,k){return Z=ia(Z,k),Z.index=0,Z.sibling=null,Z}function d(Z,k,tt){return Z.index=tt,e?(tt=Z.alternate,tt!==null?(tt=tt.index,tt<k?(Z.flags|=67108866,k):tt):(Z.flags|=67108866,k)):(Z.flags|=1048576,k)}function y(Z){return e&&Z.alternate===null&&(Z.flags|=67108866),Z}function C(Z,k,tt,mt){return k===null||k.tag!==6?(k=cf(tt,Z.mode,mt),k.return=Z,k):(k=f(k,tt),k.return=Z,k)}function F(Z,k,tt,mt){var $t=tt.type;return $t===T?dt(Z,k,tt.props.children,mt,tt.key):k!==null&&(k.elementType===$t||typeof $t=="object"&&$t!==null&&$t.$$typeof===W&&bs($t)===k.type)?(k=f(k,tt.props),Eo(k,tt),k.return=Z,k):(k=Vl(tt.type,tt.key,tt.props,null,Z.mode,mt),Eo(k,tt),k.return=Z,k)}function et(Z,k,tt,mt){return k===null||k.tag!==4||k.stateNode.containerInfo!==tt.containerInfo||k.stateNode.implementation!==tt.implementation?(k=uf(tt,Z.mode,mt),k.return=Z,k):(k=f(k,tt.children||[]),k.return=Z,k)}function dt(Z,k,tt,mt,$t){return k===null||k.tag!==7?(k=xs(tt,Z.mode,mt,$t),k.return=Z,k):(k=f(k,tt),k.return=Z,k)}function vt(Z,k,tt){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=cf(""+k,Z.mode,tt),k.return=Z,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case S:return tt=Vl(k.type,k.key,k.props,null,Z.mode,tt),Eo(tt,k),tt.return=Z,tt;case E:return k=uf(k,Z.mode,tt),k.return=Z,k;case W:return k=bs(k),vt(Z,k,tt)}if(lt(k)||J(k))return k=xs(k,Z.mode,tt,null),k.return=Z,k;if(typeof k.then=="function")return vt(Z,Zl(k),tt);if(k.$$typeof===D)return vt(Z,Wl(Z,k),tt);Kl(Z,k)}return null}function at(Z,k,tt,mt){var $t=k!==null?k.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return $t!==null?null:C(Z,k,""+tt,mt);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case S:return tt.key===$t?F(Z,k,tt,mt):null;case E:return tt.key===$t?et(Z,k,tt,mt):null;case W:return tt=bs(tt),at(Z,k,tt,mt)}if(lt(tt)||J(tt))return $t!==null?null:dt(Z,k,tt,mt,null);if(typeof tt.then=="function")return at(Z,k,Zl(tt),mt);if(tt.$$typeof===D)return at(Z,k,Wl(Z,tt),mt);Kl(Z,tt)}return null}function ct(Z,k,tt,mt,$t){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Z=Z.get(tt)||null,C(k,Z,""+mt,$t);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case S:return Z=Z.get(mt.key===null?tt:mt.key)||null,F(k,Z,mt,$t);case E:return Z=Z.get(mt.key===null?tt:mt.key)||null,et(k,Z,mt,$t);case W:return mt=bs(mt),ct(Z,k,tt,mt,$t)}if(lt(mt)||J(mt))return Z=Z.get(tt)||null,dt(k,Z,mt,$t,null);if(typeof mt.then=="function")return ct(Z,k,tt,Zl(mt),$t);if(mt.$$typeof===D)return ct(Z,k,tt,Wl(k,mt),$t);Kl(k,mt)}return null}function Xt(Z,k,tt,mt){for(var $t=null,Re=null,Kt=k,fe=k=0,Me=null;Kt!==null&&fe<tt.length;fe++){Kt.index>fe?(Me=Kt,Kt=null):Me=Kt.sibling;var we=at(Z,Kt,tt[fe],mt);if(we===null){Kt===null&&(Kt=Me);break}e&&Kt&&we.alternate===null&&i(Z,Kt),k=d(we,k,fe),Re===null?$t=we:Re.sibling=we,Re=we,Kt=Me}if(fe===tt.length)return s(Z,Kt),Ee&&aa(Z,fe),$t;if(Kt===null){for(;fe<tt.length;fe++)Kt=vt(Z,tt[fe],mt),Kt!==null&&(k=d(Kt,k,fe),Re===null?$t=Kt:Re.sibling=Kt,Re=Kt);return Ee&&aa(Z,fe),$t}for(Kt=l(Kt);fe<tt.length;fe++)Me=ct(Kt,Z,fe,tt[fe],mt),Me!==null&&(e&&Me.alternate!==null&&Kt.delete(Me.key===null?fe:Me.key),k=d(Me,k,fe),Re===null?$t=Me:Re.sibling=Me,Re=Me);return e&&Kt.forEach(function(ts){return i(Z,ts)}),Ee&&aa(Z,fe),$t}function ne(Z,k,tt,mt){if(tt==null)throw Error(a(151));for(var $t=null,Re=null,Kt=k,fe=k=0,Me=null,we=tt.next();Kt!==null&&!we.done;fe++,we=tt.next()){Kt.index>fe?(Me=Kt,Kt=null):Me=Kt.sibling;var ts=at(Z,Kt,we.value,mt);if(ts===null){Kt===null&&(Kt=Me);break}e&&Kt&&ts.alternate===null&&i(Z,Kt),k=d(ts,k,fe),Re===null?$t=ts:Re.sibling=ts,Re=ts,Kt=Me}if(we.done)return s(Z,Kt),Ee&&aa(Z,fe),$t;if(Kt===null){for(;!we.done;fe++,we=tt.next())we=vt(Z,we.value,mt),we!==null&&(k=d(we,k,fe),Re===null?$t=we:Re.sibling=we,Re=we);return Ee&&aa(Z,fe),$t}for(Kt=l(Kt);!we.done;fe++,we=tt.next())we=ct(Kt,Z,fe,we.value,mt),we!==null&&(e&&we.alternate!==null&&Kt.delete(we.key===null?fe:we.key),k=d(we,k,fe),Re===null?$t=we:Re.sibling=we,Re=we);return e&&Kt.forEach(function($S){return i(Z,$S)}),Ee&&aa(Z,fe),$t}function ke(Z,k,tt,mt){if(typeof tt=="object"&&tt!==null&&tt.type===T&&tt.key===null&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case S:t:{for(var $t=tt.key;k!==null;){if(k.key===$t){if($t=tt.type,$t===T){if(k.tag===7){s(Z,k.sibling),mt=f(k,tt.props.children),mt.return=Z,Z=mt;break t}}else if(k.elementType===$t||typeof $t=="object"&&$t!==null&&$t.$$typeof===W&&bs($t)===k.type){s(Z,k.sibling),mt=f(k,tt.props),Eo(mt,tt),mt.return=Z,Z=mt;break t}s(Z,k);break}else i(Z,k);k=k.sibling}tt.type===T?(mt=xs(tt.props.children,Z.mode,mt,tt.key),mt.return=Z,Z=mt):(mt=Vl(tt.type,tt.key,tt.props,null,Z.mode,mt),Eo(mt,tt),mt.return=Z,Z=mt)}return y(Z);case E:t:{for($t=tt.key;k!==null;){if(k.key===$t)if(k.tag===4&&k.stateNode.containerInfo===tt.containerInfo&&k.stateNode.implementation===tt.implementation){s(Z,k.sibling),mt=f(k,tt.children||[]),mt.return=Z,Z=mt;break t}else{s(Z,k);break}else i(Z,k);k=k.sibling}mt=uf(tt,Z.mode,mt),mt.return=Z,Z=mt}return y(Z);case W:return tt=bs(tt),ke(Z,k,tt,mt)}if(lt(tt))return Xt(Z,k,tt,mt);if(J(tt)){if($t=J(tt),typeof $t!="function")throw Error(a(150));return tt=$t.call(tt),ne(Z,k,tt,mt)}if(typeof tt.then=="function")return ke(Z,k,Zl(tt),mt);if(tt.$$typeof===D)return ke(Z,k,Wl(Z,tt),mt);Kl(Z,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,k!==null&&k.tag===6?(s(Z,k.sibling),mt=f(k,tt),mt.return=Z,Z=mt):(s(Z,k),mt=cf(tt,Z.mode,mt),mt.return=Z,Z=mt),y(Z)):s(Z,k)}return function(Z,k,tt,mt){try{Mo=0;var $t=ke(Z,k,tt,mt);return fr=null,$t}catch(Kt){if(Kt===ur||Kt===ql)throw Kt;var Re=$n(29,Kt,null,Z.mode);return Re.lanes=mt,Re.return=Z,Re}}}var As=qm(!0),jm=qm(!1),Ba=!1;function Mf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ef(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ia(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Fa(e,i,s){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Ne&2)!==0){var f=l.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),l.pending=i,i=Hl(e),Um(e,null,s),i}return Gl(e,l,i,s),Hl(e)}function bo(e,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194048)!==0)){var l=i.lanes;l&=e.pendingLanes,s|=l,i.lanes=s,io(e,s)}}function bf(e,i){var s=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var f=null,d=null;if(s=s.firstBaseUpdate,s!==null){do{var y={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};d===null?f=d=y:d=d.next=y,s=s.next}while(s!==null);d===null?f=d=i:d=d.next=i}else f=d=i;s={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:d,shared:l.shared,callbacks:l.callbacks},e.updateQueue=s;return}e=s.lastBaseUpdate,e===null?s.firstBaseUpdate=i:e.next=i,s.lastBaseUpdate=i}var Tf=!1;function To(){if(Tf){var e=cr;if(e!==null)throw e}}function Ao(e,i,s,l){Tf=!1;var f=e.updateQueue;Ba=!1;var d=f.firstBaseUpdate,y=f.lastBaseUpdate,C=f.shared.pending;if(C!==null){f.shared.pending=null;var F=C,et=F.next;F.next=null,y===null?d=et:y.next=et,y=F;var dt=e.alternate;dt!==null&&(dt=dt.updateQueue,C=dt.lastBaseUpdate,C!==y&&(C===null?dt.firstBaseUpdate=et:C.next=et,dt.lastBaseUpdate=F))}if(d!==null){var vt=f.baseState;y=0,dt=et=F=null,C=d;do{var at=C.lane&-536870913,ct=at!==C.lane;if(ct?(Se&at)===at:(l&at)===at){at!==0&&at===lr&&(Tf=!0),dt!==null&&(dt=dt.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});t:{var Xt=e,ne=C;at=i;var ke=s;switch(ne.tag){case 1:if(Xt=ne.payload,typeof Xt=="function"){vt=Xt.call(ke,vt,at);break t}vt=Xt;break t;case 3:Xt.flags=Xt.flags&-65537|128;case 0:if(Xt=ne.payload,at=typeof Xt=="function"?Xt.call(ke,vt,at):Xt,at==null)break t;vt=v({},vt,at);break t;case 2:Ba=!0}}at=C.callback,at!==null&&(e.flags|=64,ct&&(e.flags|=8192),ct=f.callbacks,ct===null?f.callbacks=[at]:ct.push(at))}else ct={lane:at,tag:C.tag,payload:C.payload,callback:C.callback,next:null},dt===null?(et=dt=ct,F=vt):dt=dt.next=ct,y|=at;if(C=C.next,C===null){if(C=f.shared.pending,C===null)break;ct=C,C=ct.next,ct.next=null,f.lastBaseUpdate=ct,f.shared.pending=null}}while(!0);dt===null&&(F=vt),f.baseState=F,f.firstBaseUpdate=et,f.lastBaseUpdate=dt,d===null&&(f.shared.lanes=0),Xa|=y,e.lanes=y,e.memoizedState=vt}}function Zm(e,i){if(typeof e!="function")throw Error(a(191,e));e.call(i)}function Km(e,i){var s=e.callbacks;if(s!==null)for(e.callbacks=null,e=0;e<s.length;e++)Zm(s[e],i)}var hr=z(null),Jl=z(0);function Jm(e,i){e=ma,gt(Jl,e),gt(hr,i),ma=e|i.baseLanes}function Af(){gt(Jl,ma),gt(hr,hr.current)}function Cf(){ma=Jl.current,nt(hr),nt(Jl)}var ti=z(null),_i=null;function Ga(e){var i=e.alternate;gt(ln,ln.current&1),gt(ti,e),_i===null&&(i===null||hr.current!==null||i.memoizedState!==null)&&(_i=e)}function Rf(e){gt(ln,ln.current),gt(ti,e),_i===null&&(_i=e)}function Qm(e){e.tag===22?(gt(ln,ln.current),gt(ti,e),_i===null&&(_i=e)):Ha()}function Ha(){gt(ln,ln.current),gt(ti,ti.current)}function ei(e){nt(ti),_i===e&&(_i=null),nt(ln)}var ln=z(0);function Ql(e){for(var i=e;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||Oh(s)||Ph(s)))return i}else if(i.tag===19&&(i.memoizedProps.revealOrder==="forwards"||i.memoizedProps.revealOrder==="backwards"||i.memoizedProps.revealOrder==="unstable_legacy-backwards"||i.memoizedProps.revealOrder==="together")){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var oa=0,ce=null,He=null,hn=null,$l=!1,dr=!1,Cs=!1,tc=0,Co=0,pr=null,ky=0;function an(){throw Error(a(321))}function wf(e,i){if(i===null)return!1;for(var s=0;s<i.length&&s<e.length;s++)if(!Qn(e[s],i[s]))return!1;return!0}function Df(e,i,s,l,f,d){return oa=d,ce=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,B.H=e===null||e.memoizedState===null?Pg:Wf,Cs=!1,d=s(l,f),Cs=!1,dr&&(d=tg(i,s,l,f)),$m(e),d}function $m(e){B.H=Do;var i=He!==null&&He.next!==null;if(oa=0,hn=He=ce=null,$l=!1,Co=0,pr=null,i)throw Error(a(300));e===null||dn||(e=e.dependencies,e!==null&&Xl(e)&&(dn=!0))}function tg(e,i,s,l){ce=e;var f=0;do{if(dr&&(pr=null),Co=0,dr=!1,25<=f)throw Error(a(301));if(f+=1,hn=He=null,e.updateQueue!=null){var d=e.updateQueue;d.lastEffect=null,d.events=null,d.stores=null,d.memoCache!=null&&(d.memoCache.index=0)}B.H=zg,d=i(s,l)}while(dr);return d}function Xy(){var e=B.H,i=e.useState()[0];return i=typeof i.then=="function"?Ro(i):i,e=e.useState()[0],(He!==null?He.memoizedState:null)!==e&&(ce.flags|=1024),i}function Uf(){var e=tc!==0;return tc=0,e}function Lf(e,i,s){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~s}function Nf(e){if($l){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}$l=!1}oa=0,hn=He=ce=null,dr=!1,Co=tc=0,pr=null}function Vn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?ce.memoizedState=hn=e:hn=hn.next=e,hn}function cn(){if(He===null){var e=ce.alternate;e=e!==null?e.memoizedState:null}else e=He.next;var i=hn===null?ce.memoizedState:hn.next;if(i!==null)hn=i,He=e;else{if(e===null)throw ce.alternate===null?Error(a(467)):Error(a(310));He=e,e={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},hn===null?ce.memoizedState=hn=e:hn=hn.next=e}return hn}function ec(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ro(e){var i=Co;return Co+=1,pr===null&&(pr=[]),e=Xm(pr,e,i),i=ce,(hn===null?i.memoizedState:hn.next)===null&&(i=i.alternate,B.H=i===null||i.memoizedState===null?Pg:Wf),e}function nc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ro(e);if(e.$$typeof===D)return Ln(e)}throw Error(a(438,String(e)))}function Of(e){var i=null,s=ce.updateQueue;if(s!==null&&(i=s.memoCache),i==null){var l=ce.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(f){return f.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),s===null&&(s=ec(),ce.updateQueue=s),s.memoCache=i,s=i.data[i.index],s===void 0)for(s=i.data[i.index]=Array(e),l=0;l<e;l++)s[l]=L;return i.index++,s}function la(e,i){return typeof i=="function"?i(e):i}function ic(e){var i=cn();return Pf(i,He,e)}function Pf(e,i,s){var l=e.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=s;var f=e.baseQueue,d=l.pending;if(d!==null){if(f!==null){var y=f.next;f.next=d.next,d.next=y}i.baseQueue=f=d,l.pending=null}if(d=e.baseState,f===null)e.memoizedState=d;else{i=f.next;var C=y=null,F=null,et=i,dt=!1;do{var vt=et.lane&-536870913;if(vt!==et.lane?(Se&vt)===vt:(oa&vt)===vt){var at=et.revertLane;if(at===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null}),vt===lr&&(dt=!0);else if((oa&at)===at){et=et.next,at===lr&&(dt=!0);continue}else vt={lane:0,revertLane:et.revertLane,gesture:null,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},F===null?(C=F=vt,y=d):F=F.next=vt,ce.lanes|=at,Xa|=at;vt=et.action,Cs&&s(d,vt),d=et.hasEagerState?et.eagerState:s(d,vt)}else at={lane:vt,revertLane:et.revertLane,gesture:et.gesture,action:et.action,hasEagerState:et.hasEagerState,eagerState:et.eagerState,next:null},F===null?(C=F=at,y=d):F=F.next=at,ce.lanes|=vt,Xa|=vt;et=et.next}while(et!==null&&et!==i);if(F===null?y=d:F.next=C,!Qn(d,e.memoizedState)&&(dn=!0,dt&&(s=cr,s!==null)))throw s;e.memoizedState=d,e.baseState=y,e.baseQueue=F,l.lastRenderedState=d}return f===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function zf(e){var i=cn(),s=i.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=e;var l=s.dispatch,f=s.pending,d=i.memoizedState;if(f!==null){s.pending=null;var y=f=f.next;do d=e(d,y.action),y=y.next;while(y!==f);Qn(d,i.memoizedState)||(dn=!0),i.memoizedState=d,i.baseQueue===null&&(i.baseState=d),s.lastRenderedState=d}return[d,l]}function eg(e,i,s){var l=ce,f=cn(),d=Ee;if(d){if(s===void 0)throw Error(a(407));s=s()}else s=i();var y=!Qn((He||f).memoizedState,s);if(y&&(f.memoizedState=s,dn=!0),f=f.queue,Ff(ag.bind(null,l,f,e),[e]),f.getSnapshot!==i||y||hn!==null&&hn.memoizedState.tag&1){if(l.flags|=2048,mr(9,{destroy:void 0},ig.bind(null,l,f,s,i),null),Ye===null)throw Error(a(349));d||(oa&127)!==0||ng(l,i,s)}return s}function ng(e,i,s){e.flags|=16384,e={getSnapshot:i,value:s},i=ce.updateQueue,i===null?(i=ec(),ce.updateQueue=i,i.stores=[e]):(s=i.stores,s===null?i.stores=[e]:s.push(e))}function ig(e,i,s,l){i.value=s,i.getSnapshot=l,sg(i)&&rg(e)}function ag(e,i,s){return s(function(){sg(i)&&rg(e)})}function sg(e){var i=e.getSnapshot;e=e.value;try{var s=i();return!Qn(e,s)}catch{return!0}}function rg(e){var i=_s(e,2);i!==null&&Kn(i,e,2)}function Bf(e){var i=Vn();if(typeof e=="function"){var s=e;if(e=s(),Cs){Ft(!0);try{s()}finally{Ft(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:e},i}function og(e,i,s,l){return e.baseState=s,Pf(e,He,typeof l=="function"?l:la)}function Wy(e,i,s,l,f){if(rc(e))throw Error(a(485));if(e=i.action,e!==null){var d={payload:f,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){d.listeners.push(y)}};B.T!==null?s(!0):d.isTransition=!1,l(d),s=i.pending,s===null?(d.next=i.pending=d,lg(i,d)):(d.next=s.next,i.pending=s.next=d)}}function lg(e,i){var s=i.action,l=i.payload,f=e.state;if(i.isTransition){var d=B.T,y={};B.T=y;try{var C=s(f,l),F=B.S;F!==null&&F(y,C),cg(e,i,C)}catch(et){If(e,i,et)}finally{d!==null&&y.types!==null&&(d.types=y.types),B.T=d}}else try{d=s(f,l),cg(e,i,d)}catch(et){If(e,i,et)}}function cg(e,i,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(l){ug(e,i,l)},function(l){return If(e,i,l)}):ug(e,i,s)}function ug(e,i,s){i.status="fulfilled",i.value=s,fg(i),e.state=s,i=e.pending,i!==null&&(s=i.next,s===i?e.pending=null:(s=s.next,i.next=s,lg(e,s)))}function If(e,i,s){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=s,fg(i),i=i.next;while(i!==l)}e.action=null}function fg(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function hg(e,i){return i}function dg(e,i){if(Ee){var s=Ye.formState;if(s!==null){t:{var l=ce;if(Ee){if(Ze){e:{for(var f=Ze,d=vi;f.nodeType!==8;){if(!d){f=null;break e}if(f=xi(f.nextSibling),f===null){f=null;break e}}d=f.data,f=d==="F!"||d==="F"?f:null}if(f){Ze=xi(f.nextSibling),l=f.data==="F!";break t}}Pa(l)}l=!1}l&&(i=s[0])}}return s=Vn(),s.memoizedState=s.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hg,lastRenderedState:i},s.queue=l,s=Lg.bind(null,ce,l),l.dispatch=s,l=Bf(!1),d=Xf.bind(null,ce,!1,l.queue),l=Vn(),f={state:i,dispatch:null,action:e,pending:null},l.queue=f,s=Wy.bind(null,ce,f,d,s),f.dispatch=s,l.memoizedState=e,[i,s,!1]}function pg(e){var i=cn();return mg(i,He,e)}function mg(e,i,s){if(i=Pf(e,i,hg)[0],e=ic(la)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=Ro(i)}catch(y){throw y===ur?ql:y}else l=i;i=cn();var f=i.queue,d=f.dispatch;return s!==i.memoizedState&&(ce.flags|=2048,mr(9,{destroy:void 0},Yy.bind(null,f,s),null)),[l,d,e]}function Yy(e,i){e.action=i}function gg(e){var i=cn(),s=He;if(s!==null)return mg(i,s,e);cn(),i=i.memoizedState,s=cn();var l=s.queue.dispatch;return s.memoizedState=e,[i,l,!1]}function mr(e,i,s,l){return e={tag:e,create:s,deps:l,inst:i,next:null},i=ce.updateQueue,i===null&&(i=ec(),ce.updateQueue=i),s=i.lastEffect,s===null?i.lastEffect=e.next=e:(l=s.next,s.next=e,e.next=l,i.lastEffect=e),e}function vg(){return cn().memoizedState}function ac(e,i,s,l){var f=Vn();ce.flags|=e,f.memoizedState=mr(1|i,{destroy:void 0},s,l===void 0?null:l)}function sc(e,i,s,l){var f=cn();l=l===void 0?null:l;var d=f.memoizedState.inst;He!==null&&l!==null&&wf(l,He.memoizedState.deps)?f.memoizedState=mr(i,d,s,l):(ce.flags|=e,f.memoizedState=mr(1|i,d,s,l))}function _g(e,i){ac(8390656,8,e,i)}function Ff(e,i){sc(2048,8,e,i)}function qy(e){ce.flags|=4;var i=ce.updateQueue;if(i===null)i=ec(),ce.updateQueue=i,i.events=[e];else{var s=i.events;s===null?i.events=[e]:s.push(e)}}function xg(e){var i=cn().memoizedState;return qy({ref:i,nextImpl:e}),function(){if((Ne&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function yg(e,i){return sc(4,2,e,i)}function Sg(e,i){return sc(4,4,e,i)}function Mg(e,i){if(typeof i=="function"){e=e();var s=i(e);return function(){typeof s=="function"?s():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function Eg(e,i,s){s=s!=null?s.concat([e]):null,sc(4,4,Mg.bind(null,i,e),s)}function Gf(){}function bg(e,i){var s=cn();i=i===void 0?null:i;var l=s.memoizedState;return i!==null&&wf(i,l[1])?l[0]:(s.memoizedState=[e,i],e)}function Tg(e,i){var s=cn();i=i===void 0?null:i;var l=s.memoizedState;if(i!==null&&wf(i,l[1]))return l[0];if(l=e(),Cs){Ft(!0);try{e()}finally{Ft(!1)}}return s.memoizedState=[l,i],l}function Hf(e,i,s){return s===void 0||(oa&1073741824)!==0&&(Se&261930)===0?e.memoizedState=i:(e.memoizedState=s,e=A0(),ce.lanes|=e,Xa|=e,s)}function Ag(e,i,s,l){return Qn(s,i)?s:hr.current!==null?(e=Hf(e,s,l),Qn(e,i)||(dn=!0),e):(oa&42)===0||(oa&1073741824)!==0&&(Se&261930)===0?(dn=!0,e.memoizedState=s):(e=A0(),ce.lanes|=e,Xa|=e,i)}function Cg(e,i,s,l,f){var d=G.p;G.p=d!==0&&8>d?d:8;var y=B.T,C={};B.T=C,Xf(e,!1,i,s);try{var F=f(),et=B.S;if(et!==null&&et(C,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var dt=Vy(F,l);wo(e,i,dt,ai(e))}else wo(e,i,l,ai(e))}catch(vt){wo(e,i,{then:function(){},status:"rejected",reason:vt},ai())}finally{G.p=d,y!==null&&C.types!==null&&(y.types=C.types),B.T=y}}function jy(){}function Vf(e,i,s,l){if(e.tag!==5)throw Error(a(476));var f=Rg(e).queue;Cg(e,f,i,st,s===null?jy:function(){return wg(e),s(l)})}function Rg(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:st,baseState:st,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:st},next:null};var s={};return i.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:la,lastRenderedState:s},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function wg(e){var i=Rg(e);i.next===null&&(i=e.alternate.memoizedState),wo(e,i.next.queue,{},ai())}function kf(){return Ln(Yo)}function Dg(){return cn().memoizedState}function Ug(){return cn().memoizedState}function Zy(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var s=ai();e=Ia(s);var l=Fa(i,e,s);l!==null&&(Kn(l,i,s),bo(l,i,s)),i={cache:_f()},e.payload=i;return}i=i.return}}function Ky(e,i,s){var l=ai();s={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},rc(e)?Ng(i,s):(s=of(e,i,s,l),s!==null&&(Kn(s,e,l),Og(s,i,l)))}function Lg(e,i,s){var l=ai();wo(e,i,s,l)}function wo(e,i,s,l){var f={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null};if(rc(e))Ng(i,f);else{var d=e.alternate;if(e.lanes===0&&(d===null||d.lanes===0)&&(d=i.lastRenderedReducer,d!==null))try{var y=i.lastRenderedState,C=d(y,s);if(f.hasEagerState=!0,f.eagerState=C,Qn(C,y))return Gl(e,i,f,0),Ye===null&&Fl(),!1}catch{}if(s=of(e,i,f,l),s!==null)return Kn(s,e,l),Og(s,i,l),!0}return!1}function Xf(e,i,s,l){if(l={lane:2,revertLane:Mh(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},rc(e)){if(i)throw Error(a(479))}else i=of(e,s,l,2),i!==null&&Kn(i,e,2)}function rc(e){var i=e.alternate;return e===ce||i!==null&&i===ce}function Ng(e,i){dr=$l=!0;var s=e.pending;s===null?i.next=i:(i.next=s.next,s.next=i),e.pending=i}function Og(e,i,s){if((s&4194048)!==0){var l=i.lanes;l&=e.pendingLanes,s|=l,i.lanes=s,io(e,s)}}var Do={readContext:Ln,use:nc,useCallback:an,useContext:an,useEffect:an,useImperativeHandle:an,useLayoutEffect:an,useInsertionEffect:an,useMemo:an,useReducer:an,useRef:an,useState:an,useDebugValue:an,useDeferredValue:an,useTransition:an,useSyncExternalStore:an,useId:an,useHostTransitionStatus:an,useFormState:an,useActionState:an,useOptimistic:an,useMemoCache:an,useCacheRefresh:an};Do.useEffectEvent=an;var Pg={readContext:Ln,use:nc,useCallback:function(e,i){return Vn().memoizedState=[e,i===void 0?null:i],e},useContext:Ln,useEffect:_g,useImperativeHandle:function(e,i,s){s=s!=null?s.concat([e]):null,ac(4194308,4,Mg.bind(null,i,e),s)},useLayoutEffect:function(e,i){return ac(4194308,4,e,i)},useInsertionEffect:function(e,i){ac(4,2,e,i)},useMemo:function(e,i){var s=Vn();i=i===void 0?null:i;var l=e();if(Cs){Ft(!0);try{e()}finally{Ft(!1)}}return s.memoizedState=[l,i],l},useReducer:function(e,i,s){var l=Vn();if(s!==void 0){var f=s(i);if(Cs){Ft(!0);try{s(i)}finally{Ft(!1)}}}else f=i;return l.memoizedState=l.baseState=f,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:f},l.queue=e,e=e.dispatch=Ky.bind(null,ce,e),[l.memoizedState,e]},useRef:function(e){var i=Vn();return e={current:e},i.memoizedState=e},useState:function(e){e=Bf(e);var i=e.queue,s=Lg.bind(null,ce,i);return i.dispatch=s,[e.memoizedState,s]},useDebugValue:Gf,useDeferredValue:function(e,i){var s=Vn();return Hf(s,e,i)},useTransition:function(){var e=Bf(!1);return e=Cg.bind(null,ce,e.queue,!0,!1),Vn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,s){var l=ce,f=Vn();if(Ee){if(s===void 0)throw Error(a(407));s=s()}else{if(s=i(),Ye===null)throw Error(a(349));(Se&127)!==0||ng(l,i,s)}f.memoizedState=s;var d={value:s,getSnapshot:i};return f.queue=d,_g(ag.bind(null,l,d,e),[e]),l.flags|=2048,mr(9,{destroy:void 0},ig.bind(null,l,d,s,i),null),s},useId:function(){var e=Vn(),i=Ye.identifierPrefix;if(Ee){var s=Gi,l=Fi;s=(l&~(1<<32-zt(l)-1)).toString(32)+s,i="_"+i+"R_"+s,s=tc++,0<s&&(i+="H"+s.toString(32)),i+="_"}else s=ky++,i="_"+i+"r_"+s.toString(32)+"_";return e.memoizedState=i},useHostTransitionStatus:kf,useFormState:dg,useActionState:dg,useOptimistic:function(e){var i=Vn();i.memoizedState=i.baseState=e;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=s,i=Xf.bind(null,ce,!0,s),s.dispatch=i,[e,i]},useMemoCache:Of,useCacheRefresh:function(){return Vn().memoizedState=Zy.bind(null,ce)},useEffectEvent:function(e){var i=Vn(),s={impl:e};return i.memoizedState=s,function(){if((Ne&2)!==0)throw Error(a(440));return s.impl.apply(void 0,arguments)}}},Wf={readContext:Ln,use:nc,useCallback:bg,useContext:Ln,useEffect:Ff,useImperativeHandle:Eg,useInsertionEffect:yg,useLayoutEffect:Sg,useMemo:Tg,useReducer:ic,useRef:vg,useState:function(){return ic(la)},useDebugValue:Gf,useDeferredValue:function(e,i){var s=cn();return Ag(s,He.memoizedState,e,i)},useTransition:function(){var e=ic(la)[0],i=cn().memoizedState;return[typeof e=="boolean"?e:Ro(e),i]},useSyncExternalStore:eg,useId:Dg,useHostTransitionStatus:kf,useFormState:pg,useActionState:pg,useOptimistic:function(e,i){var s=cn();return og(s,He,e,i)},useMemoCache:Of,useCacheRefresh:Ug};Wf.useEffectEvent=xg;var zg={readContext:Ln,use:nc,useCallback:bg,useContext:Ln,useEffect:Ff,useImperativeHandle:Eg,useInsertionEffect:yg,useLayoutEffect:Sg,useMemo:Tg,useReducer:zf,useRef:vg,useState:function(){return zf(la)},useDebugValue:Gf,useDeferredValue:function(e,i){var s=cn();return He===null?Hf(s,e,i):Ag(s,He.memoizedState,e,i)},useTransition:function(){var e=zf(la)[0],i=cn().memoizedState;return[typeof e=="boolean"?e:Ro(e),i]},useSyncExternalStore:eg,useId:Dg,useHostTransitionStatus:kf,useFormState:gg,useActionState:gg,useOptimistic:function(e,i){var s=cn();return He!==null?og(s,He,e,i):(s.baseState=e,[e,s.queue.dispatch])},useMemoCache:Of,useCacheRefresh:Ug};zg.useEffectEvent=xg;function Yf(e,i,s,l){i=e.memoizedState,s=s(l,i),s=s==null?i:v({},i,s),e.memoizedState=s,e.lanes===0&&(e.updateQueue.baseState=s)}var qf={enqueueSetState:function(e,i,s){e=e._reactInternals;var l=ai(),f=Ia(l);f.payload=i,s!=null&&(f.callback=s),i=Fa(e,f,l),i!==null&&(Kn(i,e,l),bo(i,e,l))},enqueueReplaceState:function(e,i,s){e=e._reactInternals;var l=ai(),f=Ia(l);f.tag=1,f.payload=i,s!=null&&(f.callback=s),i=Fa(e,f,l),i!==null&&(Kn(i,e,l),bo(i,e,l))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var s=ai(),l=Ia(s);l.tag=2,i!=null&&(l.callback=i),i=Fa(e,l,s),i!==null&&(Kn(i,e,s),bo(i,e,s))}};function Bg(e,i,s,l,f,d,y){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,d,y):i.prototype&&i.prototype.isPureReactComponent?!go(s,l)||!go(f,d):!0}function Ig(e,i,s,l){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==e&&qf.enqueueReplaceState(i,i.state,null)}function Rs(e,i){var s=i;if("ref"in i){s={};for(var l in i)l!=="ref"&&(s[l]=i[l])}if(e=e.defaultProps){s===i&&(s=v({},s));for(var f in e)s[f]===void 0&&(s[f]=e[f])}return s}function Fg(e){Il(e)}function Gg(e){console.error(e)}function Hg(e){Il(e)}function oc(e,i){try{var s=e.onUncaughtError;s(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function Vg(e,i,s){try{var l=e.onCaughtError;l(s.value,{componentStack:s.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function jf(e,i,s){return s=Ia(s),s.tag=3,s.payload={element:null},s.callback=function(){oc(e,i)},s}function kg(e){return e=Ia(e),e.tag=3,e}function Xg(e,i,s,l){var f=s.type.getDerivedStateFromError;if(typeof f=="function"){var d=l.value;e.payload=function(){return f(d)},e.callback=function(){Vg(i,s,l)}}var y=s.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(e.callback=function(){Vg(i,s,l),typeof f!="function"&&(Wa===null?Wa=new Set([this]):Wa.add(this));var C=l.stack;this.componentDidCatch(l.value,{componentStack:C!==null?C:""})})}function Jy(e,i,s,l,f){if(s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=s.alternate,i!==null&&or(i,s,f,!0),s=ti.current,s!==null){switch(s.tag){case 31:case 13:return _i===null?xc():s.alternate===null&&sn===0&&(sn=3),s.flags&=-257,s.flags|=65536,s.lanes=f,l===jl?s.flags|=16384:(i=s.updateQueue,i===null?s.updateQueue=new Set([l]):i.add(l),xh(e,l,f)),!1;case 22:return s.flags|=65536,l===jl?s.flags|=16384:(i=s.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},s.updateQueue=i):(s=i.retryQueue,s===null?i.retryQueue=new Set([l]):s.add(l)),xh(e,l,f)),!1}throw Error(a(435,s.tag))}return xh(e,l,f),xc(),!1}if(Ee)return i=ti.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=f,l!==df&&(e=Error(a(422),{cause:l}),xo(pi(e,s)))):(l!==df&&(i=Error(a(423),{cause:l}),xo(pi(i,s))),e=e.current.alternate,e.flags|=65536,f&=-f,e.lanes|=f,l=pi(l,s),f=jf(e.stateNode,l,f),bf(e,f),sn!==4&&(sn=2)),!1;var d=Error(a(520),{cause:l});if(d=pi(d,s),Io===null?Io=[d]:Io.push(d),sn!==4&&(sn=2),i===null)return!0;l=pi(l,s),s=i;do{switch(s.tag){case 3:return s.flags|=65536,e=f&-f,s.lanes|=e,e=jf(s.stateNode,l,e),bf(s,e),!1;case 1:if(i=s.type,d=s.stateNode,(s.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Wa===null||!Wa.has(d))))return s.flags|=65536,f&=-f,s.lanes|=f,f=kg(f),Xg(f,e,s,l),bf(s,f),!1}s=s.return}while(s!==null);return!1}var Zf=Error(a(461)),dn=!1;function Nn(e,i,s,l){i.child=e===null?jm(i,null,s,l):As(i,e.child,s,l)}function Wg(e,i,s,l,f){s=s.render;var d=i.ref;if("ref"in l){var y={};for(var C in l)C!=="ref"&&(y[C]=l[C])}else y=l;return Ms(i),l=Df(e,i,s,y,d,f),C=Uf(),e!==null&&!dn?(Lf(e,i,f),ca(e,i,f)):(Ee&&C&&ff(i),i.flags|=1,Nn(e,i,l,f),i.child)}function Yg(e,i,s,l,f){if(e===null){var d=s.type;return typeof d=="function"&&!lf(d)&&d.defaultProps===void 0&&s.compare===null?(i.tag=15,i.type=d,qg(e,i,d,l,f)):(e=Vl(s.type,null,l,i,i.mode,f),e.ref=i.ref,e.return=i,i.child=e)}if(d=e.child,!ih(e,f)){var y=d.memoizedProps;if(s=s.compare,s=s!==null?s:go,s(y,l)&&e.ref===i.ref)return ca(e,i,f)}return i.flags|=1,e=ia(d,l),e.ref=i.ref,e.return=i,i.child=e}function qg(e,i,s,l,f){if(e!==null){var d=e.memoizedProps;if(go(d,l)&&e.ref===i.ref)if(dn=!1,i.pendingProps=l=d,ih(e,f))(e.flags&131072)!==0&&(dn=!0);else return i.lanes=e.lanes,ca(e,i,f)}return Kf(e,i,s,l,f)}function jg(e,i,s,l){var f=l.children,d=e!==null?e.memoizedState:null;if(e===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(d=d!==null?d.baseLanes|s:s,e!==null){for(l=i.child=e.child,f=0;l!==null;)f=f|l.lanes|l.childLanes,l=l.sibling;l=f&~d}else l=0,i.child=null;return Zg(e,i,d,s,l)}if((s&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&Yl(i,d!==null?d.cachePool:null),d!==null?Jm(i,d):Af(),Qm(i);else return l=i.lanes=536870912,Zg(e,i,d!==null?d.baseLanes|s:s,s,l)}else d!==null?(Yl(i,d.cachePool),Jm(i,d),Ha(),i.memoizedState=null):(e!==null&&Yl(i,null),Af(),Ha());return Nn(e,i,f,s),i.child}function Uo(e,i){return e!==null&&e.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function Zg(e,i,s,l,f){var d=yf();return d=d===null?null:{parent:fn._currentValue,pool:d},i.memoizedState={baseLanes:s,cachePool:d},e!==null&&Yl(i,null),Af(),Qm(i),e!==null&&or(e,i,l,!0),i.childLanes=f,null}function lc(e,i){return i=uc({mode:i.mode,children:i.children},e.mode),i.ref=e.ref,e.child=i,i.return=e,i}function Kg(e,i,s){return As(i,e.child,null,s),e=lc(i,i.pendingProps),e.flags|=2,ei(i),i.memoizedState=null,e}function Qy(e,i,s){var l=i.pendingProps,f=(i.flags&128)!==0;if(i.flags&=-129,e===null){if(Ee){if(l.mode==="hidden")return e=lc(i,l),i.lanes=536870912,Uo(null,e);if(Rf(i),(e=Ze)?(e=lv(e,vi),e=e!==null&&e.data==="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:Na!==null?{id:Fi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},s=Nm(e),s.return=i,i.child=s,Un=i,Ze=null)):e=null,e===null)throw Pa(i);return i.lanes=536870912,null}return lc(i,l)}var d=e.memoizedState;if(d!==null){var y=d.dehydrated;if(Rf(i),f)if(i.flags&256)i.flags&=-257,i=Kg(e,i,s);else if(i.memoizedState!==null)i.child=e.child,i.flags|=128,i=null;else throw Error(a(558));else if(dn||or(e,i,s,!1),f=(s&e.childLanes)!==0,dn||f){if(l=Ye,l!==null&&(y=Ys(l,s),y!==0&&y!==d.retryLane))throw d.retryLane=y,_s(e,y),Kn(l,e,y),Zf;xc(),i=Kg(e,i,s)}else e=d.treeContext,Ze=xi(y.nextSibling),Un=i,Ee=!0,Oa=null,vi=!1,e!==null&&zm(i,e),i=lc(i,l),i.flags|=4096;return i}return e=ia(e.child,{mode:l.mode,children:l.children}),e.ref=i.ref,i.child=e,e.return=i,e}function cc(e,i){var s=i.ref;if(s===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(e===null||e.ref!==s)&&(i.flags|=4194816)}}function Kf(e,i,s,l,f){return Ms(i),s=Df(e,i,s,l,void 0,f),l=Uf(),e!==null&&!dn?(Lf(e,i,f),ca(e,i,f)):(Ee&&l&&ff(i),i.flags|=1,Nn(e,i,s,f),i.child)}function Jg(e,i,s,l,f,d){return Ms(i),i.updateQueue=null,s=tg(i,l,s,f),$m(e),l=Uf(),e!==null&&!dn?(Lf(e,i,d),ca(e,i,d)):(Ee&&l&&ff(i),i.flags|=1,Nn(e,i,s,d),i.child)}function Qg(e,i,s,l,f){if(Ms(i),i.stateNode===null){var d=ir,y=s.contextType;typeof y=="object"&&y!==null&&(d=Ln(y)),d=new s(l,d),i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,d.updater=qf,i.stateNode=d,d._reactInternals=i,d=i.stateNode,d.props=l,d.state=i.memoizedState,d.refs={},Mf(i),y=s.contextType,d.context=typeof y=="object"&&y!==null?Ln(y):ir,d.state=i.memoizedState,y=s.getDerivedStateFromProps,typeof y=="function"&&(Yf(i,s,y,l),d.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(y=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),y!==d.state&&qf.enqueueReplaceState(d,d.state,null),Ao(i,l,d,f),To(),d.state=i.memoizedState),typeof d.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(e===null){d=i.stateNode;var C=i.memoizedProps,F=Rs(s,C);d.props=F;var et=d.context,dt=s.contextType;y=ir,typeof dt=="object"&&dt!==null&&(y=Ln(dt));var vt=s.getDerivedStateFromProps;dt=typeof vt=="function"||typeof d.getSnapshotBeforeUpdate=="function",C=i.pendingProps!==C,dt||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(C||et!==y)&&Ig(i,d,l,y),Ba=!1;var at=i.memoizedState;d.state=at,Ao(i,l,d,f),To(),et=i.memoizedState,C||at!==et||Ba?(typeof vt=="function"&&(Yf(i,s,vt,l),et=i.memoizedState),(F=Ba||Bg(i,s,F,l,at,et,y))?(dt||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount()),typeof d.componentDidMount=="function"&&(i.flags|=4194308)):(typeof d.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=et),d.props=l,d.state=et,d.context=y,l=F):(typeof d.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{d=i.stateNode,Ef(e,i),y=i.memoizedProps,dt=Rs(s,y),d.props=dt,vt=i.pendingProps,at=d.context,et=s.contextType,F=ir,typeof et=="object"&&et!==null&&(F=Ln(et)),C=s.getDerivedStateFromProps,(et=typeof C=="function"||typeof d.getSnapshotBeforeUpdate=="function")||typeof d.UNSAFE_componentWillReceiveProps!="function"&&typeof d.componentWillReceiveProps!="function"||(y!==vt||at!==F)&&Ig(i,d,l,F),Ba=!1,at=i.memoizedState,d.state=at,Ao(i,l,d,f),To();var ct=i.memoizedState;y!==vt||at!==ct||Ba||e!==null&&e.dependencies!==null&&Xl(e.dependencies)?(typeof C=="function"&&(Yf(i,s,C,l),ct=i.memoizedState),(dt=Ba||Bg(i,s,dt,l,at,ct,F)||e!==null&&e.dependencies!==null&&Xl(e.dependencies))?(et||typeof d.UNSAFE_componentWillUpdate!="function"&&typeof d.componentWillUpdate!="function"||(typeof d.componentWillUpdate=="function"&&d.componentWillUpdate(l,ct,F),typeof d.UNSAFE_componentWillUpdate=="function"&&d.UNSAFE_componentWillUpdate(l,ct,F)),typeof d.componentDidUpdate=="function"&&(i.flags|=4),typeof d.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof d.componentDidUpdate!="function"||y===e.memoizedProps&&at===e.memoizedState||(i.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&at===e.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=ct),d.props=l,d.state=ct,d.context=F,l=dt):(typeof d.componentDidUpdate!="function"||y===e.memoizedProps&&at===e.memoizedState||(i.flags|=4),typeof d.getSnapshotBeforeUpdate!="function"||y===e.memoizedProps&&at===e.memoizedState||(i.flags|=1024),l=!1)}return d=l,cc(e,i),l=(i.flags&128)!==0,d||l?(d=i.stateNode,s=l&&typeof s.getDerivedStateFromError!="function"?null:d.render(),i.flags|=1,e!==null&&l?(i.child=As(i,e.child,null,f),i.child=As(i,null,s,f)):Nn(e,i,s,f),i.memoizedState=d.state,e=i.child):e=ca(e,i,f),e}function $g(e,i,s,l){return ys(),i.flags|=256,Nn(e,i,s,l),i.child}var Jf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qf(e){return{baseLanes:e,cachePool:Vm()}}function $f(e,i,s){return e=e!==null?e.childLanes&~s:0,i&&(e|=ii),e}function t0(e,i,s){var l=i.pendingProps,f=!1,d=(i.flags&128)!==0,y;if((y=d)||(y=e!==null&&e.memoizedState===null?!1:(ln.current&2)!==0),y&&(f=!0,i.flags&=-129),y=(i.flags&32)!==0,i.flags&=-33,e===null){if(Ee){if(f?Ga(i):Ha(),(e=Ze)?(e=lv(e,vi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:Na!==null?{id:Fi,overflow:Gi}:null,retryLane:536870912,hydrationErrors:null},s=Nm(e),s.return=i,i.child=s,Un=i,Ze=null)):e=null,e===null)throw Pa(i);return Ph(e)?i.lanes=32:i.lanes=536870912,null}var C=l.children;return l=l.fallback,f?(Ha(),f=i.mode,C=uc({mode:"hidden",children:C},f),l=xs(l,f,s,null),C.return=i,l.return=i,C.sibling=l,i.child=C,l=i.child,l.memoizedState=Qf(s),l.childLanes=$f(e,y,s),i.memoizedState=Jf,Uo(null,l)):(Ga(i),th(i,C))}var F=e.memoizedState;if(F!==null&&(C=F.dehydrated,C!==null)){if(d)i.flags&256?(Ga(i),i.flags&=-257,i=eh(e,i,s)):i.memoizedState!==null?(Ha(),i.child=e.child,i.flags|=128,i=null):(Ha(),C=l.fallback,f=i.mode,l=uc({mode:"visible",children:l.children},f),C=xs(C,f,s,null),C.flags|=2,l.return=i,C.return=i,l.sibling=C,i.child=l,As(i,e.child,null,s),l=i.child,l.memoizedState=Qf(s),l.childLanes=$f(e,y,s),i.memoizedState=Jf,i=Uo(null,l));else if(Ga(i),Ph(C)){if(y=C.nextSibling&&C.nextSibling.dataset,y)var et=y.dgst;y=et,l=Error(a(419)),l.stack="",l.digest=y,xo({value:l,source:null,stack:null}),i=eh(e,i,s)}else if(dn||or(e,i,s,!1),y=(s&e.childLanes)!==0,dn||y){if(y=Ye,y!==null&&(l=Ys(y,s),l!==0&&l!==F.retryLane))throw F.retryLane=l,_s(e,l),Kn(y,e,l),Zf;Oh(C)||xc(),i=eh(e,i,s)}else Oh(C)?(i.flags|=192,i.child=e.child,i=null):(e=F.treeContext,Ze=xi(C.nextSibling),Un=i,Ee=!0,Oa=null,vi=!1,e!==null&&zm(i,e),i=th(i,l.children),i.flags|=4096);return i}return f?(Ha(),C=l.fallback,f=i.mode,F=e.child,et=F.sibling,l=ia(F,{mode:"hidden",children:l.children}),l.subtreeFlags=F.subtreeFlags&65011712,et!==null?C=ia(et,C):(C=xs(C,f,s,null),C.flags|=2),C.return=i,l.return=i,l.sibling=C,i.child=l,Uo(null,l),l=i.child,C=e.child.memoizedState,C===null?C=Qf(s):(f=C.cachePool,f!==null?(F=fn._currentValue,f=f.parent!==F?{parent:F,pool:F}:f):f=Vm(),C={baseLanes:C.baseLanes|s,cachePool:f}),l.memoizedState=C,l.childLanes=$f(e,y,s),i.memoizedState=Jf,Uo(e.child,l)):(Ga(i),s=e.child,e=s.sibling,s=ia(s,{mode:"visible",children:l.children}),s.return=i,s.sibling=null,e!==null&&(y=i.deletions,y===null?(i.deletions=[e],i.flags|=16):y.push(e)),i.child=s,i.memoizedState=null,s)}function th(e,i){return i=uc({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function uc(e,i){return e=$n(22,e,null,i),e.lanes=0,e}function eh(e,i,s){return As(i,e.child,null,s),e=th(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function e0(e,i,s){e.lanes|=i;var l=e.alternate;l!==null&&(l.lanes|=i),gf(e.return,i,s)}function nh(e,i,s,l,f,d){var y=e.memoizedState;y===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:f,treeForkCount:d}:(y.isBackwards=i,y.rendering=null,y.renderingStartTime=0,y.last=l,y.tail=s,y.tailMode=f,y.treeForkCount=d)}function n0(e,i,s){var l=i.pendingProps,f=l.revealOrder,d=l.tail;l=l.children;var y=ln.current,C=(y&2)!==0;if(C?(y=y&1|2,i.flags|=128):y&=1,gt(ln,y),Nn(e,i,l,s),l=Ee?_o:0,!C&&e!==null&&(e.flags&128)!==0)t:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&e0(e,s,i);else if(e.tag===19)e0(e,s,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break t;for(;e.sibling===null;){if(e.return===null||e.return===i)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(f){case"forwards":for(s=i.child,f=null;s!==null;)e=s.alternate,e!==null&&Ql(e)===null&&(f=s),s=s.sibling;s=f,s===null?(f=i.child,i.child=null):(f=s.sibling,s.sibling=null),nh(i,!1,f,s,d,l);break;case"backwards":case"unstable_legacy-backwards":for(s=null,f=i.child,i.child=null;f!==null;){if(e=f.alternate,e!==null&&Ql(e)===null){i.child=f;break}e=f.sibling,f.sibling=s,s=f,f=e}nh(i,!0,s,null,d,l);break;case"together":nh(i,!1,null,null,void 0,l);break;default:i.memoizedState=null}return i.child}function ca(e,i,s){if(e!==null&&(i.dependencies=e.dependencies),Xa|=i.lanes,(s&i.childLanes)===0)if(e!==null){if(or(e,i,s,!1),(s&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(a(153));if(i.child!==null){for(e=i.child,s=ia(e,e.pendingProps),i.child=s,s.return=i;e.sibling!==null;)e=e.sibling,s=s.sibling=ia(e,e.pendingProps),s.return=i;s.sibling=null}return i.child}function ih(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&Xl(e)))}function $y(e,i,s){switch(i.tag){case 3:Dt(i,i.stateNode.containerInfo),za(i,fn,e.memoizedState.cache),ys();break;case 27:case 5:Vt(i);break;case 4:Dt(i,i.stateNode.containerInfo);break;case 10:za(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,Rf(i),null;break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(Ga(i),i.flags|=128,null):(s&i.child.childLanes)!==0?t0(e,i,s):(Ga(i),e=ca(e,i,s),e!==null?e.sibling:null);Ga(i);break;case 19:var f=(e.flags&128)!==0;if(l=(s&i.childLanes)!==0,l||(or(e,i,s,!1),l=(s&i.childLanes)!==0),f){if(l)return n0(e,i,s);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),gt(ln,ln.current),l)break;return null;case 22:return i.lanes=0,jg(e,i,s,i.pendingProps);case 24:za(i,fn,e.memoizedState.cache)}return ca(e,i,s)}function i0(e,i,s){if(e!==null)if(e.memoizedProps!==i.pendingProps)dn=!0;else{if(!ih(e,s)&&(i.flags&128)===0)return dn=!1,$y(e,i,s);dn=(e.flags&131072)!==0}else dn=!1,Ee&&(i.flags&1048576)!==0&&Pm(i,_o,i.index);switch(i.lanes=0,i.tag){case 16:t:{var l=i.pendingProps;if(e=bs(i.elementType),i.type=e,typeof e=="function")lf(e)?(l=Rs(e,l),i.tag=1,i=Qg(null,i,e,l,s)):(i.tag=0,i=Kf(null,i,e,l,s));else{if(e!=null){var f=e.$$typeof;if(f===w){i.tag=11,i=Wg(null,i,e,l,s);break t}else if(f===N){i.tag=14,i=Yg(null,i,e,l,s);break t}}throw i=ut(e)||e,Error(a(306,i,""))}}return i;case 0:return Kf(e,i,i.type,i.pendingProps,s);case 1:return l=i.type,f=Rs(l,i.pendingProps),Qg(e,i,l,f,s);case 3:t:{if(Dt(i,i.stateNode.containerInfo),e===null)throw Error(a(387));l=i.pendingProps;var d=i.memoizedState;f=d.element,Ef(e,i),Ao(i,l,null,s);var y=i.memoizedState;if(l=y.cache,za(i,fn,l),l!==d.cache&&vf(i,[fn],s,!0),To(),l=y.element,d.isDehydrated)if(d={element:l,isDehydrated:!1,cache:y.cache},i.updateQueue.baseState=d,i.memoizedState=d,i.flags&256){i=$g(e,i,l,s);break t}else if(l!==f){f=pi(Error(a(424)),i),xo(f),i=$g(e,i,l,s);break t}else for(e=i.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ze=xi(e.firstChild),Un=i,Ee=!0,Oa=null,vi=!0,s=jm(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling;else{if(ys(),l===f){i=ca(e,i,s);break t}Nn(e,i,l,s)}i=i.child}return i;case 26:return cc(e,i),e===null?(s=pv(i.type,null,i.pendingProps,null))?i.memoizedState=s:Ee||(s=i.type,e=i.pendingProps,l=Ac(rt.current).createElement(s),l[un]=i,l[Tn]=e,On(l,s,e),R(l),i.stateNode=l):i.memoizedState=pv(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return Vt(i),e===null&&Ee&&(l=i.stateNode=fv(i.type,i.pendingProps,rt.current),Un=i,vi=!0,f=Ze,Za(i.type)?(zh=f,Ze=xi(l.firstChild)):Ze=f),Nn(e,i,i.pendingProps.children,s),cc(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&Ee&&((f=l=Ze)&&(l=wS(l,i.type,i.pendingProps,vi),l!==null?(i.stateNode=l,Un=i,Ze=xi(l.firstChild),vi=!1,f=!0):f=!1),f||Pa(i)),Vt(i),f=i.type,d=i.pendingProps,y=e!==null?e.memoizedProps:null,l=d.children,Uh(f,d)?l=null:y!==null&&Uh(f,y)&&(i.flags|=32),i.memoizedState!==null&&(f=Df(e,i,Xy,null,null,s),Yo._currentValue=f),cc(e,i),Nn(e,i,l,s),i.child;case 6:return e===null&&Ee&&((e=s=Ze)&&(s=DS(s,i.pendingProps,vi),s!==null?(i.stateNode=s,Un=i,Ze=null,e=!0):e=!1),e||Pa(i)),null;case 13:return t0(e,i,s);case 4:return Dt(i,i.stateNode.containerInfo),l=i.pendingProps,e===null?i.child=As(i,null,l,s):Nn(e,i,l,s),i.child;case 11:return Wg(e,i,i.type,i.pendingProps,s);case 7:return Nn(e,i,i.pendingProps,s),i.child;case 8:return Nn(e,i,i.pendingProps.children,s),i.child;case 12:return Nn(e,i,i.pendingProps.children,s),i.child;case 10:return l=i.pendingProps,za(i,i.type,l.value),Nn(e,i,l.children,s),i.child;case 9:return f=i.type._context,l=i.pendingProps.children,Ms(i),f=Ln(f),l=l(f),i.flags|=1,Nn(e,i,l,s),i.child;case 14:return Yg(e,i,i.type,i.pendingProps,s);case 15:return qg(e,i,i.type,i.pendingProps,s);case 19:return n0(e,i,s);case 31:return Qy(e,i,s);case 22:return jg(e,i,s,i.pendingProps);case 24:return Ms(i),l=Ln(fn),e===null?(f=yf(),f===null&&(f=Ye,d=_f(),f.pooledCache=d,d.refCount++,d!==null&&(f.pooledCacheLanes|=s),f=d),i.memoizedState={parent:l,cache:f},Mf(i),za(i,fn,f)):((e.lanes&s)!==0&&(Ef(e,i),Ao(i,null,null,s),To()),f=e.memoizedState,d=i.memoizedState,f.parent!==l?(f={parent:l,cache:l},i.memoizedState=f,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=f),za(i,fn,l)):(l=d.cache,za(i,fn,l),l!==f.cache&&vf(i,[fn],s,!0))),Nn(e,i,i.pendingProps.children,s),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function ua(e){e.flags|=4}function ah(e,i,s,l,f){if((i=(e.mode&32)!==0)&&(i=!1),i){if(e.flags|=16777216,(f&335544128)===f)if(e.stateNode.complete)e.flags|=8192;else if(D0())e.flags|=8192;else throw Ts=jl,Sf}else e.flags&=-16777217}function a0(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!xv(i))if(D0())e.flags|=8192;else throw Ts=jl,Sf}function fc(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?ze():536870912,e.lanes|=i,xr|=i)}function Lo(e,i){if(!Ee)switch(e.tailMode){case"hidden":i=e.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?e.tail=null:s.sibling=null;break;case"collapsed":s=e.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function Ke(e){var i=e.alternate!==null&&e.alternate.child===e.child,s=0,l=0;if(i)for(var f=e.child;f!==null;)s|=f.lanes|f.childLanes,l|=f.subtreeFlags&65011712,l|=f.flags&65011712,f.return=e,f=f.sibling;else for(f=e.child;f!==null;)s|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=e,f=f.sibling;return e.subtreeFlags|=l,e.childLanes=s,i}function tS(e,i,s){var l=i.pendingProps;switch(hf(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(i),null;case 1:return Ke(i),null;case 3:return s=i.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),ra(fn),Wt(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(e===null||e.child===null)&&(rr(i)?ua(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,pf())),Ke(i),null;case 26:var f=i.type,d=i.memoizedState;return e===null?(ua(i),d!==null?(Ke(i),a0(i,d)):(Ke(i),ah(i,f,null,l,s))):d?d!==e.memoizedState?(ua(i),Ke(i),a0(i,d)):(Ke(i),i.flags&=-16777217):(e=e.memoizedProps,e!==l&&ua(i),Ke(i),ah(i,f,e,l,s)),null;case 27:if(ge(i),s=rt.current,f=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ua(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return Ke(i),null}e=Et.current,rr(i)?Bm(i):(e=fv(f,l,s),i.stateNode=e,ua(i))}return Ke(i),null;case 5:if(ge(i),f=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==l&&ua(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return Ke(i),null}if(d=Et.current,rr(i))Bm(i);else{var y=Ac(rt.current);switch(d){case 1:d=y.createElementNS("http://www.w3.org/2000/svg",f);break;case 2:d=y.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;default:switch(f){case"svg":d=y.createElementNS("http://www.w3.org/2000/svg",f);break;case"math":d=y.createElementNS("http://www.w3.org/1998/Math/MathML",f);break;case"script":d=y.createElement("div"),d.innerHTML="<script><\/script>",d=d.removeChild(d.firstChild);break;case"select":d=typeof l.is=="string"?y.createElement("select",{is:l.is}):y.createElement("select"),l.multiple?d.multiple=!0:l.size&&(d.size=l.size);break;default:d=typeof l.is=="string"?y.createElement(f,{is:l.is}):y.createElement(f)}}d[un]=i,d[Tn]=l;t:for(y=i.child;y!==null;){if(y.tag===5||y.tag===6)d.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===i)break t;for(;y.sibling===null;){if(y.return===null||y.return===i)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}i.stateNode=d;t:switch(On(d,f,l),f){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break t;case"img":l=!0;break t;default:l=!1}l&&ua(i)}}return Ke(i),ah(i,i.type,e===null?null:e.memoizedProps,i.pendingProps,s),null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==l&&ua(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(e=rt.current,rr(i)){if(e=i.stateNode,s=i.memoizedProps,l=null,f=Un,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}e[un]=i,e=!!(e.nodeValue===s||l!==null&&l.suppressHydrationWarning===!0||tv(e.nodeValue,s)),e||Pa(i,!0)}else e=Ac(e).createTextNode(l),e[un]=i,i.stateNode=e}return Ke(i),null;case 31:if(s=i.memoizedState,e===null||e.memoizedState!==null){if(l=rr(i),s!==null){if(e===null){if(!l)throw Error(a(318));if(e=i.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(a(557));e[un]=i}else ys(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Ke(i),e=!1}else s=pf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),e=!0;if(!e)return i.flags&256?(ei(i),i):(ei(i),null);if((i.flags&128)!==0)throw Error(a(558))}return Ke(i),null;case 13:if(l=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(f=rr(i),l!==null&&l.dehydrated!==null){if(e===null){if(!f)throw Error(a(318));if(f=i.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(a(317));f[un]=i}else ys(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Ke(i),f=!1}else f=pf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=f),f=!0;if(!f)return i.flags&256?(ei(i),i):(ei(i),null)}return ei(i),(i.flags&128)!==0?(i.lanes=s,i):(s=l!==null,e=e!==null&&e.memoizedState!==null,s&&(l=i.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool),d=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(d=l.memoizedState.cachePool.pool),d!==f&&(l.flags|=2048)),s!==e&&s&&(i.child.flags|=8192),fc(i,i.updateQueue),Ke(i),null);case 4:return Wt(),e===null&&Ah(i.stateNode.containerInfo),Ke(i),null;case 10:return ra(i.type),Ke(i),null;case 19:if(nt(ln),l=i.memoizedState,l===null)return Ke(i),null;if(f=(i.flags&128)!==0,d=l.rendering,d===null)if(f)Lo(l,!1);else{if(sn!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(d=Ql(e),d!==null){for(i.flags|=128,Lo(l,!1),e=d.updateQueue,i.updateQueue=e,fc(i,e),i.subtreeFlags=0,e=s,s=i.child;s!==null;)Lm(s,e),s=s.sibling;return gt(ln,ln.current&1|2),Ee&&aa(i,l.treeForkCount),i.child}e=e.sibling}l.tail!==null&&b()>gc&&(i.flags|=128,f=!0,Lo(l,!1),i.lanes=4194304)}else{if(!f)if(e=Ql(d),e!==null){if(i.flags|=128,f=!0,e=e.updateQueue,i.updateQueue=e,fc(i,e),Lo(l,!0),l.tail===null&&l.tailMode==="hidden"&&!d.alternate&&!Ee)return Ke(i),null}else 2*b()-l.renderingStartTime>gc&&s!==536870912&&(i.flags|=128,f=!0,Lo(l,!1),i.lanes=4194304);l.isBackwards?(d.sibling=i.child,i.child=d):(e=l.last,e!==null?e.sibling=d:i.child=d,l.last=d)}return l.tail!==null?(e=l.tail,l.rendering=e,l.tail=e.sibling,l.renderingStartTime=b(),e.sibling=null,s=ln.current,gt(ln,f?s&1|2:s&1),Ee&&aa(i,l.treeForkCount),e):(Ke(i),null);case 22:case 23:return ei(i),Cf(),l=i.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(s&536870912)!==0&&(i.flags&128)===0&&(Ke(i),i.subtreeFlags&6&&(i.flags|=8192)):Ke(i),s=i.updateQueue,s!==null&&fc(i,s.retryQueue),s=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==s&&(i.flags|=2048),e!==null&&nt(Es),null;case 24:return s=null,e!==null&&(s=e.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),ra(fn),Ke(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function eS(e,i){switch(hf(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return ra(fn),Wt(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return ge(i),null;case 31:if(i.memoizedState!==null){if(ei(i),i.alternate===null)throw Error(a(340));ys()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 13:if(ei(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(a(340));ys()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return nt(ln),null;case 4:return Wt(),null;case 10:return ra(i.type),null;case 22:case 23:return ei(i),Cf(),e!==null&&nt(Es),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return ra(fn),null;case 25:return null;default:return null}}function s0(e,i){switch(hf(i),i.tag){case 3:ra(fn),Wt();break;case 26:case 27:case 5:ge(i);break;case 4:Wt();break;case 31:i.memoizedState!==null&&ei(i);break;case 13:ei(i);break;case 19:nt(ln);break;case 10:ra(i.type);break;case 22:case 23:ei(i),Cf(),e!==null&&nt(Es);break;case 24:ra(fn)}}function No(e,i){try{var s=i.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var f=l.next;s=f;do{if((s.tag&e)===e){l=void 0;var d=s.create,y=s.inst;l=d(),y.destroy=l}s=s.next}while(s!==f)}}catch(C){Fe(i,i.return,C)}}function Va(e,i,s){try{var l=i.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var d=f.next;l=d;do{if((l.tag&e)===e){var y=l.inst,C=y.destroy;if(C!==void 0){y.destroy=void 0,f=i;var F=s,et=C;try{et()}catch(dt){Fe(f,F,dt)}}}l=l.next}while(l!==d)}}catch(dt){Fe(i,i.return,dt)}}function r0(e){var i=e.updateQueue;if(i!==null){var s=e.stateNode;try{Km(i,s)}catch(l){Fe(e,e.return,l)}}}function o0(e,i,s){s.props=Rs(e.type,e.memoizedProps),s.state=e.memoizedState;try{s.componentWillUnmount()}catch(l){Fe(e,i,l)}}function Oo(e,i){try{var s=e.ref;if(s!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof s=="function"?e.refCleanup=s(l):s.current=l}}catch(f){Fe(e,i,f)}}function Hi(e,i){var s=e.ref,l=e.refCleanup;if(s!==null)if(typeof l=="function")try{l()}catch(f){Fe(e,i,f)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(f){Fe(e,i,f)}else s.current=null}function l0(e){var i=e.type,s=e.memoizedProps,l=e.stateNode;try{t:switch(i){case"button":case"input":case"select":case"textarea":s.autoFocus&&l.focus();break t;case"img":s.src?l.src=s.src:s.srcSet&&(l.srcset=s.srcSet)}}catch(f){Fe(e,e.return,f)}}function sh(e,i,s){try{var l=e.stateNode;ES(l,e.type,s,i),l[Tn]=i}catch(f){Fe(e,e.return,f)}}function c0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Za(e.type)||e.tag===4}function rh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||c0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Za(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function oh(e,i,s){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(e,i):(i=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,i.appendChild(e),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=ea));else if(l!==4&&(l===27&&Za(e.type)&&(s=e.stateNode,i=null),e=e.child,e!==null))for(oh(e,i,s),e=e.sibling;e!==null;)oh(e,i,s),e=e.sibling}function hc(e,i,s){var l=e.tag;if(l===5||l===6)e=e.stateNode,i?s.insertBefore(e,i):s.appendChild(e);else if(l!==4&&(l===27&&Za(e.type)&&(s=e.stateNode),e=e.child,e!==null))for(hc(e,i,s),e=e.sibling;e!==null;)hc(e,i,s),e=e.sibling}function u0(e){var i=e.stateNode,s=e.memoizedProps;try{for(var l=e.type,f=i.attributes;f.length;)i.removeAttributeNode(f[0]);On(i,l,s),i[un]=e,i[Tn]=s}catch(d){Fe(e,e.return,d)}}var fa=!1,pn=!1,lh=!1,f0=typeof WeakSet=="function"?WeakSet:Set,Sn=null;function nS(e,i){if(e=e.containerInfo,wh=Nc,e=Em(e),tf(e)){if("selectionStart"in e)var s={start:e.selectionStart,end:e.selectionEnd};else t:{s=(s=e.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var f=l.anchorOffset,d=l.focusNode;l=l.focusOffset;try{s.nodeType,d.nodeType}catch{s=null;break t}var y=0,C=-1,F=-1,et=0,dt=0,vt=e,at=null;e:for(;;){for(var ct;vt!==s||f!==0&&vt.nodeType!==3||(C=y+f),vt!==d||l!==0&&vt.nodeType!==3||(F=y+l),vt.nodeType===3&&(y+=vt.nodeValue.length),(ct=vt.firstChild)!==null;)at=vt,vt=ct;for(;;){if(vt===e)break e;if(at===s&&++et===f&&(C=y),at===d&&++dt===l&&(F=y),(ct=vt.nextSibling)!==null)break;vt=at,at=vt.parentNode}vt=ct}s=C===-1||F===-1?null:{start:C,end:F}}else s=null}s=s||{start:0,end:0}}else s=null;for(Dh={focusedElem:e,selectionRange:s},Nc=!1,Sn=i;Sn!==null;)if(i=Sn,e=i.child,(i.subtreeFlags&1028)!==0&&e!==null)e.return=i,Sn=e;else for(;Sn!==null;){switch(i=Sn,d=i.alternate,e=i.flags,i.tag){case 0:if((e&4)!==0&&(e=i.updateQueue,e=e!==null?e.events:null,e!==null))for(s=0;s<e.length;s++)f=e[s],f.ref.impl=f.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&d!==null){e=void 0,s=i,f=d.memoizedProps,d=d.memoizedState,l=s.stateNode;try{var Xt=Rs(s.type,f);e=l.getSnapshotBeforeUpdate(Xt,d),l.__reactInternalSnapshotBeforeUpdate=e}catch(ne){Fe(s,s.return,ne)}}break;case 3:if((e&1024)!==0){if(e=i.stateNode.containerInfo,s=e.nodeType,s===9)Nh(e);else if(s===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Nh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(a(163))}if(e=i.sibling,e!==null){e.return=i.return,Sn=e;break}Sn=i.return}}function h0(e,i,s){var l=s.flags;switch(s.tag){case 0:case 11:case 15:da(e,s),l&4&&No(5,s);break;case 1:if(da(e,s),l&4)if(e=s.stateNode,i===null)try{e.componentDidMount()}catch(y){Fe(s,s.return,y)}else{var f=Rs(s.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(f,i,e.__reactInternalSnapshotBeforeUpdate)}catch(y){Fe(s,s.return,y)}}l&64&&r0(s),l&512&&Oo(s,s.return);break;case 3:if(da(e,s),l&64&&(e=s.updateQueue,e!==null)){if(i=null,s.child!==null)switch(s.child.tag){case 27:case 5:i=s.child.stateNode;break;case 1:i=s.child.stateNode}try{Km(e,i)}catch(y){Fe(s,s.return,y)}}break;case 27:i===null&&l&4&&u0(s);case 26:case 5:da(e,s),i===null&&l&4&&l0(s),l&512&&Oo(s,s.return);break;case 12:da(e,s);break;case 31:da(e,s),l&4&&m0(e,s);break;case 13:da(e,s),l&4&&g0(e,s),l&64&&(e=s.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(s=fS.bind(null,s),US(e,s))));break;case 22:if(l=s.memoizedState!==null||fa,!l){i=i!==null&&i.memoizedState!==null||pn,f=fa;var d=pn;fa=l,(pn=i)&&!d?pa(e,s,(s.subtreeFlags&8772)!==0):da(e,s),fa=f,pn=d}break;case 30:break;default:da(e,s)}}function d0(e){var i=e.alternate;i!==null&&(e.alternate=null,d0(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&oo(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var $e=null,Yn=!1;function ha(e,i,s){for(s=s.child;s!==null;)p0(e,i,s),s=s.sibling}function p0(e,i,s){if(Tt&&typeof Tt.onCommitFiberUnmount=="function")try{Tt.onCommitFiberUnmount(bt,s)}catch{}switch(s.tag){case 26:pn||Hi(s,i),ha(e,i,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:pn||Hi(s,i);var l=$e,f=Yn;Za(s.type)&&($e=s.stateNode,Yn=!1),ha(e,i,s),ko(s.stateNode),$e=l,Yn=f;break;case 5:pn||Hi(s,i);case 6:if(l=$e,f=Yn,$e=null,ha(e,i,s),$e=l,Yn=f,$e!==null)if(Yn)try{($e.nodeType===9?$e.body:$e.nodeName==="HTML"?$e.ownerDocument.body:$e).removeChild(s.stateNode)}catch(d){Fe(s,i,d)}else try{$e.removeChild(s.stateNode)}catch(d){Fe(s,i,d)}break;case 18:$e!==null&&(Yn?(e=$e,rv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,s.stateNode),Cr(e)):rv($e,s.stateNode));break;case 4:l=$e,f=Yn,$e=s.stateNode.containerInfo,Yn=!0,ha(e,i,s),$e=l,Yn=f;break;case 0:case 11:case 14:case 15:Va(2,s,i),pn||Va(4,s,i),ha(e,i,s);break;case 1:pn||(Hi(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"&&o0(s,i,l)),ha(e,i,s);break;case 21:ha(e,i,s);break;case 22:pn=(l=pn)||s.memoizedState!==null,ha(e,i,s),pn=l;break;default:ha(e,i,s)}}function m0(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Cr(e)}catch(s){Fe(i,i.return,s)}}}function g0(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Cr(e)}catch(s){Fe(i,i.return,s)}}function iS(e){switch(e.tag){case 31:case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new f0),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new f0),i;default:throw Error(a(435,e.tag))}}function dc(e,i){var s=iS(e);i.forEach(function(l){if(!s.has(l)){s.add(l);var f=hS.bind(null,e,l);l.then(f,f)}})}function qn(e,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var f=s[l],d=e,y=i,C=y;t:for(;C!==null;){switch(C.tag){case 27:if(Za(C.type)){$e=C.stateNode,Yn=!1;break t}break;case 5:$e=C.stateNode,Yn=!1;break t;case 3:case 4:$e=C.stateNode.containerInfo,Yn=!0;break t}C=C.return}if($e===null)throw Error(a(160));p0(d,y,f),$e=null,Yn=!1,d=f.alternate,d!==null&&(d.return=null),f.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)v0(i,e),i=i.sibling}var wi=null;function v0(e,i){var s=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:qn(i,e),jn(e),l&4&&(Va(3,e,e.return),No(3,e),Va(5,e,e.return));break;case 1:qn(i,e),jn(e),l&512&&(pn||s===null||Hi(s,s.return)),l&64&&fa&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(s=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=s===null?l:s.concat(l))));break;case 26:var f=wi;if(qn(i,e),jn(e),l&512&&(pn||s===null||Hi(s,s.return)),l&4){var d=s!==null?s.memoizedState:null;if(l=e.memoizedState,s===null)if(l===null)if(e.stateNode===null){t:{l=e.type,s=e.memoizedProps,f=f.ownerDocument||f;e:switch(l){case"title":d=f.getElementsByTagName("title")[0],(!d||d[ds]||d[un]||d.namespaceURI==="http://www.w3.org/2000/svg"||d.hasAttribute("itemprop"))&&(d=f.createElement(l),f.head.insertBefore(d,f.querySelector("head > title"))),On(d,l,s),d[un]=e,R(d),l=d;break t;case"link":var y=vv("link","href",f).get(l+(s.href||""));if(y){for(var C=0;C<y.length;C++)if(d=y[C],d.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&d.getAttribute("rel")===(s.rel==null?null:s.rel)&&d.getAttribute("title")===(s.title==null?null:s.title)&&d.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){y.splice(C,1);break e}}d=f.createElement(l),On(d,l,s),f.head.appendChild(d);break;case"meta":if(y=vv("meta","content",f).get(l+(s.content||""))){for(C=0;C<y.length;C++)if(d=y[C],d.getAttribute("content")===(s.content==null?null:""+s.content)&&d.getAttribute("name")===(s.name==null?null:s.name)&&d.getAttribute("property")===(s.property==null?null:s.property)&&d.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&d.getAttribute("charset")===(s.charSet==null?null:s.charSet)){y.splice(C,1);break e}}d=f.createElement(l),On(d,l,s),f.head.appendChild(d);break;default:throw Error(a(468,l))}d[un]=e,R(d),l=d}e.stateNode=l}else _v(f,e.type,e.stateNode);else e.stateNode=gv(f,l,e.memoizedProps);else d!==l?(d===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):d.count--,l===null?_v(f,e.type,e.stateNode):gv(f,l,e.memoizedProps)):l===null&&e.stateNode!==null&&sh(e,e.memoizedProps,s.memoizedProps)}break;case 27:qn(i,e),jn(e),l&512&&(pn||s===null||Hi(s,s.return)),s!==null&&l&4&&sh(e,e.memoizedProps,s.memoizedProps);break;case 5:if(qn(i,e),jn(e),l&512&&(pn||s===null||Hi(s,s.return)),e.flags&32){f=e.stateNode;try{vn(f,"")}catch(Xt){Fe(e,e.return,Xt)}}l&4&&e.stateNode!=null&&(f=e.memoizedProps,sh(e,f,s!==null?s.memoizedProps:f)),l&1024&&(lh=!0);break;case 6:if(qn(i,e),jn(e),l&4){if(e.stateNode===null)throw Error(a(162));l=e.memoizedProps,s=e.stateNode;try{s.nodeValue=l}catch(Xt){Fe(e,e.return,Xt)}}break;case 3:if(wc=null,f=wi,wi=Cc(i.containerInfo),qn(i,e),wi=f,jn(e),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Cr(i.containerInfo)}catch(Xt){Fe(e,e.return,Xt)}lh&&(lh=!1,_0(e));break;case 4:l=wi,wi=Cc(e.stateNode.containerInfo),qn(i,e),jn(e),wi=l;break;case 12:qn(i,e),jn(e);break;case 31:qn(i,e),jn(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,dc(e,l)));break;case 13:qn(i,e),jn(e),e.child.flags&8192&&e.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(mc=b()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,dc(e,l)));break;case 22:f=e.memoizedState!==null;var F=s!==null&&s.memoizedState!==null,et=fa,dt=pn;if(fa=et||f,pn=dt||F,qn(i,e),pn=dt,fa=et,jn(e),l&8192)t:for(i=e.stateNode,i._visibility=f?i._visibility&-2:i._visibility|1,f&&(s===null||F||fa||pn||ws(e)),s=null,i=e;;){if(i.tag===5||i.tag===26){if(s===null){F=s=i;try{if(d=F.stateNode,f)y=d.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none";else{C=F.stateNode;var vt=F.memoizedProps.style,at=vt!=null&&vt.hasOwnProperty("display")?vt.display:null;C.style.display=at==null||typeof at=="boolean"?"":(""+at).trim()}}catch(Xt){Fe(F,F.return,Xt)}}}else if(i.tag===6){if(s===null){F=i;try{F.stateNode.nodeValue=f?"":F.memoizedProps}catch(Xt){Fe(F,F.return,Xt)}}}else if(i.tag===18){if(s===null){F=i;try{var ct=F.stateNode;f?ov(ct,!0):ov(F.stateNode,!1)}catch(Xt){Fe(F,F.return,Xt)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===e)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break t;for(;i.sibling===null;){if(i.return===null||i.return===e)break t;s===i&&(s=null),i=i.return}s===i&&(s=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=e.updateQueue,l!==null&&(s=l.retryQueue,s!==null&&(l.retryQueue=null,dc(e,s))));break;case 19:qn(i,e),jn(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,dc(e,l)));break;case 30:break;case 21:break;default:qn(i,e),jn(e)}}function jn(e){var i=e.flags;if(i&2){try{for(var s,l=e.return;l!==null;){if(c0(l)){s=l;break}l=l.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var f=s.stateNode,d=rh(e);hc(e,d,f);break;case 5:var y=s.stateNode;s.flags&32&&(vn(y,""),s.flags&=-33);var C=rh(e);hc(e,C,y);break;case 3:case 4:var F=s.stateNode.containerInfo,et=rh(e);oh(e,et,F);break;default:throw Error(a(161))}}catch(dt){Fe(e,e.return,dt)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function _0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;_0(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),e=e.sibling}}function da(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)h0(e,i.alternate,i),i=i.sibling}function ws(e){for(e=e.child;e!==null;){var i=e;switch(i.tag){case 0:case 11:case 14:case 15:Va(4,i,i.return),ws(i);break;case 1:Hi(i,i.return);var s=i.stateNode;typeof s.componentWillUnmount=="function"&&o0(i,i.return,s),ws(i);break;case 27:ko(i.stateNode);case 26:case 5:Hi(i,i.return),ws(i);break;case 22:i.memoizedState===null&&ws(i);break;case 30:ws(i);break;default:ws(i)}e=e.sibling}}function pa(e,i,s){for(s=s&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,f=e,d=i,y=d.flags;switch(d.tag){case 0:case 11:case 15:pa(f,d,s),No(4,d);break;case 1:if(pa(f,d,s),l=d,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(et){Fe(l,l.return,et)}if(l=d,f=l.updateQueue,f!==null){var C=l.stateNode;try{var F=f.shared.hiddenCallbacks;if(F!==null)for(f.shared.hiddenCallbacks=null,f=0;f<F.length;f++)Zm(F[f],C)}catch(et){Fe(l,l.return,et)}}s&&y&64&&r0(d),Oo(d,d.return);break;case 27:u0(d);case 26:case 5:pa(f,d,s),s&&l===null&&y&4&&l0(d),Oo(d,d.return);break;case 12:pa(f,d,s);break;case 31:pa(f,d,s),s&&y&4&&m0(f,d);break;case 13:pa(f,d,s),s&&y&4&&g0(f,d);break;case 22:d.memoizedState===null&&pa(f,d,s),Oo(d,d.return);break;case 30:break;default:pa(f,d,s)}i=i.sibling}}function ch(e,i){var s=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==s&&(e!=null&&e.refCount++,s!=null&&yo(s))}function uh(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&yo(e))}function Di(e,i,s,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)x0(e,i,s,l),i=i.sibling}function x0(e,i,s,l){var f=i.flags;switch(i.tag){case 0:case 11:case 15:Di(e,i,s,l),f&2048&&No(9,i);break;case 1:Di(e,i,s,l);break;case 3:Di(e,i,s,l),f&2048&&(e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&yo(e)));break;case 12:if(f&2048){Di(e,i,s,l),e=i.stateNode;try{var d=i.memoizedProps,y=d.id,C=d.onPostCommit;typeof C=="function"&&C(y,i.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(F){Fe(i,i.return,F)}}else Di(e,i,s,l);break;case 31:Di(e,i,s,l);break;case 13:Di(e,i,s,l);break;case 23:break;case 22:d=i.stateNode,y=i.alternate,i.memoizedState!==null?d._visibility&2?Di(e,i,s,l):Po(e,i):d._visibility&2?Di(e,i,s,l):(d._visibility|=2,gr(e,i,s,l,(i.subtreeFlags&10256)!==0||!1)),f&2048&&ch(y,i);break;case 24:Di(e,i,s,l),f&2048&&uh(i.alternate,i);break;default:Di(e,i,s,l)}}function gr(e,i,s,l,f){for(f=f&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var d=e,y=i,C=s,F=l,et=y.flags;switch(y.tag){case 0:case 11:case 15:gr(d,y,C,F,f),No(8,y);break;case 23:break;case 22:var dt=y.stateNode;y.memoizedState!==null?dt._visibility&2?gr(d,y,C,F,f):Po(d,y):(dt._visibility|=2,gr(d,y,C,F,f)),f&&et&2048&&ch(y.alternate,y);break;case 24:gr(d,y,C,F,f),f&&et&2048&&uh(y.alternate,y);break;default:gr(d,y,C,F,f)}i=i.sibling}}function Po(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var s=e,l=i,f=l.flags;switch(l.tag){case 22:Po(s,l),f&2048&&ch(l.alternate,l);break;case 24:Po(s,l),f&2048&&uh(l.alternate,l);break;default:Po(s,l)}i=i.sibling}}var zo=8192;function vr(e,i,s){if(e.subtreeFlags&zo)for(e=e.child;e!==null;)y0(e,i,s),e=e.sibling}function y0(e,i,s){switch(e.tag){case 26:vr(e,i,s),e.flags&zo&&e.memoizedState!==null&&kS(s,wi,e.memoizedState,e.memoizedProps);break;case 5:vr(e,i,s);break;case 3:case 4:var l=wi;wi=Cc(e.stateNode.containerInfo),vr(e,i,s),wi=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=zo,zo=16777216,vr(e,i,s),zo=l):vr(e,i,s));break;default:vr(e,i,s)}}function S0(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function Bo(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Sn=l,E0(l,e)}S0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)M0(e),e=e.sibling}function M0(e){switch(e.tag){case 0:case 11:case 15:Bo(e),e.flags&2048&&Va(9,e,e.return);break;case 3:Bo(e);break;case 12:Bo(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,pc(e)):Bo(e);break;default:Bo(e)}}function pc(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Sn=l,E0(l,e)}S0(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:Va(8,i,i.return),pc(i);break;case 22:s=i.stateNode,s._visibility&2&&(s._visibility&=-3,pc(i));break;default:pc(i)}e=e.sibling}}function E0(e,i){for(;Sn!==null;){var s=Sn;switch(s.tag){case 0:case 11:case 15:Va(8,s,i);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var l=s.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:yo(s.memoizedState.cache)}if(l=s.child,l!==null)l.return=s,Sn=l;else t:for(s=e;Sn!==null;){l=Sn;var f=l.sibling,d=l.return;if(d0(l),l===s){Sn=null;break t}if(f!==null){f.return=d,Sn=f;break t}Sn=d}}}var aS={getCacheForType:function(e){var i=Ln(fn),s=i.data.get(e);return s===void 0&&(s=e(),i.data.set(e,s)),s},cacheSignal:function(){return Ln(fn).controller.signal}},sS=typeof WeakMap=="function"?WeakMap:Map,Ne=0,Ye=null,_e=null,Se=0,Ie=0,ni=null,ka=!1,_r=!1,fh=!1,ma=0,sn=0,Xa=0,Ds=0,hh=0,ii=0,xr=0,Io=null,Zn=null,dh=!1,mc=0,b0=0,gc=1/0,vc=null,Wa=null,_n=0,Ya=null,yr=null,ga=0,ph=0,mh=null,T0=null,Fo=0,gh=null;function ai(){return(Ne&2)!==0&&Se!==0?Se&-Se:B.T!==null?Mh():so()}function A0(){if(ii===0)if((Se&536870912)===0||Ee){var e=At;At<<=1,(At&3932160)===0&&(At=262144),ii=e}else ii=536870912;return e=ti.current,e!==null&&(e.flags|=32),ii}function Kn(e,i,s){(e===Ye&&(Ie===2||Ie===9)||e.cancelPendingCommit!==null)&&(Sr(e,0),qa(e,Se,ii,!1)),Bn(e,s),((Ne&2)===0||e!==Ye)&&(e===Ye&&((Ne&2)===0&&(Ds|=s),sn===4&&qa(e,Se,ii,!1)),Vi(e))}function C0(e,i,s){if((Ne&6)!==0)throw Error(a(327));var l=!s&&(i&127)===0&&(i&e.expiredLanes)===0||Ct(e,i),f=l?lS(e,i):_h(e,i,!0),d=l;do{if(f===0){_r&&!l&&qa(e,i,0,!1);break}else{if(s=e.current.alternate,d&&!rS(s)){f=_h(e,i,!1),d=!1;continue}if(f===2){if(d=i,e.errorRecoveryDisabledLanes&d)var y=0;else y=e.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){i=y;t:{var C=e;f=Io;var F=C.current.memoizedState.isDehydrated;if(F&&(Sr(C,y).flags|=256),y=_h(C,y,!1),y!==2){if(fh&&!F){C.errorRecoveryDisabledLanes|=d,Ds|=d,f=4;break t}d=Zn,Zn=f,d!==null&&(Zn===null?Zn=d:Zn.push.apply(Zn,d))}f=y}if(d=!1,f!==2)continue}}if(f===1){Sr(e,0),qa(e,i,0,!0);break}t:{switch(l=e,d=f,d){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:qa(l,i,ii,!ka);break t;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(f=mc+300-b(),10<f)){if(qa(l,i,ii,!ka),_t(l,0,!0)!==0)break t;ga=i,l.timeoutHandle=av(R0.bind(null,l,s,Zn,vc,dh,i,ii,Ds,xr,ka,d,"Throttled",-0,0),f);break t}R0(l,s,Zn,vc,dh,i,ii,Ds,xr,ka,d,null,-0,0)}}break}while(!0);Vi(e)}function R0(e,i,s,l,f,d,y,C,F,et,dt,vt,at,ct){if(e.timeoutHandle=-1,vt=i.subtreeFlags,vt&8192||(vt&16785408)===16785408){vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ea},y0(i,d,vt);var Xt=(d&62914560)===d?mc-b():(d&4194048)===d?b0-b():0;if(Xt=XS(vt,Xt),Xt!==null){ga=d,e.cancelPendingCommit=Xt(z0.bind(null,e,i,d,s,l,f,y,C,F,dt,vt,null,at,ct)),qa(e,d,y,!et);return}}z0(e,i,d,s,l,f,y,C,F)}function rS(e){for(var i=e;;){var s=i.tag;if((s===0||s===11||s===15)&&i.flags&16384&&(s=i.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var l=0;l<s.length;l++){var f=s[l],d=f.getSnapshot;f=f.value;try{if(!Qn(d(),f))return!1}catch{return!1}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function qa(e,i,s,l){i&=~hh,i&=~Ds,e.suspendedLanes|=i,e.pingedLanes&=~i,l&&(e.warmLanes|=i),l=e.expirationTimes;for(var f=i;0<f;){var d=31-zt(f),y=1<<d;l[d]=-1,f&=~y}s!==0&&wl(e,s,i)}function _c(){return(Ne&6)===0?(Go(0),!1):!0}function vh(){if(_e!==null){if(Ie===0)var e=_e.return;else e=_e,sa=Ss=null,Nf(e),fr=null,Mo=0,e=_e;for(;e!==null;)s0(e.alternate,e),e=e.return;_e=null}}function Sr(e,i){var s=e.timeoutHandle;s!==-1&&(e.timeoutHandle=-1,AS(s)),s=e.cancelPendingCommit,s!==null&&(e.cancelPendingCommit=null,s()),ga=0,vh(),Ye=e,_e=s=ia(e.current,null),Se=i,Ie=0,ni=null,ka=!1,_r=Ct(e,i),fh=!1,xr=ii=hh=Ds=Xa=sn=0,Zn=Io=null,dh=!1,(i&8)!==0&&(i|=i&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=i;0<l;){var f=31-zt(l),d=1<<f;i|=e[f],l&=~d}return ma=i,Fl(),s}function w0(e,i){ce=null,B.H=Do,i===ur||i===ql?(i=Wm(),Ie=3):i===Sf?(i=Wm(),Ie=4):Ie=i===Zf?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,ni=i,_e===null&&(sn=1,oc(e,pi(i,e.current)))}function D0(){var e=ti.current;return e===null?!0:(Se&4194048)===Se?_i===null:(Se&62914560)===Se||(Se&536870912)!==0?e===_i:!1}function U0(){var e=B.H;return B.H=Do,e===null?Do:e}function L0(){var e=B.A;return B.A=aS,e}function xc(){sn=4,ka||(Se&4194048)!==Se&&ti.current!==null||(_r=!0),(Xa&134217727)===0&&(Ds&134217727)===0||Ye===null||qa(Ye,Se,ii,!1)}function _h(e,i,s){var l=Ne;Ne|=2;var f=U0(),d=L0();(Ye!==e||Se!==i)&&(vc=null,Sr(e,i)),i=!1;var y=sn;t:do try{if(Ie!==0&&_e!==null){var C=_e,F=ni;switch(Ie){case 8:vh(),y=6;break t;case 3:case 2:case 9:case 6:ti.current===null&&(i=!0);var et=Ie;if(Ie=0,ni=null,Mr(e,C,F,et),s&&_r){y=0;break t}break;default:et=Ie,Ie=0,ni=null,Mr(e,C,F,et)}}oS(),y=sn;break}catch(dt){w0(e,dt)}while(!0);return i&&e.shellSuspendCounter++,sa=Ss=null,Ne=l,B.H=f,B.A=d,_e===null&&(Ye=null,Se=0,Fl()),y}function oS(){for(;_e!==null;)N0(_e)}function lS(e,i){var s=Ne;Ne|=2;var l=U0(),f=L0();Ye!==e||Se!==i?(vc=null,gc=b()+500,Sr(e,i)):_r=Ct(e,i);t:do try{if(Ie!==0&&_e!==null){i=_e;var d=ni;e:switch(Ie){case 1:Ie=0,ni=null,Mr(e,i,d,1);break;case 2:case 9:if(km(d)){Ie=0,ni=null,O0(i);break}i=function(){Ie!==2&&Ie!==9||Ye!==e||(Ie=7),Vi(e)},d.then(i,i);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:km(d)?(Ie=0,ni=null,O0(i)):(Ie=0,ni=null,Mr(e,i,d,7));break;case 5:var y=null;switch(_e.tag){case 26:y=_e.memoizedState;case 5:case 27:var C=_e;if(y?xv(y):C.stateNode.complete){Ie=0,ni=null;var F=C.sibling;if(F!==null)_e=F;else{var et=C.return;et!==null?(_e=et,yc(et)):_e=null}break e}}Ie=0,ni=null,Mr(e,i,d,5);break;case 6:Ie=0,ni=null,Mr(e,i,d,6);break;case 8:vh(),sn=6;break t;default:throw Error(a(462))}}cS();break}catch(dt){w0(e,dt)}while(!0);return sa=Ss=null,B.H=l,B.A=f,Ne=s,_e!==null?0:(Ye=null,Se=0,Fl(),sn)}function cS(){for(;_e!==null&&!Zt();)N0(_e)}function N0(e){var i=i0(e.alternate,e,ma);e.memoizedProps=e.pendingProps,i===null?yc(e):_e=i}function O0(e){var i=e,s=i.alternate;switch(i.tag){case 15:case 0:i=Jg(s,i,i.pendingProps,i.type,void 0,Se);break;case 11:i=Jg(s,i,i.pendingProps,i.type.render,i.ref,Se);break;case 5:Nf(i);default:s0(s,i),i=_e=Lm(i,ma),i=i0(s,i,ma)}e.memoizedProps=e.pendingProps,i===null?yc(e):_e=i}function Mr(e,i,s,l){sa=Ss=null,Nf(i),fr=null,Mo=0;var f=i.return;try{if(Jy(e,f,i,s,Se)){sn=1,oc(e,pi(s,e.current)),_e=null;return}}catch(d){if(f!==null)throw _e=f,d;sn=1,oc(e,pi(s,e.current)),_e=null;return}i.flags&32768?(Ee||l===1?e=!0:_r||(Se&536870912)!==0?e=!1:(ka=e=!0,(l===2||l===9||l===3||l===6)&&(l=ti.current,l!==null&&l.tag===13&&(l.flags|=16384))),P0(i,e)):yc(i)}function yc(e){var i=e;do{if((i.flags&32768)!==0){P0(i,ka);return}e=i.return;var s=tS(i.alternate,i,ma);if(s!==null){_e=s;return}if(i=i.sibling,i!==null){_e=i;return}_e=i=e}while(i!==null);sn===0&&(sn=5)}function P0(e,i){do{var s=eS(e.alternate,e);if(s!==null){s.flags&=32767,_e=s;return}if(s=e.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!i&&(e=e.sibling,e!==null)){_e=e;return}_e=e=s}while(e!==null);sn=6,_e=null}function z0(e,i,s,l,f,d,y,C,F){e.cancelPendingCommit=null;do Sc();while(_n!==0);if((Ne&6)!==0)throw Error(a(327));if(i!==null){if(i===e.current)throw Error(a(177));if(d=i.lanes|i.childLanes,d|=rf,Ti(e,s,d,y,C,F),e===Ye&&(_e=Ye=null,Se=0),yr=i,Ya=e,ga=s,ph=d,mh=f,T0=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,dS(ft,function(){return H0(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=B.T,B.T=null,f=G.p,G.p=2,y=Ne,Ne|=4;try{nS(e,i,s)}finally{Ne=y,G.p=f,B.T=l}}_n=1,B0(),I0(),F0()}}function B0(){if(_n===1){_n=0;var e=Ya,i=yr,s=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||s){s=B.T,B.T=null;var l=G.p;G.p=2;var f=Ne;Ne|=4;try{v0(i,e);var d=Dh,y=Em(e.containerInfo),C=d.focusedElem,F=d.selectionRange;if(y!==C&&C&&C.ownerDocument&&Mm(C.ownerDocument.documentElement,C)){if(F!==null&&tf(C)){var et=F.start,dt=F.end;if(dt===void 0&&(dt=et),"selectionStart"in C)C.selectionStart=et,C.selectionEnd=Math.min(dt,C.value.length);else{var vt=C.ownerDocument||document,at=vt&&vt.defaultView||window;if(at.getSelection){var ct=at.getSelection(),Xt=C.textContent.length,ne=Math.min(F.start,Xt),ke=F.end===void 0?ne:Math.min(F.end,Xt);!ct.extend&&ne>ke&&(y=ke,ke=ne,ne=y);var Z=Sm(C,ne),k=Sm(C,ke);if(Z&&k&&(ct.rangeCount!==1||ct.anchorNode!==Z.node||ct.anchorOffset!==Z.offset||ct.focusNode!==k.node||ct.focusOffset!==k.offset)){var tt=vt.createRange();tt.setStart(Z.node,Z.offset),ct.removeAllRanges(),ne>ke?(ct.addRange(tt),ct.extend(k.node,k.offset)):(tt.setEnd(k.node,k.offset),ct.addRange(tt))}}}}for(vt=[],ct=C;ct=ct.parentNode;)ct.nodeType===1&&vt.push({element:ct,left:ct.scrollLeft,top:ct.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<vt.length;C++){var mt=vt[C];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}Nc=!!wh,Dh=wh=null}finally{Ne=f,G.p=l,B.T=s}}e.current=i,_n=2}}function I0(){if(_n===2){_n=0;var e=Ya,i=yr,s=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||s){s=B.T,B.T=null;var l=G.p;G.p=2;var f=Ne;Ne|=4;try{h0(e,i.alternate,i)}finally{Ne=f,G.p=l,B.T=s}}_n=3}}function F0(){if(_n===4||_n===3){_n=0,P();var e=Ya,i=yr,s=ga,l=T0;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?_n=5:(_n=0,yr=Ya=null,G0(e,e.pendingLanes));var f=e.pendingLanes;if(f===0&&(Wa=null),qs(s),i=i.stateNode,Tt&&typeof Tt.onCommitFiberRoot=="function")try{Tt.onCommitFiberRoot(bt,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=B.T,f=G.p,G.p=2,B.T=null;try{for(var d=e.onRecoverableError,y=0;y<l.length;y++){var C=l[y];d(C.value,{componentStack:C.stack})}}finally{B.T=i,G.p=f}}(ga&3)!==0&&Sc(),Vi(e),f=e.pendingLanes,(s&261930)!==0&&(f&42)!==0?e===gh?Fo++:(Fo=0,gh=e):Fo=0,Go(0)}}function G0(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,yo(i)))}function Sc(){return B0(),I0(),F0(),H0()}function H0(){if(_n!==5)return!1;var e=Ya,i=ph;ph=0;var s=qs(ga),l=B.T,f=G.p;try{G.p=32>s?32:s,B.T=null,s=mh,mh=null;var d=Ya,y=ga;if(_n=0,yr=Ya=null,ga=0,(Ne&6)!==0)throw Error(a(331));var C=Ne;if(Ne|=4,M0(d.current),x0(d,d.current,y,s),Ne=C,Go(0,!1),Tt&&typeof Tt.onPostCommitFiberRoot=="function")try{Tt.onPostCommitFiberRoot(bt,d)}catch{}return!0}finally{G.p=f,B.T=l,G0(e,i)}}function V0(e,i,s){i=pi(s,i),i=jf(e.stateNode,i,2),e=Fa(e,i,2),e!==null&&(Bn(e,2),Vi(e))}function Fe(e,i,s){if(e.tag===3)V0(e,e,s);else for(;i!==null;){if(i.tag===3){V0(i,e,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Wa===null||!Wa.has(l))){e=pi(s,e),s=kg(2),l=Fa(i,s,2),l!==null&&(Xg(s,l,i,e),Bn(l,2),Vi(l));break}}i=i.return}}function xh(e,i,s){var l=e.pingCache;if(l===null){l=e.pingCache=new sS;var f=new Set;l.set(i,f)}else f=l.get(i),f===void 0&&(f=new Set,l.set(i,f));f.has(s)||(fh=!0,f.add(s),e=uS.bind(null,e,i,s),i.then(e,e))}function uS(e,i,s){var l=e.pingCache;l!==null&&l.delete(i),e.pingedLanes|=e.suspendedLanes&s,e.warmLanes&=~s,Ye===e&&(Se&s)===s&&(sn===4||sn===3&&(Se&62914560)===Se&&300>b()-mc?(Ne&2)===0&&Sr(e,0):hh|=s,xr===Se&&(xr=0)),Vi(e)}function k0(e,i){i===0&&(i=ze()),e=_s(e,i),e!==null&&(Bn(e,i),Vi(e))}function fS(e){var i=e.memoizedState,s=0;i!==null&&(s=i.retryLane),k0(e,s)}function hS(e,i){var s=0;switch(e.tag){case 31:case 13:var l=e.stateNode,f=e.memoizedState;f!==null&&(s=f.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),k0(e,s)}function dS(e,i){return be(e,i)}var Mc=null,Er=null,yh=!1,Ec=!1,Sh=!1,ja=0;function Vi(e){e!==Er&&e.next===null&&(Er===null?Mc=Er=e:Er=Er.next=e),Ec=!0,yh||(yh=!0,mS())}function Go(e,i){if(!Sh&&Ec){Sh=!0;do for(var s=!1,l=Mc;l!==null;){if(e!==0){var f=l.pendingLanes;if(f===0)var d=0;else{var y=l.suspendedLanes,C=l.pingedLanes;d=(1<<31-zt(42|e)+1)-1,d&=f&~(y&~C),d=d&201326741?d&201326741|1:d?d|2:0}d!==0&&(s=!0,q0(l,d))}else d=Se,d=_t(l,l===Ye?d:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(d&3)===0||Ct(l,d)||(s=!0,q0(l,d));l=l.next}while(s);Sh=!1}}function pS(){X0()}function X0(){Ec=yh=!1;var e=0;ja!==0&&TS()&&(e=ja);for(var i=b(),s=null,l=Mc;l!==null;){var f=l.next,d=W0(l,i);d===0?(l.next=null,s===null?Mc=f:s.next=f,f===null&&(Er=s)):(s=l,(e!==0||(d&3)!==0)&&(Ec=!0)),l=f}_n!==0&&_n!==5||Go(e),ja!==0&&(ja=0)}function W0(e,i){for(var s=e.suspendedLanes,l=e.pingedLanes,f=e.expirationTimes,d=e.pendingLanes&-62914561;0<d;){var y=31-zt(d),C=1<<y,F=f[y];F===-1?((C&s)===0||(C&l)!==0)&&(f[y]=se(C,i)):F<=i&&(e.expiredLanes|=C),d&=~C}if(i=Ye,s=Se,s=_t(e,e===i?s:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,s===0||e===i&&(Ie===2||Ie===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Oe(l),e.callbackNode=null,e.callbackPriority=0;if((s&3)===0||Ct(e,s)){if(i=s&-s,i===e.callbackPriority)return i;switch(l!==null&&Oe(l),qs(s)){case 2:case 8:s=xt;break;case 32:s=ft;break;case 268435456:s=Rt;break;default:s=ft}return l=Y0.bind(null,e),s=be(s,l),e.callbackPriority=i,e.callbackNode=s,i}return l!==null&&l!==null&&Oe(l),e.callbackPriority=2,e.callbackNode=null,2}function Y0(e,i){if(_n!==0&&_n!==5)return e.callbackNode=null,e.callbackPriority=0,null;var s=e.callbackNode;if(Sc()&&e.callbackNode!==s)return null;var l=Se;return l=_t(e,e===Ye?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(C0(e,l,i),W0(e,b()),e.callbackNode!=null&&e.callbackNode===s?Y0.bind(null,e):null)}function q0(e,i){if(Sc())return null;C0(e,i,!0)}function mS(){CS(function(){(Ne&6)!==0?be(pt,pS):X0()})}function Mh(){if(ja===0){var e=lr;e===0&&(e=Lt,Lt<<=1,(Lt&261888)===0&&(Lt=256)),ja=e}return ja}function j0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ul(""+e)}function Z0(e,i){var s=i.ownerDocument.createElement("input");return s.name=i.name,s.value=i.value,e.id&&s.setAttribute("form",e.id),i.parentNode.insertBefore(s,i),e=new FormData(e),s.parentNode.removeChild(s),e}function gS(e,i,s,l,f){if(i==="submit"&&s&&s.stateNode===f){var d=j0((f[Tn]||null).action),y=l.submitter;y&&(i=(i=y[Tn]||null)?j0(i.formAction):y.getAttribute("formAction"),i!==null&&(d=i,y=null));var C=new Pl("action","action",null,l,f);e.push({event:C,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ja!==0){var F=y?Z0(f,y):new FormData(f);Vf(s,{pending:!0,data:F,method:f.method,action:d},null,F)}}else typeof d=="function"&&(C.preventDefault(),F=y?Z0(f,y):new FormData(f),Vf(s,{pending:!0,data:F,method:f.method,action:d},d,F))},currentTarget:f}]})}}for(var Eh=0;Eh<sf.length;Eh++){var bh=sf[Eh],vS=bh.toLowerCase(),_S=bh[0].toUpperCase()+bh.slice(1);Ri(vS,"on"+_S)}Ri(Am,"onAnimationEnd"),Ri(Cm,"onAnimationIteration"),Ri(Rm,"onAnimationStart"),Ri("dblclick","onDoubleClick"),Ri("focusin","onFocus"),Ri("focusout","onBlur"),Ri(Oy,"onTransitionRun"),Ri(Py,"onTransitionStart"),Ri(zy,"onTransitionCancel"),Ri(wm,"onTransitionEnd"),Q("onMouseEnter",["mouseout","mouseover"]),Q("onMouseLeave",["mouseout","mouseover"]),Q("onPointerEnter",["pointerout","pointerover"]),Q("onPointerLeave",["pointerout","pointerover"]),it("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),it("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),it("onBeforeInput",["compositionend","keypress","textInput","paste"]),it("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),it("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),it("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ho));function K0(e,i){i=(i&4)!==0;for(var s=0;s<e.length;s++){var l=e[s],f=l.event;l=l.listeners;t:{var d=void 0;if(i)for(var y=l.length-1;0<=y;y--){var C=l[y],F=C.instance,et=C.currentTarget;if(C=C.listener,F!==d&&f.isPropagationStopped())break t;d=C,f.currentTarget=et;try{d(f)}catch(dt){Il(dt)}f.currentTarget=null,d=F}else for(y=0;y<l.length;y++){if(C=l[y],F=C.instance,et=C.currentTarget,C=C.listener,F!==d&&f.isPropagationStopped())break t;d=C,f.currentTarget=et;try{d(f)}catch(dt){Il(dt)}f.currentTarget=null,d=F}}}}function xe(e,i){var s=i[js];s===void 0&&(s=i[js]=new Set);var l=e+"__bubble";s.has(l)||(J0(i,e,2,!1),s.add(l))}function Th(e,i,s){var l=0;i&&(l|=4),J0(s,e,l,i)}var bc="_reactListening"+Math.random().toString(36).slice(2);function Ah(e){if(!e[bc]){e[bc]=!0,j.forEach(function(s){s!=="selectionchange"&&(xS.has(s)||Th(s,!1,e),Th(s,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[bc]||(i[bc]=!0,Th("selectionchange",!1,i))}}function J0(e,i,s,l){switch(Av(i)){case 2:var f=qS;break;case 8:f=jS;break;default:f=Hh}s=f.bind(null,i,s,e),f=void 0,!Wu||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),l?f!==void 0?e.addEventListener(i,s,{capture:!0,passive:f}):e.addEventListener(i,s,!0):f!==void 0?e.addEventListener(i,s,{passive:f}):e.addEventListener(i,s,!1)}function Ch(e,i,s,l,f){var d=l;if((i&1)===0&&(i&2)===0&&l!==null)t:for(;;){if(l===null)return;var y=l.tag;if(y===3||y===4){var C=l.stateNode.containerInfo;if(C===f)break;if(y===4)for(y=l.return;y!==null;){var F=y.tag;if((F===3||F===4)&&y.stateNode.containerInfo===f)return;y=y.return}for(;C!==null;){if(y=wa(C),y===null)return;if(F=y.tag,F===5||F===6||F===26||F===27){l=d=y;continue t}C=C.parentNode}}l=l.return}nm(function(){var et=d,dt=ku(s),vt=[];t:{var at=Dm.get(e);if(at!==void 0){var ct=Pl,Xt=e;switch(e){case"keypress":if(Nl(s)===0)break t;case"keydown":case"keyup":ct=hy;break;case"focusin":Xt="focus",ct=Zu;break;case"focusout":Xt="blur",ct=Zu;break;case"beforeblur":case"afterblur":ct=Zu;break;case"click":if(s.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ct=sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ct=ty;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ct=my;break;case Am:case Cm:case Rm:ct=iy;break;case wm:ct=vy;break;case"scroll":case"scrollend":ct=Qx;break;case"wheel":ct=xy;break;case"copy":case"cut":case"paste":ct=sy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ct=om;break;case"toggle":case"beforetoggle":ct=Sy}var ne=(i&4)!==0,ke=!ne&&(e==="scroll"||e==="scrollend"),Z=ne?at!==null?at+"Capture":null:at;ne=[];for(var k=et,tt;k!==null;){var mt=k;if(tt=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||tt===null||Z===null||(mt=lo(k,Z),mt!=null&&ne.push(Vo(k,mt,tt))),ke)break;k=k.return}0<ne.length&&(at=new ct(at,Xt,null,s,dt),vt.push({event:at,listeners:ne}))}}if((i&7)===0){t:{if(at=e==="mouseover"||e==="pointerover",ct=e==="mouseout"||e==="pointerout",at&&s!==Vu&&(Xt=s.relatedTarget||s.fromElement)&&(wa(Xt)||Xt[Ai]))break t;if((ct||at)&&(at=dt.window===dt?dt:(at=dt.ownerDocument)?at.defaultView||at.parentWindow:window,ct?(Xt=s.relatedTarget||s.toElement,ct=et,Xt=Xt?wa(Xt):null,Xt!==null&&(ke=c(Xt),ne=Xt.tag,Xt!==ke||ne!==5&&ne!==27&&ne!==6)&&(Xt=null)):(ct=null,Xt=et),ct!==Xt)){if(ne=sm,mt="onMouseLeave",Z="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&(ne=om,mt="onPointerLeave",Z="onPointerEnter",k="pointer"),ke=ct==null?at:ps(ct),tt=Xt==null?at:ps(Xt),at=new ne(mt,k+"leave",ct,s,dt),at.target=ke,at.relatedTarget=tt,mt=null,wa(dt)===et&&(ne=new ne(Z,k+"enter",Xt,s,dt),ne.target=tt,ne.relatedTarget=ke,mt=ne),ke=mt,ct&&Xt)e:{for(ne=yS,Z=ct,k=Xt,tt=0,mt=Z;mt;mt=ne(mt))tt++;mt=0;for(var $t=k;$t;$t=ne($t))mt++;for(;0<tt-mt;)Z=ne(Z),tt--;for(;0<mt-tt;)k=ne(k),mt--;for(;tt--;){if(Z===k||k!==null&&Z===k.alternate){ne=Z;break e}Z=ne(Z),k=ne(k)}ne=null}else ne=null;ct!==null&&Q0(vt,at,ct,ne,!1),Xt!==null&&ke!==null&&Q0(vt,ke,Xt,ne,!0)}}t:{if(at=et?ps(et):window,ct=at.nodeName&&at.nodeName.toLowerCase(),ct==="select"||ct==="input"&&at.type==="file")var Re=mm;else if(dm(at))if(gm)Re=Uy;else{Re=wy;var Kt=Ry}else ct=at.nodeName,!ct||ct.toLowerCase()!=="input"||at.type!=="checkbox"&&at.type!=="radio"?et&&Ci(et.elementType)&&(Re=mm):Re=Dy;if(Re&&(Re=Re(e,et))){pm(vt,Re,s,dt);break t}Kt&&Kt(e,at,et),e==="focusout"&&et&&at.type==="number"&&et.memoizedProps.value!=null&&Cn(at,"number",at.value)}switch(Kt=et?ps(et):window,e){case"focusin":(dm(Kt)||Kt.contentEditable==="true")&&(tr=Kt,ef=et,vo=null);break;case"focusout":vo=ef=tr=null;break;case"mousedown":nf=!0;break;case"contextmenu":case"mouseup":case"dragend":nf=!1,bm(vt,s,dt);break;case"selectionchange":if(Ny)break;case"keydown":case"keyup":bm(vt,s,dt)}var fe;if(Ju)t:{switch(e){case"compositionstart":var Me="onCompositionStart";break t;case"compositionend":Me="onCompositionEnd";break t;case"compositionupdate":Me="onCompositionUpdate";break t}Me=void 0}else $s?fm(e,s)&&(Me="onCompositionEnd"):e==="keydown"&&s.keyCode===229&&(Me="onCompositionStart");Me&&(lm&&s.locale!=="ko"&&($s||Me!=="onCompositionStart"?Me==="onCompositionEnd"&&$s&&(fe=im()):(La=dt,Yu="value"in La?La.value:La.textContent,$s=!0)),Kt=Tc(et,Me),0<Kt.length&&(Me=new rm(Me,e,null,s,dt),vt.push({event:Me,listeners:Kt}),fe?Me.data=fe:(fe=hm(s),fe!==null&&(Me.data=fe)))),(fe=Ey?by(e,s):Ty(e,s))&&(Me=Tc(et,"onBeforeInput"),0<Me.length&&(Kt=new rm("onBeforeInput","beforeinput",null,s,dt),vt.push({event:Kt,listeners:Me}),Kt.data=fe)),gS(vt,e,et,s,dt)}K0(vt,i)})}function Vo(e,i,s){return{instance:e,listener:i,currentTarget:s}}function Tc(e,i){for(var s=i+"Capture",l=[];e!==null;){var f=e,d=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||d===null||(f=lo(e,s),f!=null&&l.unshift(Vo(e,f,d)),f=lo(e,i),f!=null&&l.push(Vo(e,f,d))),e.tag===3)return l;e=e.return}return[]}function yS(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Q0(e,i,s,l,f){for(var d=i._reactName,y=[];s!==null&&s!==l;){var C=s,F=C.alternate,et=C.stateNode;if(C=C.tag,F!==null&&F===l)break;C!==5&&C!==26&&C!==27||et===null||(F=et,f?(et=lo(s,d),et!=null&&y.unshift(Vo(s,et,F))):f||(et=lo(s,d),et!=null&&y.push(Vo(s,et,F)))),s=s.return}y.length!==0&&e.push({event:i,listeners:y})}var SS=/\r\n?/g,MS=/\u0000|\uFFFD/g;function $0(e){return(typeof e=="string"?e:""+e).replace(SS,`
`).replace(MS,"")}function tv(e,i){return i=$0(i),$0(e)===i}function Ve(e,i,s,l,f,d){switch(s){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||vn(e,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&vn(e,""+l);break;case"className":te(e,"class",l);break;case"tabIndex":te(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":te(e,s,l);break;case"style":Ks(e,l,d);break;case"data":if(i!=="object"){te(e,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||s!=="href")){e.removeAttribute(s);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(s);break}l=Ul(""+l),e.setAttribute(s,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof d=="function"&&(s==="formAction"?(i!=="input"&&Ve(e,i,"name",f.name,f,null),Ve(e,i,"formEncType",f.formEncType,f,null),Ve(e,i,"formMethod",f.formMethod,f,null),Ve(e,i,"formTarget",f.formTarget,f,null)):(Ve(e,i,"encType",f.encType,f,null),Ve(e,i,"method",f.method,f,null),Ve(e,i,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(s);break}l=Ul(""+l),e.setAttribute(s,l);break;case"onClick":l!=null&&(e.onclick=ea);break;case"onScroll":l!=null&&xe("scroll",e);break;case"onScrollEnd":l!=null&&xe("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(f.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}s=Ul(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,""+l):e.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,""):e.removeAttribute(s);break;case"capture":case"download":l===!0?e.setAttribute(s,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(s,l):e.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(s,l):e.removeAttribute(s);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(s):e.setAttribute(s,l);break;case"popover":xe("beforetoggle",e),xe("toggle",e),qt(e,"popover",l);break;case"xlinkActuate":jt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":jt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":jt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":jt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":jt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":jt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":jt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":jt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":jt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":qt(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=Kx.get(s)||s,qt(e,s,l))}}function Rh(e,i,s,l,f,d){switch(s){case"style":Ks(e,l,d);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(f.children!=null)throw Error(a(60));e.innerHTML=s}}break;case"children":typeof l=="string"?vn(e,l):(typeof l=="number"||typeof l=="bigint")&&vn(e,""+l);break;case"onScroll":l!=null&&xe("scroll",e);break;case"onScrollEnd":l!=null&&xe("scrollend",e);break;case"onClick":l!=null&&(e.onclick=ea);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ot.hasOwnProperty(s))t:{if(s[0]==="o"&&s[1]==="n"&&(f=s.endsWith("Capture"),i=s.slice(2,f?s.length-7:void 0),d=e[Tn]||null,d=d!=null?d[s]:null,typeof d=="function"&&e.removeEventListener(i,d,f),typeof l=="function")){typeof d!="function"&&d!==null&&(s in e?e[s]=null:e.hasAttribute(s)&&e.removeAttribute(s)),e.addEventListener(i,l,f);break t}s in e?e[s]=l:l===!0?e.setAttribute(s,""):qt(e,s,l)}}}function On(e,i,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",e),xe("load",e);var l=!1,f=!1,d;for(d in s)if(s.hasOwnProperty(d)){var y=s[d];if(y!=null)switch(d){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ve(e,i,d,y,s,null)}}f&&Ve(e,i,"srcSet",s.srcSet,s,null),l&&Ve(e,i,"src",s.src,s,null);return;case"input":xe("invalid",e);var C=d=y=f=null,F=null,et=null;for(l in s)if(s.hasOwnProperty(l)){var dt=s[l];if(dt!=null)switch(l){case"name":f=dt;break;case"type":y=dt;break;case"checked":F=dt;break;case"defaultChecked":et=dt;break;case"value":d=dt;break;case"defaultValue":C=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(a(137,i));break;default:Ve(e,i,l,dt,s,null)}}ta(e,d,C,F,et,y,f,!1);return;case"select":xe("invalid",e),l=y=d=null;for(f in s)if(s.hasOwnProperty(f)&&(C=s[f],C!=null))switch(f){case"value":d=C;break;case"defaultValue":y=C;break;case"multiple":l=C;default:Ve(e,i,f,C,s,null)}i=d,s=y,e.multiple=!!l,i!=null?hi(e,!!l,i,!1):s!=null&&hi(e,!!l,s,!0);return;case"textarea":xe("invalid",e),d=f=l=null;for(y in s)if(s.hasOwnProperty(y)&&(C=s[y],C!=null))switch(y){case"value":l=C;break;case"defaultValue":f=C;break;case"children":d=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(a(91));break;default:Ve(e,i,y,C,s,null)}Rn(e,l,f,d);return;case"option":for(F in s)s.hasOwnProperty(F)&&(l=s[F],l!=null)&&(F==="selected"?e.selected=l&&typeof l!="function"&&typeof l!="symbol":Ve(e,i,F,l,s,null));return;case"dialog":xe("beforetoggle",e),xe("toggle",e),xe("cancel",e),xe("close",e);break;case"iframe":case"object":xe("load",e);break;case"video":case"audio":for(l=0;l<Ho.length;l++)xe(Ho[l],e);break;case"image":xe("error",e),xe("load",e);break;case"details":xe("toggle",e);break;case"embed":case"source":case"link":xe("error",e),xe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(et in s)if(s.hasOwnProperty(et)&&(l=s[et],l!=null))switch(et){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:Ve(e,i,et,l,s,null)}return;default:if(Ci(i)){for(dt in s)s.hasOwnProperty(dt)&&(l=s[dt],l!==void 0&&Rh(e,i,dt,l,s,void 0));return}}for(C in s)s.hasOwnProperty(C)&&(l=s[C],l!=null&&Ve(e,i,C,l,s,null))}function ES(e,i,s,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,d=null,y=null,C=null,F=null,et=null,dt=null;for(ct in s){var vt=s[ct];if(s.hasOwnProperty(ct)&&vt!=null)switch(ct){case"checked":break;case"value":break;case"defaultValue":F=vt;default:l.hasOwnProperty(ct)||Ve(e,i,ct,null,l,vt)}}for(var at in l){var ct=l[at];if(vt=s[at],l.hasOwnProperty(at)&&(ct!=null||vt!=null))switch(at){case"type":d=ct;break;case"name":f=ct;break;case"checked":et=ct;break;case"defaultChecked":dt=ct;break;case"value":y=ct;break;case"defaultValue":C=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(a(137,i));break;default:ct!==vt&&Ve(e,i,at,ct,l,vt)}}An(e,y,C,F,et,dt,d,f);return;case"select":ct=y=C=at=null;for(d in s)if(F=s[d],s.hasOwnProperty(d)&&F!=null)switch(d){case"value":break;case"multiple":ct=F;default:l.hasOwnProperty(d)||Ve(e,i,d,null,l,F)}for(f in l)if(d=l[f],F=s[f],l.hasOwnProperty(f)&&(d!=null||F!=null))switch(f){case"value":at=d;break;case"defaultValue":C=d;break;case"multiple":y=d;default:d!==F&&Ve(e,i,f,d,l,F)}i=C,s=y,l=ct,at!=null?hi(e,!!s,at,!1):!!l!=!!s&&(i!=null?hi(e,!!s,i,!0):hi(e,!!s,s?[]:"",!1));return;case"textarea":ct=at=null;for(C in s)if(f=s[C],s.hasOwnProperty(C)&&f!=null&&!l.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:Ve(e,i,C,null,l,f)}for(y in l)if(f=l[y],d=s[y],l.hasOwnProperty(y)&&(f!=null||d!=null))switch(y){case"value":at=f;break;case"defaultValue":ct=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(a(91));break;default:f!==d&&Ve(e,i,y,f,l,d)}Be(e,at,ct);return;case"option":for(var Xt in s)at=s[Xt],s.hasOwnProperty(Xt)&&at!=null&&!l.hasOwnProperty(Xt)&&(Xt==="selected"?e.selected=!1:Ve(e,i,Xt,null,l,at));for(F in l)at=l[F],ct=s[F],l.hasOwnProperty(F)&&at!==ct&&(at!=null||ct!=null)&&(F==="selected"?e.selected=at&&typeof at!="function"&&typeof at!="symbol":Ve(e,i,F,at,l,ct));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ne in s)at=s[ne],s.hasOwnProperty(ne)&&at!=null&&!l.hasOwnProperty(ne)&&Ve(e,i,ne,null,l,at);for(et in l)if(at=l[et],ct=s[et],l.hasOwnProperty(et)&&at!==ct&&(at!=null||ct!=null))switch(et){case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(a(137,i));break;default:Ve(e,i,et,at,l,ct)}return;default:if(Ci(i)){for(var ke in s)at=s[ke],s.hasOwnProperty(ke)&&at!==void 0&&!l.hasOwnProperty(ke)&&Rh(e,i,ke,void 0,l,at);for(dt in l)at=l[dt],ct=s[dt],!l.hasOwnProperty(dt)||at===ct||at===void 0&&ct===void 0||Rh(e,i,dt,at,l,ct);return}}for(var Z in s)at=s[Z],s.hasOwnProperty(Z)&&at!=null&&!l.hasOwnProperty(Z)&&Ve(e,i,Z,null,l,at);for(vt in l)at=l[vt],ct=s[vt],!l.hasOwnProperty(vt)||at===ct||at==null&&ct==null||Ve(e,i,vt,at,l,ct)}function ev(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function bS(){if(typeof performance.getEntriesByType=="function"){for(var e=0,i=0,s=performance.getEntriesByType("resource"),l=0;l<s.length;l++){var f=s[l],d=f.transferSize,y=f.initiatorType,C=f.duration;if(d&&C&&ev(y)){for(y=0,C=f.responseEnd,l+=1;l<s.length;l++){var F=s[l],et=F.startTime;if(et>C)break;var dt=F.transferSize,vt=F.initiatorType;dt&&ev(vt)&&(F=F.responseEnd,y+=dt*(F<C?1:(C-et)/(F-et)))}if(--l,i+=8*(d+y)/(f.duration/1e3),e++,10<e)break}}if(0<e)return i/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var wh=null,Dh=null;function Ac(e){return e.nodeType===9?e:e.ownerDocument}function nv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function iv(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function Uh(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Lh=null;function TS(){var e=window.event;return e&&e.type==="popstate"?e===Lh?!1:(Lh=e,!0):(Lh=null,!1)}var av=typeof setTimeout=="function"?setTimeout:void 0,AS=typeof clearTimeout=="function"?clearTimeout:void 0,sv=typeof Promise=="function"?Promise:void 0,CS=typeof queueMicrotask=="function"?queueMicrotask:typeof sv<"u"?function(e){return sv.resolve(null).then(e).catch(RS)}:av;function RS(e){setTimeout(function(){throw e})}function Za(e){return e==="head"}function rv(e,i){var s=i,l=0;do{var f=s.nextSibling;if(e.removeChild(s),f&&f.nodeType===8)if(s=f.data,s==="/$"||s==="/&"){if(l===0){e.removeChild(f),Cr(i);return}l--}else if(s==="$"||s==="$?"||s==="$~"||s==="$!"||s==="&")l++;else if(s==="html")ko(e.ownerDocument.documentElement);else if(s==="head"){s=e.ownerDocument.head,ko(s);for(var d=s.firstChild;d;){var y=d.nextSibling,C=d.nodeName;d[ds]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&d.rel.toLowerCase()==="stylesheet"||s.removeChild(d),d=y}}else s==="body"&&ko(e.ownerDocument.body);s=f}while(s);Cr(i)}function ov(e,i){var s=e;e=0;do{var l=s.nextSibling;if(s.nodeType===1?i?(s._stashedDisplay=s.style.display,s.style.display="none"):(s.style.display=s._stashedDisplay||"",s.getAttribute("style")===""&&s.removeAttribute("style")):s.nodeType===3&&(i?(s._stashedText=s.nodeValue,s.nodeValue=""):s.nodeValue=s._stashedText||""),l&&l.nodeType===8)if(s=l.data,s==="/$"){if(e===0)break;e--}else s!=="$"&&s!=="$?"&&s!=="$~"&&s!=="$!"||e++;s=l}while(s)}function Nh(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var s=i;switch(i=i.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Nh(s),oo(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}e.removeChild(s)}}function wS(e,i,s,l){for(;e.nodeType===1;){var f=s;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[ds])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(d=e.getAttribute("rel"),d==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(d!==f.rel||e.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||e.getAttribute("title")!==(f.title==null?null:f.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(d=e.getAttribute("src"),(d!==(f.src==null?null:f.src)||e.getAttribute("type")!==(f.type==null?null:f.type)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&d&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var d=f.name==null?null:""+f.name;if(f.type==="hidden"&&e.getAttribute("name")===d)return e}else return e;if(e=xi(e.nextSibling),e===null)break}return null}function DS(e,i,s){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!s||(e=xi(e.nextSibling),e===null))return null;return e}function lv(e,i){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=xi(e.nextSibling),e===null))return null;return e}function Oh(e){return e.data==="$?"||e.data==="$~"}function Ph(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function US(e,i){var s=e.ownerDocument;if(e.data==="$~")e._reactRetry=i;else if(e.data!=="$?"||s.readyState!=="loading")i();else{var l=function(){i(),s.removeEventListener("DOMContentLoaded",l)};s.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function xi(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return e}var zh=null;function cv(e){e=e.nextSibling;for(var i=0;e;){if(e.nodeType===8){var s=e.data;if(s==="/$"||s==="/&"){if(i===0)return xi(e.nextSibling);i--}else s!=="$"&&s!=="$!"&&s!=="$?"&&s!=="$~"&&s!=="&"||i++}e=e.nextSibling}return null}function uv(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var s=e.data;if(s==="$"||s==="$!"||s==="$?"||s==="$~"||s==="&"){if(i===0)return e;i--}else s!=="/$"&&s!=="/&"||i++}e=e.previousSibling}return null}function fv(e,i,s){switch(i=Ac(s),e){case"html":if(e=i.documentElement,!e)throw Error(a(452));return e;case"head":if(e=i.head,!e)throw Error(a(453));return e;case"body":if(e=i.body,!e)throw Error(a(454));return e;default:throw Error(a(451))}}function ko(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);oo(e)}var yi=new Map,hv=new Set;function Cc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var va=G.d;G.d={f:LS,r:NS,D:OS,C:PS,L:zS,m:BS,X:FS,S:IS,M:GS};function LS(){var e=va.f(),i=_c();return e||i}function NS(e){var i=Da(e);i!==null&&i.tag===5&&i.type==="form"?wg(i):va.r(e)}var br=typeof document>"u"?null:document;function dv(e,i,s){var l=br;if(l&&typeof i=="string"&&i){var f=re(i);f='link[rel="'+e+'"][href="'+f+'"]',typeof s=="string"&&(f+='[crossorigin="'+s+'"]'),hv.has(f)||(hv.add(f),e={rel:e,crossOrigin:s,href:i},l.querySelector(f)===null&&(i=l.createElement("link"),On(i,"link",e),R(i),l.head.appendChild(i)))}}function OS(e){va.D(e),dv("dns-prefetch",e,null)}function PS(e,i){va.C(e,i),dv("preconnect",e,i)}function zS(e,i,s){va.L(e,i,s);var l=br;if(l&&e&&i){var f='link[rel="preload"][as="'+re(i)+'"]';i==="image"&&s&&s.imageSrcSet?(f+='[imagesrcset="'+re(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(f+='[imagesizes="'+re(s.imageSizes)+'"]')):f+='[href="'+re(e)+'"]';var d=f;switch(i){case"style":d=Tr(e);break;case"script":d=Ar(e)}yi.has(d)||(e=v({rel:"preload",href:i==="image"&&s&&s.imageSrcSet?void 0:e,as:i},s),yi.set(d,e),l.querySelector(f)!==null||i==="style"&&l.querySelector(Xo(d))||i==="script"&&l.querySelector(Wo(d))||(i=l.createElement("link"),On(i,"link",e),R(i),l.head.appendChild(i)))}}function BS(e,i){va.m(e,i);var s=br;if(s&&e){var l=i&&typeof i.as=="string"?i.as:"script",f='link[rel="modulepreload"][as="'+re(l)+'"][href="'+re(e)+'"]',d=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":d=Ar(e)}if(!yi.has(d)&&(e=v({rel:"modulepreload",href:e},i),yi.set(d,e),s.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(Wo(d)))return}l=s.createElement("link"),On(l,"link",e),R(l),s.head.appendChild(l)}}}function IS(e,i,s){va.S(e,i,s);var l=br;if(l&&e){var f=Ua(l).hoistableStyles,d=Tr(e);i=i||"default";var y=f.get(d);if(!y){var C={loading:0,preload:null};if(y=l.querySelector(Xo(d)))C.loading=5;else{e=v({rel:"stylesheet",href:e,"data-precedence":i},s),(s=yi.get(d))&&Bh(e,s);var F=y=l.createElement("link");R(F),On(F,"link",e),F._p=new Promise(function(et,dt){F.onload=et,F.onerror=dt}),F.addEventListener("load",function(){C.loading|=1}),F.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Rc(y,i,l)}y={type:"stylesheet",instance:y,count:1,state:C},f.set(d,y)}}}function FS(e,i){va.X(e,i);var s=br;if(s&&e){var l=Ua(s).hoistableScripts,f=Ar(e),d=l.get(f);d||(d=s.querySelector(Wo(f)),d||(e=v({src:e,async:!0},i),(i=yi.get(f))&&Ih(e,i),d=s.createElement("script"),R(d),On(d,"link",e),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(f,d))}}function GS(e,i){va.M(e,i);var s=br;if(s&&e){var l=Ua(s).hoistableScripts,f=Ar(e),d=l.get(f);d||(d=s.querySelector(Wo(f)),d||(e=v({src:e,async:!0,type:"module"},i),(i=yi.get(f))&&Ih(e,i),d=s.createElement("script"),R(d),On(d,"link",e),s.head.appendChild(d)),d={type:"script",instance:d,count:1,state:null},l.set(f,d))}}function pv(e,i,s,l){var f=(f=rt.current)?Cc(f):null;if(!f)throw Error(a(446));switch(e){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(i=Tr(s.href),s=Ua(f).hoistableStyles,l=s.get(i),l||(l={type:"style",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){e=Tr(s.href);var d=Ua(f).hoistableStyles,y=d.get(e);if(y||(f=f.ownerDocument||f,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},d.set(e,y),(d=f.querySelector(Xo(e)))&&!d._p&&(y.instance=d,y.state.loading=5),yi.has(e)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},yi.set(e,s),d||HS(f,e,s,y.state))),i&&l===null)throw Error(a(528,""));return y}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=s.async,s=s.src,typeof s=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=Ar(s),s=Ua(f).hoistableScripts,l=s.get(i),l||(l={type:"script",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,e))}}function Tr(e){return'href="'+re(e)+'"'}function Xo(e){return'link[rel="stylesheet"]['+e+"]"}function mv(e){return v({},e,{"data-precedence":e.precedence,precedence:null})}function HS(e,i,s,l){e.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=e.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),On(i,"link",s),R(i),e.head.appendChild(i))}function Ar(e){return'[src="'+re(e)+'"]'}function Wo(e){return"script[async]"+e}function gv(e,i,s){if(i.count++,i.instance===null)switch(i.type){case"style":var l=e.querySelector('style[data-href~="'+re(s.href)+'"]');if(l)return i.instance=l,R(l),l;var f=v({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),R(l),On(l,"style",f),Rc(l,s.precedence,e),i.instance=l;case"stylesheet":f=Tr(s.href);var d=e.querySelector(Xo(f));if(d)return i.state.loading|=4,i.instance=d,R(d),d;l=mv(s),(f=yi.get(f))&&Bh(l,f),d=(e.ownerDocument||e).createElement("link"),R(d);var y=d;return y._p=new Promise(function(C,F){y.onload=C,y.onerror=F}),On(d,"link",l),i.state.loading|=4,Rc(d,s.precedence,e),i.instance=d;case"script":return d=Ar(s.src),(f=e.querySelector(Wo(d)))?(i.instance=f,R(f),f):(l=s,(f=yi.get(d))&&(l=v({},s),Ih(l,f)),e=e.ownerDocument||e,f=e.createElement("script"),R(f),On(f,"link",l),e.head.appendChild(f),i.instance=f);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,Rc(l,s.precedence,e));return i.instance}function Rc(e,i,s){for(var l=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,d=f,y=0;y<l.length;y++){var C=l[y];if(C.dataset.precedence===i)d=C;else if(d!==f)break}d?d.parentNode.insertBefore(e,d.nextSibling):(i=s.nodeType===9?s.head:s,i.insertBefore(e,i.firstChild))}function Bh(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function Ih(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var wc=null;function vv(e,i,s){if(wc===null){var l=new Map,f=wc=new Map;f.set(s,l)}else f=wc,l=f.get(s),l||(l=new Map,f.set(s,l));if(l.has(e))return l;for(l.set(e,null),s=s.getElementsByTagName(e),f=0;f<s.length;f++){var d=s[f];if(!(d[ds]||d[un]||e==="link"&&d.getAttribute("rel")==="stylesheet")&&d.namespaceURI!=="http://www.w3.org/2000/svg"){var y=d.getAttribute(i)||"";y=e+y;var C=l.get(y);C?C.push(d):l.set(y,[d])}}return l}function _v(e,i,s){e=e.ownerDocument||e,e.head.insertBefore(s,i==="title"?e.querySelector("head > title"):null)}function VS(e,i,s){if(s===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;return i.rel==="stylesheet"?(e=i.disabled,typeof i.precedence=="string"&&e==null):!0;case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function xv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function kS(e,i,s,l){if(s.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var f=Tr(l.href),d=i.querySelector(Xo(f));if(d){i=d._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(e.count++,e=Dc.bind(e),i.then(e,e)),s.state.loading|=4,s.instance=d,R(d);return}d=i.ownerDocument||i,l=mv(l),(f=yi.get(f))&&Bh(l,f),d=d.createElement("link"),R(d);var y=d;y._p=new Promise(function(C,F){y.onload=C,y.onerror=F}),On(d,"link",l),s.instance=d}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(s,i),(i=s.state.preload)&&(s.state.loading&3)===0&&(e.count++,s=Dc.bind(e),i.addEventListener("load",s),i.addEventListener("error",s))}}var Fh=0;function XS(e,i){return e.stylesheets&&e.count===0&&Lc(e,e.stylesheets),0<e.count||0<e.imgCount?function(s){var l=setTimeout(function(){if(e.stylesheets&&Lc(e,e.stylesheets),e.unsuspend){var d=e.unsuspend;e.unsuspend=null,d()}},6e4+i);0<e.imgBytes&&Fh===0&&(Fh=62500*bS());var f=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Lc(e,e.stylesheets),e.unsuspend)){var d=e.unsuspend;e.unsuspend=null,d()}},(e.imgBytes>Fh?50:800)+i);return e.unsuspend=s,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(f)}}:null}function Dc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Lc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Uc=null;function Lc(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Uc=new Map,i.forEach(WS,e),Uc=null,Dc.call(e))}function WS(e,i){if(!(i.state.loading&4)){var s=Uc.get(e);if(s)var l=s.get(null);else{s=new Map,Uc.set(e,s);for(var f=e.querySelectorAll("link[data-precedence],style[data-precedence]"),d=0;d<f.length;d++){var y=f[d];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(s.set(y.dataset.precedence,y),l=y)}l&&s.set(null,l)}f=i.instance,y=f.getAttribute("data-precedence"),d=s.get(y)||l,d===l&&s.set(null,f),s.set(y,f),this.count++,l=Dc.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),d?d.parentNode.insertBefore(f,d.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(f,e.firstChild)),i.state.loading|=4}}var Yo={$$typeof:D,Provider:null,Consumer:null,_currentValue:st,_currentValue2:st,_threadCount:0};function YS(e,i,s,l,f,d,y,C,F){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ae(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ae(0),this.hiddenUpdates=Ae(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=d,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.incompleteTransitions=new Map}function yv(e,i,s,l,f,d,y,C,F,et,dt,vt){return e=new YS(e,i,s,y,F,et,dt,vt,C),i=1,d===!0&&(i|=24),d=$n(3,null,null,i),e.current=d,d.stateNode=e,i=_f(),i.refCount++,e.pooledCache=i,i.refCount++,d.memoizedState={element:l,isDehydrated:s,cache:i},Mf(d),e}function Sv(e){return e?(e=ir,e):ir}function Mv(e,i,s,l,f,d){f=Sv(f),l.context===null?l.context=f:l.pendingContext=f,l=Ia(i),l.payload={element:s},d=d===void 0?null:d,d!==null&&(l.callback=d),s=Fa(e,l,i),s!==null&&(Kn(s,e,i),bo(s,e,i))}function Ev(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var s=e.retryLane;e.retryLane=s!==0&&s<i?s:i}}function Gh(e,i){Ev(e,i),(e=e.alternate)&&Ev(e,i)}function bv(e){if(e.tag===13||e.tag===31){var i=_s(e,67108864);i!==null&&Kn(i,e,67108864),Gh(e,67108864)}}function Tv(e){if(e.tag===13||e.tag===31){var i=ai();i=ao(i);var s=_s(e,i);s!==null&&Kn(s,e,i),Gh(e,i)}}var Nc=!0;function qS(e,i,s,l){var f=B.T;B.T=null;var d=G.p;try{G.p=2,Hh(e,i,s,l)}finally{G.p=d,B.T=f}}function jS(e,i,s,l){var f=B.T;B.T=null;var d=G.p;try{G.p=8,Hh(e,i,s,l)}finally{G.p=d,B.T=f}}function Hh(e,i,s,l){if(Nc){var f=Vh(l);if(f===null)Ch(e,i,l,Oc,s),Cv(e,l);else if(KS(f,e,i,s,l))l.stopPropagation();else if(Cv(e,l),i&4&&-1<ZS.indexOf(e)){for(;f!==null;){var d=Da(f);if(d!==null)switch(d.tag){case 3:if(d=d.stateNode,d.current.memoizedState.isDehydrated){var y=Mt(d.pendingLanes);if(y!==0){var C=d;for(C.pendingLanes|=2,C.entangledLanes|=2;y;){var F=1<<31-zt(y);C.entanglements[1]|=F,y&=~F}Vi(d),(Ne&6)===0&&(gc=b()+500,Go(0))}}break;case 31:case 13:C=_s(d,2),C!==null&&Kn(C,d,2),_c(),Gh(d,2)}if(d=Vh(l),d===null&&Ch(e,i,l,Oc,s),d===f)break;f=d}f!==null&&l.stopPropagation()}else Ch(e,i,l,null,s)}}function Vh(e){return e=ku(e),kh(e)}var Oc=null;function kh(e){if(Oc=null,e=wa(e),e!==null){var i=c(e);if(i===null)e=null;else{var s=i.tag;if(s===13){if(e=u(i),e!==null)return e;e=null}else if(s===31){if(e=h(i),e!==null)return e;e=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return Oc=e,null}function Av(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(q()){case pt:return 2;case xt:return 8;case ft:case Jt:return 32;case Rt:return 268435456;default:return 32}default:return 32}}var Xh=!1,Ka=null,Ja=null,Qa=null,qo=new Map,jo=new Map,$a=[],ZS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Cv(e,i){switch(e){case"focusin":case"focusout":Ka=null;break;case"dragenter":case"dragleave":Ja=null;break;case"mouseover":case"mouseout":Qa=null;break;case"pointerover":case"pointerout":qo.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":jo.delete(i.pointerId)}}function Zo(e,i,s,l,f,d){return e===null||e.nativeEvent!==d?(e={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:d,targetContainers:[f]},i!==null&&(i=Da(i),i!==null&&bv(i)),e):(e.eventSystemFlags|=l,i=e.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),e)}function KS(e,i,s,l,f){switch(i){case"focusin":return Ka=Zo(Ka,e,i,s,l,f),!0;case"dragenter":return Ja=Zo(Ja,e,i,s,l,f),!0;case"mouseover":return Qa=Zo(Qa,e,i,s,l,f),!0;case"pointerover":var d=f.pointerId;return qo.set(d,Zo(qo.get(d)||null,e,i,s,l,f)),!0;case"gotpointercapture":return d=f.pointerId,jo.set(d,Zo(jo.get(d)||null,e,i,s,l,f)),!0}return!1}function Rv(e){var i=wa(e.target);if(i!==null){var s=c(i);if(s!==null){if(i=s.tag,i===13){if(i=u(s),i!==null){e.blockedOn=i,Ii(e.priority,function(){Tv(s)});return}}else if(i===31){if(i=h(s),i!==null){e.blockedOn=i,Ii(e.priority,function(){Tv(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){e.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Pc(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var s=Vh(e.nativeEvent);if(s===null){s=e.nativeEvent;var l=new s.constructor(s.type,s);Vu=l,s.target.dispatchEvent(l),Vu=null}else return i=Da(s),i!==null&&bv(i),e.blockedOn=s,!1;i.shift()}return!0}function wv(e,i,s){Pc(e)&&s.delete(i)}function JS(){Xh=!1,Ka!==null&&Pc(Ka)&&(Ka=null),Ja!==null&&Pc(Ja)&&(Ja=null),Qa!==null&&Pc(Qa)&&(Qa=null),qo.forEach(wv),jo.forEach(wv)}function zc(e,i){e.blockedOn===i&&(e.blockedOn=null,Xh||(Xh=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,JS)))}var Bc=null;function Dv(e){Bc!==e&&(Bc=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Bc===e&&(Bc=null);for(var i=0;i<e.length;i+=3){var s=e[i],l=e[i+1],f=e[i+2];if(typeof l!="function"){if(kh(l||s)===null)continue;break}var d=Da(s);d!==null&&(e.splice(i,3),i-=3,Vf(d,{pending:!0,data:f,method:s.method,action:l},l,f))}}))}function Cr(e){function i(F){return zc(F,e)}Ka!==null&&zc(Ka,e),Ja!==null&&zc(Ja,e),Qa!==null&&zc(Qa,e),qo.forEach(i),jo.forEach(i);for(var s=0;s<$a.length;s++){var l=$a[s];l.blockedOn===e&&(l.blockedOn=null)}for(;0<$a.length&&(s=$a[0],s.blockedOn===null);)Rv(s),s.blockedOn===null&&$a.shift();if(s=(e.ownerDocument||e).$$reactFormReplay,s!=null)for(l=0;l<s.length;l+=3){var f=s[l],d=s[l+1],y=f[Tn]||null;if(typeof d=="function")y||Dv(s);else if(y){var C=null;if(d&&d.hasAttribute("formAction")){if(f=d,y=d[Tn]||null)C=y.formAction;else if(kh(f)!==null)continue}else C=y.action;typeof C=="function"?s[l+1]=C:(s.splice(l,3),l-=3),Dv(s)}}}function Uv(){function e(d){d.canIntercept&&d.info==="react-transition"&&d.intercept({handler:function(){return new Promise(function(y){return f=y})},focusReset:"manual",scroll:"manual"})}function i(){f!==null&&(f(),f=null),l||setTimeout(s,20)}function s(){if(!l&&!navigation.transition){var d=navigation.currentEntry;d&&d.url!=null&&navigation.navigate(d.url,{state:d.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,f=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(s,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),f!==null&&(f(),f=null)}}}function Wh(e){this._internalRoot=e}Ic.prototype.render=Wh.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(a(409));var s=i.current,l=ai();Mv(s,l,e,i,null,null)},Ic.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;Mv(e.current,2,null,e,null,null),_c(),i[Ai]=null}};function Ic(e){this._internalRoot=e}Ic.prototype.unstable_scheduleHydration=function(e){if(e){var i=so();e={blockedOn:null,target:e,priority:i};for(var s=0;s<$a.length&&i!==0&&i<$a[s].priority;s++);$a.splice(s,0,e),s===0&&Rv(e)}};var Lv=t.version;if(Lv!=="19.2.3")throw Error(a(527,Lv,"19.2.3"));G.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(a(188)):(e=Object.keys(e).join(","),Error(a(268,e)));return e=p(i),e=e!==null?g(e):null,e=e===null?null:e.stateNode,e};var QS={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Fc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Fc.isDisabled&&Fc.supportsFiber)try{bt=Fc.inject(QS),Tt=Fc}catch{}}return Jo.createRoot=function(e,i){if(!o(e))throw Error(a(299));var s=!1,l="",f=Fg,d=Gg,y=Hg;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(f=i.onUncaughtError),i.onCaughtError!==void 0&&(d=i.onCaughtError),i.onRecoverableError!==void 0&&(y=i.onRecoverableError)),i=yv(e,1,!1,null,null,s,l,null,f,d,y,Uv),e[Ai]=i.current,Ah(e),new Wh(i)},Jo.hydrateRoot=function(e,i,s){if(!o(e))throw Error(a(299));var l=!1,f="",d=Fg,y=Gg,C=Hg,F=null;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onUncaughtError!==void 0&&(d=s.onUncaughtError),s.onCaughtError!==void 0&&(y=s.onCaughtError),s.onRecoverableError!==void 0&&(C=s.onRecoverableError),s.formState!==void 0&&(F=s.formState)),i=yv(e,1,!0,i,s??null,l,f,F,d,y,C,Uv),i.context=Sv(null),s=i.current,l=ai(),l=ao(l),f=Ia(l),f.callback=null,Fa(s,f,l),s=l,i.current.lanes=s,Bn(i,s),Vi(i),e[Ai]=i.current,Ah(e),new Ic(i)},Jo.version="19.2.3",Jo}var Vv;function lM(){if(Vv)return jh.exports;Vv=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(t){console.error(t)}}return r(),jh.exports=oM(),jh.exports}var cM=lM();const zp="182",uM=0,kv=1,fM=2,xu=1,hM=2,ll=3,us=0,Jn=1,Pi=2,ba=0,qr=1,Xv=2,Wv=3,Yv=4,dM=5,Fs=100,pM=101,mM=102,gM=103,vM=104,_M=200,xM=201,yM=202,SM=203,Bd=204,Id=205,MM=206,EM=207,bM=208,TM=209,AM=210,CM=211,RM=212,wM=213,DM=214,Fd=0,Gd=1,Hd=2,Zr=3,Vd=4,kd=5,Xd=6,Wd=7,Bp=0,UM=1,LM=2,ji=0,tx=1,ex=2,nx=3,ix=4,ax=5,sx=6,rx=7,ox=300,Xs=301,Kr=302,Yd=303,qd=304,zu=306,jd=1e3,Ea=1001,Zd=1002,zn=1003,NM=1004,Gc=1005,En=1006,Qh=1007,Vs=1008,li=1009,lx=1010,cx=1011,_l=1012,Ip=1013,Ki=1014,Yi=1015,Ca=1016,Fp=1017,Gp=1018,xl=1020,ux=35902,fx=35899,hx=1021,dx=1022,zi=1023,Ra=1026,ks=1027,px=1028,Hp=1029,Jr=1030,Vp=1031,kp=1033,yu=33776,Su=33777,Mu=33778,Eu=33779,Kd=35840,Jd=35841,Qd=35842,$d=35843,tp=36196,ep=37492,np=37496,ip=37488,ap=37489,sp=37490,rp=37491,op=37808,lp=37809,cp=37810,up=37811,fp=37812,hp=37813,dp=37814,pp=37815,mp=37816,gp=37817,vp=37818,_p=37819,xp=37820,yp=37821,Sp=36492,Mp=36494,Ep=36495,bp=36283,Tp=36284,Ap=36285,Cp=36286,OM=3200,mx=0,PM=1,os="",Mi="srgb",Qr="srgb-linear",Au="linear",Ge="srgb",Rr=7680,qv=519,zM=512,BM=513,IM=514,Xp=515,FM=516,GM=517,Wp=518,HM=519,Rp=35044,jv="300 es",qi=2e3,Cu=2001;function gx(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Ru(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function VM(){const r=Ru("canvas");return r.style.display="block",r}const Zv={};function wu(...r){const t="THREE."+r.shift();console.log(t,...r)}function ae(...r){const t="THREE."+r.shift();console.warn(t,...r)}function Te(...r){const t="THREE."+r.shift();console.error(t,...r)}function yl(...r){const t=r.join(" ");t in Zv||(Zv[t]=!0,ae(...r))}function kM(r,t,n){return new Promise(function(a,o){function c(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:a()}}setTimeout(c,n)})}class eo{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(n)===-1&&a[t].push(n)}hasEventListener(t,n){const a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(n)!==-1}removeEventListener(t,n){const a=this._listeners;if(a===void 0)return;const o=a[t];if(o!==void 0){const c=o.indexOf(n);c!==-1&&o.splice(c,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const a=n[t.type];if(a!==void 0){t.target=this;const o=a.slice(0);for(let c=0,u=o.length;c<u;c++)o[c].call(this,t);t.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=Math.PI/180,wp=180/Math.PI;function Ta(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Fn[r&255]+Fn[r>>8&255]+Fn[r>>16&255]+Fn[r>>24&255]+"-"+Fn[t&255]+Fn[t>>8&255]+"-"+Fn[t>>16&15|64]+Fn[t>>24&255]+"-"+Fn[n&63|128]+Fn[n>>8&255]+"-"+Fn[n>>16&255]+Fn[n>>24&255]+Fn[a&255]+Fn[a>>8&255]+Fn[a>>16&255]+Fn[a>>24&255]).toLowerCase()}function pe(r,t,n){return Math.max(t,Math.min(n,r))}function XM(r,t){return(r%t+t)%t}function $h(r,t,n){return(1-n)*r+n*t}function Wi(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Xe(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Pt{constructor(t=0,n=0){Pt.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,a=this.y,o=t.elements;return this.x=o[0]*n+o[3]*a+o[6],this.y=o[1]*n+o[4]*a+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=pe(this.x,t.x,n.x),this.y=pe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=pe(this.x,t,n),this.y=pe(this.y,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(pe(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(pe(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y;return n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const a=Math.cos(n),o=Math.sin(n),c=this.x-t.x,u=this.y-t.y;return this.x=c*a-u*o+t.x,this.y=c*o+u*a+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Al{constructor(t=0,n=0,a=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=a,this._w=o}static slerpFlat(t,n,a,o,c,u,h){let m=a[o+0],p=a[o+1],g=a[o+2],v=a[o+3],_=c[u+0],S=c[u+1],E=c[u+2],T=c[u+3];if(h<=0){t[n+0]=m,t[n+1]=p,t[n+2]=g,t[n+3]=v;return}if(h>=1){t[n+0]=_,t[n+1]=S,t[n+2]=E,t[n+3]=T;return}if(v!==T||m!==_||p!==S||g!==E){let M=m*_+p*S+g*E+v*T;M<0&&(_=-_,S=-S,E=-E,T=-T,M=-M);let x=1-h;if(M<.9995){const U=Math.acos(M),D=Math.sin(U);x=Math.sin(x*U)/D,h=Math.sin(h*U)/D,m=m*x+_*h,p=p*x+S*h,g=g*x+E*h,v=v*x+T*h}else{m=m*x+_*h,p=p*x+S*h,g=g*x+E*h,v=v*x+T*h;const U=1/Math.sqrt(m*m+p*p+g*g+v*v);m*=U,p*=U,g*=U,v*=U}}t[n]=m,t[n+1]=p,t[n+2]=g,t[n+3]=v}static multiplyQuaternionsFlat(t,n,a,o,c,u){const h=a[o],m=a[o+1],p=a[o+2],g=a[o+3],v=c[u],_=c[u+1],S=c[u+2],E=c[u+3];return t[n]=h*E+g*v+m*S-p*_,t[n+1]=m*E+g*_+p*v-h*S,t[n+2]=p*E+g*S+h*_-m*v,t[n+3]=g*E-h*v-m*_-p*S,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,a,o){return this._x=t,this._y=n,this._z=a,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const a=t._x,o=t._y,c=t._z,u=t._order,h=Math.cos,m=Math.sin,p=h(a/2),g=h(o/2),v=h(c/2),_=m(a/2),S=m(o/2),E=m(c/2);switch(u){case"XYZ":this._x=_*g*v+p*S*E,this._y=p*S*v-_*g*E,this._z=p*g*E+_*S*v,this._w=p*g*v-_*S*E;break;case"YXZ":this._x=_*g*v+p*S*E,this._y=p*S*v-_*g*E,this._z=p*g*E-_*S*v,this._w=p*g*v+_*S*E;break;case"ZXY":this._x=_*g*v-p*S*E,this._y=p*S*v+_*g*E,this._z=p*g*E+_*S*v,this._w=p*g*v-_*S*E;break;case"ZYX":this._x=_*g*v-p*S*E,this._y=p*S*v+_*g*E,this._z=p*g*E-_*S*v,this._w=p*g*v+_*S*E;break;case"YZX":this._x=_*g*v+p*S*E,this._y=p*S*v+_*g*E,this._z=p*g*E-_*S*v,this._w=p*g*v-_*S*E;break;case"XZY":this._x=_*g*v-p*S*E,this._y=p*S*v-_*g*E,this._z=p*g*E+_*S*v,this._w=p*g*v+_*S*E;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const a=n/2,o=Math.sin(a);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,a=n[0],o=n[4],c=n[8],u=n[1],h=n[5],m=n[9],p=n[2],g=n[6],v=n[10],_=a+h+v;if(_>0){const S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(g-m)*S,this._y=(c-p)*S,this._z=(u-o)*S}else if(a>h&&a>v){const S=2*Math.sqrt(1+a-h-v);this._w=(g-m)/S,this._x=.25*S,this._y=(o+u)/S,this._z=(c+p)/S}else if(h>v){const S=2*Math.sqrt(1+h-a-v);this._w=(c-p)/S,this._x=(o+u)/S,this._y=.25*S,this._z=(m+g)/S}else{const S=2*Math.sqrt(1+v-a-h);this._w=(u-o)/S,this._x=(c+p)/S,this._y=(m+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let a=t.dot(n)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,n){const a=this.angleTo(t);if(a===0)return this;const o=Math.min(1,n/a);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const a=t._x,o=t._y,c=t._z,u=t._w,h=n._x,m=n._y,p=n._z,g=n._w;return this._x=a*g+u*h+o*p-c*m,this._y=o*g+u*m+c*h-a*p,this._z=c*g+u*p+a*m-o*h,this._w=u*g-a*h-o*m-c*p,this._onChangeCallback(),this}slerp(t,n){if(n<=0)return this;if(n>=1)return this.copy(t);let a=t._x,o=t._y,c=t._z,u=t._w,h=this.dot(t);h<0&&(a=-a,o=-o,c=-c,u=-u,h=-h);let m=1-n;if(h<.9995){const p=Math.acos(h),g=Math.sin(p);m=Math.sin(m*p)/g,n=Math.sin(n*p)/g,this._x=this._x*m+a*n,this._y=this._y*m+o*n,this._z=this._z*m+c*n,this._w=this._w*m+u*n,this._onChangeCallback()}else this._x=this._x*m+a*n,this._y=this._y*m+o*n,this._z=this._z*m+c*n,this._w=this._w*m+u*n,this.normalize();return this}slerpQuaternions(t,n,a){return this.copy(t).slerp(n,a)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),o=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(o*Math.sin(t),o*Math.cos(t),c*Math.sin(n),c*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(t=0,n=0,a=0){X.prototype.isVector3=!0,this.x=t,this.y=n,this.z=a}set(t,n,a){return a===void 0&&(a=this.z),this.x=t,this.y=n,this.z=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Kv.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Kv.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[3]*a+c[6]*o,this.y=c[1]*n+c[4]*a+c[7]*o,this.z=c[2]*n+c[5]*a+c[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=t.elements,u=1/(c[3]*n+c[7]*a+c[11]*o+c[15]);return this.x=(c[0]*n+c[4]*a+c[8]*o+c[12])*u,this.y=(c[1]*n+c[5]*a+c[9]*o+c[13])*u,this.z=(c[2]*n+c[6]*a+c[10]*o+c[14])*u,this}applyQuaternion(t){const n=this.x,a=this.y,o=this.z,c=t.x,u=t.y,h=t.z,m=t.w,p=2*(u*o-h*a),g=2*(h*n-c*o),v=2*(c*a-u*n);return this.x=n+m*p+u*v-h*g,this.y=a+m*g+h*p-c*v,this.z=o+m*v+c*g-u*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,a=this.y,o=this.z,c=t.elements;return this.x=c[0]*n+c[4]*a+c[8]*o,this.y=c[1]*n+c[5]*a+c[9]*o,this.z=c[2]*n+c[6]*a+c[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=pe(this.x,t.x,n.x),this.y=pe(this.y,t.y,n.y),this.z=pe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=pe(this.x,t,n),this.y=pe(this.y,t,n),this.z=pe(this.z,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(pe(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const a=t.x,o=t.y,c=t.z,u=n.x,h=n.y,m=n.z;return this.x=o*m-c*h,this.y=c*u-a*m,this.z=a*h-o*u,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const a=t.dot(this)/n;return this.copy(t).multiplyScalar(a)}projectOnPlane(t){return td.copy(this).projectOnVector(t),this.sub(td)}reflect(t){return this.sub(td.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(t)/n;return Math.acos(pe(a,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,a=this.y-t.y,o=this.z-t.z;return n*n+a*a+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,a){const o=Math.sin(n)*t;return this.x=o*Math.sin(a),this.y=Math.cos(n)*t,this.z=o*Math.cos(a),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,a){return this.x=t*Math.sin(n),this.y=a,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),a=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=a,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(t),this.y=n,this.z=a*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const td=new X,Kv=new Al;class he{constructor(t,n,a,o,c,u,h,m,p){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,u,h,m,p)}set(t,n,a,o,c,u,h,m,p){const g=this.elements;return g[0]=t,g[1]=o,g[2]=h,g[3]=n,g[4]=c,g[5]=m,g[6]=a,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(t,n,a){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,u=a[0],h=a[3],m=a[6],p=a[1],g=a[4],v=a[7],_=a[2],S=a[5],E=a[8],T=o[0],M=o[3],x=o[6],U=o[1],D=o[4],w=o[7],O=o[2],I=o[5],N=o[8];return c[0]=u*T+h*U+m*O,c[3]=u*M+h*D+m*I,c[6]=u*x+h*w+m*N,c[1]=p*T+g*U+v*O,c[4]=p*M+g*D+v*I,c[7]=p*x+g*w+v*N,c[2]=_*T+S*U+E*O,c[5]=_*M+S*D+E*I,c[8]=_*x+S*w+E*N,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],h=t[5],m=t[6],p=t[7],g=t[8];return n*u*g-n*h*p-a*c*g+a*h*m+o*c*p-o*u*m}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],h=t[5],m=t[6],p=t[7],g=t[8],v=g*u-h*p,_=h*m-g*c,S=p*c-u*m,E=n*v+a*_+o*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=v*T,t[1]=(o*p-g*a)*T,t[2]=(h*a-o*u)*T,t[3]=_*T,t[4]=(g*n-o*m)*T,t[5]=(o*c-h*n)*T,t[6]=S*T,t[7]=(a*m-p*n)*T,t[8]=(u*n-a*c)*T,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,a,o,c,u,h){const m=Math.cos(c),p=Math.sin(c);return this.set(a*m,a*p,-a*(m*u+p*h)+u+t,-o*p,o*m,-o*(-p*u+m*h)+h+n,0,0,1),this}scale(t,n){return this.premultiply(ed.makeScale(t,n)),this}rotate(t){return this.premultiply(ed.makeRotation(-t)),this}translate(t,n){return this.premultiply(ed.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<9;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<9;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ed=new he,Jv=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qv=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function WM(){const r={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(o,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===Ge&&(o.r=Aa(o.r),o.g=Aa(o.g),o.b=Aa(o.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[c].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ge&&(o.r=jr(o.r),o.g=jr(o.g),o.b=jr(o.b))),o},workingToColorSpace:function(o,c){return this.convert(o,this.workingColorSpace,c)},colorSpaceToWorking:function(o,c){return this.convert(o,c,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===os?Au:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,c=this.workingColorSpace){return o.fromArray(this.spaces[c].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,c,u){return o.copy(this.spaces[c].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,c){return yl("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(o,c)},toWorkingColorSpace:function(o,c){return yl("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(o,c)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return r.define({[Qr]:{primaries:t,whitePoint:a,transfer:Au,toXYZ:Jv,fromXYZ:Qv,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:t,whitePoint:a,transfer:Ge,toXYZ:Jv,fromXYZ:Qv,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),r}const Ce=WM();function Aa(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function jr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let wr;class YM{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{wr===void 0&&(wr=Ru("canvas")),wr.width=t.width,wr.height=t.height;const o=wr.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),a=wr}return a.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Ru("canvas");n.width=t.width,n.height=t.height;const a=n.getContext("2d");a.drawImage(t,0,0,t.width,t.height);const o=a.getImageData(0,0,t.width,t.height),c=o.data;for(let u=0;u<c.length;u++)c[u]=Aa(c[u]/255)*255;return a.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(Aa(n[a]/255)*255):n[a]=Aa(n[a]);return{data:n,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let qM=0;class Yp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qM++}),this.uuid=Ta(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const a={uuid:this.uuid,url:""},o=this.data;if(o!==null){let c;if(Array.isArray(o)){c=[];for(let u=0,h=o.length;u<h;u++)o[u].isDataTexture?c.push(nd(o[u].image)):c.push(nd(o[u]))}else c=nd(o);a.url=c}return n||(t.images[this.uuid]=a),a}}function nd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?YM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}let jM=0;const id=new X;class Hn extends eo{constructor(t=Hn.DEFAULT_IMAGE,n=Hn.DEFAULT_MAPPING,a=Ea,o=Ea,c=En,u=Vs,h=zi,m=li,p=Hn.DEFAULT_ANISOTROPY,g=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=Ta(),this.name="",this.source=new Yp(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=o,this.magFilter=c,this.minFilter=u,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=m,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(id).x}get height(){return this.source.getSize(id).y}get depth(){return this.source.getSize(id).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const a=t[n];if(a===void 0){ae(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){ae(`Texture.setValues(): property '${n}' does not exist.`);continue}o&&a&&o.isVector2&&a.isVector2||o&&a&&o.isVector3&&a.isVector3||o&&a&&o.isMatrix3&&a.isMatrix3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(t.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ox)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jd:t.x=t.x-Math.floor(t.x);break;case Ea:t.x=t.x<0?0:1;break;case Zd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jd:t.y=t.y-Math.floor(t.y);break;case Ea:t.y=t.y<0?0:1;break;case Zd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=ox;Hn.DEFAULT_ANISOTROPY=1;class on{constructor(t=0,n=0,a=0,o=1){on.prototype.isVector4=!0,this.x=t,this.y=n,this.z=a,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,a,o){return this.x=t,this.y=n,this.z=a,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,a=this.y,o=this.z,c=this.w,u=t.elements;return this.x=u[0]*n+u[4]*a+u[8]*o+u[12]*c,this.y=u[1]*n+u[5]*a+u[9]*o+u[13]*c,this.z=u[2]*n+u[6]*a+u[10]*o+u[14]*c,this.w=u[3]*n+u[7]*a+u[11]*o+u[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,a,o,c;const m=t.elements,p=m[0],g=m[4],v=m[8],_=m[1],S=m[5],E=m[9],T=m[2],M=m[6],x=m[10];if(Math.abs(g-_)<.01&&Math.abs(v-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(g+_)<.1&&Math.abs(v+T)<.1&&Math.abs(E+M)<.1&&Math.abs(p+S+x-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const D=(p+1)/2,w=(S+1)/2,O=(x+1)/2,I=(g+_)/4,N=(v+T)/4,W=(E+M)/4;return D>w&&D>O?D<.01?(a=0,o=.707106781,c=.707106781):(a=Math.sqrt(D),o=I/a,c=N/a):w>O?w<.01?(a=.707106781,o=0,c=.707106781):(o=Math.sqrt(w),a=I/o,c=W/o):O<.01?(a=.707106781,o=.707106781,c=0):(c=Math.sqrt(O),a=N/c,o=W/c),this.set(a,o,c,n),this}let U=Math.sqrt((M-E)*(M-E)+(v-T)*(v-T)+(_-g)*(_-g));return Math.abs(U)<.001&&(U=1),this.x=(M-E)/U,this.y=(v-T)/U,this.z=(_-g)/U,this.w=Math.acos((p+S+x-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=pe(this.x,t.x,n.x),this.y=pe(this.y,t.y,n.y),this.z=pe(this.z,t.z,n.z),this.w=pe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=pe(this.x,t,n),this.y=pe(this.y,t,n),this.z=pe(this.z,t,n),this.w=pe(this.w,t,n),this}clampLength(t,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(pe(a,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,a){return this.x=t.x+(n.x-t.x)*a,this.y=t.y+(n.y-t.y)*a,this.z=t.z+(n.z-t.z)*a,this.w=t.w+(n.w-t.w)*a,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ZM extends eo{constructor(t=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},a),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=a.depth,this.scissor=new on(0,0,t,n),this.scissorTest=!1,this.viewport=new on(0,0,t,n);const o={width:t,height:n,depth:a.depth},c=new Hn(o);this.textures=[];const u=a.count;for(let h=0;h<u;h++)this.textures[h]=c.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview}_setTextureOptions(t={}){const n={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,a=1){if(this.width!==t||this.height!==n||this.depth!==a){this.width=t,this.height=n,this.depth=a;for(let o=0,c=this.textures.length;o<c;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=a,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,a=t.textures.length;n<a;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},t.textures[n].image);this.textures[n].source=new Yp(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends ZM{constructor(t=1,n=1,a={}){super(t,n,a),this.isWebGLRenderTarget=!0}}class vx extends Hn{constructor(t=null,n=1,a=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class KM extends Hn{constructor(t=null,n=1,a=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:a,depth:o},this.magFilter=zn,this.minFilter=zn,this.wrapR=Ea,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cl{constructor(t=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n+=3)this.expandByPoint(Ui.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,a=t.count;n<a;n++)this.expandByPoint(Ui.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,a=t.length;n<a;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const a=Ui.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const a=t.geometry;if(a!==void 0){const c=a.getAttribute("position");if(n===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let u=0,h=c.count;u<h;u++)t.isMesh===!0?t.getVertexPosition(u,Ui):Ui.fromBufferAttribute(c,u),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hc.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Hc.copy(a.boundingBox)),Hc.applyMatrix4(t.matrixWorld),this.union(Hc)}const o=t.children;for(let c=0,u=o.length;c<u;c++)this.expandByObject(o[c],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,a;return t.normal.x>0?(n=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),n<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qo),Vc.subVectors(this.max,Qo),Dr.subVectors(t.a,Qo),Ur.subVectors(t.b,Qo),Lr.subVectors(t.c,Qo),es.subVectors(Ur,Dr),ns.subVectors(Lr,Ur),Us.subVectors(Dr,Lr);let n=[0,-es.z,es.y,0,-ns.z,ns.y,0,-Us.z,Us.y,es.z,0,-es.x,ns.z,0,-ns.x,Us.z,0,-Us.x,-es.y,es.x,0,-ns.y,ns.x,0,-Us.y,Us.x,0];return!ad(n,Dr,Ur,Lr,Vc)||(n=[1,0,0,0,1,0,0,0,1],!ad(n,Dr,Ur,Lr,Vc))?!1:(kc.crossVectors(es,ns),n=[kc.x,kc.y,kc.z],ad(n,Dr,Ur,Lr,Vc))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_a),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const _a=[new X,new X,new X,new X,new X,new X,new X,new X],Ui=new X,Hc=new Cl,Dr=new X,Ur=new X,Lr=new X,es=new X,ns=new X,Us=new X,Qo=new X,Vc=new X,kc=new X,Ls=new X;function ad(r,t,n,a,o){for(let c=0,u=r.length-3;c<=u;c+=3){Ls.fromArray(r,c);const h=o.x*Math.abs(Ls.x)+o.y*Math.abs(Ls.y)+o.z*Math.abs(Ls.z),m=t.dot(Ls),p=n.dot(Ls),g=a.dot(Ls);if(Math.max(-Math.max(m,p,g),Math.min(m,p,g))>h)return!1}return!0}const JM=new Cl,$o=new X,sd=new X;class Bu{constructor(t=new X,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const a=this.center;n!==void 0?a.copy(n):JM.setFromPoints(t).getCenter(a);let o=0;for(let c=0,u=t.length;c<u;c++)o=Math.max(o,a.distanceToSquared(t[c]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const a=this.center.distanceToSquared(t);return n.copy(t),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$o.subVectors(t,this.center);const n=$o.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),o=(a-this.radius)*.5;this.center.addScaledVector($o,o/a),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($o.copy(t.center).add(sd)),this.expandByPoint($o.copy(t.center).sub(sd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const xa=new X,rd=new X,Xc=new X,is=new X,od=new X,Wc=new X,ld=new X;class qp{constructor(t=new X,n=new X(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xa)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=xa.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(xa.copy(this.origin).addScaledVector(this.direction,n),xa.distanceToSquared(t))}distanceSqToSegment(t,n,a,o){rd.copy(t).add(n).multiplyScalar(.5),Xc.copy(n).sub(t).normalize(),is.copy(this.origin).sub(rd);const c=t.distanceTo(n)*.5,u=-this.direction.dot(Xc),h=is.dot(this.direction),m=-is.dot(Xc),p=is.lengthSq(),g=Math.abs(1-u*u);let v,_,S,E;if(g>0)if(v=u*m-h,_=u*h-m,E=c*g,v>=0)if(_>=-E)if(_<=E){const T=1/g;v*=T,_*=T,S=v*(v+u*_+2*h)+_*(u*v+_+2*m)+p}else _=c,v=Math.max(0,-(u*_+h)),S=-v*v+_*(_+2*m)+p;else _=-c,v=Math.max(0,-(u*_+h)),S=-v*v+_*(_+2*m)+p;else _<=-E?(v=Math.max(0,-(-u*c+h)),_=v>0?-c:Math.min(Math.max(-c,-m),c),S=-v*v+_*(_+2*m)+p):_<=E?(v=0,_=Math.min(Math.max(-c,-m),c),S=_*(_+2*m)+p):(v=Math.max(0,-(u*c+h)),_=v>0?c:Math.min(Math.max(-c,-m),c),S=-v*v+_*(_+2*m)+p);else _=u>0?-c:c,v=Math.max(0,-(u*_+h)),S=-v*v+_*(_+2*m)+p;return a&&a.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(rd).addScaledVector(Xc,_),S}intersectSphere(t,n){xa.subVectors(t.center,this.origin);const a=xa.dot(this.direction),o=xa.dot(xa)-a*a,c=t.radius*t.radius;if(o>c)return null;const u=Math.sqrt(c-o),h=a-u,m=a+u;return m<0?null:h<0?this.at(m,n):this.at(h,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(t.normal)+t.constant)/n;return a>=0?a:null}intersectPlane(t,n){const a=this.distanceToPlane(t);return a===null?null:this.at(a,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let a,o,c,u,h,m;const p=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,_=this.origin;return p>=0?(a=(t.min.x-_.x)*p,o=(t.max.x-_.x)*p):(a=(t.max.x-_.x)*p,o=(t.min.x-_.x)*p),g>=0?(c=(t.min.y-_.y)*g,u=(t.max.y-_.y)*g):(c=(t.max.y-_.y)*g,u=(t.min.y-_.y)*g),a>u||c>o||((c>a||isNaN(a))&&(a=c),(u<o||isNaN(o))&&(o=u),v>=0?(h=(t.min.z-_.z)*v,m=(t.max.z-_.z)*v):(h=(t.max.z-_.z)*v,m=(t.min.z-_.z)*v),a>m||h>o)||((h>a||a!==a)&&(a=h),(m<o||o!==o)&&(o=m),o<0)?null:this.at(a>=0?a:o,n)}intersectsBox(t){return this.intersectBox(t,xa)!==null}intersectTriangle(t,n,a,o,c){od.subVectors(n,t),Wc.subVectors(a,t),ld.crossVectors(od,Wc);let u=this.direction.dot(ld),h;if(u>0){if(o)return null;h=1}else if(u<0)h=-1,u=-u;else return null;is.subVectors(this.origin,t);const m=h*this.direction.dot(Wc.crossVectors(is,Wc));if(m<0)return null;const p=h*this.direction.dot(od.cross(is));if(p<0||m+p>u)return null;const g=-h*is.dot(ld);return g<0?null:this.at(g/u,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(t,n,a,o,c,u,h,m,p,g,v,_,S,E,T,M){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,a,o,c,u,h,m,p,g,v,_,S,E,T,M)}set(t,n,a,o,c,u,h,m,p,g,v,_,S,E,T,M){const x=this.elements;return x[0]=t,x[4]=n,x[8]=a,x[12]=o,x[1]=c,x[5]=u,x[9]=h,x[13]=m,x[2]=p,x[6]=g,x[10]=v,x[14]=_,x[3]=S,x[7]=E,x[11]=T,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(t){const n=this.elements,a=t.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(t){const n=this.elements,a=t.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,a){return this.determinant()===0?(t.set(1,0,0),n.set(0,1,0),a.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(t,n,a){return this.set(t.x,n.x,a.x,0,t.y,n.y,a.y,0,t.z,n.z,a.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const n=this.elements,a=t.elements,o=1/Nr.setFromMatrixColumn(t,0).length(),c=1/Nr.setFromMatrixColumn(t,1).length(),u=1/Nr.setFromMatrixColumn(t,2).length();return n[0]=a[0]*o,n[1]=a[1]*o,n[2]=a[2]*o,n[3]=0,n[4]=a[4]*c,n[5]=a[5]*c,n[6]=a[6]*c,n[7]=0,n[8]=a[8]*u,n[9]=a[9]*u,n[10]=a[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,a=t.x,o=t.y,c=t.z,u=Math.cos(a),h=Math.sin(a),m=Math.cos(o),p=Math.sin(o),g=Math.cos(c),v=Math.sin(c);if(t.order==="XYZ"){const _=u*g,S=u*v,E=h*g,T=h*v;n[0]=m*g,n[4]=-m*v,n[8]=p,n[1]=S+E*p,n[5]=_-T*p,n[9]=-h*m,n[2]=T-_*p,n[6]=E+S*p,n[10]=u*m}else if(t.order==="YXZ"){const _=m*g,S=m*v,E=p*g,T=p*v;n[0]=_+T*h,n[4]=E*h-S,n[8]=u*p,n[1]=u*v,n[5]=u*g,n[9]=-h,n[2]=S*h-E,n[6]=T+_*h,n[10]=u*m}else if(t.order==="ZXY"){const _=m*g,S=m*v,E=p*g,T=p*v;n[0]=_-T*h,n[4]=-u*v,n[8]=E+S*h,n[1]=S+E*h,n[5]=u*g,n[9]=T-_*h,n[2]=-u*p,n[6]=h,n[10]=u*m}else if(t.order==="ZYX"){const _=u*g,S=u*v,E=h*g,T=h*v;n[0]=m*g,n[4]=E*p-S,n[8]=_*p+T,n[1]=m*v,n[5]=T*p+_,n[9]=S*p-E,n[2]=-p,n[6]=h*m,n[10]=u*m}else if(t.order==="YZX"){const _=u*m,S=u*p,E=h*m,T=h*p;n[0]=m*g,n[4]=T-_*v,n[8]=E*v+S,n[1]=v,n[5]=u*g,n[9]=-h*g,n[2]=-p*g,n[6]=S*v+E,n[10]=_-T*v}else if(t.order==="XZY"){const _=u*m,S=u*p,E=h*m,T=h*p;n[0]=m*g,n[4]=-v,n[8]=p*g,n[1]=_*v+T,n[5]=u*g,n[9]=S*v-E,n[2]=E*v-S,n[6]=h*g,n[10]=T*v+_}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(QM,t,$M)}lookAt(t,n,a){const o=this.elements;return si.subVectors(t,n),si.lengthSq()===0&&(si.z=1),si.normalize(),as.crossVectors(a,si),as.lengthSq()===0&&(Math.abs(a.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),as.crossVectors(a,si)),as.normalize(),Yc.crossVectors(si,as),o[0]=as.x,o[4]=Yc.x,o[8]=si.x,o[1]=as.y,o[5]=Yc.y,o[9]=si.y,o[2]=as.z,o[6]=Yc.z,o[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const a=t.elements,o=n.elements,c=this.elements,u=a[0],h=a[4],m=a[8],p=a[12],g=a[1],v=a[5],_=a[9],S=a[13],E=a[2],T=a[6],M=a[10],x=a[14],U=a[3],D=a[7],w=a[11],O=a[15],I=o[0],N=o[4],W=o[8],A=o[12],L=o[1],H=o[5],J=o[9],$=o[13],ut=o[2],lt=o[6],B=o[10],G=o[14],st=o[3],St=o[7],yt=o[11],z=o[15];return c[0]=u*I+h*L+m*ut+p*st,c[4]=u*N+h*H+m*lt+p*St,c[8]=u*W+h*J+m*B+p*yt,c[12]=u*A+h*$+m*G+p*z,c[1]=g*I+v*L+_*ut+S*st,c[5]=g*N+v*H+_*lt+S*St,c[9]=g*W+v*J+_*B+S*yt,c[13]=g*A+v*$+_*G+S*z,c[2]=E*I+T*L+M*ut+x*st,c[6]=E*N+T*H+M*lt+x*St,c[10]=E*W+T*J+M*B+x*yt,c[14]=E*A+T*$+M*G+x*z,c[3]=U*I+D*L+w*ut+O*st,c[7]=U*N+D*H+w*lt+O*St,c[11]=U*W+D*J+w*B+O*yt,c[15]=U*A+D*$+w*G+O*z,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],a=t[4],o=t[8],c=t[12],u=t[1],h=t[5],m=t[9],p=t[13],g=t[2],v=t[6],_=t[10],S=t[14],E=t[3],T=t[7],M=t[11],x=t[15],U=m*S-p*_,D=h*S-p*v,w=h*_-m*v,O=u*S-p*g,I=u*_-m*g,N=u*v-h*g;return n*(T*U-M*D+x*w)-a*(E*U-M*O+x*I)+o*(E*D-T*O+x*N)-c*(E*w-T*I+M*N)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,a){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=a),this}invert(){const t=this.elements,n=t[0],a=t[1],o=t[2],c=t[3],u=t[4],h=t[5],m=t[6],p=t[7],g=t[8],v=t[9],_=t[10],S=t[11],E=t[12],T=t[13],M=t[14],x=t[15],U=v*M*p-T*_*p+T*m*S-h*M*S-v*m*x+h*_*x,D=E*_*p-g*M*p-E*m*S+u*M*S+g*m*x-u*_*x,w=g*T*p-E*v*p+E*h*S-u*T*S-g*h*x+u*v*x,O=E*v*m-g*T*m-E*h*_+u*T*_+g*h*M-u*v*M,I=n*U+a*D+o*w+c*O;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/I;return t[0]=U*N,t[1]=(T*_*c-v*M*c-T*o*S+a*M*S+v*o*x-a*_*x)*N,t[2]=(h*M*c-T*m*c+T*o*p-a*M*p-h*o*x+a*m*x)*N,t[3]=(v*m*c-h*_*c-v*o*p+a*_*p+h*o*S-a*m*S)*N,t[4]=D*N,t[5]=(g*M*c-E*_*c+E*o*S-n*M*S-g*o*x+n*_*x)*N,t[6]=(E*m*c-u*M*c-E*o*p+n*M*p+u*o*x-n*m*x)*N,t[7]=(u*_*c-g*m*c+g*o*p-n*_*p-u*o*S+n*m*S)*N,t[8]=w*N,t[9]=(E*v*c-g*T*c-E*a*S+n*T*S+g*a*x-n*v*x)*N,t[10]=(u*T*c-E*h*c+E*a*p-n*T*p-u*a*x+n*h*x)*N,t[11]=(g*h*c-u*v*c-g*a*p+n*v*p+u*a*S-n*h*S)*N,t[12]=O*N,t[13]=(g*T*o-E*v*o+E*a*_-n*T*_-g*a*M+n*v*M)*N,t[14]=(E*h*o-u*T*o-E*a*m+n*T*m+u*a*M-n*h*M)*N,t[15]=(u*v*o-g*h*o+g*a*m-n*v*m-u*a*_+n*h*_)*N,this}scale(t){const n=this.elements,a=t.x,o=t.y,c=t.z;return n[0]*=a,n[4]*=o,n[8]*=c,n[1]*=a,n[5]*=o,n[9]*=c,n[2]*=a,n[6]*=o,n[10]*=c,n[3]*=a,n[7]*=o,n[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],a=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,a,o))}makeTranslation(t,n,a){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),a=Math.sin(t);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),a=Math.sin(t);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const a=Math.cos(n),o=Math.sin(n),c=1-a,u=t.x,h=t.y,m=t.z,p=c*u,g=c*h;return this.set(p*u+a,p*h-o*m,p*m+o*h,0,p*h+o*m,g*h+a,g*m-o*u,0,p*m-o*h,g*m+o*u,c*m*m+a,0,0,0,0,1),this}makeScale(t,n,a){return this.set(t,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(t,n,a,o,c,u){return this.set(1,a,c,0,t,1,u,0,n,o,1,0,0,0,0,1),this}compose(t,n,a){const o=this.elements,c=n._x,u=n._y,h=n._z,m=n._w,p=c+c,g=u+u,v=h+h,_=c*p,S=c*g,E=c*v,T=u*g,M=u*v,x=h*v,U=m*p,D=m*g,w=m*v,O=a.x,I=a.y,N=a.z;return o[0]=(1-(T+x))*O,o[1]=(S+w)*O,o[2]=(E-D)*O,o[3]=0,o[4]=(S-w)*I,o[5]=(1-(_+x))*I,o[6]=(M+U)*I,o[7]=0,o[8]=(E+D)*N,o[9]=(M-U)*N,o[10]=(1-(_+T))*N,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,a){const o=this.elements;if(t.x=o[12],t.y=o[13],t.z=o[14],this.determinant()===0)return a.set(1,1,1),n.identity(),this;let c=Nr.set(o[0],o[1],o[2]).length();const u=Nr.set(o[4],o[5],o[6]).length(),h=Nr.set(o[8],o[9],o[10]).length();this.determinant()<0&&(c=-c),Li.copy(this);const p=1/c,g=1/u,v=1/h;return Li.elements[0]*=p,Li.elements[1]*=p,Li.elements[2]*=p,Li.elements[4]*=g,Li.elements[5]*=g,Li.elements[6]*=g,Li.elements[8]*=v,Li.elements[9]*=v,Li.elements[10]*=v,n.setFromRotationMatrix(Li),a.x=c,a.y=u,a.z=h,this}makePerspective(t,n,a,o,c,u,h=qi,m=!1){const p=this.elements,g=2*c/(n-t),v=2*c/(a-o),_=(n+t)/(n-t),S=(a+o)/(a-o);let E,T;if(m)E=c/(u-c),T=u*c/(u-c);else if(h===qi)E=-(u+c)/(u-c),T=-2*u*c/(u-c);else if(h===Cu)E=-u/(u-c),T=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,n,a,o,c,u,h=qi,m=!1){const p=this.elements,g=2/(n-t),v=2/(a-o),_=-(n+t)/(n-t),S=-(a+o)/(a-o);let E,T;if(m)E=1/(u-c),T=u/(u-c);else if(h===qi)E=-2/(u-c),T=-(u+c)/(u-c);else if(h===Cu)E=-1/(u-c),T=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=v,p[9]=0,p[13]=S,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const n=this.elements,a=t.elements;for(let o=0;o<16;o++)if(n[o]!==a[o])return!1;return!0}fromArray(t,n=0){for(let a=0;a<16;a++)this.elements[a]=t[a+n];return this}toArray(t=[],n=0){const a=this.elements;return t[n]=a[0],t[n+1]=a[1],t[n+2]=a[2],t[n+3]=a[3],t[n+4]=a[4],t[n+5]=a[5],t[n+6]=a[6],t[n+7]=a[7],t[n+8]=a[8],t[n+9]=a[9],t[n+10]=a[10],t[n+11]=a[11],t[n+12]=a[12],t[n+13]=a[13],t[n+14]=a[14],t[n+15]=a[15],t}}const Nr=new X,Li=new je,QM=new X(0,0,0),$M=new X(1,1,1),as=new X,Yc=new X,si=new X,$v=new je,t_=new Al;class Ji{constructor(t=0,n=0,a=0,o=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=a,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,a,o=this._order){return this._x=t,this._y=n,this._z=a,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,a=!0){const o=t.elements,c=o[0],u=o[4],h=o[8],m=o[1],p=o[5],g=o[9],v=o[2],_=o[6],S=o[10];switch(n){case"XYZ":this._y=Math.asin(pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,S),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-v,c),this._z=0);break;case"ZXY":this._x=Math.asin(pe(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(m,c));break;case"ZYX":this._y=Math.asin(-pe(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(m,c)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(pe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-v,c)):(this._x=0,this._y=Math.atan2(h,S));break;case"XZY":this._z=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(h,c)):(this._x=Math.atan2(-g,S),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,a){return $v.makeRotationFromQuaternion(t),this.setFromRotationMatrix($v,n,a)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return t_.setFromEuler(this),this.setFromQuaternion(t_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class jp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tE=0;const e_=new X,Or=new Al,ya=new je,qc=new X,tl=new X,eE=new X,nE=new Al,n_=new X(1,0,0),i_=new X(0,1,0),a_=new X(0,0,1),s_={type:"added"},iE={type:"removed"},Pr={type:"childadded",child:null},cd={type:"childremoved",child:null};class bn extends eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tE++}),this.uuid=Ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const t=new X,n=new Ji,a=new Al,o=new X(1,1,1);function c(){a.setFromEuler(n,!1)}function u(){n.setFromQuaternion(a,void 0,!1)}n._onChange(c),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new je},normalMatrix:{value:new he}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Or.setFromAxisAngle(t,n),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,n){return Or.setFromAxisAngle(t,n),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(n_,t)}rotateY(t){return this.rotateOnAxis(i_,t)}rotateZ(t){return this.rotateOnAxis(a_,t)}translateOnAxis(t,n){return e_.copy(t).applyQuaternion(this.quaternion),this.position.add(e_.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(n_,t)}translateY(t){return this.translateOnAxis(i_,t)}translateZ(t){return this.translateOnAxis(a_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(t,n,a){t.isVector3?qc.copy(t):qc.set(t,n,a);const o=this.parent;this.updateWorldMatrix(!0,!1),tl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(tl,qc,this.up):ya.lookAt(qc,tl,this.up),this.quaternion.setFromRotationMatrix(ya),o&&(ya.extractRotation(o.matrixWorld),Or.setFromRotationMatrix(ya),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(s_),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):Te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(iE),cd.child=t,this.dispatchEvent(cd),cd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ya.multiply(t.parent.matrixWorld)),t.applyMatrix4(ya),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(s_),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let a=0,o=this.children.length;a<o;a++){const u=this.children[a].getObjectByProperty(t,n);if(u!==void 0)return u}}getObjectsByProperty(t,n,a=[]){this[t]===n&&a.push(this);const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].getObjectsByProperty(t,n,a);return a}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,t,eE),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,nE,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let a=0,o=n.length;a<o;a++)n[a].updateMatrixWorld(t)}updateWorldMatrix(t,n){const a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let c=0,u=o.length;c<u;c++)o[c].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",a={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function c(h,m){return h[m.uuid]===void 0&&(h[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=c(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const m=h.shapes;if(Array.isArray(m))for(let p=0,g=m.length;p<g;p++){const v=m[p];c(t.shapes,v)}else c(t.shapes,m)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let m=0,p=this.material.length;m<p;m++)h.push(c(t.materials,this.material[m]));o.material=h}else o.material=c(t.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const m=this.animations[h];o.animations.push(c(t.animations,m))}}if(n){const h=u(t.geometries),m=u(t.materials),p=u(t.textures),g=u(t.images),v=u(t.shapes),_=u(t.skeletons),S=u(t.animations),E=u(t.nodes);h.length>0&&(a.geometries=h),m.length>0&&(a.materials=m),p.length>0&&(a.textures=p),g.length>0&&(a.images=g),v.length>0&&(a.shapes=v),_.length>0&&(a.skeletons=_),S.length>0&&(a.animations=S),E.length>0&&(a.nodes=E)}return a.object=o,a;function u(h){const m=[];for(const p in h){const g=h[p];delete g.metadata,m.push(g)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let a=0;a<t.children.length;a++){const o=t.children[a];this.add(o.clone())}return this}}bn.DEFAULT_UP=new X(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new X,Sa=new X,ud=new X,Ma=new X,zr=new X,Br=new X,r_=new X,fd=new X,hd=new X,dd=new X,pd=new on,md=new on,gd=new on;class ci{constructor(t=new X,n=new X,a=new X){this.a=t,this.b=n,this.c=a}static getNormal(t,n,a,o){o.subVectors(a,n),Ni.subVectors(t,n),o.cross(Ni);const c=o.lengthSq();return c>0?o.multiplyScalar(1/Math.sqrt(c)):o.set(0,0,0)}static getBarycoord(t,n,a,o,c){Ni.subVectors(o,n),Sa.subVectors(a,n),ud.subVectors(t,n);const u=Ni.dot(Ni),h=Ni.dot(Sa),m=Ni.dot(ud),p=Sa.dot(Sa),g=Sa.dot(ud),v=u*p-h*h;if(v===0)return c.set(0,0,0),null;const _=1/v,S=(p*m-h*g)*_,E=(u*g-h*m)*_;return c.set(1-S-E,E,S)}static containsPoint(t,n,a,o){return this.getBarycoord(t,n,a,o,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(t,n,a,o,c,u,h,m){return this.getBarycoord(t,n,a,o,Ma)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(c,Ma.x),m.addScaledVector(u,Ma.y),m.addScaledVector(h,Ma.z),m)}static getInterpolatedAttribute(t,n,a,o,c,u){return pd.setScalar(0),md.setScalar(0),gd.setScalar(0),pd.fromBufferAttribute(t,n),md.fromBufferAttribute(t,a),gd.fromBufferAttribute(t,o),u.setScalar(0),u.addScaledVector(pd,c.x),u.addScaledVector(md,c.y),u.addScaledVector(gd,c.z),u}static isFrontFacing(t,n,a,o){return Ni.subVectors(a,n),Sa.subVectors(t,n),Ni.cross(Sa).dot(o)<0}set(t,n,a){return this.a.copy(t),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(t,n,a,o){return this.a.copy(t[n]),this.b.copy(t[a]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,a,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,a),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Ni.cross(Sa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return ci.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,a,o,c){return ci.getInterpolation(t,this.a,this.b,this.c,n,a,o,c)}containsPoint(t){return ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const a=this.a,o=this.b,c=this.c;let u,h;zr.subVectors(o,a),Br.subVectors(c,a),fd.subVectors(t,a);const m=zr.dot(fd),p=Br.dot(fd);if(m<=0&&p<=0)return n.copy(a);hd.subVectors(t,o);const g=zr.dot(hd),v=Br.dot(hd);if(g>=0&&v<=g)return n.copy(o);const _=m*v-g*p;if(_<=0&&m>=0&&g<=0)return u=m/(m-g),n.copy(a).addScaledVector(zr,u);dd.subVectors(t,c);const S=zr.dot(dd),E=Br.dot(dd);if(E>=0&&S<=E)return n.copy(c);const T=S*p-m*E;if(T<=0&&p>=0&&E<=0)return h=p/(p-E),n.copy(a).addScaledVector(Br,h);const M=g*E-S*v;if(M<=0&&v-g>=0&&S-E>=0)return r_.subVectors(c,o),h=(v-g)/(v-g+(S-E)),n.copy(o).addScaledVector(r_,h);const x=1/(M+T+_);return u=T*x,h=_*x,n.copy(a).addScaledVector(zr,u).addScaledVector(Br,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _x={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},jc={h:0,s:0,l:0};function vd(r,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?r+(t-r)*6*n:n<1/2?t:n<2/3?r+(t-r)*6*(2/3-n):r}class me{constructor(t,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,a)}set(t,n,a){if(n===void 0&&a===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,n),this}setRGB(t,n,a,o=Ce.workingColorSpace){return this.r=t,this.g=n,this.b=a,Ce.colorSpaceToWorking(this,o),this}setHSL(t,n,a,o=Ce.workingColorSpace){if(t=XM(t,1),n=pe(n,0,1),a=pe(a,0,1),n===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+n):a+n-a*n,u=2*a-c;this.r=vd(u,c,t+1/3),this.g=vd(u,c,t),this.b=vd(u,c,t-1/3)}return Ce.colorSpaceToWorking(this,o),this}setStyle(t,n=Mi){function a(c){c!==void 0&&parseFloat(c)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const u=o[1],h=o[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:ae("Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=o[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(c,16),n);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Mi){const a=_x[t.toLowerCase()];return a!==void 0?this.setHex(a,n):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Aa(t.r),this.g=Aa(t.g),this.b=Aa(t.b),this}copyLinearToSRGB(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Mi){return Ce.workingToColorSpace(Gn.copy(this),t),Math.round(pe(Gn.r*255,0,255))*65536+Math.round(pe(Gn.g*255,0,255))*256+Math.round(pe(Gn.b*255,0,255))}getHexString(t=Mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Ce.workingColorSpace){Ce.workingToColorSpace(Gn.copy(this),n);const a=Gn.r,o=Gn.g,c=Gn.b,u=Math.max(a,o,c),h=Math.min(a,o,c);let m,p;const g=(h+u)/2;if(h===u)m=0,p=0;else{const v=u-h;switch(p=g<=.5?v/(u+h):v/(2-u-h),u){case a:m=(o-c)/v+(o<c?6:0);break;case o:m=(c-a)/v+2;break;case c:m=(a-o)/v+4;break}m/=6}return t.h=m,t.s=p,t.l=g,t}getRGB(t,n=Ce.workingColorSpace){return Ce.workingToColorSpace(Gn.copy(this),n),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=Mi){Ce.workingToColorSpace(Gn.copy(this),t);const n=Gn.r,a=Gn.g,o=Gn.b;return t!==Mi?`color(${t} ${n.toFixed(3)} ${a.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(o*255)})`}offsetHSL(t,n,a){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+n,ss.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,a){return this.r=t.r+(n.r-t.r)*a,this.g=t.g+(n.g-t.g)*a,this.b=t.b+(n.b-t.b)*a,this}lerpHSL(t,n){this.getHSL(ss),t.getHSL(jc);const a=$h(ss.h,jc.h,n),o=$h(ss.s,jc.s,n),c=$h(ss.l,jc.l,n);return this.setHSL(a,o,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,a=this.g,o=this.b,c=t.elements;return this.r=c[0]*n+c[3]*a+c[6]*o,this.g=c[1]*n+c[4]*a+c[7]*o,this.b=c[2]*n+c[5]*a+c[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new me;me.NAMES=_x;let aE=0;class Bi extends eo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aE++}),this.uuid=Ta(),this.name="",this.type="Material",this.blending=qr,this.side=us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bd,this.blendDst=Id,this.blendEquation=Fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new me(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const a=t[n];if(a===void 0){ae(`Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){ae(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(a):o&&o.isVector3&&a&&a.isVector3?o.copy(a):this[n]=a}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==qr&&(a.blending=this.blending),this.side!==us&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Bd&&(a.blendSrc=this.blendSrc),this.blendDst!==Id&&(a.blendDst=this.blendDst),this.blendEquation!==Fs&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qv&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.allowOverride===!1&&(a.allowOverride=!1),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function o(c){const u=[];for(const h in c){const m=c[h];delete m.metadata,u.push(m)}return u}if(n){const c=o(t.textures),u=o(t.images);c.length>0&&(a.textures=c),u.length>0&&(a.images=u)}return a}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let a=null;if(n!==null){const o=n.length;a=new Array(o);for(let c=0;c!==o;++c)a[c]=n[c].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Sl extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Bp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const mn=new X,Zc=new Pt;let sE=0;class ui{constructor(t,n,a=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sE++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=a,this.usage=Rp,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,a){t*=this.itemSize,a*=n.itemSize;for(let o=0,c=this.itemSize;o<c;o++)this.array[t+o]=n.array[a+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)Zc.fromBufferAttribute(this,n),Zc.applyMatrix3(t),this.setXY(n,Zc.x,Zc.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix3(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let n=0,a=this.count;n<a;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix4(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)mn.fromBufferAttribute(this,n),mn.applyNormalMatrix(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)mn.fromBufferAttribute(this,n),mn.transformDirection(t),this.setXYZ(n,mn.x,mn.y,mn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let a=this.array[t*this.itemSize+n];return this.normalized&&(a=Wi(a,this.array)),a}setComponent(t,n,a){return this.normalized&&(a=Xe(a,this.array)),this.array[t*this.itemSize+n]=a,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Wi(n,this.array)),n}setX(t,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Wi(n,this.array)),n}setY(t,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Wi(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Wi(n,this.array)),n}setW(t,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,a){return t*=this.itemSize,this.normalized&&(n=Xe(n,this.array),a=Xe(a,this.array)),this.array[t+0]=n,this.array[t+1]=a,this}setXYZ(t,n,a,o){return t*=this.itemSize,this.normalized&&(n=Xe(n,this.array),a=Xe(a,this.array),o=Xe(o,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this}setXYZW(t,n,a,o,c){return t*=this.itemSize,this.normalized&&(n=Xe(n,this.array),a=Xe(a,this.array),o=Xe(o,this.array),c=Xe(c,this.array)),this.array[t+0]=n,this.array[t+1]=a,this.array[t+2]=o,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rp&&(t.usage=this.usage),t}}class xx extends ui{constructor(t,n,a){super(new Uint16Array(t),n,a)}}class yx extends ui{constructor(t,n,a){super(new Uint32Array(t),n,a)}}class We extends ui{constructor(t,n,a){super(new Float32Array(t),n,a)}}let rE=0;const Si=new je,_d=new bn,Ir=new X,ri=new Cl,el=new Cl,Mn=new X;class gn extends eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rE++}),this.uuid=Ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gx(t)?yx:xx)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,a=0){this.groups.push({start:t,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new he().getNormalMatrix(t);a.applyNormalMatrix(c),a.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,n,a){return Si.makeTranslation(t,n,a),this.applyMatrix4(Si),this}scale(t,n,a){return Si.makeScale(t,n,a),this.applyMatrix4(Si),this}lookAt(t){return _d.lookAt(t),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let o=0,c=t.length;o<c;o++){const u=t[o];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new We(a,3))}else{const a=Math.min(t.length,n.count);for(let o=0;o<a;o++){const c=t[o];n.setXYZ(o,c.x,c.y,c.z||0)}t.length>n.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cl);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let a=0,o=n.length;a<o;a++){const c=n[a];ri.setFromBufferAttribute(c),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bu);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){const a=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),n)for(let c=0,u=n.length;c<u;c++){const h=n[c];el.setFromBufferAttribute(h),this.morphTargetsRelative?(Mn.addVectors(ri.min,el.min),ri.expandByPoint(Mn),Mn.addVectors(ri.max,el.max),ri.expandByPoint(Mn)):(ri.expandByPoint(el.min),ri.expandByPoint(el.max))}ri.getCenter(a);let o=0;for(let c=0,u=t.count;c<u;c++)Mn.fromBufferAttribute(t,c),o=Math.max(o,a.distanceToSquared(Mn));if(n)for(let c=0,u=n.length;c<u;c++){const h=n[c],m=this.morphTargetsRelative;for(let p=0,g=h.count;p<g;p++)Mn.fromBufferAttribute(h,p),m&&(Ir.fromBufferAttribute(t,p),Mn.add(Ir)),o=Math.max(o,a.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,o=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ui(new Float32Array(4*a.count),4));const u=this.getAttribute("tangent"),h=[],m=[];for(let W=0;W<a.count;W++)h[W]=new X,m[W]=new X;const p=new X,g=new X,v=new X,_=new Pt,S=new Pt,E=new Pt,T=new X,M=new X;function x(W,A,L){p.fromBufferAttribute(a,W),g.fromBufferAttribute(a,A),v.fromBufferAttribute(a,L),_.fromBufferAttribute(c,W),S.fromBufferAttribute(c,A),E.fromBufferAttribute(c,L),g.sub(p),v.sub(p),S.sub(_),E.sub(_);const H=1/(S.x*E.y-E.x*S.y);isFinite(H)&&(T.copy(g).multiplyScalar(E.y).addScaledVector(v,-S.y).multiplyScalar(H),M.copy(v).multiplyScalar(S.x).addScaledVector(g,-E.x).multiplyScalar(H),h[W].add(T),h[A].add(T),h[L].add(T),m[W].add(M),m[A].add(M),m[L].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let W=0,A=U.length;W<A;++W){const L=U[W],H=L.start,J=L.count;for(let $=H,ut=H+J;$<ut;$+=3)x(t.getX($+0),t.getX($+1),t.getX($+2))}const D=new X,w=new X,O=new X,I=new X;function N(W){O.fromBufferAttribute(o,W),I.copy(O);const A=h[W];D.copy(A),D.sub(O.multiplyScalar(O.dot(A))).normalize(),w.crossVectors(I,A);const H=w.dot(m[W])<0?-1:1;u.setXYZW(W,D.x,D.y,D.z,H)}for(let W=0,A=U.length;W<A;++W){const L=U[W],H=L.start,J=L.count;for(let $=H,ut=H+J;$<ut;$+=3)N(t.getX($+0)),N(t.getX($+1)),N(t.getX($+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new ui(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let _=0,S=a.count;_<S;_++)a.setXYZ(_,0,0,0);const o=new X,c=new X,u=new X,h=new X,m=new X,p=new X,g=new X,v=new X;if(t)for(let _=0,S=t.count;_<S;_+=3){const E=t.getX(_+0),T=t.getX(_+1),M=t.getX(_+2);o.fromBufferAttribute(n,E),c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),g.subVectors(u,c),v.subVectors(o,c),g.cross(v),h.fromBufferAttribute(a,E),m.fromBufferAttribute(a,T),p.fromBufferAttribute(a,M),h.add(g),m.add(g),p.add(g),a.setXYZ(E,h.x,h.y,h.z),a.setXYZ(T,m.x,m.y,m.z),a.setXYZ(M,p.x,p.y,p.z)}else for(let _=0,S=n.count;_<S;_+=3)o.fromBufferAttribute(n,_+0),c.fromBufferAttribute(n,_+1),u.fromBufferAttribute(n,_+2),g.subVectors(u,c),v.subVectors(o,c),g.cross(v),a.setXYZ(_+0,g.x,g.y,g.z),a.setXYZ(_+1,g.x,g.y,g.z),a.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,a=t.count;n<a;n++)Mn.fromBufferAttribute(t,n),Mn.normalize(),t.setXYZ(n,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(h,m){const p=h.array,g=h.itemSize,v=h.normalized,_=new p.constructor(m.length*g);let S=0,E=0;for(let T=0,M=m.length;T<M;T++){h.isInterleavedBufferAttribute?S=m[T]*h.data.stride+h.offset:S=m[T]*g;for(let x=0;x<g;x++)_[E++]=p[S++]}return new ui(_,g,v)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new gn,a=this.index.array,o=this.attributes;for(const h in o){const m=o[h],p=t(m,a);n.setAttribute(h,p)}const c=this.morphAttributes;for(const h in c){const m=[],p=c[h];for(let g=0,v=p.length;g<v;g++){const _=p[g],S=t(_,a);m.push(S)}n.morphAttributes[h]=m}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,m=u.length;h<m;h++){const p=u[h];n.addGroup(p.start,p.count,p.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const m in a){const p=a[m];t.data.attributes[m]=p.toJSON(t.data)}const o={};let c=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],g=[];for(let v=0,_=p.length;v<_;v++){const S=p[v];g.push(S.toJSON(t.data))}g.length>0&&(o[m]=g,c=!0)}c&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(t.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const a=t.index;a!==null&&this.setIndex(a.clone());const o=t.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(n))}const c=t.morphAttributes;for(const p in c){const g=[],v=c[p];for(let _=0,S=v.length;_<S;_++)g.push(v[_].clone(n));this.morphAttributes[p]=g}this.morphTargetsRelative=t.morphTargetsRelative;const u=t.groups;for(let p=0,g=u.length;p<g;p++){const v=u[p];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const o_=new je,Ns=new qp,Kc=new Bu,l_=new X,Jc=new X,Qc=new X,$c=new X,xd=new X,tu=new X,c_=new X,eu=new X;class rn extends bn{constructor(t=new gn,n=new Sl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}getVertexPosition(t,n){const a=this.geometry,o=a.attributes.position,c=a.morphAttributes.position,u=a.morphTargetsRelative;n.fromBufferAttribute(o,t);const h=this.morphTargetInfluences;if(c&&h){tu.set(0,0,0);for(let m=0,p=c.length;m<p;m++){const g=h[m],v=c[m];g!==0&&(xd.fromBufferAttribute(v,t),u?tu.addScaledVector(xd,g):tu.addScaledVector(xd.sub(n),g))}n.add(tu)}return n}raycast(t,n){const a=this.geometry,o=this.material,c=this.matrixWorld;o!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),Kc.copy(a.boundingSphere),Kc.applyMatrix4(c),Ns.copy(t.ray).recast(t.near),!(Kc.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(Kc,l_)===null||Ns.origin.distanceToSquared(l_)>(t.far-t.near)**2))&&(o_.copy(c).invert(),Ns.copy(t.ray).applyMatrix4(o_),!(a.boundingBox!==null&&Ns.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,n,Ns)))}_computeIntersections(t,n,a){let o;const c=this.geometry,u=this.material,h=c.index,m=c.attributes.position,p=c.attributes.uv,g=c.attributes.uv1,v=c.attributes.normal,_=c.groups,S=c.drawRange;if(h!==null)if(Array.isArray(u))for(let E=0,T=_.length;E<T;E++){const M=_[E],x=u[M.materialIndex],U=Math.max(M.start,S.start),D=Math.min(h.count,Math.min(M.start+M.count,S.start+S.count));for(let w=U,O=D;w<O;w+=3){const I=h.getX(w),N=h.getX(w+1),W=h.getX(w+2);o=nu(this,x,t,a,p,g,v,I,N,W),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=M.materialIndex,n.push(o))}}else{const E=Math.max(0,S.start),T=Math.min(h.count,S.start+S.count);for(let M=E,x=T;M<x;M+=3){const U=h.getX(M),D=h.getX(M+1),w=h.getX(M+2);o=nu(this,u,t,a,p,g,v,U,D,w),o&&(o.faceIndex=Math.floor(M/3),n.push(o))}}else if(m!==void 0)if(Array.isArray(u))for(let E=0,T=_.length;E<T;E++){const M=_[E],x=u[M.materialIndex],U=Math.max(M.start,S.start),D=Math.min(m.count,Math.min(M.start+M.count,S.start+S.count));for(let w=U,O=D;w<O;w+=3){const I=w,N=w+1,W=w+2;o=nu(this,x,t,a,p,g,v,I,N,W),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=M.materialIndex,n.push(o))}}else{const E=Math.max(0,S.start),T=Math.min(m.count,S.start+S.count);for(let M=E,x=T;M<x;M+=3){const U=M,D=M+1,w=M+2;o=nu(this,u,t,a,p,g,v,U,D,w),o&&(o.faceIndex=Math.floor(M/3),n.push(o))}}}}function oE(r,t,n,a,o,c,u,h){let m;if(t.side===Jn?m=a.intersectTriangle(u,c,o,!0,h):m=a.intersectTriangle(o,c,u,t.side===us,h),m===null)return null;eu.copy(h),eu.applyMatrix4(r.matrixWorld);const p=n.ray.origin.distanceTo(eu);return p<n.near||p>n.far?null:{distance:p,point:eu.clone(),object:r}}function nu(r,t,n,a,o,c,u,h,m,p){r.getVertexPosition(h,Jc),r.getVertexPosition(m,Qc),r.getVertexPosition(p,$c);const g=oE(r,t,n,a,Jc,Qc,$c,c_);if(g){const v=new X;ci.getBarycoord(c_,Jc,Qc,$c,v),o&&(g.uv=ci.getInterpolatedAttribute(o,h,m,p,v,new Pt)),c&&(g.uv1=ci.getInterpolatedAttribute(c,h,m,p,v,new Pt)),u&&(g.normal=ci.getInterpolatedAttribute(u,h,m,p,v,new X),g.normal.dot(a.direction)>0&&g.normal.multiplyScalar(-1));const _={a:h,b:m,c:p,normal:new X,materialIndex:0};ci.getNormal(Jc,Qc,$c,_.normal),g.face=_,g.barycoord=v}return g}class fs extends gn{constructor(t=1,n=1,a=1,o=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:a,widthSegments:o,heightSegments:c,depthSegments:u};const h=this;o=Math.floor(o),c=Math.floor(c),u=Math.floor(u);const m=[],p=[],g=[],v=[];let _=0,S=0;E("z","y","x",-1,-1,a,n,t,u,c,0),E("z","y","x",1,-1,a,n,-t,u,c,1),E("x","z","y",1,1,t,a,n,o,u,2),E("x","z","y",1,-1,t,a,-n,o,u,3),E("x","y","z",1,-1,t,n,a,o,c,4),E("x","y","z",-1,-1,t,n,-a,o,c,5),this.setIndex(m),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(g,3)),this.setAttribute("uv",new We(v,2));function E(T,M,x,U,D,w,O,I,N,W,A){const L=w/N,H=O/W,J=w/2,$=O/2,ut=I/2,lt=N+1,B=W+1;let G=0,st=0;const St=new X;for(let yt=0;yt<B;yt++){const z=yt*H-$;for(let nt=0;nt<lt;nt++){const gt=nt*L-J;St[T]=gt*U,St[M]=z*D,St[x]=ut,p.push(St.x,St.y,St.z),St[T]=0,St[M]=0,St[x]=I>0?1:-1,g.push(St.x,St.y,St.z),v.push(nt/N),v.push(1-yt/W),G+=1}}for(let yt=0;yt<W;yt++)for(let z=0;z<N;z++){const nt=_+z+lt*yt,gt=_+z+lt*(yt+1),Et=_+(z+1)+lt*(yt+1),It=_+(z+1)+lt*yt;m.push(nt,gt,It),m.push(gt,Et,It),st+=6}h.addGroup(S,st,A),S+=st,_+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function $r(r){const t={};for(const n in r){t[n]={};for(const a in r[n]){const o=r[n][a];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][a]=null):t[n][a]=o.clone():Array.isArray(o)?t[n][a]=o.slice():t[n][a]=o}}return t}function Xn(r){const t={};for(let n=0;n<r.length;n++){const a=$r(r[n]);for(const o in a)t[o]=a[o]}return t}function lE(r){const t=[];for(let n=0;n<r.length;n++)t.push(r[n].clone());return t}function Sx(r){const t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const cE={clone:$r,merge:Xn};var uE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qi extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=uE,this.fragmentShader=fE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$r(t.uniforms),this.uniformsGroups=lE(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?n.uniforms[o]={type:"t",value:u.toJSON(t).uuid}:u&&u.isColor?n.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[o]={type:"m4",value:u.toArray()}:n.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const o in this.extensions)this.extensions[o]===!0&&(a[o]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}}class Mx extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new X,u_=new Pt,f_=new Pt;class Ei extends Mx{constructor(t=50,n=1,a=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=wp*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(bu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wp*2*Math.atan(Math.tan(bu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,a){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,n){return this.getViewBounds(t,u_,f_),n.subVectors(f_,u_)}setViewOffset(t,n,a,o,c,u){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(bu*.5*this.fov)/this.zoom,a=2*n,o=this.aspect*a,c=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const m=u.fullWidth,p=u.fullHeight;c+=u.offsetX*o/m,n-=u.offsetY*a/p,o*=u.width/m,a*=u.height/p}const h=this.filmOffset;h!==0&&(c+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+o,n,n-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Fr=-90,Gr=1;class hE extends bn{constructor(t,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Ei(Fr,Gr,t,n);o.layers=this.layers,this.add(o);const c=new Ei(Fr,Gr,t,n);c.layers=this.layers,this.add(c);const u=new Ei(Fr,Gr,t,n);u.layers=this.layers,this.add(u);const h=new Ei(Fr,Gr,t,n);h.layers=this.layers,this.add(h);const m=new Ei(Fr,Gr,t,n);m.layers=this.layers,this.add(m);const p=new Ei(Fr,Gr,t,n);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[a,o,c,u,h,m]=n;for(const p of n)this.remove(p);if(t===qi)a.up.set(0,1,0),a.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===Cu)a.up.set(0,-1,0),a.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of n)this.add(p),p.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,u,h,m,p,g]=this.children,v=t.getRenderTarget(),_=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const T=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,t.setRenderTarget(a,0,o),t.render(n,c),t.setRenderTarget(a,1,o),t.render(n,u),t.setRenderTarget(a,2,o),t.render(n,h),t.setRenderTarget(a,3,o),t.render(n,m),t.setRenderTarget(a,4,o),t.render(n,p),a.texture.generateMipmaps=T,t.setRenderTarget(a,5,o),t.render(n,g),t.setRenderTarget(v,_,S),t.xr.enabled=E,a.texture.needsPMREMUpdate=!0}}class Ex extends Hn{constructor(t=[],n=Xs,a,o,c,u,h,m,p,g){super(t,n,a,o,c,u,h,m,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class bx extends Zi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const a={width:t,height:t,depth:1},o=[a,a,a,a,a,a];this.texture=new Ex(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new fs(5,5,5),c=new Qi({name:"CubemapFromEquirect",uniforms:$r(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:Jn,blending:ba});c.uniforms.tEquirect.value=n;const u=new rn(o,c),h=n.minFilter;return n.minFilter===Vs&&(n.minFilter=En),new hE(1,10,this).update(t,u),n.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(t,n=!0,a=!0,o=!0){const c=t.getRenderTarget();for(let u=0;u<6;u++)t.setRenderTarget(this,u),t.clear(n,a,o);t.setRenderTarget(c)}}class ls extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dE={type:"move"};class yd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ls,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ls,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ls,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const a of t.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,a){let o=null,c=null,u=null;const h=this._targetRay,m=this._grip,p=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(p&&t.hand){u=!0;for(const T of t.hand.values()){const M=n.getJointPose(T,a),x=this._getHandJoint(p,T);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const g=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],_=g.position.distanceTo(v.position),S=.02,E=.005;p.inputState.pinching&&_>S+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&_<=S-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(c=n.getPose(t.gripSpace,a),c!==null&&(m.matrix.fromArray(c.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,c.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(c.linearVelocity)):m.hasLinearVelocity=!1,c.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(c.angularVelocity)):m.hasAngularVelocity=!1));h!==null&&(o=n.getPose(t.targetRaySpace,a),o===null&&c!==null&&(o=c),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(dE)))}return h!==null&&(h.visible=o!==null),m!==null&&(m.visible=c!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const a=new ls;a.matrixAutoUpdate=!1,a.visible=!1,t.joints[n.jointName]=a,t.add(a)}return t.joints[n.jointName]}}class pE extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class mE{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Rp,this.updateRanges=[],this.version=0,this.uuid=Ta()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,a){t*=this.stride,a*=n.stride;for(let o=0,c=this.stride;o<c;o++)this.array[t+o]=n.array[a+o];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ta()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ta()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const kn=new X;class Du{constructor(t,n,a,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=a,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,a=this.data.count;n<a;n++)kn.fromBufferAttribute(this,n),kn.applyMatrix4(t),this.setXYZ(n,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let n=0,a=this.count;n<a;n++)kn.fromBufferAttribute(this,n),kn.applyNormalMatrix(t),this.setXYZ(n,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let n=0,a=this.count;n<a;n++)kn.fromBufferAttribute(this,n),kn.transformDirection(t),this.setXYZ(n,kn.x,kn.y,kn.z);return this}getComponent(t,n){let a=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(a=Wi(a,this.array)),a}setComponent(t,n,a){return this.normalized&&(a=Xe(a,this.array)),this.data.array[t*this.data.stride+this.offset+n]=a,this}setX(t,n){return this.normalized&&(n=Xe(n,this.array)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=Xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=Xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=Xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=Wi(n,this.array)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=Wi(n,this.array)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=Wi(n,this.array)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=Wi(n,this.array)),n}setXY(t,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(n=Xe(n,this.array),a=Xe(a,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=a,this}setXYZ(t,n,a,o){return t=t*this.data.stride+this.offset,this.normalized&&(n=Xe(n,this.array),a=Xe(a,this.array),o=Xe(o,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=a,this.data.array[t+2]=o,this}setXYZW(t,n,a,o,c){return t=t*this.data.stride+this.offset,this.normalized&&(n=Xe(n,this.array),a=Xe(a,this.array),o=Xe(o,this.array),c=Xe(c,this.array)),this.data.array[t+0]=n,this.data.array[t+1]=a,this.data.array[t+2]=o,this.data.array[t+3]=c,this}clone(t){if(t===void 0){wu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const o=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[o+c])}return new ui(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Du(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const o=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[o+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Uu extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Hr;const nl=new X,Vr=new X,kr=new X,Xr=new Pt,il=new Pt,Tx=new je,iu=new X,al=new X,au=new X,h_=new Pt,Sd=new Pt,d_=new Pt;class hl extends bn{constructor(t=new Uu){if(super(),this.isSprite=!0,this.type="Sprite",Hr===void 0){Hr=new gn;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),a=new mE(n,5);Hr.setIndex([0,1,2,0,2,3]),Hr.setAttribute("position",new Du(a,3,0,!1)),Hr.setAttribute("uv",new Du(a,2,3,!1))}this.geometry=Hr,this.material=t,this.center=new Pt(.5,.5),this.count=1}raycast(t,n){t.camera===null&&Te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vr.setFromMatrixScale(this.matrixWorld),Tx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vr.multiplyScalar(-kr.z);const a=this.material.rotation;let o,c;a!==0&&(c=Math.cos(a),o=Math.sin(a));const u=this.center;su(iu.set(-.5,-.5,0),kr,u,Vr,o,c),su(al.set(.5,-.5,0),kr,u,Vr,o,c),su(au.set(.5,.5,0),kr,u,Vr,o,c),h_.set(0,0),Sd.set(1,0),d_.set(1,1);let h=t.ray.intersectTriangle(iu,al,au,!1,nl);if(h===null&&(su(al.set(-.5,.5,0),kr,u,Vr,o,c),Sd.set(0,1),h=t.ray.intersectTriangle(iu,au,al,!1,nl),h===null))return;const m=t.ray.origin.distanceTo(nl);m<t.near||m>t.far||n.push({distance:m,point:nl.clone(),uv:ci.getInterpolation(nl,iu,al,au,h_,Sd,d_,new Pt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function su(r,t,n,a,o,c){Xr.subVectors(r,n).addScalar(.5).multiply(a),o!==void 0?(il.x=c*Xr.x-o*Xr.y,il.y=o*Xr.x+c*Xr.y):il.copy(Xr),r.copy(t),r.x+=il.x,r.y+=il.y,r.applyMatrix4(Tx)}class gE extends Hn{constructor(t=null,n=1,a=1,o,c,u,h,m,p=zn,g=zn,v,_){super(null,u,h,m,p,g,o,c,v,_),this.isDataTexture=!0,this.image={data:t,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Md=new X,vE=new X,_E=new he;class Bs{constructor(t=new X(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,a,o){return this.normal.set(t,n,a),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,a){const o=Md.subVectors(a,n).cross(vE.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const a=t.delta(Md),o=this.normal.dot(a);if(o===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/o;return c<0||c>1?null:n.copy(t.start).addScaledVector(a,c)}intersectsLine(t){const n=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return n<0&&a>0||a<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const a=n||_E.getNormalMatrix(t),o=this.coplanarPoint(Md).applyMatrix4(t),c=this.normal.applyMatrix3(a).normalize();return this.constant=-o.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Os=new Bu,xE=new Pt(.5,.5),ru=new X;class Zp{constructor(t=new Bs,n=new Bs,a=new Bs,o=new Bs,c=new Bs,u=new Bs){this.planes=[t,n,a,o,c,u]}set(t,n,a,o,c,u){const h=this.planes;return h[0].copy(t),h[1].copy(n),h[2].copy(a),h[3].copy(o),h[4].copy(c),h[5].copy(u),this}copy(t){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,n=qi,a=!1){const o=this.planes,c=t.elements,u=c[0],h=c[1],m=c[2],p=c[3],g=c[4],v=c[5],_=c[6],S=c[7],E=c[8],T=c[9],M=c[10],x=c[11],U=c[12],D=c[13],w=c[14],O=c[15];if(o[0].setComponents(p-u,S-g,x-E,O-U).normalize(),o[1].setComponents(p+u,S+g,x+E,O+U).normalize(),o[2].setComponents(p+h,S+v,x+T,O+D).normalize(),o[3].setComponents(p-h,S-v,x-T,O-D).normalize(),a)o[4].setComponents(m,_,M,w).normalize(),o[5].setComponents(p-m,S-_,x-M,O-w).normalize();else if(o[4].setComponents(p-m,S-_,x-M,O-w).normalize(),n===qi)o[5].setComponents(p+m,S+_,x+M,O+w).normalize();else if(n===Cu)o[5].setComponents(m,_,M,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);const n=xE.distanceTo(t.center);return Os.radius=.7071067811865476+n,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){const n=this.planes,a=t.center,o=-t.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(a)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let a=0;a<6;a++){const o=n[a];if(ru.x=o.normal.x>0?t.max.x:t.min.x,ru.y=o.normal.y>0?t.max.y:t.min.y,ru.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(ru)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class hs extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Lu=new X,Nu=new X,p_=new je,sl=new qp,ou=new Bu,Ed=new X,m_=new X;class cl extends bn{constructor(t=new gn,n=new hs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[0];for(let o=1,c=n.count;o<c;o++)Lu.fromBufferAttribute(n,o-1),Nu.fromBufferAttribute(n,o),a[o]=a[o-1],a[o]+=Lu.distanceTo(Nu);t.setAttribute("lineDistance",new We(a,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const a=this.geometry,o=this.matrixWorld,c=t.params.Line.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),ou.copy(a.boundingSphere),ou.applyMatrix4(o),ou.radius+=c,t.ray.intersectsSphere(ou)===!1)return;p_.copy(o).invert(),sl.copy(t.ray).applyMatrix4(p_);const h=c/((this.scale.x+this.scale.y+this.scale.z)/3),m=h*h,p=this.isLineSegments?2:1,g=a.index,_=a.attributes.position;if(g!==null){const S=Math.max(0,u.start),E=Math.min(g.count,u.start+u.count);for(let T=S,M=E-1;T<M;T+=p){const x=g.getX(T),U=g.getX(T+1),D=lu(this,t,sl,m,x,U,T);D&&n.push(D)}if(this.isLineLoop){const T=g.getX(E-1),M=g.getX(S),x=lu(this,t,sl,m,T,M,E-1);x&&n.push(x)}}else{const S=Math.max(0,u.start),E=Math.min(_.count,u.start+u.count);for(let T=S,M=E-1;T<M;T+=p){const x=lu(this,t,sl,m,T,T+1,T);x&&n.push(x)}if(this.isLineLoop){const T=lu(this,t,sl,m,E-1,S,E-1);T&&n.push(T)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const o=n[a[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=o.length;c<u;c++){const h=o[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=c}}}}}function lu(r,t,n,a,o,c,u){const h=r.geometry.attributes.position;if(Lu.fromBufferAttribute(h,o),Nu.fromBufferAttribute(h,c),n.distanceSqToSegment(Lu,Nu,Ed,m_)>a)return;Ed.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(Ed);if(!(p<t.near||p>t.far))return{distance:p,point:m_.clone().applyMatrix4(r.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:r}}const g_=new X,v_=new X;class dl extends cl{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,a=[];for(let o=0,c=n.count;o<c;o+=2)g_.fromBufferAttribute(n,o),v_.fromBufferAttribute(n,o+1),a[o]=o===0?0:a[o-1],a[o+1]=a[o]+g_.distanceTo(v_);t.setAttribute("lineDistance",new We(a,1))}else ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ax extends Hn{constructor(t,n,a,o,c,u,h,m,p){super(t,n,a,o,c,u,h,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ml extends Hn{constructor(t,n,a=Ki,o,c,u,h=zn,m=zn,p,g=Ra,v=1){if(g!==Ra&&g!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:n,depth:v};super(_,o,c,u,h,m,g,a,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Yp(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class yE extends Ml{constructor(t,n=Ki,a=Xs,o,c,u=zn,h=zn,m,p=Ra){const g={width:t,height:t,depth:1},v=[g,g,g,g,g,g];super(t,t,n,a,o,c,u,h,m,p),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Cx extends Hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Kp extends gn{constructor(t=1,n=32,a=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:a,thetaLength:o},n=Math.max(3,n);const c=[],u=[],h=[],m=[],p=new X,g=new Pt;u.push(0,0,0),h.push(0,0,1),m.push(.5,.5);for(let v=0,_=3;v<=n;v++,_+=3){const S=a+v/n*o;p.x=t*Math.cos(S),p.y=t*Math.sin(S),u.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(u[_]/t+1)/2,g.y=(u[_+1]/t+1)/2,m.push(g.x,g.y)}for(let v=1;v<=n;v++)c.push(v,v+1,0);this.setIndex(c),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kp(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Iu extends gn{constructor(t=1,n=1,a=1,o=32,c=1,u=!1,h=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:a,radialSegments:o,heightSegments:c,openEnded:u,thetaStart:h,thetaLength:m};const p=this;o=Math.floor(o),c=Math.floor(c);const g=[],v=[],_=[],S=[];let E=0;const T=[],M=a/2;let x=0;U(),u===!1&&(t>0&&D(!0),n>0&&D(!1)),this.setIndex(g),this.setAttribute("position",new We(v,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(S,2));function U(){const w=new X,O=new X;let I=0;const N=(n-t)/a;for(let W=0;W<=c;W++){const A=[],L=W/c,H=L*(n-t)+t;for(let J=0;J<=o;J++){const $=J/o,ut=$*m+h,lt=Math.sin(ut),B=Math.cos(ut);O.x=H*lt,O.y=-L*a+M,O.z=H*B,v.push(O.x,O.y,O.z),w.set(lt,N,B).normalize(),_.push(w.x,w.y,w.z),S.push($,1-L),A.push(E++)}T.push(A)}for(let W=0;W<o;W++)for(let A=0;A<c;A++){const L=T[A][W],H=T[A+1][W],J=T[A+1][W+1],$=T[A][W+1];(t>0||A!==0)&&(g.push(L,H,$),I+=3),(n>0||A!==c-1)&&(g.push(H,J,$),I+=3)}p.addGroup(x,I,0),x+=I}function D(w){const O=E,I=new Pt,N=new X;let W=0;const A=w===!0?t:n,L=w===!0?1:-1;for(let J=1;J<=o;J++)v.push(0,M*L,0),_.push(0,L,0),S.push(.5,.5),E++;const H=E;for(let J=0;J<=o;J++){const ut=J/o*m+h,lt=Math.cos(ut),B=Math.sin(ut);N.x=A*B,N.y=M*L,N.z=A*lt,v.push(N.x,N.y,N.z),_.push(0,L,0),I.x=lt*.5+.5,I.y=B*.5*L+.5,S.push(I.x,I.y),E++}for(let J=0;J<o;J++){const $=O+J,ut=H+J;w===!0?g.push(ut,ut+1,$):g.push(ut+1,ut,$),W+=3}p.addGroup(x,W,w===!0?1:2),x+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Iu(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ou extends Iu{constructor(t=1,n=1,a=32,o=1,c=!1,u=0,h=Math.PI*2){super(0,t,n,a,o,c,u,h),this.type="ConeGeometry",this.parameters={radius:t,height:n,radialSegments:a,heightSegments:o,openEnded:c,thetaStart:u,thetaLength:h}}static fromJSON(t){return new Ou(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const cu=new X,uu=new X,bd=new X,fu=new ci;class SE extends gn{constructor(t=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:n},t!==null){const o=Math.pow(10,4),c=Math.cos(bu*n),u=t.getIndex(),h=t.getAttribute("position"),m=u?u.count:h.count,p=[0,0,0],g=["a","b","c"],v=new Array(3),_={},S=[];for(let E=0;E<m;E+=3){u?(p[0]=u.getX(E),p[1]=u.getX(E+1),p[2]=u.getX(E+2)):(p[0]=E,p[1]=E+1,p[2]=E+2);const{a:T,b:M,c:x}=fu;if(T.fromBufferAttribute(h,p[0]),M.fromBufferAttribute(h,p[1]),x.fromBufferAttribute(h,p[2]),fu.getNormal(bd),v[0]=`${Math.round(T.x*o)},${Math.round(T.y*o)},${Math.round(T.z*o)}`,v[1]=`${Math.round(M.x*o)},${Math.round(M.y*o)},${Math.round(M.z*o)}`,v[2]=`${Math.round(x.x*o)},${Math.round(x.y*o)},${Math.round(x.z*o)}`,!(v[0]===v[1]||v[1]===v[2]||v[2]===v[0]))for(let U=0;U<3;U++){const D=(U+1)%3,w=v[U],O=v[D],I=fu[g[U]],N=fu[g[D]],W=`${w}_${O}`,A=`${O}_${w}`;A in _&&_[A]?(bd.dot(_[A].normal)<=c&&(S.push(I.x,I.y,I.z),S.push(N.x,N.y,N.z)),_[A]=null):W in _||(_[W]={index0:p[U],index1:p[D],normal:bd.clone()})}}for(const E in _)if(_[E]){const{index0:T,index1:M}=_[E];cu.fromBufferAttribute(h,T),uu.fromBufferAttribute(h,M),S.push(cu.x,cu.y,cu.z),S.push(uu.x,uu.y,uu.z)}this.setAttribute("position",new We(S,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class $i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,n){const a=this.getUtoTmapping(t);return this.getPoint(a,n)}getPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return n}getSpacedPoints(t=5){const n=[];for(let a=0;a<=t;a++)n.push(this.getPointAt(a/t));return n}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let a,o=this.getPoint(0),c=0;n.push(0);for(let u=1;u<=t;u++)a=this.getPoint(u/t),c+=a.distanceTo(o),n.push(c),o=a;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){const a=this.getLengths();let o=0;const c=a.length;let u;n?u=n:u=t*a[c-1];let h=0,m=c-1,p;for(;h<=m;)if(o=Math.floor(h+(m-h)/2),p=a[o]-u,p<0)h=o+1;else if(p>0)m=o-1;else{m=o;break}if(o=m,a[o]===u)return o/(c-1);const g=a[o],_=a[o+1]-g,S=(u-g)/_;return(o+S)/(c-1)}getTangent(t,n){let o=t-1e-4,c=t+1e-4;o<0&&(o=0),c>1&&(c=1);const u=this.getPoint(o),h=this.getPoint(c),m=n||(u.isVector2?new Pt:new X);return m.copy(h).sub(u).normalize(),m}getTangentAt(t,n){const a=this.getUtoTmapping(t);return this.getTangent(a,n)}computeFrenetFrames(t,n=!1){const a=new X,o=[],c=[],u=[],h=new X,m=new je;for(let S=0;S<=t;S++){const E=S/t;o[S]=this.getTangentAt(E,new X)}c[0]=new X,u[0]=new X;let p=Number.MAX_VALUE;const g=Math.abs(o[0].x),v=Math.abs(o[0].y),_=Math.abs(o[0].z);g<=p&&(p=g,a.set(1,0,0)),v<=p&&(p=v,a.set(0,1,0)),_<=p&&a.set(0,0,1),h.crossVectors(o[0],a).normalize(),c[0].crossVectors(o[0],h),u[0].crossVectors(o[0],c[0]);for(let S=1;S<=t;S++){if(c[S]=c[S-1].clone(),u[S]=u[S-1].clone(),h.crossVectors(o[S-1],o[S]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(pe(o[S-1].dot(o[S]),-1,1));c[S].applyMatrix4(m.makeRotationAxis(h,E))}u[S].crossVectors(o[S],c[S])}if(n===!0){let S=Math.acos(pe(c[0].dot(c[t]),-1,1));S/=t,o[0].dot(h.crossVectors(c[0],c[t]))>0&&(S=-S);for(let E=1;E<=t;E++)c[E].applyMatrix4(m.makeRotationAxis(o[E],S*E)),u[E].crossVectors(o[E],c[E])}return{tangents:o,normals:c,binormals:u}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Jp extends $i{constructor(t=0,n=0,a=1,o=1,c=0,u=Math.PI*2,h=!1,m=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=a,this.yRadius=o,this.aStartAngle=c,this.aEndAngle=u,this.aClockwise=h,this.aRotation=m}getPoint(t,n=new Pt){const a=n,o=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const u=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=o;for(;c>o;)c-=o;c<Number.EPSILON&&(u?c=0:c=o),this.aClockwise===!0&&!u&&(c===o?c=-o:c=c-o);const h=this.aStartAngle+t*c;let m=this.aX+this.xRadius*Math.cos(h),p=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const g=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=m-this.aX,S=p-this.aY;m=_*g-S*v+this.aX,p=_*v+S*g+this.aY}return a.set(m,p)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ME extends Jp{constructor(t,n,a,o,c,u){super(t,n,a,a,o,c,u),this.isArcCurve=!0,this.type="ArcCurve"}}function Qp(){let r=0,t=0,n=0,a=0;function o(c,u,h,m){r=c,t=h,n=-3*c+3*u-2*h-m,a=2*c-2*u+h+m}return{initCatmullRom:function(c,u,h,m,p){o(u,h,p*(h-c),p*(m-u))},initNonuniformCatmullRom:function(c,u,h,m,p,g,v){let _=(u-c)/p-(h-c)/(p+g)+(h-u)/g,S=(h-u)/g-(m-u)/(g+v)+(m-h)/v;_*=g,S*=g,o(u,h,_,S)},calc:function(c){const u=c*c,h=u*c;return r+t*c+n*u+a*h}}}const hu=new X,Td=new Qp,Ad=new Qp,Cd=new Qp;class EE extends $i{constructor(t=[],n=!1,a="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=a,this.tension=o}getPoint(t,n=new X){const a=n,o=this.points,c=o.length,u=(c-(this.closed?0:1))*t;let h=Math.floor(u),m=u-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/c)+1)*c:m===0&&h===c-1&&(h=c-2,m=1);let p,g;this.closed||h>0?p=o[(h-1)%c]:(hu.subVectors(o[0],o[1]).add(o[0]),p=hu);const v=o[h%c],_=o[(h+1)%c];if(this.closed||h+2<c?g=o[(h+2)%c]:(hu.subVectors(o[c-1],o[c-2]).add(o[c-1]),g=hu),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(p.distanceToSquared(v),S),T=Math.pow(v.distanceToSquared(_),S),M=Math.pow(_.distanceToSquared(g),S);T<1e-4&&(T=1),E<1e-4&&(E=T),M<1e-4&&(M=T),Td.initNonuniformCatmullRom(p.x,v.x,_.x,g.x,E,T,M),Ad.initNonuniformCatmullRom(p.y,v.y,_.y,g.y,E,T,M),Cd.initNonuniformCatmullRom(p.z,v.z,_.z,g.z,E,T,M)}else this.curveType==="catmullrom"&&(Td.initCatmullRom(p.x,v.x,_.x,g.x,this.tension),Ad.initCatmullRom(p.y,v.y,_.y,g.y,this.tension),Cd.initCatmullRom(p.z,v.z,_.z,g.z,this.tension));return a.set(Td.calc(m),Ad.calc(m),Cd.calc(m)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new X().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function __(r,t,n,a,o){const c=(a-t)*.5,u=(o-n)*.5,h=r*r,m=r*h;return(2*n-2*a+c+u)*m+(-3*n+3*a-2*c-u)*h+c*r+n}function bE(r,t){const n=1-r;return n*n*t}function TE(r,t){return 2*(1-r)*r*t}function AE(r,t){return r*r*t}function pl(r,t,n,a){return bE(r,t)+TE(r,n)+AE(r,a)}function CE(r,t){const n=1-r;return n*n*n*t}function RE(r,t){const n=1-r;return 3*n*n*r*t}function wE(r,t){return 3*(1-r)*r*r*t}function DE(r,t){return r*r*r*t}function ml(r,t,n,a,o){return CE(r,t)+RE(r,n)+wE(r,a)+DE(r,o)}class Rx extends $i{constructor(t=new Pt,n=new Pt,a=new Pt,o=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new Pt){const a=n,o=this.v0,c=this.v1,u=this.v2,h=this.v3;return a.set(ml(t,o.x,c.x,u.x,h.x),ml(t,o.y,c.y,u.y,h.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class UE extends $i{constructor(t=new X,n=new X,a=new X,o=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=a,this.v3=o}getPoint(t,n=new X){const a=n,o=this.v0,c=this.v1,u=this.v2,h=this.v3;return a.set(ml(t,o.x,c.x,u.x,h.x),ml(t,o.y,c.y,u.y,h.y),ml(t,o.z,c.z,u.z,h.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wx extends $i{constructor(t=new Pt,n=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Pt){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Pt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class LE extends $i{constructor(t=new X,n=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new X){const a=n;return t===1?a.copy(this.v2):(a.copy(this.v2).sub(this.v1),a.multiplyScalar(t).add(this.v1)),a}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new X){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dx extends $i{constructor(t=new Pt,n=new Pt,a=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new Pt){const a=n,o=this.v0,c=this.v1,u=this.v2;return a.set(pl(t,o.x,c.x,u.x),pl(t,o.y,c.y,u.y)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class NE extends $i{constructor(t=new X,n=new X,a=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=a}getPoint(t,n=new X){const a=n,o=this.v0,c=this.v1,u=this.v2;return a.set(pl(t,o.x,c.x,u.x),pl(t,o.y,c.y,u.y),pl(t,o.z,c.z,u.z)),a}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ux extends $i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Pt){const a=n,o=this.points,c=(o.length-1)*t,u=Math.floor(c),h=c-u,m=o[u===0?u:u-1],p=o[u],g=o[u>o.length-2?o.length-1:u+1],v=o[u>o.length-3?o.length-1:u+2];return a.set(__(h,m.x,p.x,g.x,v.x),__(h,m.y,p.y,g.y,v.y)),a}copy(t){super.copy(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let n=0,a=this.points.length;n<a;n++){const o=this.points[n];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,a=t.points.length;n<a;n++){const o=t.points[n];this.points.push(new Pt().fromArray(o))}return this}}var x_=Object.freeze({__proto__:null,ArcCurve:ME,CatmullRomCurve3:EE,CubicBezierCurve:Rx,CubicBezierCurve3:UE,EllipseCurve:Jp,LineCurve:wx,LineCurve3:LE,QuadraticBezierCurve:Dx,QuadraticBezierCurve3:NE,SplineCurve:Ux});class OE extends $i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){const a=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new x_[a](n,t))}return this}getPoint(t,n){const a=t*this.getLength(),o=this.getCurveLengths();let c=0;for(;c<o.length;){if(o[c]>=a){const u=o[c]-a,h=this.curves[c],m=h.getLength(),p=m===0?0:1-u/m;return h.getPointAt(p,n)}c++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let n=0;for(let a=0,o=this.curves.length;a<o;a++)n+=this.curves[a].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){const n=[];for(let a=0;a<=t;a++)n.push(this.getPoint(a/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){const n=[];let a;for(let o=0,c=this.curves;o<c.length;o++){const u=c[o],h=u.isEllipseCurve?t*2:u.isLineCurve||u.isLineCurve3?1:u.isSplineCurve?t*u.points.length:t,m=u.getPoints(h);for(let p=0;p<m.length;p++){const g=m[p];a&&a.equals(g)||(n.push(g),a=g)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,a=t.curves.length;n<a;n++){const o=t.curves[n];this.curves.push(o.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,a=this.curves.length;n<a;n++){const o=this.curves[n];t.curves.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,a=t.curves.length;n<a;n++){const o=t.curves[n];this.curves.push(new x_[o.type]().fromJSON(o))}return this}}class y_ extends OE{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,a=t.length;n<a;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){const a=new wx(this.currentPoint.clone(),new Pt(t,n));return this.curves.push(a),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,a,o){const c=new Dx(this.currentPoint.clone(),new Pt(t,n),new Pt(a,o));return this.curves.push(c),this.currentPoint.set(a,o),this}bezierCurveTo(t,n,a,o,c,u){const h=new Rx(this.currentPoint.clone(),new Pt(t,n),new Pt(a,o),new Pt(c,u));return this.curves.push(h),this.currentPoint.set(c,u),this}splineThru(t){const n=[this.currentPoint.clone()].concat(t),a=new Ux(n);return this.curves.push(a),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,a,o,c,u){const h=this.currentPoint.x,m=this.currentPoint.y;return this.absarc(t+h,n+m,a,o,c,u),this}absarc(t,n,a,o,c,u){return this.absellipse(t,n,a,a,o,c,u),this}ellipse(t,n,a,o,c,u,h,m){const p=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+p,n+g,a,o,c,u,h,m),this}absellipse(t,n,a,o,c,u,h,m){const p=new Jp(t,n,a,o,c,u,h,m);if(this.curves.length>0){const v=p.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(p);const g=p.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Lx extends y_{constructor(t){super(t),this.uuid=Ta(),this.type="Shape",this.holes=[]}getPointsHoles(t){const n=[];for(let a=0,o=this.holes.length;a<o;a++)n[a]=this.holes[a].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,a=t.holes.length;n<a;n++){const o=t.holes[n];this.holes.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,a=this.holes.length;n<a;n++){const o=this.holes[n];t.holes.push(o.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,a=t.holes.length;n<a;n++){const o=t.holes[n];this.holes.push(new y_().fromJSON(o))}return this}}function PE(r,t,n=2){const a=t&&t.length,o=a?t[0]*n:r.length;let c=Nx(r,0,o,n,!0);const u=[];if(!c||c.next===c.prev)return u;let h,m,p;if(a&&(c=GE(r,t,c,n)),r.length>80*n){h=r[0],m=r[1];let g=h,v=m;for(let _=n;_<o;_+=n){const S=r[_],E=r[_+1];S<h&&(h=S),E<m&&(m=E),S>g&&(g=S),E>v&&(v=E)}p=Math.max(g-h,v-m),p=p!==0?32767/p:0}return El(c,u,n,h,m,p,0),u}function Nx(r,t,n,a,o){let c;if(o===JE(r,t,n,a)>0)for(let u=t;u<n;u+=a)c=S_(u/a|0,r[u],r[u+1],c);else for(let u=n-a;u>=t;u-=a)c=S_(u/a|0,r[u],r[u+1],c);return c&&to(c,c.next)&&(Tl(c),c=c.next),c}function Ws(r,t){if(!r)return r;t||(t=r);let n=r,a;do if(a=!1,!n.steiner&&(to(n,n.next)||tn(n.prev,n,n.next)===0)){if(Tl(n),n=t=n.prev,n===n.next)break;a=!0}else n=n.next;while(a||n!==t);return t}function El(r,t,n,a,o,c,u){if(!r)return;!u&&c&&WE(r,a,o,c);let h=r;for(;r.prev!==r.next;){const m=r.prev,p=r.next;if(c?BE(r,a,o,c):zE(r)){t.push(m.i,r.i,p.i),Tl(r),r=p.next,h=p.next;continue}if(r=p,r===h){u?u===1?(r=IE(Ws(r),t),El(r,t,n,a,o,c,2)):u===2&&FE(r,t,n,a,o,c):El(Ws(r),t,n,a,o,c,1);break}}}function zE(r){const t=r.prev,n=r,a=r.next;if(tn(t,n,a)>=0)return!1;const o=t.x,c=n.x,u=a.x,h=t.y,m=n.y,p=a.y,g=Math.min(o,c,u),v=Math.min(h,m,p),_=Math.max(o,c,u),S=Math.max(h,m,p);let E=a.next;for(;E!==t;){if(E.x>=g&&E.x<=_&&E.y>=v&&E.y<=S&&ul(o,h,c,m,u,p,E.x,E.y)&&tn(E.prev,E,E.next)>=0)return!1;E=E.next}return!0}function BE(r,t,n,a){const o=r.prev,c=r,u=r.next;if(tn(o,c,u)>=0)return!1;const h=o.x,m=c.x,p=u.x,g=o.y,v=c.y,_=u.y,S=Math.min(h,m,p),E=Math.min(g,v,_),T=Math.max(h,m,p),M=Math.max(g,v,_),x=Dp(S,E,t,n,a),U=Dp(T,M,t,n,a);let D=r.prevZ,w=r.nextZ;for(;D&&D.z>=x&&w&&w.z<=U;){if(D.x>=S&&D.x<=T&&D.y>=E&&D.y<=M&&D!==o&&D!==u&&ul(h,g,m,v,p,_,D.x,D.y)&&tn(D.prev,D,D.next)>=0||(D=D.prevZ,w.x>=S&&w.x<=T&&w.y>=E&&w.y<=M&&w!==o&&w!==u&&ul(h,g,m,v,p,_,w.x,w.y)&&tn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;D&&D.z>=x;){if(D.x>=S&&D.x<=T&&D.y>=E&&D.y<=M&&D!==o&&D!==u&&ul(h,g,m,v,p,_,D.x,D.y)&&tn(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;w&&w.z<=U;){if(w.x>=S&&w.x<=T&&w.y>=E&&w.y<=M&&w!==o&&w!==u&&ul(h,g,m,v,p,_,w.x,w.y)&&tn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function IE(r,t){let n=r;do{const a=n.prev,o=n.next.next;!to(a,o)&&Px(a,n,n.next,o)&&bl(a,o)&&bl(o,a)&&(t.push(a.i,n.i,o.i),Tl(n),Tl(n.next),n=r=o),n=n.next}while(n!==r);return Ws(n)}function FE(r,t,n,a,o,c){let u=r;do{let h=u.next.next;for(;h!==u.prev;){if(u.i!==h.i&&jE(u,h)){let m=zx(u,h);u=Ws(u,u.next),m=Ws(m,m.next),El(u,t,n,a,o,c,0),El(m,t,n,a,o,c,0);return}h=h.next}u=u.next}while(u!==r)}function GE(r,t,n,a){const o=[];for(let c=0,u=t.length;c<u;c++){const h=t[c]*a,m=c<u-1?t[c+1]*a:r.length,p=Nx(r,h,m,a,!1);p===p.next&&(p.steiner=!0),o.push(qE(p))}o.sort(HE);for(let c=0;c<o.length;c++)n=VE(o[c],n);return n}function HE(r,t){let n=r.x-t.x;if(n===0&&(n=r.y-t.y,n===0)){const a=(r.next.y-r.y)/(r.next.x-r.x),o=(t.next.y-t.y)/(t.next.x-t.x);n=a-o}return n}function VE(r,t){const n=kE(r,t);if(!n)return t;const a=zx(n,r);return Ws(a,a.next),Ws(n,n.next)}function kE(r,t){let n=t;const a=r.x,o=r.y;let c=-1/0,u;if(to(r,n))return n;do{if(to(r,n.next))return n.next;if(o<=n.y&&o>=n.next.y&&n.next.y!==n.y){const v=n.x+(o-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(v<=a&&v>c&&(c=v,u=n.x<n.next.x?n:n.next,v===a))return u}n=n.next}while(n!==t);if(!u)return null;const h=u,m=u.x,p=u.y;let g=1/0;n=u;do{if(a>=n.x&&n.x>=m&&a!==n.x&&Ox(o<p?a:c,o,m,p,o<p?c:a,o,n.x,n.y)){const v=Math.abs(o-n.y)/(a-n.x);bl(n,r)&&(v<g||v===g&&(n.x>u.x||n.x===u.x&&XE(u,n)))&&(u=n,g=v)}n=n.next}while(n!==h);return u}function XE(r,t){return tn(r.prev,r,t.prev)<0&&tn(t.next,r,r.next)<0}function WE(r,t,n,a){let o=r;do o.z===0&&(o.z=Dp(o.x,o.y,t,n,a)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==r);o.prevZ.nextZ=null,o.prevZ=null,YE(o)}function YE(r){let t,n=1;do{let a=r,o;r=null;let c=null;for(t=0;a;){t++;let u=a,h=0;for(let p=0;p<n&&(h++,u=u.nextZ,!!u);p++);let m=n;for(;h>0||m>0&&u;)h!==0&&(m===0||!u||a.z<=u.z)?(o=a,a=a.nextZ,h--):(o=u,u=u.nextZ,m--),c?c.nextZ=o:r=o,o.prevZ=c,c=o;a=u}c.nextZ=null,n*=2}while(t>1);return r}function Dp(r,t,n,a,o){return r=(r-n)*o|0,t=(t-a)*o|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function qE(r){let t=r,n=r;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==r);return n}function Ox(r,t,n,a,o,c,u,h){return(o-u)*(t-h)>=(r-u)*(c-h)&&(r-u)*(a-h)>=(n-u)*(t-h)&&(n-u)*(c-h)>=(o-u)*(a-h)}function ul(r,t,n,a,o,c,u,h){return!(r===u&&t===h)&&Ox(r,t,n,a,o,c,u,h)}function jE(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!ZE(r,t)&&(bl(r,t)&&bl(t,r)&&KE(r,t)&&(tn(r.prev,r,t.prev)||tn(r,t.prev,t))||to(r,t)&&tn(r.prev,r,r.next)>0&&tn(t.prev,t,t.next)>0)}function tn(r,t,n){return(t.y-r.y)*(n.x-t.x)-(t.x-r.x)*(n.y-t.y)}function to(r,t){return r.x===t.x&&r.y===t.y}function Px(r,t,n,a){const o=pu(tn(r,t,n)),c=pu(tn(r,t,a)),u=pu(tn(n,a,r)),h=pu(tn(n,a,t));return!!(o!==c&&u!==h||o===0&&du(r,n,t)||c===0&&du(r,a,t)||u===0&&du(n,r,a)||h===0&&du(n,t,a))}function du(r,t,n){return t.x<=Math.max(r.x,n.x)&&t.x>=Math.min(r.x,n.x)&&t.y<=Math.max(r.y,n.y)&&t.y>=Math.min(r.y,n.y)}function pu(r){return r>0?1:r<0?-1:0}function ZE(r,t){let n=r;do{if(n.i!==r.i&&n.next.i!==r.i&&n.i!==t.i&&n.next.i!==t.i&&Px(n,n.next,r,t))return!0;n=n.next}while(n!==r);return!1}function bl(r,t){return tn(r.prev,r,r.next)<0?tn(r,t,r.next)>=0&&tn(r,r.prev,t)>=0:tn(r,t,r.prev)<0||tn(r,r.next,t)<0}function KE(r,t){let n=r,a=!1;const o=(r.x+t.x)/2,c=(r.y+t.y)/2;do n.y>c!=n.next.y>c&&n.next.y!==n.y&&o<(n.next.x-n.x)*(c-n.y)/(n.next.y-n.y)+n.x&&(a=!a),n=n.next;while(n!==r);return a}function zx(r,t){const n=Up(r.i,r.x,r.y),a=Up(t.i,t.x,t.y),o=r.next,c=t.prev;return r.next=t,t.prev=r,n.next=o,o.prev=n,a.next=n,n.prev=a,c.next=a,a.prev=c,a}function S_(r,t,n,a){const o=Up(r,t,n);return a?(o.next=a.next,o.prev=a,a.next.prev=o,a.next=o):(o.prev=o,o.next=o),o}function Tl(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Up(r,t,n){return{i:r,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function JE(r,t,n,a){let o=0;for(let c=t,u=n-a;c<n;c+=a)o+=(r[u]-r[c])*(r[c+1]+r[u+1]),u=c;return o}class QE{static triangulate(t,n,a=2){return PE(t,n,a)}}class gl{static area(t){const n=t.length;let a=0;for(let o=n-1,c=0;c<n;o=c++)a+=t[o].x*t[c].y-t[c].x*t[o].y;return a*.5}static isClockWise(t){return gl.area(t)<0}static triangulateShape(t,n){const a=[],o=[],c=[];M_(t),E_(a,t);let u=t.length;n.forEach(M_);for(let m=0;m<n.length;m++)o.push(u),u+=n[m].length,E_(a,n[m]);const h=QE.triangulate(a,o);for(let m=0;m<h.length;m+=3)c.push(h.slice(m,m+3));return c}}function M_(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function E_(r,t){for(let n=0;n<t.length;n++)r.push(t[n].x),r.push(t[n].y)}class Rl extends gn{constructor(t=1,n=1,a=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:a,heightSegments:o};const c=t/2,u=n/2,h=Math.floor(a),m=Math.floor(o),p=h+1,g=m+1,v=t/h,_=n/m,S=[],E=[],T=[],M=[];for(let x=0;x<g;x++){const U=x*_-u;for(let D=0;D<p;D++){const w=D*v-c;E.push(w,-U,0),T.push(0,0,1),M.push(D/h),M.push(1-x/m)}}for(let x=0;x<m;x++)for(let U=0;U<h;U++){const D=U+p*x,w=U+p*(x+1),O=U+1+p*(x+1),I=U+1+p*x;S.push(D,w,I),S.push(w,O,I)}this.setIndex(S),this.setAttribute("position",new We(E,3)),this.setAttribute("normal",new We(T,3)),this.setAttribute("uv",new We(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rl(t.width,t.height,t.widthSegments,t.heightSegments)}}class $p extends gn{constructor(t=new Lx([new Pt(0,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:n};const a=[],o=[],c=[],u=[];let h=0,m=0;if(Array.isArray(t)===!1)p(t);else for(let g=0;g<t.length;g++)p(t[g]),this.addGroup(h,m,g),h+=m,m=0;this.setIndex(a),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(u,2));function p(g){const v=o.length/3,_=g.extractPoints(n);let S=_.shape;const E=_.holes;gl.isClockWise(S)===!1&&(S=S.reverse());for(let M=0,x=E.length;M<x;M++){const U=E[M];gl.isClockWise(U)===!0&&(E[M]=U.reverse())}const T=gl.triangulateShape(S,E);for(let M=0,x=E.length;M<x;M++){const U=E[M];S=S.concat(U)}for(let M=0,x=S.length;M<x;M++){const U=S[M];o.push(U.x,U.y,0),c.push(0,0,1),u.push(U.x,U.y)}for(let M=0,x=T.length;M<x;M++){const U=T[M],D=U[0]+v,w=U[1]+v,O=U[2]+v;a.push(D,w,O),m+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),n=this.parameters.shapes;return $E(n,t)}static fromJSON(t,n){const a=[];for(let o=0,c=t.shapes.length;o<c;o++){const u=n[t.shapes[o]];a.push(u)}return new $p(a,t.curveSegments)}}function $E(r,t){if(t.shapes=[],Array.isArray(r))for(let n=0,a=r.length;n<a;n++){const o=r[n];t.shapes.push(o.uuid)}else t.shapes.push(r.uuid);return t}class Fu extends gn{constructor(t=1,n=32,a=16,o=0,c=Math.PI*2,u=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:a,phiStart:o,phiLength:c,thetaStart:u,thetaLength:h},n=Math.max(3,Math.floor(n)),a=Math.max(2,Math.floor(a));const m=Math.min(u+h,Math.PI);let p=0;const g=[],v=new X,_=new X,S=[],E=[],T=[],M=[];for(let x=0;x<=a;x++){const U=[],D=x/a;let w=0;x===0&&u===0?w=.5/n:x===a&&m===Math.PI&&(w=-.5/n);for(let O=0;O<=n;O++){const I=O/n;v.x=-t*Math.cos(o+I*c)*Math.sin(u+D*h),v.y=t*Math.cos(u+D*h),v.z=t*Math.sin(o+I*c)*Math.sin(u+D*h),E.push(v.x,v.y,v.z),_.copy(v).normalize(),T.push(_.x,_.y,_.z),M.push(I+w,1-D),U.push(p++)}g.push(U)}for(let x=0;x<a;x++)for(let U=0;U<n;U++){const D=g[x][U+1],w=g[x][U],O=g[x+1][U],I=g[x+1][U+1];(x!==0||u>0)&&S.push(D,w,I),(x!==a-1||m<Math.PI)&&S.push(w,O,I)}this.setIndex(S),this.setAttribute("position",new We(E,3)),this.setAttribute("normal",new We(T,3)),this.setAttribute("uv",new We(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fu(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class tb extends Qi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class eb extends Bi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new me(16777215),this.specular=new me(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mx,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Bp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class nb extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=OM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ib extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ab extends hs{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}class Bx extends bn{constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new me(t),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}const Rd=new je,b_=new X,T_=new X;class sb{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zp,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const n=this.camera,a=this.matrix;b_.setFromMatrixPosition(t.matrixWorld),n.position.copy(b_),T_.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(T_),n.updateMatrixWorld(),Rd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rd,n.coordinateSystem,n.reversedDepth),n.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Rd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class tm extends Mx{constructor(t=-1,n=1,a=1,o=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=a,this.bottom=o,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,a,o,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=o,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let c=a-t,u=a+t,h=o+n,m=o-n;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=p*this.view.offsetX,u=c+p*this.view.width,h-=g*this.view.offsetY,m=h-g*this.view.height}this.projectionMatrix.makeOrthographic(c,u,h,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class rb extends sb{constructor(){super(new tm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ob extends Bx{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new rb}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class lb extends Bx{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class cb extends Ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const A_=new je;class ub{constructor(t,n,a=0,o=1/0){this.ray=new qp(t,n),this.near=a,this.far=o,this.camera=null,this.layers=new jp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Te("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return A_.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(A_),this}intersectObject(t,n=!0,a=[]){return Lp(t,this,a,n),a.sort(C_),a}intersectObjects(t,n=!0,a=[]){for(let o=0,c=t.length;o<c;o++)Lp(t[o],this,a,n);return a.sort(C_),a}}function C_(r,t){return r.distance-t.distance}function Lp(r,t,n,a){let o=!0;if(r.layers.test(t.layers)&&r.raycast(t,n)===!1&&(o=!1),o===!0&&a===!0){const c=r.children;for(let u=0,h=c.length;u<h;u++)Lp(c[u],t,n,!0)}}class R_{constructor(t=1,n=0,a=0){this.radius=t,this.phi=n,this.theta=a}set(t,n,a){return this.radius=t,this.phi=n,this.theta=a,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,a){return this.radius=Math.sqrt(t*t+n*n+a*a),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,a),this.phi=Math.acos(pe(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class mu extends dl{constructor(t=10,n=10,a=4473924,o=8947848){a=new me(a),o=new me(o);const c=n/2,u=t/n,h=t/2,m=[],p=[];for(let _=0,S=0,E=-h;_<=n;_++,E+=u){m.push(-h,0,E,h,0,E),m.push(E,0,-h,E,0,h);const T=_===c?a:o;T.toArray(p,S),S+=3,T.toArray(p,S),S+=3,T.toArray(p,S),S+=3,T.toArray(p,S),S+=3}const g=new gn;g.setAttribute("position",new We(m,3)),g.setAttribute("color",new We(p,3));const v=new hs({vertexColors:!0,toneMapped:!1});super(g,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class fb extends dl{constructor(t=1){const n=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],a=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],o=new gn;o.setAttribute("position",new We(n,3)),o.setAttribute("color",new We(a,3));const c=new hs({vertexColors:!0,toneMapped:!1});super(o,c),this.type="AxesHelper"}setColors(t,n,a){const o=new me,c=this.geometry.attributes.color.array;return o.set(t),o.toArray(c,0),o.toArray(c,3),o.set(n),o.toArray(c,6),o.toArray(c,9),o.set(a),o.toArray(c,12),o.toArray(c,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function w_(r,t,n,a){const o=hb(a);switch(n){case hx:return r*t;case px:return r*t/o.components*o.byteLength;case Hp:return r*t/o.components*o.byteLength;case Jr:return r*t*2/o.components*o.byteLength;case Vp:return r*t*2/o.components*o.byteLength;case dx:return r*t*3/o.components*o.byteLength;case zi:return r*t*4/o.components*o.byteLength;case kp:return r*t*4/o.components*o.byteLength;case yu:case Su:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Mu:case Eu:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Jd:case $d:return Math.max(r,16)*Math.max(t,8)/4;case Kd:case Qd:return Math.max(r,8)*Math.max(t,8)/2;case tp:case ep:case ip:case ap:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case np:case sp:case rp:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case op:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case lp:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case cp:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case up:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case fp:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case hp:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case dp:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case pp:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case mp:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case gp:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case vp:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case _p:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case xp:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case yp:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Sp:case Mp:case Ep:return Math.ceil(r/4)*Math.ceil(t/4)*16;case bp:case Tp:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Ap:case Cp:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function hb(r){switch(r){case li:case lx:return{byteLength:1,components:1};case _l:case cx:case Ca:return{byteLength:2,components:1};case Fp:case Gp:return{byteLength:2,components:4};case Ki:case Ip:case Yi:return{byteLength:4,components:1};case ux:case fx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zp}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zp);function Ix(){let r=null,t=!1,n=null,a=null;function o(c,u){n(c,u),a=r.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(a=r.requestAnimationFrame(o),t=!0)},stop:function(){r.cancelAnimationFrame(a),t=!1},setAnimationLoop:function(c){n=c},setContext:function(c){r=c}}}function db(r){const t=new WeakMap;function n(h,m){const p=h.array,g=h.usage,v=p.byteLength,_=r.createBuffer();r.bindBuffer(m,_),r.bufferData(m,p,g),h.onUploadCallback();let S;if(p instanceof Float32Array)S=r.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=r.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?S=r.HALF_FLOAT:S=r.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=r.SHORT;else if(p instanceof Uint32Array)S=r.UNSIGNED_INT;else if(p instanceof Int32Array)S=r.INT;else if(p instanceof Int8Array)S=r.BYTE;else if(p instanceof Uint8Array)S=r.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:v}}function a(h,m,p){const g=m.array,v=m.updateRanges;if(r.bindBuffer(p,h),v.length===0)r.bufferSubData(p,0,g);else{v.sort((S,E)=>S.start-E.start);let _=0;for(let S=1;S<v.length;S++){const E=v[_],T=v[S];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++_,v[_]=T)}v.length=_+1;for(let S=0,E=v.length;S<E;S++){const T=v[S];r.bufferSubData(p,T.start*g.BYTES_PER_ELEMENT,g,T.start,T.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const m=t.get(h);m&&(r.deleteBuffer(m.buffer),t.delete(h))}function u(h,m){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const p=t.get(h);if(p===void 0)t.set(h,n(h,m));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(p.buffer,h,m),p.version=h.version}}return{get:o,remove:c,update:u}}var pb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_b=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Sb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Eb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ab=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Cb=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Rb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ob=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Bb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ib=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Fb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,jb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$b=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,n1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,r1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,o1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,h1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,d1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,E1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,L1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,B1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,k1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,J1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Q1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,eT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,iT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rT=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,oT=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lT=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pT=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_T=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,yT=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ST=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,MT=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ET=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TT=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,AT=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,CT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,RT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,DT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,LT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,NT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,OT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,PT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,IT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,FT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,VT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,XT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,WT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,YT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,de={alphahash_fragment:pb,alphahash_pars_fragment:mb,alphamap_fragment:gb,alphamap_pars_fragment:vb,alphatest_fragment:_b,alphatest_pars_fragment:xb,aomap_fragment:yb,aomap_pars_fragment:Sb,batching_pars_vertex:Mb,batching_vertex:Eb,begin_vertex:bb,beginnormal_vertex:Tb,bsdfs:Ab,iridescence_fragment:Cb,bumpmap_pars_fragment:Rb,clipping_planes_fragment:wb,clipping_planes_pars_fragment:Db,clipping_planes_pars_vertex:Ub,clipping_planes_vertex:Lb,color_fragment:Nb,color_pars_fragment:Ob,color_pars_vertex:Pb,color_vertex:zb,common:Bb,cube_uv_reflection_fragment:Ib,defaultnormal_vertex:Fb,displacementmap_pars_vertex:Gb,displacementmap_vertex:Hb,emissivemap_fragment:Vb,emissivemap_pars_fragment:kb,colorspace_fragment:Xb,colorspace_pars_fragment:Wb,envmap_fragment:Yb,envmap_common_pars_fragment:qb,envmap_pars_fragment:jb,envmap_pars_vertex:Zb,envmap_physical_pars_fragment:r1,envmap_vertex:Kb,fog_vertex:Jb,fog_pars_vertex:Qb,fog_fragment:$b,fog_pars_fragment:t1,gradientmap_pars_fragment:e1,lightmap_pars_fragment:n1,lights_lambert_fragment:i1,lights_lambert_pars_fragment:a1,lights_pars_begin:s1,lights_toon_fragment:o1,lights_toon_pars_fragment:l1,lights_phong_fragment:c1,lights_phong_pars_fragment:u1,lights_physical_fragment:f1,lights_physical_pars_fragment:h1,lights_fragment_begin:d1,lights_fragment_maps:p1,lights_fragment_end:m1,logdepthbuf_fragment:g1,logdepthbuf_pars_fragment:v1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:x1,map_fragment:y1,map_pars_fragment:S1,map_particle_fragment:M1,map_particle_pars_fragment:E1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:T1,morphinstance_vertex:A1,morphcolor_vertex:C1,morphnormal_vertex:R1,morphtarget_pars_vertex:w1,morphtarget_vertex:D1,normal_fragment_begin:U1,normal_fragment_maps:L1,normal_pars_fragment:N1,normal_pars_vertex:O1,normal_vertex:P1,normalmap_pars_fragment:z1,clearcoat_normal_fragment_begin:B1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:G1,opaque_fragment:H1,packing:V1,premultiplied_alpha_fragment:k1,project_vertex:X1,dithering_fragment:W1,dithering_pars_fragment:Y1,roughnessmap_fragment:q1,roughnessmap_pars_fragment:j1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:K1,shadowmap_vertex:J1,shadowmask_pars_fragment:Q1,skinbase_vertex:$1,skinning_pars_vertex:tT,skinning_vertex:eT,skinnormal_vertex:nT,specularmap_fragment:iT,specularmap_pars_fragment:aT,tonemapping_fragment:sT,tonemapping_pars_fragment:rT,transmission_fragment:oT,transmission_pars_fragment:lT,uv_pars_fragment:cT,uv_pars_vertex:uT,uv_vertex:fT,worldpos_vertex:hT,background_vert:dT,background_frag:pT,backgroundCube_vert:mT,backgroundCube_frag:gT,cube_vert:vT,cube_frag:_T,depth_vert:xT,depth_frag:yT,distance_vert:ST,distance_frag:MT,equirect_vert:ET,equirect_frag:bT,linedashed_vert:TT,linedashed_frag:AT,meshbasic_vert:CT,meshbasic_frag:RT,meshlambert_vert:wT,meshlambert_frag:DT,meshmatcap_vert:UT,meshmatcap_frag:LT,meshnormal_vert:NT,meshnormal_frag:OT,meshphong_vert:PT,meshphong_frag:zT,meshphysical_vert:BT,meshphysical_frag:IT,meshtoon_vert:FT,meshtoon_frag:GT,points_vert:HT,points_frag:VT,shadow_vert:kT,shadow_frag:XT,sprite_vert:WT,sprite_frag:YT},Ot={common:{diffuse:{value:new me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new me(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Xi={basic:{uniforms:Xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)},specular:{value:new me(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Xn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Xn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new me(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Xn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Xn([Ot.points,Ot.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Xn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Xn([Ot.common,Ot.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Xn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Xn([Ot.sprite,Ot.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:Xn([Ot.common,Ot.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:Xn([Ot.lights,Ot.fog,{color:{value:new me(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Xi.physical={uniforms:Xn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new me(0)},specularColor:{value:new me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const gu={r:0,b:0,g:0},Ps=new Ji,qT=new je;function jT(r,t,n,a,o,c,u){const h=new me(0);let m=c===!0?0:1,p,g,v=null,_=0,S=null;function E(D){let w=D.isScene===!0?D.background:null;return w&&w.isTexture&&(w=(D.backgroundBlurriness>0?n:t).get(w)),w}function T(D){let w=!1;const O=E(D);O===null?x(h,m):O&&O.isColor&&(x(O,1),w=!0);const I=r.xr.getEnvironmentBlendMode();I==="additive"?a.buffers.color.setClear(0,0,0,1,u):I==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,u),(r.autoClear||w)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function M(D,w){const O=E(w);O&&(O.isCubeTexture||O.mapping===zu)?(g===void 0&&(g=new rn(new fs(1,1,1),new Qi({name:"BackgroundCubeMaterial",uniforms:$r(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(I,N,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Ps.copy(w.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),g.material.uniforms.envMap.value=O,g.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(qT.makeRotationFromEuler(Ps)),g.material.toneMapped=Ce.getTransfer(O.colorSpace)!==Ge,(v!==O||_!==O.version||S!==r.toneMapping)&&(g.material.needsUpdate=!0,v=O,_=O.version,S=r.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null)):O&&O.isTexture&&(p===void 0&&(p=new rn(new Rl(2,2),new Qi({name:"BackgroundMaterial",uniforms:$r(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(p)),p.material.uniforms.t2D.value=O,p.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,p.material.toneMapped=Ce.getTransfer(O.colorSpace)!==Ge,O.matrixAutoUpdate===!0&&O.updateMatrix(),p.material.uniforms.uvTransform.value.copy(O.matrix),(v!==O||_!==O.version||S!==r.toneMapping)&&(p.material.needsUpdate=!0,v=O,_=O.version,S=r.toneMapping),p.layers.enableAll(),D.unshift(p,p.geometry,p.material,0,0,null))}function x(D,w){D.getRGB(gu,Sx(r)),a.buffers.color.setClear(gu.r,gu.g,gu.b,w,u)}function U(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(D,w=1){h.set(D),m=w,x(h,m)},getClearAlpha:function(){return m},setClearAlpha:function(D){m=D,x(h,m)},render:T,addToRenderList:M,dispose:U}}function ZT(r,t){const n=r.getParameter(r.MAX_VERTEX_ATTRIBS),a={},o=_(null);let c=o,u=!1;function h(L,H,J,$,ut){let lt=!1;const B=v($,J,H);c!==B&&(c=B,p(c.object)),lt=S(L,$,J,ut),lt&&E(L,$,J,ut),ut!==null&&t.update(ut,r.ELEMENT_ARRAY_BUFFER),(lt||u)&&(u=!1,w(L,H,J,$),ut!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(ut).buffer))}function m(){return r.createVertexArray()}function p(L){return r.bindVertexArray(L)}function g(L){return r.deleteVertexArray(L)}function v(L,H,J){const $=J.wireframe===!0;let ut=a[L.id];ut===void 0&&(ut={},a[L.id]=ut);let lt=ut[H.id];lt===void 0&&(lt={},ut[H.id]=lt);let B=lt[$];return B===void 0&&(B=_(m()),lt[$]=B),B}function _(L){const H=[],J=[],$=[];for(let ut=0;ut<n;ut++)H[ut]=0,J[ut]=0,$[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:J,attributeDivisors:$,object:L,attributes:{},index:null}}function S(L,H,J,$){const ut=c.attributes,lt=H.attributes;let B=0;const G=J.getAttributes();for(const st in G)if(G[st].location>=0){const yt=ut[st];let z=lt[st];if(z===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(z=L.instanceColor)),yt===void 0||yt.attribute!==z||z&&yt.data!==z.data)return!0;B++}return c.attributesNum!==B||c.index!==$}function E(L,H,J,$){const ut={},lt=H.attributes;let B=0;const G=J.getAttributes();for(const st in G)if(G[st].location>=0){let yt=lt[st];yt===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(yt=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(yt=L.instanceColor));const z={};z.attribute=yt,yt&&yt.data&&(z.data=yt.data),ut[st]=z,B++}c.attributes=ut,c.attributesNum=B,c.index=$}function T(){const L=c.newAttributes;for(let H=0,J=L.length;H<J;H++)L[H]=0}function M(L){x(L,0)}function x(L,H){const J=c.newAttributes,$=c.enabledAttributes,ut=c.attributeDivisors;J[L]=1,$[L]===0&&(r.enableVertexAttribArray(L),$[L]=1),ut[L]!==H&&(r.vertexAttribDivisor(L,H),ut[L]=H)}function U(){const L=c.newAttributes,H=c.enabledAttributes;for(let J=0,$=H.length;J<$;J++)H[J]!==L[J]&&(r.disableVertexAttribArray(J),H[J]=0)}function D(L,H,J,$,ut,lt,B){B===!0?r.vertexAttribIPointer(L,H,J,ut,lt):r.vertexAttribPointer(L,H,J,$,ut,lt)}function w(L,H,J,$){T();const ut=$.attributes,lt=J.getAttributes(),B=H.defaultAttributeValues;for(const G in lt){const st=lt[G];if(st.location>=0){let St=ut[G];if(St===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(St=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(St=L.instanceColor)),St!==void 0){const yt=St.normalized,z=St.itemSize,nt=t.get(St);if(nt===void 0)continue;const gt=nt.buffer,Et=nt.type,It=nt.bytesPerElement,rt=Et===r.INT||Et===r.UNSIGNED_INT||St.gpuType===Ip;if(St.isInterleavedBufferAttribute){const ht=St.data,Dt=ht.stride,Wt=St.offset;if(ht.isInstancedInterleavedBuffer){for(let Vt=0;Vt<st.locationSize;Vt++)x(st.location+Vt,ht.meshPerAttribute);L.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Vt=0;Vt<st.locationSize;Vt++)M(st.location+Vt);r.bindBuffer(r.ARRAY_BUFFER,gt);for(let Vt=0;Vt<st.locationSize;Vt++)D(st.location+Vt,z/st.locationSize,Et,yt,Dt*It,(Wt+z/st.locationSize*Vt)*It,rt)}else{if(St.isInstancedBufferAttribute){for(let ht=0;ht<st.locationSize;ht++)x(st.location+ht,St.meshPerAttribute);L.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let ht=0;ht<st.locationSize;ht++)M(st.location+ht);r.bindBuffer(r.ARRAY_BUFFER,gt);for(let ht=0;ht<st.locationSize;ht++)D(st.location+ht,z/st.locationSize,Et,yt,z*It,z/st.locationSize*ht*It,rt)}}else if(B!==void 0){const yt=B[G];if(yt!==void 0)switch(yt.length){case 2:r.vertexAttrib2fv(st.location,yt);break;case 3:r.vertexAttrib3fv(st.location,yt);break;case 4:r.vertexAttrib4fv(st.location,yt);break;default:r.vertexAttrib1fv(st.location,yt)}}}}U()}function O(){W();for(const L in a){const H=a[L];for(const J in H){const $=H[J];for(const ut in $)g($[ut].object),delete $[ut];delete H[J]}delete a[L]}}function I(L){if(a[L.id]===void 0)return;const H=a[L.id];for(const J in H){const $=H[J];for(const ut in $)g($[ut].object),delete $[ut];delete H[J]}delete a[L.id]}function N(L){for(const H in a){const J=a[H];if(J[L.id]===void 0)continue;const $=J[L.id];for(const ut in $)g($[ut].object),delete $[ut];delete J[L.id]}}function W(){A(),u=!0,c!==o&&(c=o,p(c.object))}function A(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:W,resetDefaultState:A,dispose:O,releaseStatesOfGeometry:I,releaseStatesOfProgram:N,initAttributes:T,enableAttribute:M,disableUnusedAttributes:U}}function KT(r,t,n){let a;function o(p){a=p}function c(p,g){r.drawArrays(a,p,g),n.update(g,a,1)}function u(p,g,v){v!==0&&(r.drawArraysInstanced(a,p,g,v),n.update(g,a,v))}function h(p,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,p,0,g,0,v);let S=0;for(let E=0;E<v;E++)S+=g[E];n.update(S,a,1)}function m(p,g,v,_){if(v===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<p.length;E++)u(p[E],g[E],_[E]);else{S.multiDrawArraysInstancedWEBGL(a,p,0,g,0,_,0,v);let E=0;for(let T=0;T<v;T++)E+=g[T]*_[T];n.update(E,a,1)}}this.setMode=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=h,this.renderMultiDrawInstances=m}function JT(r,t,n,a){let o;function c(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const N=t.get("EXT_texture_filter_anisotropic");o=r.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(N){return!(N!==zi&&a.convert(N)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(N){const W=N===Ca&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==li&&a.convert(N)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==Yi&&!W)}function m(N){if(N==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=n.precision!==void 0?n.precision:"highp";const g=m(p);g!==p&&(ae("WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const v=n.logarithmicDepthBuffer===!0,_=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),S=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),M=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),U=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),D=r.getParameter(r.MAX_VARYING_VECTORS),w=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),O=r.getParameter(r.MAX_SAMPLES),I=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:m,textureFormatReadable:u,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:S,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:U,maxVaryings:D,maxFragmentUniforms:w,maxSamples:O,samples:I}}function QT(r){const t=this;let n=null,a=0,o=!1,c=!1;const u=new Bs,h=new he,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const S=v.length!==0||_||a!==0||o;return o=_,a=v.length,S},this.beginShadows=function(){c=!0,g(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(v,_){n=g(v,_,0)},this.setState=function(v,_,S){const E=v.clippingPlanes,T=v.clipIntersection,M=v.clipShadows,x=r.get(v);if(!o||E===null||E.length===0||c&&!M)c?g(null):p();else{const U=c?0:a,D=U*4;let w=x.clippingState||null;m.value=w,w=g(E,_,D,S);for(let O=0;O!==D;++O)w[O]=n[O];x.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=U}};function p(){m.value!==n&&(m.value=n,m.needsUpdate=a>0),t.numPlanes=a,t.numIntersection=0}function g(v,_,S,E){const T=v!==null?v.length:0;let M=null;if(T!==0){if(M=m.value,E!==!0||M===null){const x=S+T*4,U=_.matrixWorldInverse;h.getNormalMatrix(U),(M===null||M.length<x)&&(M=new Float32Array(x));for(let D=0,w=S;D!==T;++D,w+=4)u.copy(v[D]).applyMatrix4(U,h),u.normal.toArray(M,w),M[w+3]=u.constant}m.value=M,m.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,M}}function $T(r){let t=new WeakMap;function n(u,h){return h===Yd?u.mapping=Xs:h===qd&&(u.mapping=Kr),u}function a(u){if(u&&u.isTexture){const h=u.mapping;if(h===Yd||h===qd)if(t.has(u)){const m=t.get(u).texture;return n(m,u.mapping)}else{const m=u.image;if(m&&m.height>0){const p=new bx(m.height);return p.fromEquirectangularTexture(r,u),t.set(u,p),u.addEventListener("dispose",o),n(p.texture,u.mapping)}else return null}}return u}function o(u){const h=u.target;h.removeEventListener("dispose",o);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function c(){t=new WeakMap}return{get:a,dispose:c}}const cs=4,D_=[.125,.215,.35,.446,.526,.582],Gs=20,tA=256,rl=new tm,U_=new me;let wd=null,Dd=0,Ud=0,Ld=!1;const eA=new X;class L_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,a=.1,o=100,c={}){const{size:u=256,position:h=eA}=c;wd=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(t,a,o,m,h),n>0&&this._blur(m,0,0,n),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(wd,Dd,Ud),this._renderer.xr.enabled=Ld,t.scissorTest=!1,Wr(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Xs||t.mapping===Kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wd=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Ud=this._renderer.getActiveMipmapLevel(),Ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(t,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:En,minFilter:En,generateMipmaps:!1,type:Ca,format:zi,colorSpace:Qr,depthBuffer:!1},o=N_(t,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=N_(t,n,a);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=nA(c)),this._blurMaterial=aA(c,t,n),this._ggxMaterial=iA(c,t,n)}return o}_compileMaterial(t){const n=new rn(new gn,t);this._renderer.compile(n,rl)}_sceneToCubeUV(t,n,a,o,c){const m=new Ei(90,1,n,a),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,S=v.toneMapping;v.getClearColor(U_),v.toneMapping=ji,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(o),v.clearDepth(),v.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new rn(new fs,new Sl({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1})));const T=this._backgroundBox,M=T.material;let x=!1;const U=t.background;U?U.isColor&&(M.color.copy(U),t.background=null,x=!0):(M.color.copy(U_),x=!0);for(let D=0;D<6;D++){const w=D%3;w===0?(m.up.set(0,p[D],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x+g[D],c.y,c.z)):w===1?(m.up.set(0,0,p[D]),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y+g[D],c.z)):(m.up.set(0,p[D],0),m.position.set(c.x,c.y,c.z),m.lookAt(c.x,c.y,c.z+g[D]));const O=this._cubeSize;Wr(o,w*O,D>2?O:0,O,O),v.setRenderTarget(o),x&&v.render(T,m),v.render(t,m)}v.toneMapping=S,v.autoClear=_,t.background=U}_textureToCubeUV(t,n){const a=this._renderer,o=t.mapping===Xs||t.mapping===Kr;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=P_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=O_());const c=o?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=c;const h=c.uniforms;h.envMap.value=t;const m=this._cubeSize;Wr(n,0,0,3*m,2*m),a.setRenderTarget(n),a.render(u,rl)}_applyPMREM(t){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const o=this._lodMeshes.length;for(let c=1;c<o;c++)this._applyGGXFilter(t,c-1,c);n.autoClear=a}_applyGGXFilter(t,n,a){const o=this._renderer,c=this._pingPongRenderTarget,u=this._ggxMaterial,h=this._lodMeshes[a];h.material=u;const m=u.uniforms,p=a/(this._lodMeshes.length-1),g=n/(this._lodMeshes.length-1),v=Math.sqrt(p*p-g*g),_=0+p*1.25,S=v*_,{_lodMax:E}=this,T=this._sizeLods[a],M=3*T*(a>E-cs?a-E+cs:0),x=4*(this._cubeSize-T);m.envMap.value=t.texture,m.roughness.value=S,m.mipInt.value=E-n,Wr(c,M,x,3*T,2*T),o.setRenderTarget(c),o.render(h,rl),m.envMap.value=c.texture,m.roughness.value=0,m.mipInt.value=E-a,Wr(t,M,x,3*T,2*T),o.setRenderTarget(t),o.render(h,rl)}_blur(t,n,a,o,c){const u=this._pingPongRenderTarget;this._halfBlur(t,u,n,a,o,"latitudinal",c),this._halfBlur(u,t,a,a,o,"longitudinal",c)}_halfBlur(t,n,a,o,c,u,h){const m=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&Te("blur direction must be either latitudinal or longitudinal!");const g=3,v=this._lodMeshes[o];v.material=p;const _=p.uniforms,S=this._sizeLods[a]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Gs-1),T=c/E,M=isFinite(c)?1+Math.floor(g*T):Gs;M>Gs&&ae(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Gs}`);const x=[];let U=0;for(let N=0;N<Gs;++N){const W=N/T,A=Math.exp(-W*W/2);x.push(A),N===0?U+=A:N<M&&(U+=2*A)}for(let N=0;N<x.length;N++)x[N]=x[N]/U;_.envMap.value=t.texture,_.samples.value=M,_.weights.value=x,_.latitudinal.value=u==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:D}=this;_.dTheta.value=E,_.mipInt.value=D-a;const w=this._sizeLods[o],O=3*w*(o>D-cs?o-D+cs:0),I=4*(this._cubeSize-w);Wr(n,O,I,3*w,2*w),m.setRenderTarget(n),m.render(v,rl)}}function nA(r){const t=[],n=[],a=[];let o=r;const c=r-cs+1+D_.length;for(let u=0;u<c;u++){const h=Math.pow(2,o);t.push(h);let m=1/h;u>r-cs?m=D_[u-r+cs-1]:u===0&&(m=0),n.push(m);const p=1/(h-2),g=-p,v=1+p,_=[g,g,v,g,v,v,g,g,v,v,g,v],S=6,E=6,T=3,M=2,x=1,U=new Float32Array(T*E*S),D=new Float32Array(M*E*S),w=new Float32Array(x*E*S);for(let I=0;I<S;I++){const N=I%3*2/3-1,W=I>2?0:-1,A=[N,W,0,N+2/3,W,0,N+2/3,W+1,0,N,W,0,N+2/3,W+1,0,N,W+1,0];U.set(A,T*E*I),D.set(_,M*E*I);const L=[I,I,I,I,I,I];w.set(L,x*E*I)}const O=new gn;O.setAttribute("position",new ui(U,T)),O.setAttribute("uv",new ui(D,M)),O.setAttribute("faceIndex",new ui(w,x)),a.push(new rn(O,null)),o>cs&&o--}return{lodMeshes:a,sizeLods:t,sigmas:n}}function N_(r,t,n){const a=new Zi(r,t,n);return a.texture.mapping=zu,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Wr(r,t,n,a,o){r.viewport.set(t,n,a,o),r.scissor.set(t,n,a,o)}function iA(r,t,n){return new Qi({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:tA,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ba,depthTest:!1,depthWrite:!1})}function aA(r,t,n){const a=new Float32Array(Gs),o=new X(0,1,0);return new Qi({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ba,depthTest:!1,depthWrite:!1})}function O_(){return new Qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ba,depthTest:!1,depthWrite:!1})}function P_(){return new Qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ba,depthTest:!1,depthWrite:!1})}function Gu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sA(r){let t=new WeakMap,n=null;function a(h){if(h&&h.isTexture){const m=h.mapping,p=m===Yd||m===qd,g=m===Xs||m===Kr;if(p||g){let v=t.get(h);const _=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new L_(r)),v=p?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const S=h.image;return p&&S&&S.height>0||g&&S&&o(S)?(n===null&&(n=new L_(r)),v=p?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",c),v.texture):null}}}return h}function o(h){let m=0;const p=6;for(let g=0;g<p;g++)h[g]!==void 0&&m++;return m===p}function c(h){const m=h.target;m.removeEventListener("dispose",c);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function u(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:u}}function rA(r){const t={};function n(a){if(t[a]!==void 0)return t[a];const o=r.getExtension(a);return t[a]=o,o}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const o=n(a);return o===null&&yl("WebGLRenderer: "+a+" extension not supported."),o}}}function oA(r,t,n,a){const o={},c=new WeakMap;function u(v){const _=v.target;_.index!==null&&t.remove(_.index);for(const E in _.attributes)t.remove(_.attributes[E]);_.removeEventListener("dispose",u),delete o[_.id];const S=c.get(_);S&&(t.remove(S),c.delete(_)),a.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function h(v,_){return o[_.id]===!0||(_.addEventListener("dispose",u),o[_.id]=!0,n.memory.geometries++),_}function m(v){const _=v.attributes;for(const S in _)t.update(_[S],r.ARRAY_BUFFER)}function p(v){const _=[],S=v.index,E=v.attributes.position;let T=0;if(S!==null){const U=S.array;T=S.version;for(let D=0,w=U.length;D<w;D+=3){const O=U[D+0],I=U[D+1],N=U[D+2];_.push(O,I,I,N,N,O)}}else if(E!==void 0){const U=E.array;T=E.version;for(let D=0,w=U.length/3-1;D<w;D+=3){const O=D+0,I=D+1,N=D+2;_.push(O,I,I,N,N,O)}}else return;const M=new(gx(_)?yx:xx)(_,1);M.version=T;const x=c.get(v);x&&t.remove(x),c.set(v,M)}function g(v){const _=c.get(v);if(_){const S=v.index;S!==null&&_.version<S.version&&p(v)}else p(v);return c.get(v)}return{get:h,update:m,getWireframeAttribute:g}}function lA(r,t,n){let a;function o(_){a=_}let c,u;function h(_){c=_.type,u=_.bytesPerElement}function m(_,S){r.drawElements(a,S,c,_*u),n.update(S,a,1)}function p(_,S,E){E!==0&&(r.drawElementsInstanced(a,S,c,_*u,E),n.update(S,a,E))}function g(_,S,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,S,0,c,_,0,E);let M=0;for(let x=0;x<E;x++)M+=S[x];n.update(M,a,1)}function v(_,S,E,T){if(E===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<_.length;x++)p(_[x]/u,S[x],T[x]);else{M.multiDrawElementsInstancedWEBGL(a,S,0,c,_,0,T,0,E);let x=0;for(let U=0;U<E;U++)x+=S[U]*T[U];n.update(x,a,1)}}this.setMode=o,this.setIndex=h,this.render=m,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function cA(r){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,u,h){switch(n.calls++,u){case r.TRIANGLES:n.triangles+=h*(c/3);break;case r.LINES:n.lines+=h*(c/2);break;case r.LINE_STRIP:n.lines+=h*(c-1);break;case r.LINE_LOOP:n.lines+=h*c;break;case r.POINTS:n.points+=h*c;break;default:Te("WebGLInfo: Unknown draw mode:",u);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:a}}function uA(r,t,n){const a=new WeakMap,o=new on;function c(u,h,m){const p=u.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let _=a.get(h);if(_===void 0||_.count!==v){let L=function(){W.dispose(),a.delete(h),h.removeEventListener("dispose",L)};var S=L;_!==void 0&&_.texture.dispose();const E=h.morphAttributes.position!==void 0,T=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],U=h.morphAttributes.normal||[],D=h.morphAttributes.color||[];let w=0;E===!0&&(w=1),T===!0&&(w=2),M===!0&&(w=3);let O=h.attributes.position.count*w,I=1;O>t.maxTextureSize&&(I=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);const N=new Float32Array(O*I*4*v),W=new vx(N,O,I,v);W.type=Yi,W.needsUpdate=!0;const A=w*4;for(let H=0;H<v;H++){const J=x[H],$=U[H],ut=D[H],lt=O*I*4*H;for(let B=0;B<J.count;B++){const G=B*A;E===!0&&(o.fromBufferAttribute(J,B),N[lt+G+0]=o.x,N[lt+G+1]=o.y,N[lt+G+2]=o.z,N[lt+G+3]=0),T===!0&&(o.fromBufferAttribute($,B),N[lt+G+4]=o.x,N[lt+G+5]=o.y,N[lt+G+6]=o.z,N[lt+G+7]=0),M===!0&&(o.fromBufferAttribute(ut,B),N[lt+G+8]=o.x,N[lt+G+9]=o.y,N[lt+G+10]=o.z,N[lt+G+11]=ut.itemSize===4?o.w:1)}}_={count:v,texture:W,size:new Pt(O,I)},a.set(h,_),h.addEventListener("dispose",L)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)m.getUniforms().setValue(r,"morphTexture",u.morphTexture,n);else{let E=0;for(let M=0;M<p.length;M++)E+=p[M];const T=h.morphTargetsRelative?1:1-E;m.getUniforms().setValue(r,"morphTargetBaseInfluence",T),m.getUniforms().setValue(r,"morphTargetInfluences",p)}m.getUniforms().setValue(r,"morphTargetsTexture",_.texture,n),m.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:c}}function fA(r,t,n,a){let o=new WeakMap;function c(m){const p=a.render.frame,g=m.geometry,v=t.get(m,g);if(o.get(v)!==p&&(t.update(v),o.set(v,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",h)===!1&&m.addEventListener("dispose",h),o.get(m)!==p&&(n.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&n.update(m.instanceColor,r.ARRAY_BUFFER),o.set(m,p))),m.isSkinnedMesh){const _=m.skeleton;o.get(_)!==p&&(_.update(),o.set(_,p))}return v}function u(){o=new WeakMap}function h(m){const p=m.target;p.removeEventListener("dispose",h),n.remove(p.instanceMatrix),p.instanceColor!==null&&n.remove(p.instanceColor)}return{update:c,dispose:u}}const hA={[tx]:"LINEAR_TONE_MAPPING",[ex]:"REINHARD_TONE_MAPPING",[nx]:"CINEON_TONE_MAPPING",[ix]:"ACES_FILMIC_TONE_MAPPING",[sx]:"AGX_TONE_MAPPING",[rx]:"NEUTRAL_TONE_MAPPING",[ax]:"CUSTOM_TONE_MAPPING"};function dA(r,t,n,a,o){const c=new Zi(t,n,{type:r,depthBuffer:a,stencilBuffer:o}),u=new Zi(t,n,{type:Ca,depthBuffer:!1,stencilBuffer:!1}),h=new gn;h.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new We([0,2,0,0,2,0],2));const m=new tb({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new rn(h,m),g=new tm(-1,1,1,-1,0,1);let v=null,_=null,S=!1,E,T=null,M=[],x=!1;this.setSize=function(U,D){c.setSize(U,D),u.setSize(U,D);for(let w=0;w<M.length;w++){const O=M[w];O.setSize&&O.setSize(U,D)}},this.setEffects=function(U){M=U,x=M.length>0&&M[0].isRenderPass===!0;const D=c.width,w=c.height;for(let O=0;O<M.length;O++){const I=M[O];I.setSize&&I.setSize(D,w)}},this.begin=function(U,D){if(S||U.toneMapping===ji&&M.length===0)return!1;if(T=D,D!==null){const w=D.width,O=D.height;(c.width!==w||c.height!==O)&&this.setSize(w,O)}return x===!1&&U.setRenderTarget(c),E=U.toneMapping,U.toneMapping=ji,!0},this.hasRenderPass=function(){return x},this.end=function(U,D){U.toneMapping=E,S=!0;let w=c,O=u;for(let I=0;I<M.length;I++){const N=M[I];if(N.enabled!==!1&&(N.render(U,O,w,D),N.needsSwap!==!1)){const W=w;w=O,O=W}}if(v!==U.outputColorSpace||_!==U.toneMapping){v=U.outputColorSpace,_=U.toneMapping,m.defines={},Ce.getTransfer(v)===Ge&&(m.defines.SRGB_TRANSFER="");const I=hA[_];I&&(m.defines[I]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=w.texture,U.setRenderTarget(T),U.render(p,g),T=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){c.dispose(),u.dispose(),h.dispose(),m.dispose()}}const Fx=new Hn,Np=new Ml(1,1),Gx=new vx,Hx=new KM,Vx=new Ex,z_=[],B_=[],I_=new Float32Array(16),F_=new Float32Array(9),G_=new Float32Array(4);function no(r,t,n){const a=r[0];if(a<=0||a>0)return r;const o=t*n;let c=z_[o];if(c===void 0&&(c=new Float32Array(o),z_[o]=c),t!==0){a.toArray(c,0);for(let u=1,h=0;u!==t;++u)h+=n,r[u].toArray(c,h)}return c}function xn(r,t){if(r.length!==t.length)return!1;for(let n=0,a=r.length;n<a;n++)if(r[n]!==t[n])return!1;return!0}function yn(r,t){for(let n=0,a=t.length;n<a;n++)r[n]=t[n]}function Hu(r,t){let n=B_[t];n===void 0&&(n=new Int32Array(t),B_[t]=n);for(let a=0;a!==t;++a)n[a]=r.allocateTextureUnit();return n}function pA(r,t){const n=this.cache;n[0]!==t&&(r.uniform1f(this.addr,t),n[0]=t)}function mA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xn(n,t))return;r.uniform2fv(this.addr,t),yn(n,t)}}function gA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xn(n,t))return;r.uniform3fv(this.addr,t),yn(n,t)}}function vA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xn(n,t))return;r.uniform4fv(this.addr,t),yn(n,t)}}function _A(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(xn(n,t))return;r.uniformMatrix2fv(this.addr,!1,t),yn(n,t)}else{if(xn(n,a))return;G_.set(a),r.uniformMatrix2fv(this.addr,!1,G_),yn(n,a)}}function xA(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(xn(n,t))return;r.uniformMatrix3fv(this.addr,!1,t),yn(n,t)}else{if(xn(n,a))return;F_.set(a),r.uniformMatrix3fv(this.addr,!1,F_),yn(n,a)}}function yA(r,t){const n=this.cache,a=t.elements;if(a===void 0){if(xn(n,t))return;r.uniformMatrix4fv(this.addr,!1,t),yn(n,t)}else{if(xn(n,a))return;I_.set(a),r.uniformMatrix4fv(this.addr,!1,I_),yn(n,a)}}function SA(r,t){const n=this.cache;n[0]!==t&&(r.uniform1i(this.addr,t),n[0]=t)}function MA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xn(n,t))return;r.uniform2iv(this.addr,t),yn(n,t)}}function EA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xn(n,t))return;r.uniform3iv(this.addr,t),yn(n,t)}}function bA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xn(n,t))return;r.uniform4iv(this.addr,t),yn(n,t)}}function TA(r,t){const n=this.cache;n[0]!==t&&(r.uniform1ui(this.addr,t),n[0]=t)}function AA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xn(n,t))return;r.uniform2uiv(this.addr,t),yn(n,t)}}function CA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xn(n,t))return;r.uniform3uiv(this.addr,t),yn(n,t)}}function RA(r,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xn(n,t))return;r.uniform4uiv(this.addr,t),yn(n,t)}}function wA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o);let c;this.type===r.SAMPLER_2D_SHADOW?(Np.compareFunction=n.isReversedDepthBuffer()?Wp:Xp,c=Np):c=Fx,n.setTexture2D(t||c,o)}function DA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTexture3D(t||Hx,o)}function UA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTextureCube(t||Vx,o)}function LA(r,t,n){const a=this.cache,o=n.allocateTextureUnit();a[0]!==o&&(r.uniform1i(this.addr,o),a[0]=o),n.setTexture2DArray(t||Gx,o)}function NA(r){switch(r){case 5126:return pA;case 35664:return mA;case 35665:return gA;case 35666:return vA;case 35674:return _A;case 35675:return xA;case 35676:return yA;case 5124:case 35670:return SA;case 35667:case 35671:return MA;case 35668:case 35672:return EA;case 35669:case 35673:return bA;case 5125:return TA;case 36294:return AA;case 36295:return CA;case 36296:return RA;case 35678:case 36198:case 36298:case 36306:case 35682:return wA;case 35679:case 36299:case 36307:return DA;case 35680:case 36300:case 36308:case 36293:return UA;case 36289:case 36303:case 36311:case 36292:return LA}}function OA(r,t){r.uniform1fv(this.addr,t)}function PA(r,t){const n=no(t,this.size,2);r.uniform2fv(this.addr,n)}function zA(r,t){const n=no(t,this.size,3);r.uniform3fv(this.addr,n)}function BA(r,t){const n=no(t,this.size,4);r.uniform4fv(this.addr,n)}function IA(r,t){const n=no(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,n)}function FA(r,t){const n=no(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,n)}function GA(r,t){const n=no(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,n)}function HA(r,t){r.uniform1iv(this.addr,t)}function VA(r,t){r.uniform2iv(this.addr,t)}function kA(r,t){r.uniform3iv(this.addr,t)}function XA(r,t){r.uniform4iv(this.addr,t)}function WA(r,t){r.uniform1uiv(this.addr,t)}function YA(r,t){r.uniform2uiv(this.addr,t)}function qA(r,t){r.uniform3uiv(this.addr,t)}function jA(r,t){r.uniform4uiv(this.addr,t)}function ZA(r,t,n){const a=this.cache,o=t.length,c=Hu(n,o);xn(a,c)||(r.uniform1iv(this.addr,c),yn(a,c));let u;this.type===r.SAMPLER_2D_SHADOW?u=Np:u=Fx;for(let h=0;h!==o;++h)n.setTexture2D(t[h]||u,c[h])}function KA(r,t,n){const a=this.cache,o=t.length,c=Hu(n,o);xn(a,c)||(r.uniform1iv(this.addr,c),yn(a,c));for(let u=0;u!==o;++u)n.setTexture3D(t[u]||Hx,c[u])}function JA(r,t,n){const a=this.cache,o=t.length,c=Hu(n,o);xn(a,c)||(r.uniform1iv(this.addr,c),yn(a,c));for(let u=0;u!==o;++u)n.setTextureCube(t[u]||Vx,c[u])}function QA(r,t,n){const a=this.cache,o=t.length,c=Hu(n,o);xn(a,c)||(r.uniform1iv(this.addr,c),yn(a,c));for(let u=0;u!==o;++u)n.setTexture2DArray(t[u]||Gx,c[u])}function $A(r){switch(r){case 5126:return OA;case 35664:return PA;case 35665:return zA;case 35666:return BA;case 35674:return IA;case 35675:return FA;case 35676:return GA;case 5124:case 35670:return HA;case 35667:case 35671:return VA;case 35668:case 35672:return kA;case 35669:case 35673:return XA;case 5125:return WA;case 36294:return YA;case 36295:return qA;case 36296:return jA;case 35678:case 36198:case 36298:case 36306:case 35682:return ZA;case 35679:case 36299:case 36307:return KA;case 35680:case 36300:case 36308:case 36293:return JA;case 36289:case 36303:case 36311:case 36292:return QA}}class tC{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.setValue=NA(n.type)}}class eC{constructor(t,n,a){this.id=t,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=$A(n.type)}}class nC{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,a){const o=this.seq;for(let c=0,u=o.length;c!==u;++c){const h=o[c];h.setValue(t,n[h.id],a)}}}const Nd=/(\w+)(\])?(\[|\.)?/g;function H_(r,t){r.seq.push(t),r.map[t.id]=t}function iC(r,t,n){const a=r.name,o=a.length;for(Nd.lastIndex=0;;){const c=Nd.exec(a),u=Nd.lastIndex;let h=c[1];const m=c[2]==="]",p=c[3];if(m&&(h=h|0),p===void 0||p==="["&&u+2===o){H_(n,p===void 0?new tC(h,r,t):new eC(h,r,t));break}else{let v=n.map[h];v===void 0&&(v=new nC(h),H_(n,v)),n=v}}}class Tu{constructor(t,n){this.seq=[],this.map={};const a=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let u=0;u<a;++u){const h=t.getActiveUniform(n,u),m=t.getUniformLocation(n,h.name);iC(h,m,this)}const o=[],c=[];for(const u of this.seq)u.type===t.SAMPLER_2D_SHADOW||u.type===t.SAMPLER_CUBE_SHADOW||u.type===t.SAMPLER_2D_ARRAY_SHADOW?o.push(u):c.push(u);o.length>0&&(this.seq=o.concat(c))}setValue(t,n,a,o){const c=this.map[n];c!==void 0&&c.setValue(t,a,o)}setOptional(t,n,a){const o=n[a];o!==void 0&&this.setValue(t,a,o)}static upload(t,n,a,o){for(let c=0,u=n.length;c!==u;++c){const h=n[c],m=a[h.id];m.needsUpdate!==!1&&h.setValue(t,m.value,o)}}static seqWithValue(t,n){const a=[];for(let o=0,c=t.length;o!==c;++o){const u=t[o];u.id in n&&a.push(u)}return a}}function V_(r,t,n){const a=r.createShader(t);return r.shaderSource(a,n),r.compileShader(a),a}const aC=37297;let sC=0;function rC(r,t){const n=r.split(`
`),a=[],o=Math.max(t-6,0),c=Math.min(t+6,n.length);for(let u=o;u<c;u++){const h=u+1;a.push(`${h===t?">":" "} ${h}: ${n[u]}`)}return a.join(`
`)}const k_=new he;function oC(r){Ce._getMatrix(k_,Ce.workingColorSpace,r);const t=`mat3( ${k_.elements.map(n=>n.toFixed(4))} )`;switch(Ce.getTransfer(r)){case Au:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function X_(r,t,n){const a=r.getShaderParameter(t,r.COMPILE_STATUS),c=(r.getShaderInfoLog(t)||"").trim();if(a&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const h=parseInt(u[1]);return n.toUpperCase()+`

`+c+`

`+rC(r.getShaderSource(t),h)}else return c}function lC(r,t){const n=oC(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const cC={[tx]:"Linear",[ex]:"Reinhard",[nx]:"Cineon",[ix]:"ACESFilmic",[sx]:"AgX",[rx]:"Neutral",[ax]:"Custom"};function uC(r,t){const n=cC[t];return n===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const vu=new X;function fC(){Ce.getLuminanceCoefficients(vu);const r=vu.x.toFixed(4),t=vu.y.toFixed(4),n=vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hC(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function dC(r){const t=[];for(const n in r){const a=r[n];a!==!1&&t.push("#define "+n+" "+a)}return t.join(`
`)}function pC(r,t){const n={},a=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let o=0;o<a;o++){const c=r.getActiveAttrib(t,o),u=c.name;let h=1;c.type===r.FLOAT_MAT2&&(h=2),c.type===r.FLOAT_MAT3&&(h=3),c.type===r.FLOAT_MAT4&&(h=4),n[u]={type:c.type,location:r.getAttribLocation(t,u),locationSize:h}}return n}function fl(r){return r!==""}function W_(r,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Y_(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const mC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Op(r){return r.replace(mC,vC)}const gC=new Map;function vC(r,t){let n=de[t];if(n===void 0){const a=gC.get(t);if(a!==void 0)n=de[a],ae('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,a);else throw new Error("Can not resolve #include <"+t+">")}return Op(n)}const _C=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q_(r){return r.replace(_C,xC)}function xC(r,t,n,a){let o="";for(let c=parseInt(t);c<parseInt(n);c++)o+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return o}function j_(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const yC={[xu]:"SHADOWMAP_TYPE_PCF",[ll]:"SHADOWMAP_TYPE_VSM"};function SC(r){return yC[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const MC={[Xs]:"ENVMAP_TYPE_CUBE",[Kr]:"ENVMAP_TYPE_CUBE",[zu]:"ENVMAP_TYPE_CUBE_UV"};function EC(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":MC[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const bC={[Kr]:"ENVMAP_MODE_REFRACTION"};function TC(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":bC[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const AC={[Bp]:"ENVMAP_BLENDING_MULTIPLY",[UM]:"ENVMAP_BLENDING_MIX",[LM]:"ENVMAP_BLENDING_ADD"};function CC(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":AC[r.combine]||"ENVMAP_BLENDING_NONE"}function RC(r){const t=r.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,a=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:a,maxMip:n}}function wC(r,t,n,a){const o=r.getContext(),c=n.defines;let u=n.vertexShader,h=n.fragmentShader;const m=SC(n),p=EC(n),g=TC(n),v=CC(n),_=RC(n),S=hC(n),E=dC(c),T=o.createProgram();let M,x,U=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(fl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(fl).join(`
`),x.length>0&&(x+=`
`)):(M=[j_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),x=[j_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+p:"",n.envMap?"#define "+g:"",n.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+m:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ji?"#define TONE_MAPPING":"",n.toneMapping!==ji?de.tonemapping_pars_fragment:"",n.toneMapping!==ji?uC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,lC("linearToOutputTexel",n.outputColorSpace),fC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(fl).join(`
`)),u=Op(u),u=W_(u,n),u=Y_(u,n),h=Op(h),h=W_(h,n),h=Y_(h,n),u=q_(u),h=q_(h),n.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",n.glslVersion===jv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===jv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const D=U+M+u,w=U+x+h,O=V_(o,o.VERTEX_SHADER,D),I=V_(o,o.FRAGMENT_SHADER,w);o.attachShader(T,O),o.attachShader(T,I),n.index0AttributeName!==void 0?o.bindAttribLocation(T,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(T,0,"position"),o.linkProgram(T);function N(H){if(r.debug.checkShaderErrors){const J=o.getProgramInfoLog(T)||"",$=o.getShaderInfoLog(O)||"",ut=o.getShaderInfoLog(I)||"",lt=J.trim(),B=$.trim(),G=ut.trim();let st=!0,St=!0;if(o.getProgramParameter(T,o.LINK_STATUS)===!1)if(st=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,T,O,I);else{const yt=X_(o,O,"vertex"),z=X_(o,I,"fragment");Te("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(T,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+lt+`
`+yt+`
`+z)}else lt!==""?ae("WebGLProgram: Program Info Log:",lt):(B===""||G==="")&&(St=!1);St&&(H.diagnostics={runnable:st,programLog:lt,vertexShader:{log:B,prefix:M},fragmentShader:{log:G,prefix:x}})}o.deleteShader(O),o.deleteShader(I),W=new Tu(o,T),A=pC(o,T)}let W;this.getUniforms=function(){return W===void 0&&N(this),W};let A;this.getAttributes=function(){return A===void 0&&N(this),A};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=o.getProgramParameter(T,aC)),L},this.destroy=function(){a.releaseStatesOfProgram(this),o.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sC++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=O,this.fragmentShader=I,this}let DC=0;class UC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,a=t.fragmentShader,o=this._getShaderStage(n),c=this._getShaderStage(a),u=this._getShaderCacheForMaterial(t);return u.has(o)===!1&&(u.add(o),o.usedTimes++),u.has(c)===!1&&(u.add(c),c.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let a=n.get(t);return a===void 0&&(a=new Set,n.set(t,a)),a}_getShaderStage(t){const n=this.shaderCache;let a=n.get(t);return a===void 0&&(a=new LC(t),n.set(t,a)),a}}class LC{constructor(t){this.id=DC++,this.code=t,this.usedTimes=0}}function NC(r,t,n,a,o,c,u){const h=new jp,m=new UC,p=new Set,g=[],v=new Map,_=o.logarithmicDepthBuffer;let S=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(A){return p.add(A),A===0?"uv":`uv${A}`}function M(A,L,H,J,$){const ut=J.fog,lt=$.geometry,B=A.isMeshStandardMaterial?J.environment:null,G=(A.isMeshStandardMaterial?n:t).get(A.envMap||B),st=G&&G.mapping===zu?G.image.height:null,St=E[A.type];A.precision!==null&&(S=o.getMaxPrecision(A.precision),S!==A.precision&&ae("WebGLProgram.getParameters:",A.precision,"not supported, using",S,"instead."));const yt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,z=yt!==void 0?yt.length:0;let nt=0;lt.morphAttributes.position!==void 0&&(nt=1),lt.morphAttributes.normal!==void 0&&(nt=2),lt.morphAttributes.color!==void 0&&(nt=3);let gt,Et,It,rt;if(St){const Ae=Xi[St];gt=Ae.vertexShader,Et=Ae.fragmentShader}else gt=A.vertexShader,Et=A.fragmentShader,m.update(A),It=m.getVertexShaderID(A),rt=m.getFragmentShaderID(A);const ht=r.getRenderTarget(),Dt=r.state.buffers.depth.getReversed(),Wt=$.isInstancedMesh===!0,Vt=$.isBatchedMesh===!0,ge=!!A.map,en=!!A.matcap,ye=!!G,ve=!!A.aoMap,De=!!A.lightMap,le=!!A.bumpMap,nn=!!A.normalMap,V=!!A.displacementMap,Je=!!A.emissiveMap,be=!!A.metalnessMap,Oe=!!A.roughnessMap,Zt=A.anisotropy>0,P=A.clearcoat>0,b=A.dispersion>0,q=A.iridescence>0,pt=A.sheen>0,xt=A.transmission>0,ft=Zt&&!!A.anisotropyMap,Jt=P&&!!A.clearcoatMap,Rt=P&&!!A.clearcoatNormalMap,Yt=P&&!!A.clearcoatRoughnessMap,ie=q&&!!A.iridescenceMap,bt=q&&!!A.iridescenceThicknessMap,Tt=pt&&!!A.sheenColorMap,Ft=pt&&!!A.sheenRoughnessMap,zt=!!A.specularMap,wt=!!A.specularColorMap,ue=!!A.specularIntensityMap,Y=xt&&!!A.transmissionMap,Lt=xt&&!!A.thicknessMap,At=!!A.gradientMap,Bt=!!A.alphaMap,Mt=A.alphaTest>0,_t=!!A.alphaHash,Ct=!!A.extensions;let se=ji;A.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(se=r.toneMapping);const ze={shaderID:St,shaderType:A.type,shaderName:A.name,vertexShader:gt,fragmentShader:Et,defines:A.defines,customVertexShaderID:It,customFragmentShaderID:rt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:S,batching:Vt,batchingColor:Vt&&$._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&$.instanceColor!==null,instancingMorph:Wt&&$.morphTexture!==null,outputColorSpace:ht===null?r.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Qr,alphaToCoverage:!!A.alphaToCoverage,map:ge,matcap:en,envMap:ye,envMapMode:ye&&G.mapping,envMapCubeUVHeight:st,aoMap:ve,lightMap:De,bumpMap:le,normalMap:nn,displacementMap:V,emissiveMap:Je,normalMapObjectSpace:nn&&A.normalMapType===PM,normalMapTangentSpace:nn&&A.normalMapType===mx,metalnessMap:be,roughnessMap:Oe,anisotropy:Zt,anisotropyMap:ft,clearcoat:P,clearcoatMap:Jt,clearcoatNormalMap:Rt,clearcoatRoughnessMap:Yt,dispersion:b,iridescence:q,iridescenceMap:ie,iridescenceThicknessMap:bt,sheen:pt,sheenColorMap:Tt,sheenRoughnessMap:Ft,specularMap:zt,specularColorMap:wt,specularIntensityMap:ue,transmission:xt,transmissionMap:Y,thicknessMap:Lt,gradientMap:At,opaque:A.transparent===!1&&A.blending===qr&&A.alphaToCoverage===!1,alphaMap:Bt,alphaTest:Mt,alphaHash:_t,combine:A.combine,mapUv:ge&&T(A.map.channel),aoMapUv:ve&&T(A.aoMap.channel),lightMapUv:De&&T(A.lightMap.channel),bumpMapUv:le&&T(A.bumpMap.channel),normalMapUv:nn&&T(A.normalMap.channel),displacementMapUv:V&&T(A.displacementMap.channel),emissiveMapUv:Je&&T(A.emissiveMap.channel),metalnessMapUv:be&&T(A.metalnessMap.channel),roughnessMapUv:Oe&&T(A.roughnessMap.channel),anisotropyMapUv:ft&&T(A.anisotropyMap.channel),clearcoatMapUv:Jt&&T(A.clearcoatMap.channel),clearcoatNormalMapUv:Rt&&T(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Yt&&T(A.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&T(A.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&T(A.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&T(A.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&T(A.sheenRoughnessMap.channel),specularMapUv:zt&&T(A.specularMap.channel),specularColorMapUv:wt&&T(A.specularColorMap.channel),specularIntensityMapUv:ue&&T(A.specularIntensityMap.channel),transmissionMapUv:Y&&T(A.transmissionMap.channel),thicknessMapUv:Lt&&T(A.thicknessMap.channel),alphaMapUv:Bt&&T(A.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(nn||Zt),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!lt.attributes.uv&&(ge||Bt),fog:!!ut,useFog:A.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Dt,skinning:$.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:nt,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:A.dithering,shadowMapEnabled:r.shadowMap.enabled&&H.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,decodeVideoTexture:ge&&A.map.isVideoTexture===!0&&Ce.getTransfer(A.map.colorSpace)===Ge,decodeVideoTextureEmissive:Je&&A.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(A.emissiveMap.colorSpace)===Ge,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Pi,flipSided:A.side===Jn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ct&&A.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&A.extensions.multiDraw===!0||Vt)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return ze.vertexUv1s=p.has(1),ze.vertexUv2s=p.has(2),ze.vertexUv3s=p.has(3),p.clear(),ze}function x(A){const L=[];if(A.shaderID?L.push(A.shaderID):(L.push(A.customVertexShaderID),L.push(A.customFragmentShaderID)),A.defines!==void 0)for(const H in A.defines)L.push(H),L.push(A.defines[H]);return A.isRawShaderMaterial===!1&&(U(L,A),D(L,A),L.push(r.outputColorSpace)),L.push(A.customProgramCacheKey),L.join()}function U(A,L){A.push(L.precision),A.push(L.outputColorSpace),A.push(L.envMapMode),A.push(L.envMapCubeUVHeight),A.push(L.mapUv),A.push(L.alphaMapUv),A.push(L.lightMapUv),A.push(L.aoMapUv),A.push(L.bumpMapUv),A.push(L.normalMapUv),A.push(L.displacementMapUv),A.push(L.emissiveMapUv),A.push(L.metalnessMapUv),A.push(L.roughnessMapUv),A.push(L.anisotropyMapUv),A.push(L.clearcoatMapUv),A.push(L.clearcoatNormalMapUv),A.push(L.clearcoatRoughnessMapUv),A.push(L.iridescenceMapUv),A.push(L.iridescenceThicknessMapUv),A.push(L.sheenColorMapUv),A.push(L.sheenRoughnessMapUv),A.push(L.specularMapUv),A.push(L.specularColorMapUv),A.push(L.specularIntensityMapUv),A.push(L.transmissionMapUv),A.push(L.thicknessMapUv),A.push(L.combine),A.push(L.fogExp2),A.push(L.sizeAttenuation),A.push(L.morphTargetsCount),A.push(L.morphAttributeCount),A.push(L.numDirLights),A.push(L.numPointLights),A.push(L.numSpotLights),A.push(L.numSpotLightMaps),A.push(L.numHemiLights),A.push(L.numRectAreaLights),A.push(L.numDirLightShadows),A.push(L.numPointLightShadows),A.push(L.numSpotLightShadows),A.push(L.numSpotLightShadowsWithMaps),A.push(L.numLightProbes),A.push(L.shadowMapType),A.push(L.toneMapping),A.push(L.numClippingPlanes),A.push(L.numClipIntersection),A.push(L.depthPacking)}function D(A,L){h.disableAll(),L.instancing&&h.enable(0),L.instancingColor&&h.enable(1),L.instancingMorph&&h.enable(2),L.matcap&&h.enable(3),L.envMap&&h.enable(4),L.normalMapObjectSpace&&h.enable(5),L.normalMapTangentSpace&&h.enable(6),L.clearcoat&&h.enable(7),L.iridescence&&h.enable(8),L.alphaTest&&h.enable(9),L.vertexColors&&h.enable(10),L.vertexAlphas&&h.enable(11),L.vertexUv1s&&h.enable(12),L.vertexUv2s&&h.enable(13),L.vertexUv3s&&h.enable(14),L.vertexTangents&&h.enable(15),L.anisotropy&&h.enable(16),L.alphaHash&&h.enable(17),L.batching&&h.enable(18),L.dispersion&&h.enable(19),L.batchingColor&&h.enable(20),L.gradientMap&&h.enable(21),A.push(h.mask),h.disableAll(),L.fog&&h.enable(0),L.useFog&&h.enable(1),L.flatShading&&h.enable(2),L.logarithmicDepthBuffer&&h.enable(3),L.reversedDepthBuffer&&h.enable(4),L.skinning&&h.enable(5),L.morphTargets&&h.enable(6),L.morphNormals&&h.enable(7),L.morphColors&&h.enable(8),L.premultipliedAlpha&&h.enable(9),L.shadowMapEnabled&&h.enable(10),L.doubleSided&&h.enable(11),L.flipSided&&h.enable(12),L.useDepthPacking&&h.enable(13),L.dithering&&h.enable(14),L.transmission&&h.enable(15),L.sheen&&h.enable(16),L.opaque&&h.enable(17),L.pointsUvs&&h.enable(18),L.decodeVideoTexture&&h.enable(19),L.decodeVideoTextureEmissive&&h.enable(20),L.alphaToCoverage&&h.enable(21),A.push(h.mask)}function w(A){const L=E[A.type];let H;if(L){const J=Xi[L];H=cE.clone(J.uniforms)}else H=A.uniforms;return H}function O(A,L){let H=v.get(L);return H!==void 0?++H.usedTimes:(H=new wC(r,L,A,c),g.push(H),v.set(L,H)),H}function I(A){if(--A.usedTimes===0){const L=g.indexOf(A);g[L]=g[g.length-1],g.pop(),v.delete(A.cacheKey),A.destroy()}}function N(A){m.remove(A)}function W(){m.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:w,acquireProgram:O,releaseProgram:I,releaseShaderCache:N,programs:g,dispose:W}}function OC(){let r=new WeakMap;function t(u){return r.has(u)}function n(u){let h=r.get(u);return h===void 0&&(h={},r.set(u,h)),h}function a(u){r.delete(u)}function o(u,h,m){r.get(u)[h]=m}function c(){r=new WeakMap}return{has:t,get:n,remove:a,update:o,dispose:c}}function PC(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Z_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function K_(){const r=[];let t=0;const n=[],a=[],o=[];function c(){t=0,n.length=0,a.length=0,o.length=0}function u(v,_,S,E,T,M){let x=r[t];return x===void 0?(x={id:v.id,object:v,geometry:_,material:S,groupOrder:E,renderOrder:v.renderOrder,z:T,group:M},r[t]=x):(x.id=v.id,x.object=v,x.geometry=_,x.material=S,x.groupOrder=E,x.renderOrder=v.renderOrder,x.z=T,x.group=M),t++,x}function h(v,_,S,E,T,M){const x=u(v,_,S,E,T,M);S.transmission>0?a.push(x):S.transparent===!0?o.push(x):n.push(x)}function m(v,_,S,E,T,M){const x=u(v,_,S,E,T,M);S.transmission>0?a.unshift(x):S.transparent===!0?o.unshift(x):n.unshift(x)}function p(v,_){n.length>1&&n.sort(v||PC),a.length>1&&a.sort(_||Z_),o.length>1&&o.sort(_||Z_)}function g(){for(let v=t,_=r.length;v<_;v++){const S=r[v];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:a,transparent:o,init:c,push:h,unshift:m,finish:g,sort:p}}function zC(){let r=new WeakMap;function t(a,o){const c=r.get(a);let u;return c===void 0?(u=new K_,r.set(a,[u])):o>=c.length?(u=new K_,c.push(u)):u=c[o],u}function n(){r=new WeakMap}return{get:t,dispose:n}}function BC(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new X,color:new me};break;case"SpotLight":n={position:new X,direction:new X,color:new me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new me,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new me,groundColor:new me};break;case"RectAreaLight":n={color:new me,position:new X,halfWidth:new X,halfHeight:new X};break}return r[t.id]=n,n}}}function IC(){const r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=n,n}}}let FC=0;function GC(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function HC(r){const t=new BC,n=IC(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)a.probe.push(new X);const o=new X,c=new je,u=new je;function h(p){let g=0,v=0,_=0;for(let A=0;A<9;A++)a.probe[A].set(0,0,0);let S=0,E=0,T=0,M=0,x=0,U=0,D=0,w=0,O=0,I=0,N=0;p.sort(GC);for(let A=0,L=p.length;A<L;A++){const H=p[A],J=H.color,$=H.intensity,ut=H.distance;let lt=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Jr?lt=H.shadow.map.texture:lt=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)g+=J.r*$,v+=J.g*$,_+=J.b*$;else if(H.isLightProbe){for(let B=0;B<9;B++)a.probe[B].addScaledVector(H.sh.coefficients[B],$);N++}else if(H.isDirectionalLight){const B=t.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const G=H.shadow,st=n.get(H);st.shadowIntensity=G.intensity,st.shadowBias=G.bias,st.shadowNormalBias=G.normalBias,st.shadowRadius=G.radius,st.shadowMapSize=G.mapSize,a.directionalShadow[S]=st,a.directionalShadowMap[S]=lt,a.directionalShadowMatrix[S]=H.shadow.matrix,U++}a.directional[S]=B,S++}else if(H.isSpotLight){const B=t.get(H);B.position.setFromMatrixPosition(H.matrixWorld),B.color.copy(J).multiplyScalar($),B.distance=ut,B.coneCos=Math.cos(H.angle),B.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),B.decay=H.decay,a.spot[T]=B;const G=H.shadow;if(H.map&&(a.spotLightMap[O]=H.map,O++,G.updateMatrices(H),H.castShadow&&I++),a.spotLightMatrix[T]=G.matrix,H.castShadow){const st=n.get(H);st.shadowIntensity=G.intensity,st.shadowBias=G.bias,st.shadowNormalBias=G.normalBias,st.shadowRadius=G.radius,st.shadowMapSize=G.mapSize,a.spotShadow[T]=st,a.spotShadowMap[T]=lt,w++}T++}else if(H.isRectAreaLight){const B=t.get(H);B.color.copy(J).multiplyScalar($),B.halfWidth.set(H.width*.5,0,0),B.halfHeight.set(0,H.height*.5,0),a.rectArea[M]=B,M++}else if(H.isPointLight){const B=t.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),B.distance=H.distance,B.decay=H.decay,H.castShadow){const G=H.shadow,st=n.get(H);st.shadowIntensity=G.intensity,st.shadowBias=G.bias,st.shadowNormalBias=G.normalBias,st.shadowRadius=G.radius,st.shadowMapSize=G.mapSize,st.shadowCameraNear=G.camera.near,st.shadowCameraFar=G.camera.far,a.pointShadow[E]=st,a.pointShadowMap[E]=lt,a.pointShadowMatrix[E]=H.shadow.matrix,D++}a.point[E]=B,E++}else if(H.isHemisphereLight){const B=t.get(H);B.skyColor.copy(H.color).multiplyScalar($),B.groundColor.copy(H.groundColor).multiplyScalar($),a.hemi[x]=B,x++}}M>0&&(r.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Ot.LTC_FLOAT_1,a.rectAreaLTC2=Ot.LTC_FLOAT_2):(a.rectAreaLTC1=Ot.LTC_HALF_1,a.rectAreaLTC2=Ot.LTC_HALF_2)),a.ambient[0]=g,a.ambient[1]=v,a.ambient[2]=_;const W=a.hash;(W.directionalLength!==S||W.pointLength!==E||W.spotLength!==T||W.rectAreaLength!==M||W.hemiLength!==x||W.numDirectionalShadows!==U||W.numPointShadows!==D||W.numSpotShadows!==w||W.numSpotMaps!==O||W.numLightProbes!==N)&&(a.directional.length=S,a.spot.length=T,a.rectArea.length=M,a.point.length=E,a.hemi.length=x,a.directionalShadow.length=U,a.directionalShadowMap.length=U,a.pointShadow.length=D,a.pointShadowMap.length=D,a.spotShadow.length=w,a.spotShadowMap.length=w,a.directionalShadowMatrix.length=U,a.pointShadowMatrix.length=D,a.spotLightMatrix.length=w+O-I,a.spotLightMap.length=O,a.numSpotLightShadowsWithMaps=I,a.numLightProbes=N,W.directionalLength=S,W.pointLength=E,W.spotLength=T,W.rectAreaLength=M,W.hemiLength=x,W.numDirectionalShadows=U,W.numPointShadows=D,W.numSpotShadows=w,W.numSpotMaps=O,W.numLightProbes=N,a.version=FC++)}function m(p,g){let v=0,_=0,S=0,E=0,T=0;const M=g.matrixWorldInverse;for(let x=0,U=p.length;x<U;x++){const D=p[x];if(D.isDirectionalLight){const w=a.directional[v];w.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(M),v++}else if(D.isSpotLight){const w=a.spot[S];w.position.setFromMatrixPosition(D.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(M),S++}else if(D.isRectAreaLight){const w=a.rectArea[E];w.position.setFromMatrixPosition(D.matrixWorld),w.position.applyMatrix4(M),u.identity(),c.copy(D.matrixWorld),c.premultiply(M),u.extractRotation(c),w.halfWidth.set(D.width*.5,0,0),w.halfHeight.set(0,D.height*.5,0),w.halfWidth.applyMatrix4(u),w.halfHeight.applyMatrix4(u),E++}else if(D.isPointLight){const w=a.point[_];w.position.setFromMatrixPosition(D.matrixWorld),w.position.applyMatrix4(M),_++}else if(D.isHemisphereLight){const w=a.hemi[T];w.direction.setFromMatrixPosition(D.matrixWorld),w.direction.transformDirection(M),T++}}}return{setup:h,setupView:m,state:a}}function J_(r){const t=new HC(r),n=[],a=[];function o(g){p.camera=g,n.length=0,a.length=0}function c(g){n.push(g)}function u(g){a.push(g)}function h(){t.setup(n)}function m(g){t.setupView(n,g)}const p={lightsArray:n,shadowsArray:a,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:p,setupLights:h,setupLightsView:m,pushLight:c,pushShadow:u}}function VC(r){let t=new WeakMap;function n(o,c=0){const u=t.get(o);let h;return u===void 0?(h=new J_(r),t.set(o,[h])):c>=u.length?(h=new J_(r),u.push(h)):h=u[c],h}function a(){t=new WeakMap}return{get:n,dispose:a}}const kC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,WC=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],YC=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Q_=new je,ol=new X,Od=new X;function qC(r,t,n){let a=new Zp;const o=new Pt,c=new Pt,u=new on,h=new nb,m=new ib,p={},g=n.maxTextureSize,v={[us]:Jn,[Jn]:us,[Pi]:Pi},_=new Qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:kC,fragmentShader:XC}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const E=new gn;E.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new rn(E,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xu;let x=this.type;this.render=function(I,N,W){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||I.length===0)return;I.type===hM&&(ae("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),I.type=xu);const A=r.getRenderTarget(),L=r.getActiveCubeFace(),H=r.getActiveMipmapLevel(),J=r.state;J.setBlending(ba),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const $=x!==this.type;$&&N.traverse(function(ut){ut.material&&(Array.isArray(ut.material)?ut.material.forEach(lt=>lt.needsUpdate=!0):ut.material.needsUpdate=!0)});for(let ut=0,lt=I.length;ut<lt;ut++){const B=I[ut],G=B.shadow;if(G===void 0){ae("WebGLShadowMap:",B,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const st=G.getFrameExtents();if(o.multiply(st),c.copy(G.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(c.x=Math.floor(g/st.x),o.x=c.x*st.x,G.mapSize.x=c.x),o.y>g&&(c.y=Math.floor(g/st.y),o.y=c.y*st.y,G.mapSize.y=c.y)),G.map===null||$===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ll){if(B.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Zi(o.x,o.y,{format:Jr,type:Ca,minFilter:En,magFilter:En,generateMipmaps:!1}),G.map.texture.name=B.name+".shadowMap",G.map.depthTexture=new Ml(o.x,o.y,Yi),G.map.depthTexture.name=B.name+".shadowMapDepth",G.map.depthTexture.format=Ra,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=zn,G.map.depthTexture.magFilter=zn}else{B.isPointLight?(G.map=new bx(o.x),G.map.depthTexture=new yE(o.x,Ki)):(G.map=new Zi(o.x,o.y),G.map.depthTexture=new Ml(o.x,o.y,Ki)),G.map.depthTexture.name=B.name+".shadowMap",G.map.depthTexture.format=Ra;const yt=r.state.buffers.depth.getReversed();this.type===xu?(G.map.depthTexture.compareFunction=yt?Wp:Xp,G.map.depthTexture.minFilter=En,G.map.depthTexture.magFilter=En):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=zn,G.map.depthTexture.magFilter=zn)}G.camera.updateProjectionMatrix()}const St=G.map.isWebGLCubeRenderTarget?6:1;for(let yt=0;yt<St;yt++){if(G.map.isWebGLCubeRenderTarget)r.setRenderTarget(G.map,yt),r.clear();else{yt===0&&(r.setRenderTarget(G.map),r.clear());const z=G.getViewport(yt);u.set(c.x*z.x,c.y*z.y,c.x*z.z,c.y*z.w),J.viewport(u)}if(B.isPointLight){const z=G.camera,nt=G.matrix,gt=B.distance||z.far;gt!==z.far&&(z.far=gt,z.updateProjectionMatrix()),ol.setFromMatrixPosition(B.matrixWorld),z.position.copy(ol),Od.copy(z.position),Od.add(WC[yt]),z.up.copy(YC[yt]),z.lookAt(Od),z.updateMatrixWorld(),nt.makeTranslation(-ol.x,-ol.y,-ol.z),Q_.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Q_,z.coordinateSystem,z.reversedDepth)}else G.updateMatrices(B);a=G.getFrustum(),w(N,W,G.camera,B,this.type)}G.isPointLightShadow!==!0&&this.type===ll&&U(G,W),G.needsUpdate=!1}x=this.type,M.needsUpdate=!1,r.setRenderTarget(A,L,H)};function U(I,N){const W=t.update(T);_.defines.VSM_SAMPLES!==I.blurSamples&&(_.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Zi(o.x,o.y,{format:Jr,type:Ca})),_.uniforms.shadow_pass.value=I.map.depthTexture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,r.setRenderTarget(I.mapPass),r.clear(),r.renderBufferDirect(N,null,W,_,T,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,r.setRenderTarget(I.map),r.clear(),r.renderBufferDirect(N,null,W,S,T,null)}function D(I,N,W,A){let L=null;const H=W.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)L=H;else if(L=W.isPointLight===!0?m:h,r.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0||N.alphaToCoverage===!0){const J=L.uuid,$=N.uuid;let ut=p[J];ut===void 0&&(ut={},p[J]=ut);let lt=ut[$];lt===void 0&&(lt=L.clone(),ut[$]=lt,N.addEventListener("dispose",O)),L=lt}if(L.visible=N.visible,L.wireframe=N.wireframe,A===ll?L.side=N.shadowSide!==null?N.shadowSide:N.side:L.side=N.shadowSide!==null?N.shadowSide:v[N.side],L.alphaMap=N.alphaMap,L.alphaTest=N.alphaToCoverage===!0?.5:N.alphaTest,L.map=N.map,L.clipShadows=N.clipShadows,L.clippingPlanes=N.clippingPlanes,L.clipIntersection=N.clipIntersection,L.displacementMap=N.displacementMap,L.displacementScale=N.displacementScale,L.displacementBias=N.displacementBias,L.wireframeLinewidth=N.wireframeLinewidth,L.linewidth=N.linewidth,W.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const J=r.properties.get(L);J.light=W}return L}function w(I,N,W,A,L){if(I.visible===!1)return;if(I.layers.test(N.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&L===ll)&&(!I.frustumCulled||a.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,I.matrixWorld);const $=t.update(I),ut=I.material;if(Array.isArray(ut)){const lt=$.groups;for(let B=0,G=lt.length;B<G;B++){const st=lt[B],St=ut[st.materialIndex];if(St&&St.visible){const yt=D(I,St,A,L);I.onBeforeShadow(r,I,N,W,$,yt,st),r.renderBufferDirect(W,null,$,yt,I,st),I.onAfterShadow(r,I,N,W,$,yt,st)}}}else if(ut.visible){const lt=D(I,ut,A,L);I.onBeforeShadow(r,I,N,W,$,lt,null),r.renderBufferDirect(W,null,$,lt,I,null),I.onAfterShadow(r,I,N,W,$,lt,null)}}const J=I.children;for(let $=0,ut=J.length;$<ut;$++)w(J[$],N,W,A,L)}function O(I){I.target.removeEventListener("dispose",O);for(const W in p){const A=p[W],L=I.target.uuid;L in A&&(A[L].dispose(),delete A[L])}}}const jC={[Fd]:Gd,[Hd]:Xd,[Vd]:Wd,[Zr]:kd,[Gd]:Fd,[Xd]:Hd,[Wd]:Vd,[kd]:Zr};function ZC(r,t){function n(){let Y=!1;const Lt=new on;let At=null;const Bt=new on(0,0,0,0);return{setMask:function(Mt){At!==Mt&&!Y&&(r.colorMask(Mt,Mt,Mt,Mt),At=Mt)},setLocked:function(Mt){Y=Mt},setClear:function(Mt,_t,Ct,se,ze){ze===!0&&(Mt*=se,_t*=se,Ct*=se),Lt.set(Mt,_t,Ct,se),Bt.equals(Lt)===!1&&(r.clearColor(Mt,_t,Ct,se),Bt.copy(Lt))},reset:function(){Y=!1,At=null,Bt.set(-1,0,0,0)}}}function a(){let Y=!1,Lt=!1,At=null,Bt=null,Mt=null;return{setReversed:function(_t){if(Lt!==_t){const Ct=t.get("EXT_clip_control");_t?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),Lt=_t;const se=Mt;Mt=null,this.setClear(se)}},getReversed:function(){return Lt},setTest:function(_t){_t?ht(r.DEPTH_TEST):Dt(r.DEPTH_TEST)},setMask:function(_t){At!==_t&&!Y&&(r.depthMask(_t),At=_t)},setFunc:function(_t){if(Lt&&(_t=jC[_t]),Bt!==_t){switch(_t){case Fd:r.depthFunc(r.NEVER);break;case Gd:r.depthFunc(r.ALWAYS);break;case Hd:r.depthFunc(r.LESS);break;case Zr:r.depthFunc(r.LEQUAL);break;case Vd:r.depthFunc(r.EQUAL);break;case kd:r.depthFunc(r.GEQUAL);break;case Xd:r.depthFunc(r.GREATER);break;case Wd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Bt=_t}},setLocked:function(_t){Y=_t},setClear:function(_t){Mt!==_t&&(Lt&&(_t=1-_t),r.clearDepth(_t),Mt=_t)},reset:function(){Y=!1,At=null,Bt=null,Mt=null,Lt=!1}}}function o(){let Y=!1,Lt=null,At=null,Bt=null,Mt=null,_t=null,Ct=null,se=null,ze=null;return{setTest:function(Ae){Y||(Ae?ht(r.STENCIL_TEST):Dt(r.STENCIL_TEST))},setMask:function(Ae){Lt!==Ae&&!Y&&(r.stencilMask(Ae),Lt=Ae)},setFunc:function(Ae,Bn,Ti){(At!==Ae||Bt!==Bn||Mt!==Ti)&&(r.stencilFunc(Ae,Bn,Ti),At=Ae,Bt=Bn,Mt=Ti)},setOp:function(Ae,Bn,Ti){(_t!==Ae||Ct!==Bn||se!==Ti)&&(r.stencilOp(Ae,Bn,Ti),_t=Ae,Ct=Bn,se=Ti)},setLocked:function(Ae){Y=Ae},setClear:function(Ae){ze!==Ae&&(r.clearStencil(Ae),ze=Ae)},reset:function(){Y=!1,Lt=null,At=null,Bt=null,Mt=null,_t=null,Ct=null,se=null,ze=null}}}const c=new n,u=new a,h=new o,m=new WeakMap,p=new WeakMap;let g={},v={},_=new WeakMap,S=[],E=null,T=!1,M=null,x=null,U=null,D=null,w=null,O=null,I=null,N=new me(0,0,0),W=0,A=!1,L=null,H=null,J=null,$=null,ut=null;const lt=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,G=0;const st=r.getParameter(r.VERSION);st.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(st)[1]),B=G>=1):st.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),B=G>=2);let St=null,yt={};const z=r.getParameter(r.SCISSOR_BOX),nt=r.getParameter(r.VIEWPORT),gt=new on().fromArray(z),Et=new on().fromArray(nt);function It(Y,Lt,At,Bt){const Mt=new Uint8Array(4),_t=r.createTexture();r.bindTexture(Y,_t),r.texParameteri(Y,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(Y,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ct=0;Ct<At;Ct++)Y===r.TEXTURE_3D||Y===r.TEXTURE_2D_ARRAY?r.texImage3D(Lt,0,r.RGBA,1,1,Bt,0,r.RGBA,r.UNSIGNED_BYTE,Mt):r.texImage2D(Lt+Ct,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Mt);return _t}const rt={};rt[r.TEXTURE_2D]=It(r.TEXTURE_2D,r.TEXTURE_2D,1),rt[r.TEXTURE_CUBE_MAP]=It(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[r.TEXTURE_2D_ARRAY]=It(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),rt[r.TEXTURE_3D]=It(r.TEXTURE_3D,r.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),h.setClear(0),ht(r.DEPTH_TEST),u.setFunc(Zr),le(!1),nn(kv),ht(r.CULL_FACE),ve(ba);function ht(Y){g[Y]!==!0&&(r.enable(Y),g[Y]=!0)}function Dt(Y){g[Y]!==!1&&(r.disable(Y),g[Y]=!1)}function Wt(Y,Lt){return v[Y]!==Lt?(r.bindFramebuffer(Y,Lt),v[Y]=Lt,Y===r.DRAW_FRAMEBUFFER&&(v[r.FRAMEBUFFER]=Lt),Y===r.FRAMEBUFFER&&(v[r.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Vt(Y,Lt){let At=S,Bt=!1;if(Y){At=_.get(Lt),At===void 0&&(At=[],_.set(Lt,At));const Mt=Y.textures;if(At.length!==Mt.length||At[0]!==r.COLOR_ATTACHMENT0){for(let _t=0,Ct=Mt.length;_t<Ct;_t++)At[_t]=r.COLOR_ATTACHMENT0+_t;At.length=Mt.length,Bt=!0}}else At[0]!==r.BACK&&(At[0]=r.BACK,Bt=!0);Bt&&r.drawBuffers(At)}function ge(Y){return E!==Y?(r.useProgram(Y),E=Y,!0):!1}const en={[Fs]:r.FUNC_ADD,[pM]:r.FUNC_SUBTRACT,[mM]:r.FUNC_REVERSE_SUBTRACT};en[gM]=r.MIN,en[vM]=r.MAX;const ye={[_M]:r.ZERO,[xM]:r.ONE,[yM]:r.SRC_COLOR,[Bd]:r.SRC_ALPHA,[AM]:r.SRC_ALPHA_SATURATE,[bM]:r.DST_COLOR,[MM]:r.DST_ALPHA,[SM]:r.ONE_MINUS_SRC_COLOR,[Id]:r.ONE_MINUS_SRC_ALPHA,[TM]:r.ONE_MINUS_DST_COLOR,[EM]:r.ONE_MINUS_DST_ALPHA,[CM]:r.CONSTANT_COLOR,[RM]:r.ONE_MINUS_CONSTANT_COLOR,[wM]:r.CONSTANT_ALPHA,[DM]:r.ONE_MINUS_CONSTANT_ALPHA};function ve(Y,Lt,At,Bt,Mt,_t,Ct,se,ze,Ae){if(Y===ba){T===!0&&(Dt(r.BLEND),T=!1);return}if(T===!1&&(ht(r.BLEND),T=!0),Y!==dM){if(Y!==M||Ae!==A){if((x!==Fs||w!==Fs)&&(r.blendEquation(r.FUNC_ADD),x=Fs,w=Fs),Ae)switch(Y){case qr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xv:r.blendFunc(r.ONE,r.ONE);break;case Wv:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Yv:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Te("WebGLState: Invalid blending: ",Y);break}else switch(Y){case qr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Xv:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Wv:Te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yv:Te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Te("WebGLState: Invalid blending: ",Y);break}U=null,D=null,O=null,I=null,N.set(0,0,0),W=0,M=Y,A=Ae}return}Mt=Mt||Lt,_t=_t||At,Ct=Ct||Bt,(Lt!==x||Mt!==w)&&(r.blendEquationSeparate(en[Lt],en[Mt]),x=Lt,w=Mt),(At!==U||Bt!==D||_t!==O||Ct!==I)&&(r.blendFuncSeparate(ye[At],ye[Bt],ye[_t],ye[Ct]),U=At,D=Bt,O=_t,I=Ct),(se.equals(N)===!1||ze!==W)&&(r.blendColor(se.r,se.g,se.b,ze),N.copy(se),W=ze),M=Y,A=!1}function De(Y,Lt){Y.side===Pi?Dt(r.CULL_FACE):ht(r.CULL_FACE);let At=Y.side===Jn;Lt&&(At=!At),le(At),Y.blending===qr&&Y.transparent===!1?ve(ba):ve(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),u.setFunc(Y.depthFunc),u.setTest(Y.depthTest),u.setMask(Y.depthWrite),c.setMask(Y.colorWrite);const Bt=Y.stencilWrite;h.setTest(Bt),Bt&&(h.setMask(Y.stencilWriteMask),h.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),h.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Je(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ht(r.SAMPLE_ALPHA_TO_COVERAGE):Dt(r.SAMPLE_ALPHA_TO_COVERAGE)}function le(Y){L!==Y&&(Y?r.frontFace(r.CW):r.frontFace(r.CCW),L=Y)}function nn(Y){Y!==uM?(ht(r.CULL_FACE),Y!==H&&(Y===kv?r.cullFace(r.BACK):Y===fM?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Dt(r.CULL_FACE),H=Y}function V(Y){Y!==J&&(B&&r.lineWidth(Y),J=Y)}function Je(Y,Lt,At){Y?(ht(r.POLYGON_OFFSET_FILL),($!==Lt||ut!==At)&&(r.polygonOffset(Lt,At),$=Lt,ut=At)):Dt(r.POLYGON_OFFSET_FILL)}function be(Y){Y?ht(r.SCISSOR_TEST):Dt(r.SCISSOR_TEST)}function Oe(Y){Y===void 0&&(Y=r.TEXTURE0+lt-1),St!==Y&&(r.activeTexture(Y),St=Y)}function Zt(Y,Lt,At){At===void 0&&(St===null?At=r.TEXTURE0+lt-1:At=St);let Bt=yt[At];Bt===void 0&&(Bt={type:void 0,texture:void 0},yt[At]=Bt),(Bt.type!==Y||Bt.texture!==Lt)&&(St!==At&&(r.activeTexture(At),St=At),r.bindTexture(Y,Lt||rt[Y]),Bt.type=Y,Bt.texture=Lt)}function P(){const Y=yt[St];Y!==void 0&&Y.type!==void 0&&(r.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function b(){try{r.compressedTexImage2D(...arguments)}catch(Y){Te("WebGLState:",Y)}}function q(){try{r.compressedTexImage3D(...arguments)}catch(Y){Te("WebGLState:",Y)}}function pt(){try{r.texSubImage2D(...arguments)}catch(Y){Te("WebGLState:",Y)}}function xt(){try{r.texSubImage3D(...arguments)}catch(Y){Te("WebGLState:",Y)}}function ft(){try{r.compressedTexSubImage2D(...arguments)}catch(Y){Te("WebGLState:",Y)}}function Jt(){try{r.compressedTexSubImage3D(...arguments)}catch(Y){Te("WebGLState:",Y)}}function Rt(){try{r.texStorage2D(...arguments)}catch(Y){Te("WebGLState:",Y)}}function Yt(){try{r.texStorage3D(...arguments)}catch(Y){Te("WebGLState:",Y)}}function ie(){try{r.texImage2D(...arguments)}catch(Y){Te("WebGLState:",Y)}}function bt(){try{r.texImage3D(...arguments)}catch(Y){Te("WebGLState:",Y)}}function Tt(Y){gt.equals(Y)===!1&&(r.scissor(Y.x,Y.y,Y.z,Y.w),gt.copy(Y))}function Ft(Y){Et.equals(Y)===!1&&(r.viewport(Y.x,Y.y,Y.z,Y.w),Et.copy(Y))}function zt(Y,Lt){let At=p.get(Lt);At===void 0&&(At=new WeakMap,p.set(Lt,At));let Bt=At.get(Y);Bt===void 0&&(Bt=r.getUniformBlockIndex(Lt,Y.name),At.set(Y,Bt))}function wt(Y,Lt){const Bt=p.get(Lt).get(Y);m.get(Lt)!==Bt&&(r.uniformBlockBinding(Lt,Bt,Y.__bindingPointIndex),m.set(Lt,Bt))}function ue(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),g={},St=null,yt={},v={},_=new WeakMap,S=[],E=null,T=!1,M=null,x=null,U=null,D=null,w=null,O=null,I=null,N=new me(0,0,0),W=0,A=!1,L=null,H=null,J=null,$=null,ut=null,gt.set(0,0,r.canvas.width,r.canvas.height),Et.set(0,0,r.canvas.width,r.canvas.height),c.reset(),u.reset(),h.reset()}return{buffers:{color:c,depth:u,stencil:h},enable:ht,disable:Dt,bindFramebuffer:Wt,drawBuffers:Vt,useProgram:ge,setBlending:ve,setMaterial:De,setFlipSided:le,setCullFace:nn,setLineWidth:V,setPolygonOffset:Je,setScissorTest:be,activeTexture:Oe,bindTexture:Zt,unbindTexture:P,compressedTexImage2D:b,compressedTexImage3D:q,texImage2D:ie,texImage3D:bt,updateUBOMapping:zt,uniformBlockBinding:wt,texStorage2D:Rt,texStorage3D:Yt,texSubImage2D:pt,texSubImage3D:xt,compressedTexSubImage2D:ft,compressedTexSubImage3D:Jt,scissor:Tt,viewport:Ft,reset:ue}}function KC(r,t,n,a,o,c,u){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Pt,g=new WeakMap;let v;const _=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,b){return S?new OffscreenCanvas(P,b):Ru("canvas")}function T(P,b,q){let pt=1;const xt=Zt(P);if((xt.width>q||xt.height>q)&&(pt=q/Math.max(xt.width,xt.height)),pt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const ft=Math.floor(pt*xt.width),Jt=Math.floor(pt*xt.height);v===void 0&&(v=E(ft,Jt));const Rt=b?E(ft,Jt):v;return Rt.width=ft,Rt.height=Jt,Rt.getContext("2d").drawImage(P,0,0,ft,Jt),ae("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+ft+"x"+Jt+")."),Rt}else return"data"in P&&ae("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),P;return P}function M(P){return P.generateMipmaps}function x(P){r.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function D(P,b,q,pt,xt=!1){if(P!==null){if(r[P]!==void 0)return r[P];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ft=b;if(b===r.RED&&(q===r.FLOAT&&(ft=r.R32F),q===r.HALF_FLOAT&&(ft=r.R16F),q===r.UNSIGNED_BYTE&&(ft=r.R8)),b===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(ft=r.R8UI),q===r.UNSIGNED_SHORT&&(ft=r.R16UI),q===r.UNSIGNED_INT&&(ft=r.R32UI),q===r.BYTE&&(ft=r.R8I),q===r.SHORT&&(ft=r.R16I),q===r.INT&&(ft=r.R32I)),b===r.RG&&(q===r.FLOAT&&(ft=r.RG32F),q===r.HALF_FLOAT&&(ft=r.RG16F),q===r.UNSIGNED_BYTE&&(ft=r.RG8)),b===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(ft=r.RG8UI),q===r.UNSIGNED_SHORT&&(ft=r.RG16UI),q===r.UNSIGNED_INT&&(ft=r.RG32UI),q===r.BYTE&&(ft=r.RG8I),q===r.SHORT&&(ft=r.RG16I),q===r.INT&&(ft=r.RG32I)),b===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(ft=r.RGB8UI),q===r.UNSIGNED_SHORT&&(ft=r.RGB16UI),q===r.UNSIGNED_INT&&(ft=r.RGB32UI),q===r.BYTE&&(ft=r.RGB8I),q===r.SHORT&&(ft=r.RGB16I),q===r.INT&&(ft=r.RGB32I)),b===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(ft=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(ft=r.RGBA16UI),q===r.UNSIGNED_INT&&(ft=r.RGBA32UI),q===r.BYTE&&(ft=r.RGBA8I),q===r.SHORT&&(ft=r.RGBA16I),q===r.INT&&(ft=r.RGBA32I)),b===r.RGB&&(q===r.UNSIGNED_INT_5_9_9_9_REV&&(ft=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(ft=r.R11F_G11F_B10F)),b===r.RGBA){const Jt=xt?Au:Ce.getTransfer(pt);q===r.FLOAT&&(ft=r.RGBA32F),q===r.HALF_FLOAT&&(ft=r.RGBA16F),q===r.UNSIGNED_BYTE&&(ft=Jt===Ge?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT_4_4_4_4&&(ft=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(ft=r.RGB5_A1)}return(ft===r.R16F||ft===r.R32F||ft===r.RG16F||ft===r.RG32F||ft===r.RGBA16F||ft===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function w(P,b){let q;return P?b===null||b===Ki||b===xl?q=r.DEPTH24_STENCIL8:b===Yi?q=r.DEPTH32F_STENCIL8:b===_l&&(q=r.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ki||b===xl?q=r.DEPTH_COMPONENT24:b===Yi?q=r.DEPTH_COMPONENT32F:b===_l&&(q=r.DEPTH_COMPONENT16),q}function O(P,b){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==zn&&P.minFilter!==En?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function I(P){const b=P.target;b.removeEventListener("dispose",I),W(b),b.isVideoTexture&&g.delete(b)}function N(P){const b=P.target;b.removeEventListener("dispose",N),L(b)}function W(P){const b=a.get(P);if(b.__webglInit===void 0)return;const q=P.source,pt=_.get(q);if(pt){const xt=pt[b.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&A(P),Object.keys(pt).length===0&&_.delete(q)}a.remove(P)}function A(P){const b=a.get(P);r.deleteTexture(b.__webglTexture);const q=P.source,pt=_.get(q);delete pt[b.__cacheKey],u.memory.textures--}function L(P){const b=a.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),a.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(b.__webglFramebuffer[pt]))for(let xt=0;xt<b.__webglFramebuffer[pt].length;xt++)r.deleteFramebuffer(b.__webglFramebuffer[pt][xt]);else r.deleteFramebuffer(b.__webglFramebuffer[pt]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[pt])}else{if(Array.isArray(b.__webglFramebuffer))for(let pt=0;pt<b.__webglFramebuffer.length;pt++)r.deleteFramebuffer(b.__webglFramebuffer[pt]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let pt=0;pt<b.__webglColorRenderbuffer.length;pt++)b.__webglColorRenderbuffer[pt]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[pt]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const q=P.textures;for(let pt=0,xt=q.length;pt<xt;pt++){const ft=a.get(q[pt]);ft.__webglTexture&&(r.deleteTexture(ft.__webglTexture),u.memory.textures--),a.remove(q[pt])}a.remove(P)}let H=0;function J(){H=0}function $(){const P=H;return P>=o.maxTextures&&ae("WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+o.maxTextures),H+=1,P}function ut(P){const b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function lt(P,b){const q=a.get(P);if(P.isVideoTexture&&be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const pt=P.image;if(pt===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(q,P,b);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+b)}function B(P,b){const q=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){rt(q,P,b);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);n.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+b)}function G(P,b){const q=a.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){rt(q,P,b);return}n.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+b)}function st(P,b){const q=a.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&q.__version!==P.version){ht(q,P,b);return}n.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+b)}const St={[jd]:r.REPEAT,[Ea]:r.CLAMP_TO_EDGE,[Zd]:r.MIRRORED_REPEAT},yt={[zn]:r.NEAREST,[NM]:r.NEAREST_MIPMAP_NEAREST,[Gc]:r.NEAREST_MIPMAP_LINEAR,[En]:r.LINEAR,[Qh]:r.LINEAR_MIPMAP_NEAREST,[Vs]:r.LINEAR_MIPMAP_LINEAR},z={[zM]:r.NEVER,[HM]:r.ALWAYS,[BM]:r.LESS,[Xp]:r.LEQUAL,[IM]:r.EQUAL,[Wp]:r.GEQUAL,[FM]:r.GREATER,[GM]:r.NOTEQUAL};function nt(P,b){if(b.type===Yi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===En||b.magFilter===Qh||b.magFilter===Gc||b.magFilter===Vs||b.minFilter===En||b.minFilter===Qh||b.minFilter===Gc||b.minFilter===Vs)&&ae("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,St[b.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,St[b.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,St[b.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,yt[b.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,yt[b.minFilter]),b.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,z[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zn||b.minFilter!==Gc&&b.minFilter!==Vs||b.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||a.get(b).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");r.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),a.get(b).__currentAnisotropy=b.anisotropy}}}function gt(P,b){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",I));const pt=b.source;let xt=_.get(pt);xt===void 0&&(xt={},_.set(pt,xt));const ft=ut(b);if(ft!==P.__cacheKey){xt[ft]===void 0&&(xt[ft]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,q=!0),xt[ft].usedTimes++;const Jt=xt[P.__cacheKey];Jt!==void 0&&(xt[P.__cacheKey].usedTimes--,Jt.usedTimes===0&&A(b)),P.__cacheKey=ft,P.__webglTexture=xt[ft].texture}return q}function Et(P,b,q){return Math.floor(Math.floor(P/q)/b)}function It(P,b,q,pt){const ft=P.updateRanges;if(ft.length===0)n.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,q,pt,b.data);else{ft.sort((bt,Tt)=>bt.start-Tt.start);let Jt=0;for(let bt=1;bt<ft.length;bt++){const Tt=ft[Jt],Ft=ft[bt],zt=Tt.start+Tt.count,wt=Et(Ft.start,b.width,4),ue=Et(Tt.start,b.width,4);Ft.start<=zt+1&&wt===ue&&Et(Ft.start+Ft.count-1,b.width,4)===wt?Tt.count=Math.max(Tt.count,Ft.start+Ft.count-Tt.start):(++Jt,ft[Jt]=Ft)}ft.length=Jt+1;const Rt=r.getParameter(r.UNPACK_ROW_LENGTH),Yt=r.getParameter(r.UNPACK_SKIP_PIXELS),ie=r.getParameter(r.UNPACK_SKIP_ROWS);r.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let bt=0,Tt=ft.length;bt<Tt;bt++){const Ft=ft[bt],zt=Math.floor(Ft.start/4),wt=Math.ceil(Ft.count/4),ue=zt%b.width,Y=Math.floor(zt/b.width),Lt=wt,At=1;r.pixelStorei(r.UNPACK_SKIP_PIXELS,ue),r.pixelStorei(r.UNPACK_SKIP_ROWS,Y),n.texSubImage2D(r.TEXTURE_2D,0,ue,Y,Lt,At,q,pt,b.data)}P.clearUpdateRanges(),r.pixelStorei(r.UNPACK_ROW_LENGTH,Rt),r.pixelStorei(r.UNPACK_SKIP_PIXELS,Yt),r.pixelStorei(r.UNPACK_SKIP_ROWS,ie)}}function rt(P,b,q){let pt=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(pt=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(pt=r.TEXTURE_3D);const xt=gt(P,b),ft=b.source;n.bindTexture(pt,P.__webglTexture,r.TEXTURE0+q);const Jt=a.get(ft);if(ft.version!==Jt.__version||xt===!0){n.activeTexture(r.TEXTURE0+q);const Rt=Ce.getPrimaries(Ce.workingColorSpace),Yt=b.colorSpace===os?null:Ce.getPrimaries(b.colorSpace),ie=b.colorSpace===os||Rt===Yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let bt=T(b.image,!1,o.maxTextureSize);bt=Oe(b,bt);const Tt=c.convert(b.format,b.colorSpace),Ft=c.convert(b.type);let zt=D(b.internalFormat,Tt,Ft,b.colorSpace,b.isVideoTexture);nt(pt,b);let wt;const ue=b.mipmaps,Y=b.isVideoTexture!==!0,Lt=Jt.__version===void 0||xt===!0,At=ft.dataReady,Bt=O(b,bt);if(b.isDepthTexture)zt=w(b.format===ks,b.type),Lt&&(Y?n.texStorage2D(r.TEXTURE_2D,1,zt,bt.width,bt.height):n.texImage2D(r.TEXTURE_2D,0,zt,bt.width,bt.height,0,Tt,Ft,null));else if(b.isDataTexture)if(ue.length>0){Y&&Lt&&n.texStorage2D(r.TEXTURE_2D,Bt,zt,ue[0].width,ue[0].height);for(let Mt=0,_t=ue.length;Mt<_t;Mt++)wt=ue[Mt],Y?At&&n.texSubImage2D(r.TEXTURE_2D,Mt,0,0,wt.width,wt.height,Tt,Ft,wt.data):n.texImage2D(r.TEXTURE_2D,Mt,zt,wt.width,wt.height,0,Tt,Ft,wt.data);b.generateMipmaps=!1}else Y?(Lt&&n.texStorage2D(r.TEXTURE_2D,Bt,zt,bt.width,bt.height),At&&It(b,bt,Tt,Ft)):n.texImage2D(r.TEXTURE_2D,0,zt,bt.width,bt.height,0,Tt,Ft,bt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Y&&Lt&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Bt,zt,ue[0].width,ue[0].height,bt.depth);for(let Mt=0,_t=ue.length;Mt<_t;Mt++)if(wt=ue[Mt],b.format!==zi)if(Tt!==null)if(Y){if(At)if(b.layerUpdates.size>0){const Ct=w_(wt.width,wt.height,b.format,b.type);for(const se of b.layerUpdates){const ze=wt.data.subarray(se*Ct/wt.data.BYTES_PER_ELEMENT,(se+1)*Ct/wt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Mt,0,0,se,wt.width,wt.height,1,Tt,ze)}b.clearLayerUpdates()}else n.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Mt,0,0,0,wt.width,wt.height,bt.depth,Tt,wt.data)}else n.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Mt,zt,wt.width,wt.height,bt.depth,0,wt.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?At&&n.texSubImage3D(r.TEXTURE_2D_ARRAY,Mt,0,0,0,wt.width,wt.height,bt.depth,Tt,Ft,wt.data):n.texImage3D(r.TEXTURE_2D_ARRAY,Mt,zt,wt.width,wt.height,bt.depth,0,Tt,Ft,wt.data)}else{Y&&Lt&&n.texStorage2D(r.TEXTURE_2D,Bt,zt,ue[0].width,ue[0].height);for(let Mt=0,_t=ue.length;Mt<_t;Mt++)wt=ue[Mt],b.format!==zi?Tt!==null?Y?At&&n.compressedTexSubImage2D(r.TEXTURE_2D,Mt,0,0,wt.width,wt.height,Tt,wt.data):n.compressedTexImage2D(r.TEXTURE_2D,Mt,zt,wt.width,wt.height,0,wt.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?At&&n.texSubImage2D(r.TEXTURE_2D,Mt,0,0,wt.width,wt.height,Tt,Ft,wt.data):n.texImage2D(r.TEXTURE_2D,Mt,zt,wt.width,wt.height,0,Tt,Ft,wt.data)}else if(b.isDataArrayTexture)if(Y){if(Lt&&n.texStorage3D(r.TEXTURE_2D_ARRAY,Bt,zt,bt.width,bt.height,bt.depth),At)if(b.layerUpdates.size>0){const Mt=w_(bt.width,bt.height,b.format,b.type);for(const _t of b.layerUpdates){const Ct=bt.data.subarray(_t*Mt/bt.data.BYTES_PER_ELEMENT,(_t+1)*Mt/bt.data.BYTES_PER_ELEMENT);n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,_t,bt.width,bt.height,1,Tt,Ft,Ct)}b.clearLayerUpdates()}else n.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Tt,Ft,bt.data)}else n.texImage3D(r.TEXTURE_2D_ARRAY,0,zt,bt.width,bt.height,bt.depth,0,Tt,Ft,bt.data);else if(b.isData3DTexture)Y?(Lt&&n.texStorage3D(r.TEXTURE_3D,Bt,zt,bt.width,bt.height,bt.depth),At&&n.texSubImage3D(r.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Tt,Ft,bt.data)):n.texImage3D(r.TEXTURE_3D,0,zt,bt.width,bt.height,bt.depth,0,Tt,Ft,bt.data);else if(b.isFramebufferTexture){if(Lt)if(Y)n.texStorage2D(r.TEXTURE_2D,Bt,zt,bt.width,bt.height);else{let Mt=bt.width,_t=bt.height;for(let Ct=0;Ct<Bt;Ct++)n.texImage2D(r.TEXTURE_2D,Ct,zt,Mt,_t,0,Tt,Ft,null),Mt>>=1,_t>>=1}}else if(ue.length>0){if(Y&&Lt){const Mt=Zt(ue[0]);n.texStorage2D(r.TEXTURE_2D,Bt,zt,Mt.width,Mt.height)}for(let Mt=0,_t=ue.length;Mt<_t;Mt++)wt=ue[Mt],Y?At&&n.texSubImage2D(r.TEXTURE_2D,Mt,0,0,Tt,Ft,wt):n.texImage2D(r.TEXTURE_2D,Mt,zt,Tt,Ft,wt);b.generateMipmaps=!1}else if(Y){if(Lt){const Mt=Zt(bt);n.texStorage2D(r.TEXTURE_2D,Bt,zt,Mt.width,Mt.height)}At&&n.texSubImage2D(r.TEXTURE_2D,0,0,0,Tt,Ft,bt)}else n.texImage2D(r.TEXTURE_2D,0,zt,Tt,Ft,bt);M(b)&&x(pt),Jt.__version=ft.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ht(P,b,q){if(b.image.length!==6)return;const pt=gt(P,b),xt=b.source;n.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+q);const ft=a.get(xt);if(xt.version!==ft.__version||pt===!0){n.activeTexture(r.TEXTURE0+q);const Jt=Ce.getPrimaries(Ce.workingColorSpace),Rt=b.colorSpace===os?null:Ce.getPrimaries(b.colorSpace),Yt=b.colorSpace===os||Jt===Rt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);const ie=b.isCompressedTexture||b.image[0].isCompressedTexture,bt=b.image[0]&&b.image[0].isDataTexture,Tt=[];for(let _t=0;_t<6;_t++)!ie&&!bt?Tt[_t]=T(b.image[_t],!0,o.maxCubemapSize):Tt[_t]=bt?b.image[_t].image:b.image[_t],Tt[_t]=Oe(b,Tt[_t]);const Ft=Tt[0],zt=c.convert(b.format,b.colorSpace),wt=c.convert(b.type),ue=D(b.internalFormat,zt,wt,b.colorSpace),Y=b.isVideoTexture!==!0,Lt=ft.__version===void 0||pt===!0,At=xt.dataReady;let Bt=O(b,Ft);nt(r.TEXTURE_CUBE_MAP,b);let Mt;if(ie){Y&&Lt&&n.texStorage2D(r.TEXTURE_CUBE_MAP,Bt,ue,Ft.width,Ft.height);for(let _t=0;_t<6;_t++){Mt=Tt[_t].mipmaps;for(let Ct=0;Ct<Mt.length;Ct++){const se=Mt[Ct];b.format!==zi?zt!==null?Y?At&&n.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,se.width,se.height,zt,se.data):n.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,ue,se.width,se.height,0,se.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?At&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,se.width,se.height,zt,wt,se.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,ue,se.width,se.height,0,zt,wt,se.data)}}}else{if(Mt=b.mipmaps,Y&&Lt){Mt.length>0&&Bt++;const _t=Zt(Tt[0]);n.texStorage2D(r.TEXTURE_CUBE_MAP,Bt,ue,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(bt){Y?At&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Tt[_t].width,Tt[_t].height,zt,wt,Tt[_t].data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ue,Tt[_t].width,Tt[_t].height,0,zt,wt,Tt[_t].data);for(let Ct=0;Ct<Mt.length;Ct++){const ze=Mt[Ct].image[_t].image;Y?At&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,ze.width,ze.height,zt,wt,ze.data):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,ue,ze.width,ze.height,0,zt,wt,ze.data)}}else{Y?At&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,zt,wt,Tt[_t]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ue,zt,wt,Tt[_t]);for(let Ct=0;Ct<Mt.length;Ct++){const se=Mt[Ct];Y?At&&n.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,zt,wt,se.image[_t]):n.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,ue,zt,wt,se.image[_t])}}}M(b)&&x(r.TEXTURE_CUBE_MAP),ft.__version=xt.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Dt(P,b,q,pt,xt,ft){const Jt=c.convert(q.format,q.colorSpace),Rt=c.convert(q.type),Yt=D(q.internalFormat,Jt,Rt,q.colorSpace),ie=a.get(b),bt=a.get(q);if(bt.__renderTarget=b,!ie.__hasExternalTextures){const Tt=Math.max(1,b.width>>ft),Ft=Math.max(1,b.height>>ft);xt===r.TEXTURE_3D||xt===r.TEXTURE_2D_ARRAY?n.texImage3D(xt,ft,Yt,Tt,Ft,b.depth,0,Jt,Rt,null):n.texImage2D(xt,ft,Yt,Tt,Ft,0,Jt,Rt,null)}n.bindFramebuffer(r.FRAMEBUFFER,P),Je(b)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pt,xt,bt.__webglTexture,0,V(b)):(xt===r.TEXTURE_2D||xt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,pt,xt,bt.__webglTexture,ft),n.bindFramebuffer(r.FRAMEBUFFER,null)}function Wt(P,b,q){if(r.bindRenderbuffer(r.RENDERBUFFER,P),b.depthBuffer){const pt=b.depthTexture,xt=pt&&pt.isDepthTexture?pt.type:null,ft=w(b.stencilBuffer,xt),Jt=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Je(b)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,V(b),ft,b.width,b.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,V(b),ft,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,ft,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Jt,r.RENDERBUFFER,P)}else{const pt=b.textures;for(let xt=0;xt<pt.length;xt++){const ft=pt[xt],Jt=c.convert(ft.format,ft.colorSpace),Rt=c.convert(ft.type),Yt=D(ft.internalFormat,Jt,Rt,ft.colorSpace);Je(b)?h.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,V(b),Yt,b.width,b.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,V(b),Yt,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Yt,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Vt(P,b,q){const pt=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(r.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xt=a.get(b.depthTexture);if(xt.__renderTarget=b,(!xt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),pt){if(xt.__webglInit===void 0&&(xt.__webglInit=!0,b.depthTexture.addEventListener("dispose",I)),xt.__webglTexture===void 0){xt.__webglTexture=r.createTexture(),n.bindTexture(r.TEXTURE_CUBE_MAP,xt.__webglTexture),nt(r.TEXTURE_CUBE_MAP,b.depthTexture);const ie=c.convert(b.depthTexture.format),bt=c.convert(b.depthTexture.type);let Tt;b.depthTexture.format===Ra?Tt=r.DEPTH_COMPONENT24:b.depthTexture.format===ks&&(Tt=r.DEPTH24_STENCIL8);for(let Ft=0;Ft<6;Ft++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Tt,b.width,b.height,0,ie,bt,null)}}else lt(b.depthTexture,0);const ft=xt.__webglTexture,Jt=V(b),Rt=pt?r.TEXTURE_CUBE_MAP_POSITIVE_X+q:r.TEXTURE_2D,Yt=b.depthTexture.format===ks?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ra)Je(b)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Yt,Rt,ft,0,Jt):r.framebufferTexture2D(r.FRAMEBUFFER,Yt,Rt,ft,0);else if(b.depthTexture.format===ks)Je(b)?h.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Yt,Rt,ft,0,Jt):r.framebufferTexture2D(r.FRAMEBUFFER,Yt,Rt,ft,0);else throw new Error("Unknown depthTexture format")}function ge(P){const b=a.get(P),q=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){const pt=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),pt){const xt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,pt.removeEventListener("dispose",xt)};pt.addEventListener("dispose",xt),b.__depthDisposeCallback=xt}b.__boundDepthTexture=pt}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let pt=0;pt<6;pt++)Vt(b.__webglFramebuffer[pt],P,pt);else{const pt=P.texture.mipmaps;pt&&pt.length>0?Vt(b.__webglFramebuffer[0],P,0):Vt(b.__webglFramebuffer,P,0)}else if(q){b.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(n.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[pt]),b.__webglDepthbuffer[pt]===void 0)b.__webglDepthbuffer[pt]=r.createRenderbuffer(),Wt(b.__webglDepthbuffer[pt],P,!1);else{const xt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer[pt];r.bindRenderbuffer(r.RENDERBUFFER,ft),r.framebufferRenderbuffer(r.FRAMEBUFFER,xt,r.RENDERBUFFER,ft)}}else{const pt=P.texture.mipmaps;if(pt&&pt.length>0?n.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),Wt(b.__webglDepthbuffer,P,!1);else{const xt=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ft),r.framebufferRenderbuffer(r.FRAMEBUFFER,xt,r.RENDERBUFFER,ft)}}n.bindFramebuffer(r.FRAMEBUFFER,null)}function en(P,b,q){const pt=a.get(P);b!==void 0&&Dt(pt.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&ge(P)}function ye(P){const b=P.texture,q=a.get(P),pt=a.get(b);P.addEventListener("dispose",N);const xt=P.textures,ft=P.isWebGLCubeRenderTarget===!0,Jt=xt.length>1;if(Jt||(pt.__webglTexture===void 0&&(pt.__webglTexture=r.createTexture()),pt.__version=b.version,u.memory.textures++),ft){q.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(b.mipmaps&&b.mipmaps.length>0){q.__webglFramebuffer[Rt]=[];for(let Yt=0;Yt<b.mipmaps.length;Yt++)q.__webglFramebuffer[Rt][Yt]=r.createFramebuffer()}else q.__webglFramebuffer[Rt]=r.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){q.__webglFramebuffer=[];for(let Rt=0;Rt<b.mipmaps.length;Rt++)q.__webglFramebuffer[Rt]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(Jt)for(let Rt=0,Yt=xt.length;Rt<Yt;Rt++){const ie=a.get(xt[Rt]);ie.__webglTexture===void 0&&(ie.__webglTexture=r.createTexture(),u.memory.textures++)}if(P.samples>0&&Je(P)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Rt=0;Rt<xt.length;Rt++){const Yt=xt[Rt];q.__webglColorRenderbuffer[Rt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[Rt]);const ie=c.convert(Yt.format,Yt.colorSpace),bt=c.convert(Yt.type),Tt=D(Yt.internalFormat,ie,bt,Yt.colorSpace,P.isXRRenderTarget===!0),Ft=V(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ft,Tt,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Rt,r.RENDERBUFFER,q.__webglColorRenderbuffer[Rt])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),Wt(q.__webglDepthRenderbuffer,P,!0)),n.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ft){n.bindTexture(r.TEXTURE_CUBE_MAP,pt.__webglTexture),nt(r.TEXTURE_CUBE_MAP,b);for(let Rt=0;Rt<6;Rt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Yt=0;Yt<b.mipmaps.length;Yt++)Dt(q.__webglFramebuffer[Rt][Yt],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Yt);else Dt(q.__webglFramebuffer[Rt],P,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);M(b)&&x(r.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Jt){for(let Rt=0,Yt=xt.length;Rt<Yt;Rt++){const ie=xt[Rt],bt=a.get(ie);let Tt=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Tt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(Tt,bt.__webglTexture),nt(Tt,ie),Dt(q.__webglFramebuffer,P,ie,r.COLOR_ATTACHMENT0+Rt,Tt,0),M(ie)&&x(Tt)}n.unbindTexture()}else{let Rt=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Rt=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),n.bindTexture(Rt,pt.__webglTexture),nt(Rt,b),b.mipmaps&&b.mipmaps.length>0)for(let Yt=0;Yt<b.mipmaps.length;Yt++)Dt(q.__webglFramebuffer[Yt],P,b,r.COLOR_ATTACHMENT0,Rt,Yt);else Dt(q.__webglFramebuffer,P,b,r.COLOR_ATTACHMENT0,Rt,0);M(b)&&x(Rt),n.unbindTexture()}P.depthBuffer&&ge(P)}function ve(P){const b=P.textures;for(let q=0,pt=b.length;q<pt;q++){const xt=b[q];if(M(xt)){const ft=U(P),Jt=a.get(xt).__webglTexture;n.bindTexture(ft,Jt),x(ft),n.unbindTexture()}}}const De=[],le=[];function nn(P){if(P.samples>0){if(Je(P)===!1){const b=P.textures,q=P.width,pt=P.height;let xt=r.COLOR_BUFFER_BIT;const ft=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Jt=a.get(P),Rt=b.length>1;if(Rt)for(let ie=0;ie<b.length;ie++)n.bindFramebuffer(r.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.RENDERBUFFER,null),n.bindFramebuffer(r.FRAMEBUFFER,Jt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.TEXTURE_2D,null,0);n.bindFramebuffer(r.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer);const Yt=P.texture.mipmaps;Yt&&Yt.length>0?n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer[0]):n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let ie=0;ie<b.length;ie++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(xt|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(xt|=r.STENCIL_BUFFER_BIT)),Rt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Jt.__webglColorRenderbuffer[ie]);const bt=a.get(b[ie]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,bt,0)}r.blitFramebuffer(0,0,q,pt,0,0,q,pt,xt,r.NEAREST),m===!0&&(De.length=0,le.length=0,De.push(r.COLOR_ATTACHMENT0+ie),P.depthBuffer&&P.resolveDepthBuffer===!1&&(De.push(ft),le.push(ft),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,le)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,De))}if(n.bindFramebuffer(r.READ_FRAMEBUFFER,null),n.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Rt)for(let ie=0;ie<b.length;ie++){n.bindFramebuffer(r.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.RENDERBUFFER,Jt.__webglColorRenderbuffer[ie]);const bt=a.get(b[ie]).__webglTexture;n.bindFramebuffer(r.FRAMEBUFFER,Jt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ie,r.TEXTURE_2D,bt,0)}n.bindFramebuffer(r.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&m){const b=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function V(P){return Math.min(o.maxSamples,P.samples)}function Je(P){const b=a.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function be(P){const b=u.render.frame;g.get(P)!==b&&(g.set(P,b),P.update())}function Oe(P,b){const q=P.colorSpace,pt=P.format,xt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Qr&&q!==os&&(Ce.getTransfer(q)===Ge?(pt!==zi||xt!==li)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Te("WebGLTextures: Unsupported texture color space:",q)),b}function Zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=$,this.resetTextureUnits=J,this.setTexture2D=lt,this.setTexture2DArray=B,this.setTexture3D=G,this.setTextureCube=st,this.rebindTextures=en,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Je,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function JC(r,t){function n(a,o=os){let c;const u=Ce.getTransfer(o);if(a===li)return r.UNSIGNED_BYTE;if(a===Fp)return r.UNSIGNED_SHORT_4_4_4_4;if(a===Gp)return r.UNSIGNED_SHORT_5_5_5_1;if(a===ux)return r.UNSIGNED_INT_5_9_9_9_REV;if(a===fx)return r.UNSIGNED_INT_10F_11F_11F_REV;if(a===lx)return r.BYTE;if(a===cx)return r.SHORT;if(a===_l)return r.UNSIGNED_SHORT;if(a===Ip)return r.INT;if(a===Ki)return r.UNSIGNED_INT;if(a===Yi)return r.FLOAT;if(a===Ca)return r.HALF_FLOAT;if(a===hx)return r.ALPHA;if(a===dx)return r.RGB;if(a===zi)return r.RGBA;if(a===Ra)return r.DEPTH_COMPONENT;if(a===ks)return r.DEPTH_STENCIL;if(a===px)return r.RED;if(a===Hp)return r.RED_INTEGER;if(a===Jr)return r.RG;if(a===Vp)return r.RG_INTEGER;if(a===kp)return r.RGBA_INTEGER;if(a===yu||a===Su||a===Mu||a===Eu)if(u===Ge)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===yu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Su)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Mu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Eu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===yu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Su)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Mu)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Eu)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===Kd||a===Jd||a===Qd||a===$d)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===Kd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Jd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Qd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===$d)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===tp||a===ep||a===np||a===ip||a===ap||a===sp||a===rp)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(a===tp||a===ep)return u===Ge?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===np)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(a===ip)return c.COMPRESSED_R11_EAC;if(a===ap)return c.COMPRESSED_SIGNED_R11_EAC;if(a===sp)return c.COMPRESSED_RG11_EAC;if(a===rp)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===op||a===lp||a===cp||a===up||a===fp||a===hp||a===dp||a===pp||a===mp||a===gp||a===vp||a===_p||a===xp||a===yp)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(a===op)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===lp)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===cp)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===up)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===fp)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===hp)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===dp)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===pp)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===mp)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===gp)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===vp)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===_p)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===xp)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===yp)return u===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===Sp||a===Mp||a===Ep)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(a===Sp)return u===Ge?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===Mp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Ep)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===bp||a===Tp||a===Ap||a===Cp)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(a===bp)return c.COMPRESSED_RED_RGTC1_EXT;if(a===Tp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Ap)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Cp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===xl?r.UNSIGNED_INT_24_8:r[a]!==void 0?r[a]:null}return{convert:n}}const QC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$C=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class t2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const a=new Cx(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,a=new Qi({vertexShader:QC,fragmentShader:$C,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new rn(new Rl(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e2 extends eo{constructor(t,n){super();const a=this;let o=null,c=1,u=null,h="local-floor",m=1,p=null,g=null,v=null,_=null,S=null,E=null;const T=typeof XRWebGLBinding<"u",M=new t2,x={},U=n.getContextAttributes();let D=null,w=null;const O=[],I=[],N=new Pt;let W=null;const A=new Ei;A.viewport=new on;const L=new Ei;L.viewport=new on;const H=[A,L],J=new cb;let $=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let ht=O[rt];return ht===void 0&&(ht=new yd,O[rt]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(rt){let ht=O[rt];return ht===void 0&&(ht=new yd,O[rt]=ht),ht.getGripSpace()},this.getHand=function(rt){let ht=O[rt];return ht===void 0&&(ht=new yd,O[rt]=ht),ht.getHandSpace()};function lt(rt){const ht=I.indexOf(rt.inputSource);if(ht===-1)return;const Dt=O[ht];Dt!==void 0&&(Dt.update(rt.inputSource,rt.frame,p||u),Dt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function B(){o.removeEventListener("select",lt),o.removeEventListener("selectstart",lt),o.removeEventListener("selectend",lt),o.removeEventListener("squeeze",lt),o.removeEventListener("squeezestart",lt),o.removeEventListener("squeezeend",lt),o.removeEventListener("end",B),o.removeEventListener("inputsourceschange",G);for(let rt=0;rt<O.length;rt++){const ht=I[rt];ht!==null&&(I[rt]=null,O[rt].disconnect(ht))}$=null,ut=null,M.reset();for(const rt in x)delete x[rt];t.setRenderTarget(D),S=null,_=null,v=null,o=null,w=null,It.stop(),a.isPresenting=!1,t.setPixelRatio(W),t.setSize(N.width,N.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){c=rt,a.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){h=rt,a.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(rt){p=rt},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return v===null&&T&&(v=new XRWebGLBinding(o,n)),v},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(rt){if(o=rt,o!==null){if(D=t.getRenderTarget(),o.addEventListener("select",lt),o.addEventListener("selectstart",lt),o.addEventListener("selectend",lt),o.addEventListener("squeeze",lt),o.addEventListener("squeezestart",lt),o.addEventListener("squeezeend",lt),o.addEventListener("end",B),o.addEventListener("inputsourceschange",G),U.xrCompatible!==!0&&await n.makeXRCompatible(),W=t.getPixelRatio(),t.getSize(N),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Wt=null,Vt=null;U.depth&&(Vt=U.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Dt=U.stencil?ks:Ra,Wt=U.stencil?xl:Ki);const ge={colorFormat:n.RGBA8,depthFormat:Vt,scaleFactor:c};v=this.getBinding(),_=v.createProjectionLayer(ge),o.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),w=new Zi(_.textureWidth,_.textureHeight,{format:zi,type:li,depthTexture:new Ml(_.textureWidth,_.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:U.stencil,colorSpace:t.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const Dt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(o,n,Dt),o.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),w=new Zi(S.framebufferWidth,S.framebufferHeight,{format:zi,type:li,colorSpace:t.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(m),p=null,u=await o.requestReferenceSpace(h),It.setContext(o),It.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function G(rt){for(let ht=0;ht<rt.removed.length;ht++){const Dt=rt.removed[ht],Wt=I.indexOf(Dt);Wt>=0&&(I[Wt]=null,O[Wt].disconnect(Dt))}for(let ht=0;ht<rt.added.length;ht++){const Dt=rt.added[ht];let Wt=I.indexOf(Dt);if(Wt===-1){for(let ge=0;ge<O.length;ge++)if(ge>=I.length){I.push(Dt),Wt=ge;break}else if(I[ge]===null){I[ge]=Dt,Wt=ge;break}if(Wt===-1)break}const Vt=O[Wt];Vt&&Vt.connect(Dt)}}const st=new X,St=new X;function yt(rt,ht,Dt){st.setFromMatrixPosition(ht.matrixWorld),St.setFromMatrixPosition(Dt.matrixWorld);const Wt=st.distanceTo(St),Vt=ht.projectionMatrix.elements,ge=Dt.projectionMatrix.elements,en=Vt[14]/(Vt[10]-1),ye=Vt[14]/(Vt[10]+1),ve=(Vt[9]+1)/Vt[5],De=(Vt[9]-1)/Vt[5],le=(Vt[8]-1)/Vt[0],nn=(ge[8]+1)/ge[0],V=en*le,Je=en*nn,be=Wt/(-le+nn),Oe=be*-le;if(ht.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Oe),rt.translateZ(be),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Vt[10]===-1)rt.projectionMatrix.copy(ht.projectionMatrix),rt.projectionMatrixInverse.copy(ht.projectionMatrixInverse);else{const Zt=en+be,P=ye+be,b=V-Oe,q=Je+(Wt-Oe),pt=ve*ye/P*Zt,xt=De*ye/P*Zt;rt.projectionMatrix.makePerspective(b,q,pt,xt,Zt,P),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function z(rt,ht){ht===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(ht.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(o===null)return;let ht=rt.near,Dt=rt.far;M.texture!==null&&(M.depthNear>0&&(ht=M.depthNear),M.depthFar>0&&(Dt=M.depthFar)),J.near=L.near=A.near=ht,J.far=L.far=A.far=Dt,($!==J.near||ut!==J.far)&&(o.updateRenderState({depthNear:J.near,depthFar:J.far}),$=J.near,ut=J.far),J.layers.mask=rt.layers.mask|6,A.layers.mask=J.layers.mask&3,L.layers.mask=J.layers.mask&5;const Wt=rt.parent,Vt=J.cameras;z(J,Wt);for(let ge=0;ge<Vt.length;ge++)z(Vt[ge],Wt);Vt.length===2?yt(J,A,L):J.projectionMatrix.copy(A.projectionMatrix),nt(rt,J,Wt)};function nt(rt,ht,Dt){Dt===null?rt.matrix.copy(ht.matrixWorld):(rt.matrix.copy(Dt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(ht.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(ht.projectionMatrix),rt.projectionMatrixInverse.copy(ht.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=wp*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(_===null&&S===null))return m},this.setFoveation=function(rt){m=rt,_!==null&&(_.fixedFoveation=rt),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=rt)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(J)},this.getCameraTexture=function(rt){return x[rt]};let gt=null;function Et(rt,ht){if(g=ht.getViewerPose(p||u),E=ht,g!==null){const Dt=g.views;S!==null&&(t.setRenderTargetFramebuffer(w,S.framebuffer),t.setRenderTarget(w));let Wt=!1;Dt.length!==J.cameras.length&&(J.cameras.length=0,Wt=!0);for(let ye=0;ye<Dt.length;ye++){const ve=Dt[ye];let De=null;if(S!==null)De=S.getViewport(ve);else{const nn=v.getViewSubImage(_,ve);De=nn.viewport,ye===0&&(t.setRenderTargetTextures(w,nn.colorTexture,nn.depthStencilTexture),t.setRenderTarget(w))}let le=H[ye];le===void 0&&(le=new Ei,le.layers.enable(ye),le.viewport=new on,H[ye]=le),le.matrix.fromArray(ve.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(ve.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(De.x,De.y,De.width,De.height),ye===0&&(J.matrix.copy(le.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Wt===!0&&J.cameras.push(le)}const Vt=o.enabledFeatures;if(Vt&&Vt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){v=a.getBinding();const ye=v.getDepthInformation(Dt[0]);ye&&ye.isValid&&ye.texture&&M.init(ye,o.renderState)}if(Vt&&Vt.includes("camera-access")&&T){t.state.unbindTexture(),v=a.getBinding();for(let ye=0;ye<Dt.length;ye++){const ve=Dt[ye].camera;if(ve){let De=x[ve];De||(De=new Cx,x[ve]=De);const le=v.getCameraImage(ve);De.sourceTexture=le}}}}for(let Dt=0;Dt<O.length;Dt++){const Wt=I[Dt],Vt=O[Dt];Wt!==null&&Vt!==void 0&&Vt.update(Wt,ht,p||u)}gt&&gt(rt,ht),ht.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:ht}),E=null}const It=new Ix;It.setAnimationLoop(Et),this.setAnimationLoop=function(rt){gt=rt},this.dispose=function(){}}}const zs=new Ji,n2=new je;function i2(r,t){function n(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function a(M,x){x.color.getRGB(M.fogColor.value,Sx(r)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function o(M,x,U,D,w){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),v(M,x)):x.isMeshPhongMaterial?(c(M,x),g(M,x)):x.isMeshStandardMaterial?(c(M,x),_(M,x),x.isMeshPhysicalMaterial&&S(M,x,w)):x.isMeshMatcapMaterial?(c(M,x),E(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),T(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(u(M,x),x.isLineDashedMaterial&&h(M,x)):x.isPointsMaterial?m(M,x,U,D):x.isSpriteMaterial?p(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,n(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,n(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,n(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===Jn&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,n(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===Jn&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,n(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,n(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const U=t.get(x),D=U.envMap,w=U.envMapRotation;D&&(M.envMap.value=D,zs.copy(w),zs.x*=-1,zs.y*=-1,zs.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),M.envMapRotation.value.setFromMatrix4(n2.makeRotationFromEuler(zs)),M.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,M.aoMapTransform))}function u(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,n(x.map,M.mapTransform))}function h(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function m(M,x,U,D){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*U,M.scale.value=D*.5,x.map&&(M.map.value=x.map,n(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,n(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function p(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,n(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,n(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function g(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function v(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function _(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,U){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Jn&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,x){x.matcap&&(M.matcap.value=x.matcap)}function T(M,x){const U=t.get(x).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:o}}function a2(r,t,n,a){let o={},c={},u=[];const h=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function m(U,D){const w=D.program;a.uniformBlockBinding(U,w)}function p(U,D){let w=o[U.id];w===void 0&&(E(U),w=g(U),o[U.id]=w,U.addEventListener("dispose",M));const O=D.program;a.updateUBOMapping(U,O);const I=t.render.frame;c[U.id]!==I&&(_(U),c[U.id]=I)}function g(U){const D=v();U.__bindingPointIndex=D;const w=r.createBuffer(),O=U.__size,I=U.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,O,I),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,D,w),w}function v(){for(let U=0;U<h;U++)if(u.indexOf(U)===-1)return u.push(U),U;return Te("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(U){const D=o[U.id],w=U.uniforms,O=U.__cache;r.bindBuffer(r.UNIFORM_BUFFER,D);for(let I=0,N=w.length;I<N;I++){const W=Array.isArray(w[I])?w[I]:[w[I]];for(let A=0,L=W.length;A<L;A++){const H=W[A];if(S(H,I,A,O)===!0){const J=H.__offset,$=Array.isArray(H.value)?H.value:[H.value];let ut=0;for(let lt=0;lt<$.length;lt++){const B=$[lt],G=T(B);typeof B=="number"||typeof B=="boolean"?(H.__data[0]=B,r.bufferSubData(r.UNIFORM_BUFFER,J+ut,H.__data)):B.isMatrix3?(H.__data[0]=B.elements[0],H.__data[1]=B.elements[1],H.__data[2]=B.elements[2],H.__data[3]=0,H.__data[4]=B.elements[3],H.__data[5]=B.elements[4],H.__data[6]=B.elements[5],H.__data[7]=0,H.__data[8]=B.elements[6],H.__data[9]=B.elements[7],H.__data[10]=B.elements[8],H.__data[11]=0):(B.toArray(H.__data,ut),ut+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,J,H.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function S(U,D,w,O){const I=U.value,N=D+"_"+w;if(O[N]===void 0)return typeof I=="number"||typeof I=="boolean"?O[N]=I:O[N]=I.clone(),!0;{const W=O[N];if(typeof I=="number"||typeof I=="boolean"){if(W!==I)return O[N]=I,!0}else if(W.equals(I)===!1)return W.copy(I),!0}return!1}function E(U){const D=U.uniforms;let w=0;const O=16;for(let N=0,W=D.length;N<W;N++){const A=Array.isArray(D[N])?D[N]:[D[N]];for(let L=0,H=A.length;L<H;L++){const J=A[L],$=Array.isArray(J.value)?J.value:[J.value];for(let ut=0,lt=$.length;ut<lt;ut++){const B=$[ut],G=T(B),st=w%O,St=st%G.boundary,yt=st+St;w+=St,yt!==0&&O-yt<G.storage&&(w+=O-yt),J.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=w,w+=G.storage}}}const I=w%O;return I>0&&(w+=O-I),U.__size=w,U.__cache={},this}function T(U){const D={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(D.boundary=4,D.storage=4):U.isVector2?(D.boundary=8,D.storage=8):U.isVector3||U.isColor?(D.boundary=16,D.storage=12):U.isVector4?(D.boundary=16,D.storage=16):U.isMatrix3?(D.boundary=48,D.storage=48):U.isMatrix4?(D.boundary=64,D.storage=64):U.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ae("WebGLRenderer: Unsupported uniform value type.",U),D}function M(U){const D=U.target;D.removeEventListener("dispose",M);const w=u.indexOf(D.__bindingPointIndex);u.splice(w,1),r.deleteBuffer(o[D.id]),delete o[D.id],delete c[D.id]}function x(){for(const U in o)r.deleteBuffer(o[U]);u=[],o={},c={}}return{bind:m,update:p,dispose:x}}const s2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ki=null;function r2(){return ki===null&&(ki=new gE(s2,16,16,Jr,Ca),ki.name="DFG_LUT",ki.minFilter=En,ki.magFilter=En,ki.wrapS=Ea,ki.wrapT=Ea,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}class o2{constructor(t={}){const{canvas:n=VM(),context:a=null,depth:o=!0,stencil:c=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1,outputBufferType:S=li}=t;this.isWebGLRenderer=!0;let E;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=a.getContextAttributes().alpha}else E=u;const T=S,M=new Set([kp,Vp,Hp]),x=new Set([li,Ki,_l,xl,Fp,Gp]),U=new Uint32Array(4),D=new Int32Array(4);let w=null,O=null;const I=[],N=[];let W=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let L=!1;this._outputColorSpace=Mi;let H=0,J=0,$=null,ut=-1,lt=null;const B=new on,G=new on;let st=null;const St=new me(0);let yt=0,z=n.width,nt=n.height,gt=1,Et=null,It=null;const rt=new on(0,0,z,nt),ht=new on(0,0,z,nt);let Dt=!1;const Wt=new Zp;let Vt=!1,ge=!1;const en=new je,ye=new X,ve=new on,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function nn(){return $===null?gt:1}let V=a;function Je(R,j){return n.getContext(R,j)}try{const R={alpha:!0,depth:o,stencil:c,antialias:h,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${zp}`),n.addEventListener("webglcontextlost",se,!1),n.addEventListener("webglcontextrestored",ze,!1),n.addEventListener("webglcontextcreationerror",Ae,!1),V===null){const j="webgl2";if(V=Je(j,R),V===null)throw Je(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw Te("WebGLRenderer: "+R.message),R}let be,Oe,Zt,P,b,q,pt,xt,ft,Jt,Rt,Yt,ie,bt,Tt,Ft,zt,wt,ue,Y,Lt,At,Bt,Mt;function _t(){be=new rA(V),be.init(),At=new JC(V,be),Oe=new JT(V,be,t,At),Zt=new ZC(V,be),Oe.reversedDepthBuffer&&_&&Zt.buffers.depth.setReversed(!0),P=new cA(V),b=new OC,q=new KC(V,be,Zt,b,Oe,At,P),pt=new $T(A),xt=new sA(A),ft=new db(V),Bt=new ZT(V,ft),Jt=new oA(V,ft,P,Bt),Rt=new fA(V,Jt,ft,P),ue=new uA(V,Oe,q),Ft=new QT(b),Yt=new NC(A,pt,xt,be,Oe,Bt,Ft),ie=new i2(A,b),bt=new zC,Tt=new VC(be),wt=new jT(A,pt,xt,Zt,Rt,E,m),zt=new qC(A,Rt,Oe),Mt=new a2(V,P,Oe,Zt),Y=new KT(V,be,P),Lt=new lA(V,be,P),P.programs=Yt.programs,A.capabilities=Oe,A.extensions=be,A.properties=b,A.renderLists=bt,A.shadowMap=zt,A.state=Zt,A.info=P}_t(),T!==li&&(W=new dA(T,n.width,n.height,o,c));const Ct=new e2(A,V);this.xr=Ct,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(R){R!==void 0&&(gt=R,this.setSize(z,nt,!1))},this.getSize=function(R){return R.set(z,nt)},this.setSize=function(R,j,ot=!0){if(Ct.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}z=R,nt=j,n.width=Math.floor(R*gt),n.height=Math.floor(j*gt),ot===!0&&(n.style.width=R+"px",n.style.height=j+"px"),W!==null&&W.setSize(n.width,n.height),this.setViewport(0,0,R,j)},this.getDrawingBufferSize=function(R){return R.set(z*gt,nt*gt).floor()},this.setDrawingBufferSize=function(R,j,ot){z=R,nt=j,gt=ot,n.width=Math.floor(R*ot),n.height=Math.floor(j*ot),this.setViewport(0,0,R,j)},this.setEffects=function(R){if(T===li){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let j=0;j<R.length;j++)if(R[j].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(B)},this.getViewport=function(R){return R.copy(rt)},this.setViewport=function(R,j,ot,it){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,j,ot,it),Zt.viewport(B.copy(rt).multiplyScalar(gt).round())},this.getScissor=function(R){return R.copy(ht)},this.setScissor=function(R,j,ot,it){R.isVector4?ht.set(R.x,R.y,R.z,R.w):ht.set(R,j,ot,it),Zt.scissor(G.copy(ht).multiplyScalar(gt).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(R){Zt.setScissorTest(Dt=R)},this.setOpaqueSort=function(R){Et=R},this.setTransparentSort=function(R){It=R},this.getClearColor=function(R){return R.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(R=!0,j=!0,ot=!0){let it=0;if(R){let Q=!1;if($!==null){const Ut=$.texture.format;Q=M.has(Ut)}if(Q){const Ut=$.texture.type,Gt=x.has(Ut),Nt=wt.getClearColor(),kt=wt.getClearAlpha(),qt=Nt.r,te=Nt.g,jt=Nt.b;Gt?(U[0]=qt,U[1]=te,U[2]=jt,U[3]=kt,V.clearBufferuiv(V.COLOR,0,U)):(D[0]=qt,D[1]=te,D[2]=jt,D[3]=kt,V.clearBufferiv(V.COLOR,0,D))}else it|=V.COLOR_BUFFER_BIT}j&&(it|=V.DEPTH_BUFFER_BIT),ot&&(it|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",se,!1),n.removeEventListener("webglcontextrestored",ze,!1),n.removeEventListener("webglcontextcreationerror",Ae,!1),wt.dispose(),bt.dispose(),Tt.dispose(),b.dispose(),pt.dispose(),xt.dispose(),Rt.dispose(),Bt.dispose(),Mt.dispose(),Yt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",qs),Ct.removeEventListener("sessionend",so),Ii.stop()};function se(R){R.preventDefault(),wu("WebGLRenderer: Context Lost."),L=!0}function ze(){wu("WebGLRenderer: Context Restored."),L=!1;const R=P.autoReset,j=zt.enabled,ot=zt.autoUpdate,it=zt.needsUpdate,Q=zt.type;_t(),P.autoReset=R,zt.enabled=j,zt.autoUpdate=ot,zt.needsUpdate=it,zt.type=Q}function Ae(R){Te("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Bn(R){const j=R.target;j.removeEventListener("dispose",Bn),Ti(j)}function Ti(R){wl(R),b.remove(R)}function wl(R){const j=b.get(R).programs;j!==void 0&&(j.forEach(function(ot){Yt.releaseProgram(ot)}),R.isShaderMaterial&&Yt.releaseShaderCache(R))}this.renderBufferDirect=function(R,j,ot,it,Q,Ut){j===null&&(j=De);const Gt=Q.isMesh&&Q.matrixWorld.determinant()<0,Nt=ds(R,j,ot,it,Q);Zt.setMaterial(it,Gt);let kt=ot.index,qt=1;if(it.wireframe===!0){if(kt=Jt.getWireframeAttribute(ot),kt===void 0)return;qt=2}const te=ot.drawRange,jt=ot.attributes.position;let ee=te.start*qt,Ue=(te.start+te.count)*qt;Ut!==null&&(ee=Math.max(ee,Ut.start*qt),Ue=Math.min(Ue,(Ut.start+Ut.count)*qt)),kt!==null?(ee=Math.max(ee,0),Ue=Math.min(Ue,kt.count)):jt!=null&&(ee=Math.max(ee,0),Ue=Math.min(Ue,jt.count));const Qe=Ue-ee;if(Qe<0||Qe===1/0)return;Bt.setup(Q,it,Nt,ot,kt);let qe,Pe=Y;if(kt!==null&&(qe=ft.get(kt),Pe=Lt,Pe.setIndex(qe)),Q.isMesh)it.wireframe===!0?(Zt.setLineWidth(it.wireframeLinewidth*nn()),Pe.setMode(V.LINES)):Pe.setMode(V.TRIANGLES);else if(Q.isLine){let Qt=it.linewidth;Qt===void 0&&(Qt=1),Zt.setLineWidth(Qt*nn()),Q.isLineSegments?Pe.setMode(V.LINES):Q.isLineLoop?Pe.setMode(V.LINE_LOOP):Pe.setMode(V.LINE_STRIP)}else Q.isPoints?Pe.setMode(V.POINTS):Q.isSprite&&Pe.setMode(V.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)yl("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Pe.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))Pe.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Qt=Q._multiDrawStarts,Le=Q._multiDrawCounts,re=Q._multiDrawCount,An=kt?ft.get(kt).bytesPerElement:1,ta=b.get(it).currentProgram.getUniforms();for(let Cn=0;Cn<re;Cn++)ta.setValue(V,"_gl_DrawID",Cn),Pe.render(Qt[Cn]/An,Le[Cn])}else if(Q.isInstancedMesh)Pe.renderInstances(ee,Qe,Q.count);else if(ot.isInstancedBufferGeometry){const Qt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Le=Math.min(ot.instanceCount,Qt);Pe.renderInstances(ee,Qe,Le)}else Pe.render(ee,Qe)};function io(R,j,ot){R.transparent===!0&&R.side===Pi&&R.forceSinglePass===!1?(R.side=Jn,R.needsUpdate=!0,Zs(R,j,ot),R.side=us,R.needsUpdate=!0,Zs(R,j,ot),R.side=Pi):Zs(R,j,ot)}this.compile=function(R,j,ot=null){ot===null&&(ot=R),O=Tt.get(ot),O.init(j),N.push(O),ot.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(O.pushLight(Q),Q.castShadow&&O.pushShadow(Q))}),R!==ot&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(j.layers)&&(O.pushLight(Q),Q.castShadow&&O.pushShadow(Q))}),O.setupLights();const it=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ut=Q.material;if(Ut)if(Array.isArray(Ut))for(let Gt=0;Gt<Ut.length;Gt++){const Nt=Ut[Gt];io(Nt,ot,Q),it.add(Nt)}else io(Ut,ot,Q),it.add(Ut)}),O=N.pop(),it},this.compileAsync=function(R,j,ot=null){const it=this.compile(R,j,ot);return new Promise(Q=>{function Ut(){if(it.forEach(function(Gt){b.get(Gt).currentProgram.isReady()&&it.delete(Gt)}),it.size===0){Q(R);return}setTimeout(Ut,10)}be.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let Ys=null;function ao(R){Ys&&Ys(R)}function qs(){Ii.stop()}function so(){Ii.start()}const Ii=new Ix;Ii.setAnimationLoop(ao),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(R){Ys=R,Ct.setAnimationLoop(R),R===null?Ii.stop():Ii.start()},Ct.addEventListener("sessionstart",qs),Ct.addEventListener("sessionend",so),this.render=function(R,j){if(j!==void 0&&j.isCamera!==!0){Te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;const ot=Ct.enabled===!0&&Ct.isPresenting===!0,it=W!==null&&($===null||ot)&&W.begin(A,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(j),j=Ct.getCamera()),R.isScene===!0&&R.onBeforeRender(A,R,j,$),O=Tt.get(R,N.length),O.init(j),N.push(O),en.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Wt.setFromProjectionMatrix(en,qi,j.reversedDepth),ge=this.localClippingEnabled,Vt=Ft.init(this.clippingPlanes,ge),w=bt.get(R,I.length),w.init(),I.push(w),Ct.enabled===!0&&Ct.isPresenting===!0){const Gt=A.xr.getDepthSensingMesh();Gt!==null&&fi(Gt,j,-1/0,A.sortObjects)}fi(R,j,0,A.sortObjects),w.finish(),A.sortObjects===!0&&w.sort(Et,It),le=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,le&&wt.addToRenderList(w,R),this.info.render.frame++,Vt===!0&&Ft.beginShadows();const Q=O.state.shadowsArray;if(zt.render(Q,R,j),Vt===!0&&Ft.endShadows(),this.info.autoReset===!0&&this.info.reset(),(it&&W.hasRenderPass())===!1){const Gt=w.opaque,Nt=w.transmissive;if(O.setupLights(),j.isArrayCamera){const kt=j.cameras;if(Nt.length>0)for(let qt=0,te=kt.length;qt<te;qt++){const jt=kt[qt];Tn(Gt,Nt,R,jt)}le&&wt.render(R);for(let qt=0,te=kt.length;qt<te;qt++){const jt=kt[qt];un(w,R,jt,jt.viewport)}}else Nt.length>0&&Tn(Gt,Nt,R,j),le&&wt.render(R),un(w,R,j)}$!==null&&J===0&&(q.updateMultisampleRenderTarget($),q.updateRenderTargetMipmap($)),it&&W.end(A),R.isScene===!0&&R.onAfterRender(A,R,j),Bt.resetDefaultState(),ut=-1,lt=null,N.pop(),N.length>0?(O=N[N.length-1],Vt===!0&&Ft.setGlobalState(A.clippingPlanes,O.state.camera)):O=null,I.pop(),I.length>0?w=I[I.length-1]:w=null};function fi(R,j,ot,it){if(R.visible===!1)return;if(R.layers.test(j.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(j);else if(R.isLight)O.pushLight(R),R.castShadow&&O.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Wt.intersectsSprite(R)){it&&ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(en);const Gt=Rt.update(R),Nt=R.material;Nt.visible&&w.push(R,Gt,Nt,ot,ve.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Wt.intersectsObject(R))){const Gt=Rt.update(R),Nt=R.material;if(it&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ve.copy(R.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),ve.copy(Gt.boundingSphere.center)),ve.applyMatrix4(R.matrixWorld).applyMatrix4(en)),Array.isArray(Nt)){const kt=Gt.groups;for(let qt=0,te=kt.length;qt<te;qt++){const jt=kt[qt],ee=Nt[jt.materialIndex];ee&&ee.visible&&w.push(R,Gt,ee,ot,ve.z,jt)}}else Nt.visible&&w.push(R,Gt,Nt,ot,ve.z,null)}}const Ut=R.children;for(let Gt=0,Nt=Ut.length;Gt<Nt;Gt++)fi(Ut[Gt],j,ot,it)}function un(R,j,ot,it){const{opaque:Q,transmissive:Ut,transparent:Gt}=R;O.setupLightsView(ot),Vt===!0&&Ft.setGlobalState(A.clippingPlanes,ot),it&&Zt.viewport(B.copy(it)),Q.length>0&&Ai(Q,j,ot),Ut.length>0&&Ai(Ut,j,ot),Gt.length>0&&Ai(Gt,j,ot),Zt.buffers.depth.setTest(!0),Zt.buffers.depth.setMask(!0),Zt.buffers.color.setMask(!0),Zt.setPolygonOffset(!1)}function Tn(R,j,ot,it){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[it.id]===void 0){const ee=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[it.id]=new Zi(1,1,{generateMipmaps:!0,type:ee?Ca:li,minFilter:Vs,samples:Oe.samples,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}const Ut=O.state.transmissionRenderTarget[it.id],Gt=it.viewport||B;Ut.setSize(Gt.z*A.transmissionResolutionScale,Gt.w*A.transmissionResolutionScale);const Nt=A.getRenderTarget(),kt=A.getActiveCubeFace(),qt=A.getActiveMipmapLevel();A.setRenderTarget(Ut),A.getClearColor(St),yt=A.getClearAlpha(),yt<1&&A.setClearColor(16777215,.5),A.clear(),le&&wt.render(ot);const te=A.toneMapping;A.toneMapping=ji;const jt=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),O.setupLightsView(it),Vt===!0&&Ft.setGlobalState(A.clippingPlanes,it),Ai(R,ot,it),q.updateMultisampleRenderTarget(Ut),q.updateRenderTargetMipmap(Ut),be.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Ue=0,Qe=j.length;Ue<Qe;Ue++){const qe=j[Ue],{object:Pe,geometry:Qt,material:Le,group:re}=qe;if(Le.side===Pi&&Pe.layers.test(it.layers)){const An=Le.side;Le.side=Jn,Le.needsUpdate=!0,js(Pe,ot,it,Qt,Le,re),Le.side=An,Le.needsUpdate=!0,ee=!0}}ee===!0&&(q.updateMultisampleRenderTarget(Ut),q.updateRenderTargetMipmap(Ut))}A.setRenderTarget(Nt,kt,qt),A.setClearColor(St,yt),jt!==void 0&&(it.viewport=jt),A.toneMapping=te}function Ai(R,j,ot){const it=j.isScene===!0?j.overrideMaterial:null;for(let Q=0,Ut=R.length;Q<Ut;Q++){const Gt=R[Q],{object:Nt,geometry:kt,group:qt}=Gt;let te=Gt.material;te.allowOverride===!0&&it!==null&&(te=it),Nt.layers.test(ot.layers)&&js(Nt,j,ot,kt,te,qt)}}function js(R,j,ot,it,Q,Ut){R.onBeforeRender(A,j,ot,it,Q,Ut),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(A,j,ot,it,R,Ut),Q.transparent===!0&&Q.side===Pi&&Q.forceSinglePass===!1?(Q.side=Jn,Q.needsUpdate=!0,A.renderBufferDirect(ot,j,it,Q,R,Ut),Q.side=us,Q.needsUpdate=!0,A.renderBufferDirect(ot,j,it,Q,R,Ut),Q.side=Pi):A.renderBufferDirect(ot,j,it,Q,R,Ut),R.onAfterRender(A,j,ot,it,Q,Ut)}function Zs(R,j,ot){j.isScene!==!0&&(j=De);const it=b.get(R),Q=O.state.lights,Ut=O.state.shadowsArray,Gt=Q.state.version,Nt=Yt.getParameters(R,Q.state,Ut,j,ot),kt=Yt.getProgramCacheKey(Nt);let qt=it.programs;it.environment=R.isMeshStandardMaterial?j.environment:null,it.fog=j.fog,it.envMap=(R.isMeshStandardMaterial?xt:pt).get(R.envMap||it.environment),it.envMapRotation=it.environment!==null&&R.envMap===null?j.environmentRotation:R.envMapRotation,qt===void 0&&(R.addEventListener("dispose",Bn),qt=new Map,it.programs=qt);let te=qt.get(kt);if(te!==void 0){if(it.currentProgram===te&&it.lightsStateVersion===Gt)return ro(R,Nt),te}else Nt.uniforms=Yt.getUniforms(R),R.onBeforeCompile(Nt,A),te=Yt.acquireProgram(Nt,kt),qt.set(kt,te),it.uniforms=Nt.uniforms;const jt=it.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(jt.clippingPlanes=Ft.uniform),ro(R,Nt),it.needsLights=wa(R),it.lightsStateVersion=Gt,it.needsLights&&(jt.ambientLightColor.value=Q.state.ambient,jt.lightProbe.value=Q.state.probe,jt.directionalLights.value=Q.state.directional,jt.directionalLightShadows.value=Q.state.directionalShadow,jt.spotLights.value=Q.state.spot,jt.spotLightShadows.value=Q.state.spotShadow,jt.rectAreaLights.value=Q.state.rectArea,jt.ltc_1.value=Q.state.rectAreaLTC1,jt.ltc_2.value=Q.state.rectAreaLTC2,jt.pointLights.value=Q.state.point,jt.pointLightShadows.value=Q.state.pointShadow,jt.hemisphereLights.value=Q.state.hemi,jt.directionalShadowMap.value=Q.state.directionalShadowMap,jt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,jt.spotShadowMap.value=Q.state.spotShadowMap,jt.spotLightMatrix.value=Q.state.spotLightMatrix,jt.spotLightMap.value=Q.state.spotLightMap,jt.pointShadowMap.value=Q.state.pointShadowMap,jt.pointShadowMatrix.value=Q.state.pointShadowMatrix),it.currentProgram=te,it.uniformsList=null,te}function Dl(R){if(R.uniformsList===null){const j=R.currentProgram.getUniforms();R.uniformsList=Tu.seqWithValue(j.seq,R.uniforms)}return R.uniformsList}function ro(R,j){const ot=b.get(R);ot.outputColorSpace=j.outputColorSpace,ot.batching=j.batching,ot.batchingColor=j.batchingColor,ot.instancing=j.instancing,ot.instancingColor=j.instancingColor,ot.instancingMorph=j.instancingMorph,ot.skinning=j.skinning,ot.morphTargets=j.morphTargets,ot.morphNormals=j.morphNormals,ot.morphColors=j.morphColors,ot.morphTargetsCount=j.morphTargetsCount,ot.numClippingPlanes=j.numClippingPlanes,ot.numIntersection=j.numClipIntersection,ot.vertexAlphas=j.vertexAlphas,ot.vertexTangents=j.vertexTangents,ot.toneMapping=j.toneMapping}function ds(R,j,ot,it,Q){j.isScene!==!0&&(j=De),q.resetTextureUnits();const Ut=j.fog,Gt=it.isMeshStandardMaterial?j.environment:null,Nt=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Qr,kt=(it.isMeshStandardMaterial?xt:pt).get(it.envMap||Gt),qt=it.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,te=!!ot.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),jt=!!ot.morphAttributes.position,ee=!!ot.morphAttributes.normal,Ue=!!ot.morphAttributes.color;let Qe=ji;it.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Qe=A.toneMapping);const qe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Pe=qe!==void 0?qe.length:0,Qt=b.get(it),Le=O.state.lights;if(Vt===!0&&(ge===!0||R!==lt)){const wn=R===lt&&it.id===ut;Ft.setState(it,R,wn)}let re=!1;it.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Le.state.version||Qt.outputColorSpace!==Nt||Q.isBatchedMesh&&Qt.batching===!1||!Q.isBatchedMesh&&Qt.batching===!0||Q.isBatchedMesh&&Qt.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Qt.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Qt.instancing===!1||!Q.isInstancedMesh&&Qt.instancing===!0||Q.isSkinnedMesh&&Qt.skinning===!1||!Q.isSkinnedMesh&&Qt.skinning===!0||Q.isInstancedMesh&&Qt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Qt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Qt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Qt.instancingMorph===!1&&Q.morphTexture!==null||Qt.envMap!==kt||it.fog===!0&&Qt.fog!==Ut||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Ft.numPlanes||Qt.numIntersection!==Ft.numIntersection)||Qt.vertexAlphas!==qt||Qt.vertexTangents!==te||Qt.morphTargets!==jt||Qt.morphNormals!==ee||Qt.morphColors!==Ue||Qt.toneMapping!==Qe||Qt.morphTargetsCount!==Pe)&&(re=!0):(re=!0,Qt.__version=it.version);let An=Qt.currentProgram;re===!0&&(An=Zs(it,j,Q));let ta=!1,Cn=!1,hi=!1;const Be=An.getUniforms(),Rn=Qt.uniforms;if(Zt.useProgram(An.program)&&(ta=!0,Cn=!0,hi=!0),it.id!==ut&&(ut=it.id,Cn=!0),ta||lt!==R){Zt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Be.setValue(V,"projectionMatrix",R.projectionMatrix),Be.setValue(V,"viewMatrix",R.matrixWorldInverse);const Dn=Be.map.cameraPosition;Dn!==void 0&&Dn.setValue(V,ye.setFromMatrixPosition(R.matrixWorld)),Oe.logarithmicDepthBuffer&&Be.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Be.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),lt!==R&&(lt=R,Cn=!0,hi=!0)}if(Qt.needsLights&&(Le.state.directionalShadowMap.length>0&&Be.setValue(V,"directionalShadowMap",Le.state.directionalShadowMap,q),Le.state.spotShadowMap.length>0&&Be.setValue(V,"spotShadowMap",Le.state.spotShadowMap,q),Le.state.pointShadowMap.length>0&&Be.setValue(V,"pointShadowMap",Le.state.pointShadowMap,q)),Q.isSkinnedMesh){Be.setOptional(V,Q,"bindMatrix"),Be.setOptional(V,Q,"bindMatrixInverse");const wn=Q.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Be.setValue(V,"boneTexture",wn.boneTexture,q))}Q.isBatchedMesh&&(Be.setOptional(V,Q,"batchingTexture"),Be.setValue(V,"batchingTexture",Q._matricesTexture,q),Be.setOptional(V,Q,"batchingIdTexture"),Be.setValue(V,"batchingIdTexture",Q._indirectTexture,q),Be.setOptional(V,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Be.setValue(V,"batchingColorTexture",Q._colorsTexture,q));const vn=ot.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&ue.update(Q,ot,An),(Cn||Qt.receiveShadow!==Q.receiveShadow)&&(Qt.receiveShadow=Q.receiveShadow,Be.setValue(V,"receiveShadow",Q.receiveShadow)),it.isMeshGouraudMaterial&&it.envMap!==null&&(Rn.envMap.value=kt,Rn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),it.isMeshStandardMaterial&&it.envMap===null&&j.environment!==null&&(Rn.envMapIntensity.value=j.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=r2()),Cn&&(Be.setValue(V,"toneMappingExposure",A.toneMappingExposure),Qt.needsLights&&oo(Rn,hi),Ut&&it.fog===!0&&ie.refreshFogUniforms(Rn,Ut),ie.refreshMaterialUniforms(Rn,it,gt,nt,O.state.transmissionRenderTarget[R.id]),Tu.upload(V,Dl(Qt),Rn,q)),it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Tu.upload(V,Dl(Qt),Rn,q),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Be.setValue(V,"center",Q.center),Be.setValue(V,"modelViewMatrix",Q.modelViewMatrix),Be.setValue(V,"normalMatrix",Q.normalMatrix),Be.setValue(V,"modelMatrix",Q.matrixWorld),it.isShaderMaterial||it.isRawShaderMaterial){const wn=it.uniformsGroups;for(let Dn=0,Ks=wn.length;Dn<Ks;Dn++){const Ci=wn[Dn];Mt.update(Ci,An),Mt.bind(Ci,An)}}return An}function oo(R,j){R.ambientLightColor.needsUpdate=j,R.lightProbe.needsUpdate=j,R.directionalLights.needsUpdate=j,R.directionalLightShadows.needsUpdate=j,R.pointLights.needsUpdate=j,R.pointLightShadows.needsUpdate=j,R.spotLights.needsUpdate=j,R.spotLightShadows.needsUpdate=j,R.rectAreaLights.needsUpdate=j,R.hemisphereLights.needsUpdate=j}function wa(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,j,ot){const it=b.get(R);it.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),b.get(R.texture).__webglTexture=j,b.get(R.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ot,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,j){const ot=b.get(R);ot.__webglFramebuffer=j,ot.__useDefaultFramebuffer=j===void 0};const Da=V.createFramebuffer();this.setRenderTarget=function(R,j=0,ot=0){$=R,H=j,J=ot;let it=null,Q=!1,Ut=!1;if(R){const Nt=b.get(R);if(Nt.__useDefaultFramebuffer!==void 0){Zt.bindFramebuffer(V.FRAMEBUFFER,Nt.__webglFramebuffer),B.copy(R.viewport),G.copy(R.scissor),st=R.scissorTest,Zt.viewport(B),Zt.scissor(G),Zt.setScissorTest(st),ut=-1;return}else if(Nt.__webglFramebuffer===void 0)q.setupRenderTarget(R);else if(Nt.__hasExternalTextures)q.rebindTextures(R,b.get(R.texture).__webglTexture,b.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const te=R.depthTexture;if(Nt.__boundDepthTexture!==te){if(te!==null&&b.has(te)&&(R.width!==te.image.width||R.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(R)}}const kt=R.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Ut=!0);const qt=b.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[j])?it=qt[j][ot]:it=qt[j],Q=!0):R.samples>0&&q.useMultisampledRTT(R)===!1?it=b.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?it=qt[ot]:it=qt,B.copy(R.viewport),G.copy(R.scissor),st=R.scissorTest}else B.copy(rt).multiplyScalar(gt).floor(),G.copy(ht).multiplyScalar(gt).floor(),st=Dt;if(ot!==0&&(it=Da),Zt.bindFramebuffer(V.FRAMEBUFFER,it)&&Zt.drawBuffers(R,it),Zt.viewport(B),Zt.scissor(G),Zt.setScissorTest(st),Q){const Nt=b.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+j,Nt.__webglTexture,ot)}else if(Ut){const Nt=j;for(let kt=0;kt<R.textures.length;kt++){const qt=b.get(R.textures[kt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+kt,qt.__webglTexture,ot,Nt)}}else if(R!==null&&ot!==0){const Nt=b.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Nt.__webglTexture,ot)}ut=-1},this.readRenderTargetPixels=function(R,j,ot,it,Q,Ut,Gt,Nt=0){if(!(R&&R.isWebGLRenderTarget)){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=b.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Gt!==void 0&&(kt=kt[Gt]),kt){Zt.bindFramebuffer(V.FRAMEBUFFER,kt);try{const qt=R.textures[Nt],te=qt.format,jt=qt.type;if(!Oe.textureFormatReadable(te)){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Oe.textureTypeReadable(jt)){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=R.width-it&&ot>=0&&ot<=R.height-Q&&(R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Nt),V.readPixels(j,ot,it,Q,At.convert(te),At.convert(jt),Ut))}finally{const qt=$!==null?b.get($).__webglFramebuffer:null;Zt.bindFramebuffer(V.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(R,j,ot,it,Q,Ut,Gt,Nt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=b.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Gt!==void 0&&(kt=kt[Gt]),kt)if(j>=0&&j<=R.width-it&&ot>=0&&ot<=R.height-Q){Zt.bindFramebuffer(V.FRAMEBUFFER,kt);const qt=R.textures[Nt],te=qt.format,jt=qt.type;if(!Oe.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Oe.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ee),V.bufferData(V.PIXEL_PACK_BUFFER,Ut.byteLength,V.STREAM_READ),R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Nt),V.readPixels(j,ot,it,Q,At.convert(te),At.convert(jt),0);const Ue=$!==null?b.get($).__webglFramebuffer:null;Zt.bindFramebuffer(V.FRAMEBUFFER,Ue);const Qe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await kM(V,Qe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ee),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ut),V.deleteBuffer(ee),V.deleteSync(Qe),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,j=null,ot=0){const it=Math.pow(2,-ot),Q=Math.floor(R.image.width*it),Ut=Math.floor(R.image.height*it),Gt=j!==null?j.x:0,Nt=j!==null?j.y:0;q.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,ot,0,0,Gt,Nt,Q,Ut),Zt.unbindTexture()};const ps=V.createFramebuffer(),Ua=V.createFramebuffer();this.copyTextureToTexture=function(R,j,ot=null,it=null,Q=0,Ut=null){Ut===null&&(Q!==0?(yl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ut=Q,Q=0):Ut=0);let Gt,Nt,kt,qt,te,jt,ee,Ue,Qe;const qe=R.isCompressedTexture?R.mipmaps[Ut]:R.image;if(ot!==null)Gt=ot.max.x-ot.min.x,Nt=ot.max.y-ot.min.y,kt=ot.isBox3?ot.max.z-ot.min.z:1,qt=ot.min.x,te=ot.min.y,jt=ot.isBox3?ot.min.z:0;else{const vn=Math.pow(2,-Q);Gt=Math.floor(qe.width*vn),Nt=Math.floor(qe.height*vn),R.isDataArrayTexture?kt=qe.depth:R.isData3DTexture?kt=Math.floor(qe.depth*vn):kt=1,qt=0,te=0,jt=0}it!==null?(ee=it.x,Ue=it.y,Qe=it.z):(ee=0,Ue=0,Qe=0);const Pe=At.convert(j.format),Qt=At.convert(j.type);let Le;j.isData3DTexture?(q.setTexture3D(j,0),Le=V.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(q.setTexture2DArray(j,0),Le=V.TEXTURE_2D_ARRAY):(q.setTexture2D(j,0),Le=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);const re=V.getParameter(V.UNPACK_ROW_LENGTH),An=V.getParameter(V.UNPACK_IMAGE_HEIGHT),ta=V.getParameter(V.UNPACK_SKIP_PIXELS),Cn=V.getParameter(V.UNPACK_SKIP_ROWS),hi=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,qe.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,qe.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,qt),V.pixelStorei(V.UNPACK_SKIP_ROWS,te),V.pixelStorei(V.UNPACK_SKIP_IMAGES,jt);const Be=R.isDataArrayTexture||R.isData3DTexture,Rn=j.isDataArrayTexture||j.isData3DTexture;if(R.isDepthTexture){const vn=b.get(R),wn=b.get(j),Dn=b.get(vn.__renderTarget),Ks=b.get(wn.__renderTarget);Zt.bindFramebuffer(V.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Zt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ks.__webglFramebuffer);for(let Ci=0;Ci<kt;Ci++)Be&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,b.get(R).__webglTexture,Q,jt+Ci),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,b.get(j).__webglTexture,Ut,Qe+Ci)),V.blitFramebuffer(qt,te,Gt,Nt,ee,Ue,Gt,Nt,V.DEPTH_BUFFER_BIT,V.NEAREST);Zt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||b.has(R)){const vn=b.get(R),wn=b.get(j);Zt.bindFramebuffer(V.READ_FRAMEBUFFER,ps),Zt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ua);for(let Dn=0;Dn<kt;Dn++)Be?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,vn.__webglTexture,Q,jt+Dn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,vn.__webglTexture,Q),Rn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,wn.__webglTexture,Ut,Qe+Dn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,wn.__webglTexture,Ut),Q!==0?V.blitFramebuffer(qt,te,Gt,Nt,ee,Ue,Gt,Nt,V.COLOR_BUFFER_BIT,V.NEAREST):Rn?V.copyTexSubImage3D(Le,Ut,ee,Ue,Qe+Dn,qt,te,Gt,Nt):V.copyTexSubImage2D(Le,Ut,ee,Ue,qt,te,Gt,Nt);Zt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Zt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Rn?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Le,Ut,ee,Ue,Qe,Gt,Nt,kt,Pe,Qt,qe.data):j.isCompressedArrayTexture?V.compressedTexSubImage3D(Le,Ut,ee,Ue,Qe,Gt,Nt,kt,Pe,qe.data):V.texSubImage3D(Le,Ut,ee,Ue,Qe,Gt,Nt,kt,Pe,Qt,qe):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ut,ee,Ue,Gt,Nt,Pe,Qt,qe.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ut,ee,Ue,qe.width,qe.height,Pe,qe.data):V.texSubImage2D(V.TEXTURE_2D,Ut,ee,Ue,Gt,Nt,Pe,Qt,qe);V.pixelStorei(V.UNPACK_ROW_LENGTH,re),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,An),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ta),V.pixelStorei(V.UNPACK_SKIP_ROWS,Cn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,hi),Ut===0&&j.generateMipmaps&&V.generateMipmap(Le),Zt.unbindTexture()},this.initRenderTarget=function(R){b.get(R).__webglFramebuffer===void 0&&q.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?q.setTextureCube(R,0):R.isData3DTexture?q.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?q.setTexture2DArray(R,0):q.setTexture2D(R,0),Zt.unbindTexture()},this.resetState=function(){H=0,J=0,$=null,Zt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ce._getUnpackColorSpace()}}const l2={enableRotate:!0,enablePan:!0,enableZoom:!0,rotateSpeed:.5,panSpeed:.33,zoomSpeed:1,dampingFactor:.1,minDistance:2,maxDistance:50};class c2{camera;domElement;config;isEnabled=!0;isDragging=!1;dragButton=-1;spherical=new R_;sphericalDelta=new R_;target=new X(0,0,0);panOffset=new X;scale=1;rotateStart=new Pt;rotateEnd=new Pt;rotateDelta=new Pt;panStart=new Pt;panEnd=new Pt;panDelta=new Pt;onChangeCallback;constructor(t,n,a){this.camera=t,this.domElement=n,this.config={...l2,...a},this.bindEvents(),this.update()}bindEvents(){this.domElement.addEventListener("mousedown",this.onMouseDown),this.domElement.addEventListener("mousemove",this.onMouseMove),this.domElement.addEventListener("mouseup",this.onMouseUp),this.domElement.addEventListener("mouseleave",this.onMouseUp),this.domElement.addEventListener("wheel",this.onMouseWheel,{passive:!1}),this.domElement.addEventListener("contextmenu",this.onContextMenu)}unbindEvents(){this.domElement.removeEventListener("mousedown",this.onMouseDown),this.domElement.removeEventListener("mousemove",this.onMouseMove),this.domElement.removeEventListener("mouseup",this.onMouseUp),this.domElement.removeEventListener("mouseleave",this.onMouseUp),this.domElement.removeEventListener("wheel",this.onMouseWheel),this.domElement.removeEventListener("contextmenu",this.onContextMenu)}onContextMenu=t=>{t.preventDefault()};onMouseDown=t=>{this.isEnabled&&(t.preventDefault(),this.isDragging=!0,this.dragButton=t.button,t.button===1&&this.config.enableRotate?this.rotateStart.set(t.clientX,t.clientY):t.button===2&&this.config.enablePan&&this.panStart.set(t.clientX,t.clientY))};onMouseMove=t=>{if(!(!this.isEnabled||!this.isDragging)){if(this.dragButton===1&&this.config.enableRotate){this.rotateEnd.set(t.clientX,t.clientY),this.rotateDelta.subVectors(this.rotateEnd,this.rotateStart).multiplyScalar(this.config.rotateSpeed);const n=this.domElement;this.sphericalDelta.theta-=2*Math.PI*this.rotateDelta.x/n.clientHeight,this.sphericalDelta.phi-=2*Math.PI*this.rotateDelta.y/n.clientHeight,this.rotateStart.copy(this.rotateEnd)}else this.dragButton===2&&this.config.enablePan&&(this.panEnd.set(t.clientX,t.clientY),this.panDelta.subVectors(this.panEnd,this.panStart).multiplyScalar(this.config.panSpeed),this.pan(this.panDelta.x,this.panDelta.y),this.panStart.copy(this.panEnd));this.update()}};onMouseUp=()=>{this.isDragging=!1,this.dragButton=-1};onMouseWheel=t=>{!this.isEnabled||!this.config.enableZoom||(t.preventDefault(),t.deltaY<0?this.scale/=Math.pow(.95,this.config.zoomSpeed):t.deltaY>0&&(this.scale*=Math.pow(.95,this.config.zoomSpeed)),this.update())};pan(t,n){const a=new X,o=this.camera.position;a.copy(o).sub(this.target);let c=a.length();c*=Math.tan(this.camera.fov/2*Math.PI/180);const u=new X;u.setFromMatrixColumn(this.camera.matrix,0),u.multiplyScalar(-2*t*c/this.domElement.clientHeight),this.panOffset.add(u);const h=new X;h.setFromMatrixColumn(this.camera.matrix,1),h.multiplyScalar(2*n*c/this.domElement.clientHeight),this.panOffset.add(h)}update(){const t=this.camera.position,n=new X;n.copy(t).sub(this.target),this.spherical.setFromVector3(n),this.spherical.theta+=this.sphericalDelta.theta,this.spherical.phi+=this.sphericalDelta.phi,this.spherical.phi=Math.max(.01,Math.min(Math.PI-.01,this.spherical.phi)),this.spherical.radius*=this.scale,this.spherical.radius=Math.max(this.config.minDistance,Math.min(this.config.maxDistance,this.spherical.radius)),this.target.add(this.panOffset),n.setFromSpherical(this.spherical),t.copy(this.target).add(n),this.camera.lookAt(this.target),this.sphericalDelta.theta*=1-this.config.dampingFactor,this.sphericalDelta.phi*=1-this.config.dampingFactor,this.panOffset.multiplyScalar(1-this.config.dampingFactor),Math.abs(this.scale-1)>.001?this.scale=1+(this.scale-1)*(1-this.config.dampingFactor):this.scale=1,this.onChangeCallback?.()}get enableRotate(){return this.config.enableRotate}set enableRotate(t){this.config.enableRotate=t}get enablePan(){return this.config.enablePan}set enablePan(t){this.config.enablePan=t}get enableZoom(){return this.config.enableZoom}set enableZoom(t){this.config.enableZoom=t}setEnabled(t){this.isEnabled=t}getEnabled(){return this.isEnabled}setTarget(t,n,a){this.target.set(t,n,a),this.update()}getTarget(){return this.target.clone()}setConfig(t){this.config={...this.config,...t}}onChange(t){this.onChangeCallback=t}dispose(){this.unbindEvents()}}class vl{static registry=new WeakMap;enabled=!0;modeChangeCallback;constructor(){this.enabled=!0}static createReference(...t){const n=vl.registry.get(this);if(n)return n;const a=new this(...t);return vl.registry.set(this,a),a}static getReference(){const t=vl.registry.get(this);if(!t)throw new Error(`${this.name} instance not created. Call createReference first.`);return t}init(t){}update(t){}activate(){}deactivate(){}dispose(){}handleEvent(t,n){return!1}}const oi={MOUSE:{CATEGORY:"MOUSE",CLICK:"MOUSE_CLICK",MOVE:"MOUSE_MOVE"},KEYBOARD:{CATEGORY:"KEY",KEY_DOWN:"KEY_DOWN",KEY_UP:"KEY_UP"}},Yr=2450411,u2=9741240,f2="#1e40af",h2="rgba(255,255,255,0.9)",d2=.02,p2=.03,_u=.08,$_=.06,m2=4,Pd=.15;class g2 extends vl{scene=null;_camera=null;isActive=!1;isMeasuring=!1;startPoint=null;selectedMeasurementId=null;previewLine=null;previewGroup=null;startPointMarker=null;measurements=new Map;dimensionLineMaterial;previewLineMaterial;arrowMaterial;extensionLineMaterial;markerMaterial;onMeasurementComplete;onMeasurementCancel;onMeasurementsChange;constructor(){super()}init(t){this.scene=t.scene,this._camera=t.camera,this.initMaterials()}initMaterials(){this.dimensionLineMaterial=new hs({color:Yr,linewidth:2}),this.previewLineMaterial=new ab({color:u2,linewidth:1,dashSize:.1,gapSize:.05}),this.arrowMaterial=new Sl({color:Yr,side:Pi}),this.extensionLineMaterial=new hs({color:Yr,linewidth:1}),this.markerMaterial=new Sl({color:Yr})}setOnMeasurementComplete(t){this.onMeasurementComplete=t}setOnMeasurementCancel(t){this.onMeasurementCancel=t}setOnMeasurementsChange(t){this.onMeasurementsChange=t}getIsActive(){return this.isActive}getIsMeasuring(){return this.isMeasuring}getMeasurements(){return Array.from(this.measurements.values())}getSelectedMeasurementId(){return this.selectedMeasurementId}getCamera(){return this._camera}handleEvent(t,n){if(!this.isActive)return!1;switch(t){case oi.MOUSE.CATEGORY:return this.handleMouseEvent(n);case oi.KEYBOARD.CATEGORY:return this.handleKeyboardEvent(n);default:return!1}}handleMouseEvent(t){switch(t.type){case oi.MOUSE.CLICK:return this.handleClick(t.worldPosition,t.shiftKey||!1,t.ctrlKey||!1),!0;case oi.MOUSE.MOVE:return this.isMeasuring&&t.worldPosition&&this.handleMouseMove(t.worldPosition,t.shiftKey||!1,t.ctrlKey||!1),this.isMeasuring;default:return!1}}handleKeyboardEvent(t){if(t.type===oi.KEYBOARD.KEY_DOWN)switch(t.key){case"Escape":if(this.isMeasuring)return this.cancelMeasurement(),!0;break;case"Delete":case"Backspace":if(this.selectedMeasurementId)return this.removeMeasurement(this.selectedMeasurementId),this.selectedMeasurementId=null,!0;break}return!1}activate(){this.isActive=!0,this.isMeasuring=!1,this.startPoint=null,this.selectedMeasurementId=null,this.removePreviewElements()}deactivate(){this.isActive=!1,this.isMeasuring&&this.cancelMeasurement(),this.removePreviewElements()}dispose(){this.clearAllMeasurements(),this.removePreviewElements(),this.dimensionLineMaterial?.dispose(),this.previewLineMaterial?.dispose(),this.arrowMaterial?.dispose(),this.extensionLineMaterial?.dispose(),this.markerMaterial?.dispose(),this.scene=null,this._camera=null,this.isActive=!1,this.isMeasuring=!1,this.startPoint=null}generateId(){return`measurement-${Date.now()}-${Math.random().toString(36).substr(2,9)}`}handleClick(t,n,a){if(!t)return;const o=t.clone();this.isMeasuring?this.completeMeasurement(o):(this.startPoint=o.clone(),this.isMeasuring=!0,this.createStartPointMarker(this.startPoint),this.createPreviewLine(this.startPoint))}handleMouseMove(t,n,a){if(!this.startPoint||!this.previewLine||!t)return;const o=t.clone(),u=this.previewLine.geometry.attributes.position;u.setXYZ(1,o.x,o.y,o.z),u.needsUpdate=!0,this.previewLine.computeLineDistances(),this.updatePreviewGroup(this.startPoint,o)}createStartPointMarker(t){if(!this.scene)return;const n=new Fu(.03,16,16);this.startPointMarker=new rn(n,this.markerMaterial),this.startPointMarker.position.copy(t),this.scene.add(this.startPointMarker)}createPreviewLine(t){if(!this.scene)return;const n=new gn,a=new Float32Array([t.x,t.y,t.z,t.x,t.y,t.z]);n.setAttribute("position",new ui(a,3)),this.previewLine=new cl(n,this.previewLineMaterial),this.previewLine.computeLineDistances(),this.scene.add(this.previewLine),this.previewGroup=new ls,this.scene.add(this.previewGroup)}updatePreviewGroup(t,n){if(!this.previewGroup)return;for(;this.previewGroup.children.length>0;){const p=this.previewGroup.children[0];this.previewGroup.remove(p),this.disposeObject(p)}const a=this.calculateDistance(t,n),o=t.clone().add(n).multiplyScalar(.5),c=n.clone().sub(t).normalize(),u=new X(-c.y,c.x,0).normalize(),h=o.clone().add(u.multiplyScalar(Pd+$_)),m=this.createTextSprite(this.formatDistance(a),h,t,n);this.previewGroup.add(m)}cancelMeasurement(){this.isMeasuring=!1,this.startPoint=null,this.removePreviewElements(),this.onMeasurementCancel?.()}removePreviewElements(){this.previewLine&&this.scene&&(this.scene.remove(this.previewLine),this.previewLine.geometry.dispose(),this.previewLine=null),this.startPointMarker&&this.scene&&(this.scene.remove(this.startPointMarker),this.startPointMarker.geometry.dispose(),this.startPointMarker=null),this.previewGroup&&this.scene&&(this.scene.remove(this.previewGroup),this.disposeGroup(this.previewGroup),this.previewGroup=null)}completeMeasurement(t){if(!this.startPoint||!this.scene)return;const n=this.generateId(),a=this.calculateDistance(this.startPoint,t),o=this.createDimensionLineGroup(this.startPoint,t);o.userData.measurementId=n,this.scene.add(o);const c={id:n,startPoint:this.startPoint.clone(),endPoint:t.clone(),distance:a,lineGroup:o};this.measurements.set(n,c),this.isMeasuring=!1,this.startPoint=null,this.removePreviewElements(),this.onMeasurementComplete?.(c),this.onMeasurementsChange?.(this.getMeasurements())}createDimensionLineGroup(t,n){const a=new ls,o=this.dimensionLineMaterial.clone(),c=this.extensionLineMaterial.clone(),u=this.arrowMaterial.clone(),h=n.clone().sub(t).normalize(),m=new X(-h.y,h.x,0).normalize(),p=t.clone().add(m.multiplyScalar(Pd)),g=n.clone().add(m.multiplyScalar(Pd)),v=this.createExtensionLine(t,p,m,c),_=this.createExtensionLine(n,g,m,c);a.add(v),a.add(_);const S=this.createArrowHead(p,h,u),E=this.createArrowHead(g,h.clone().negate(),u);a.add(S),a.add(E);const T=h.clone().multiplyScalar(_u),M=p.clone().add(T),x=g.clone().sub(T),U=this.createLine(M,x,o);a.add(U);const D=this.calculateDistance(t,n),O=p.clone().add(g).multiplyScalar(.5).clone().add(m.multiplyScalar($_)),I=this.createTextSprite(this.formatDistance(D),O,t,n);a.add(I);const N=this.createPointMarker(t,u),W=this.createPointMarker(n,u);return a.add(N),a.add(W),a}createLine(t,n,a){const o=new gn,c=new Float32Array([t.x,t.y,t.z,n.x,n.y,n.z]);return o.setAttribute("position",new ui(c,3)),new cl(o,a)}createExtensionLine(t,n,a,o){const c=t.clone().add(a.clone().multiplyScalar(d2)),u=n.clone().add(a.clone().multiplyScalar(p2));return this.createLine(c,u,o)}createArrowHead(t,n,a){const o=new Lx,c=_u*Math.tan(Math.PI/4);o.moveTo(0,0),o.lineTo(-_u,c/2),o.lineTo(-_u,-c/2),o.closePath();const u=new $p(o),h=new rn(u,a);h.position.copy(t);const m=Math.atan2(n.y,n.x);return h.rotation.z=m,h}createPointMarker(t,n){const a=new Kp(.02,16),o=new rn(a,n);return o.position.copy(t),o}createTextSprite(t,n,a,o){const c=document.createElement("canvas"),u=c.getContext("2d"),h=48,m='Consolas, Monaco, "Courier New", monospace';u.font=`${h}px ${m}`;const g=u.measureText(t).width,v=h,_=m2*4;c.width=g+_*2,c.height=v+_*2,u.font=`${h}px ${m}`,u.fillStyle=h2,u.shadowColor="rgba(0, 0, 0, 0.1)",u.shadowBlur=4,u.shadowOffsetY=2,u.roundRect(0,0,c.width,c.height,8),u.fill(),u.shadowColor="transparent",u.shadowBlur=0,u.shadowOffsetY=0,u.fillStyle=f2,u.textAlign="center",u.textBaseline="middle",u.fillText(t,c.width/2,c.height/2);const S=new Ax(c);S.minFilter=En,S.magFilter=En;const E=new Uu({map:S,transparent:!0,depthTest:!1,depthWrite:!1}),T=new hl(E),M=.004;return T.scale.set(c.width*M,c.height*M,1),T.position.copy(n),T.position.z+=.01,T}calculateDistance(t,n){return t.distanceTo(n)}formatDistance(t){return`${t.toFixed(2)} m`}updateMeasurement(t,n,a){const o=this.measurements.get(t);if(!o||!this.scene)return;this.scene.remove(o.lineGroup),this.disposeGroup(o.lineGroup);const c=new X(n.x,n.y,n.z),u=new X(a.x,a.y,a.z),h=this.calculateDistance(c,u),m=this.createDimensionLineGroup(c,u);m.userData.measurementId=t,this.scene.add(m),o.startPoint=c,o.endPoint=u,o.distance=h,o.lineGroup=m,this.onMeasurementsChange?.(this.getMeasurements())}removeMeasurement(t){const n=this.measurements.get(t);!n||!this.scene||(this.scene.remove(n.lineGroup),this.disposeGroup(n.lineGroup),this.measurements.delete(t),this.onMeasurementsChange?.(this.getMeasurements()))}clearAllMeasurements(){for(const[t]of this.measurements)this.removeMeasurement(t);this.measurements.clear()}disposeGroup(t){t.traverse(n=>{this.disposeObject(n)})}disposeObject(t){t instanceof rn||t instanceof cl?(t.geometry?.dispose(),t.material instanceof Bi&&t.material.dispose()):t instanceof hl&&t.material instanceof Uu&&(t.material.map?.dispose(),t.material.dispose())}selectMeasurement(t){this.selectedMeasurementId&&this.highlightMeasurement(this.selectedMeasurementId,!1),this.measurements.has(t)&&(this.selectedMeasurementId=t,this.highlightMeasurement(t,!0))}deselectMeasurement(){this.selectedMeasurementId&&(this.highlightMeasurement(this.selectedMeasurementId,!1),this.selectedMeasurementId=null)}highlightMeasurement(t,n){const a=this.measurements.get(t);a&&a.lineGroup.traverse(o=>{(o instanceof rn||o instanceof cl)&&o.material.color.setHex(n?16096779:Yr)})}highlightMeasurementById(t,n){this.highlightMeasurement(t,n)}clearHighlight(){for(const[t]of this.measurements)t!==this.selectedMeasurementId&&this.highlightMeasurement(t,!1)}findMeasurementAtPoint(t,n=.2){let a=null,o=n;for(const c of this.measurements.values()){const u=this.pointToLineDistance(t,c.startPoint,c.endPoint);u<o&&(o=u,a=c)}return a}pointToLineDistance(t,n,a){const o=a.clone().sub(n),c=o.length();if(c===0)return t.distanceTo(n);const u=Math.max(0,Math.min(1,t.clone().sub(n).dot(o)/(c*c))),h=n.clone().add(o.multiplyScalar(u));return t.distanceTo(h)}}const v2={size:40,spacing:1,color1:13421772,color2:14737632},Oi=[.25,.5,1,2,4],zd={x:16729156,y:4521796,z:4474111};class _2{scene=null;gridGroup=null;axisLabelsGroup=null;config={...v2};axisVisibility={x:!0,y:!0,z:!0};listeners=new Set;cachedAxisVisibility={x:!0,y:!0,z:!0};gridXY=null;gridXZ=null;gridYZ=null;vertices=new Map;init(t){this.scene=t,this.createGrid(),this.createAxisLabels(),this.computeVertices()}getConfig(){return{...this.config}}getSpacing(){return this.config.spacing}getSpacingOptions(){return[...Oi]}getAxisVisibility(){return this.cachedAxisVisibility}setAxisVisibility(t,n){this.axisVisibility[t]=n,this.invalidateAxisVisibilityCache(),this.updateGridVisibility(),this.notifyListeners()}toggleAxis(t){this.axisVisibility[t]=!this.axisVisibility[t],this.invalidateAxisVisibilityCache(),this.updateGridVisibility(),this.notifyListeners()}invalidateAxisVisibilityCache(){this.cachedAxisVisibility={...this.axisVisibility}}updateGridVisibility(){this.gridXY&&(this.gridXY.visible=this.axisVisibility.x&&this.axisVisibility.y),this.gridXZ&&(this.gridXZ.visible=this.axisVisibility.x&&this.axisVisibility.z),this.gridYZ&&(this.gridYZ.visible=this.axisVisibility.y&&this.axisVisibility.z)}setSpacing(t){if(!Oi.includes(t)){console.warn(`Invalid spacing: ${t}. Valid options: ${Oi.join(", ")}`);return}this.config.spacing=t,this.recreateGrid(),this.computeVertices(),this.notifyListeners()}increaseSpacing(){const t=Oi.indexOf(this.config.spacing);t<Oi.length-1&&this.setSpacing(Oi[t+1])}decreaseSpacing(){const t=Oi.indexOf(this.config.spacing);t>0&&this.setSpacing(Oi[t-1])}canIncreaseSpacing(){return Oi.indexOf(this.config.spacing)<Oi.length-1}canDecreaseSpacing(){return Oi.indexOf(this.config.spacing)>0}snapToVertex(t){const n=this.config.spacing,a=this.config.size/2;let o=Math.round(t.x/n)*n,c=Math.round(t.y/n)*n,u=Math.round(t.z/n)*n;return o=Math.max(-a,Math.min(a,o)),c=Math.max(-a,Math.min(a,c)),u=Math.max(-a,Math.min(a,u)),new X(o,c,u)}snapToVertexAlongRay(t,n,a=.5){const o=this.config.spacing,c=this.config.size/2;let u=null,h=1/0,m=1/0;const p=Math.floor(this.config.size/o);for(let g=0;g<=p;g++)for(let v=0;v<=p;v++)for(let _=0;_<=p;_++){const S=new X(-c+g*o,-c+v*o,-c+_*o),T=S.clone().sub(t).dot(n);if(T<5)continue;const M=t.clone().add(n.clone().multiplyScalar(T)),x=S.distanceTo(M);x<=a&&(T<h-.01||Math.abs(T-h)<.01&&x<m)&&(h=T,m=x,u=S)}return u}getNearestVertex(t,n=1/0){const a=this.snapToVertex(t);return t.distanceTo(a)<=n?{x:a.x,y:a.y,z:a.z}:null}isOnVertex(t,n=.001){const a=this.snapToVertex(t);return t.distanceTo(a)<n}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}dispose(){this.gridGroup&&this.scene&&(this.scene.remove(this.gridGroup),this.gridGroup.traverse(t=>{t instanceof dl&&(t.geometry?.dispose(),t.material?.dispose())}),this.gridGroup=null),this.axisLabelsGroup&&this.scene&&(this.scene.remove(this.axisLabelsGroup),this.axisLabelsGroup.traverse(t=>{t instanceof hl&&(t.material.map?.dispose(),t.material.dispose())}),this.axisLabelsGroup=null),this.gridXY=null,this.gridXZ=null,this.gridYZ=null,this.vertices.clear(),this.listeners.clear(),this.scene=null}createAxisLabels(){if(!this.scene)return;this.axisLabelsGroup=new ls;const t=this.config.size/2,n=1.5,a=this.createTextLabel("X",zd.x);a.position.set(t+n,0,0),this.axisLabelsGroup.add(a);const o=this.createTextLabel("Y",zd.y);o.position.set(0,t+n,0),this.axisLabelsGroup.add(o);const c=this.createTextLabel("Z",zd.z);c.position.set(0,0,t+n),this.axisLabelsGroup.add(c),this.scene.add(this.axisLabelsGroup)}createTextLabel(t,n){const a=document.createElement("canvas"),o=a.getContext("2d"),c=64;a.width=128,a.height=128,o.fillStyle=`#${n.toString(16).padStart(6,"0")}`,o.font=`bold ${c}px Arial`,o.textAlign="center",o.textBaseline="middle",o.fillText(t,a.width/2,a.height/2);const u=new Ax(a),h=new Uu({map:u,transparent:!0,depthTest:!1}),m=new hl(h);return m.scale.set(2,2,1),m}createGrid(){if(!this.scene)return;const t=Math.floor(this.config.size/this.config.spacing);this.gridGroup=new ls,this.gridXY=new mu(this.config.size,t,this.config.color1,this.config.color2),this.gridXY.rotation.x=Math.PI/2,this.gridXY.position.z=0,this.gridXY.name="grid-xy",this.applyGridTransparency(this.gridXY),this.gridGroup.add(this.gridXY),this.gridXZ=new mu(this.config.size,t,this.config.color1,this.config.color2),this.gridXZ.position.y=0,this.gridXZ.name="grid-xz",this.applyGridTransparency(this.gridXZ),this.gridGroup.add(this.gridXZ),this.gridYZ=new mu(this.config.size,t,this.config.color1,this.config.color2),this.gridYZ.rotation.z=Math.PI/2,this.gridYZ.position.x=0,this.gridYZ.name="grid-yz",this.applyGridTransparency(this.gridYZ),this.gridGroup.add(this.gridYZ),this.updateGridVisibility();const n=new fs(this.config.size,this.config.size,this.config.size),a=new SE(n),o=new dl(a,new hs({color:11184810,transparent:!0,opacity:.15}));this.gridGroup.add(o),this.scene.add(this.gridGroup)}applyGridTransparency(t){(Array.isArray(t.material)?t.material:[t.material]).forEach(a=>{a instanceof hs&&(a.transparent=!0,a.opacity=.4)})}recreateGrid(){this.scene&&(this.gridGroup&&(this.scene.remove(this.gridGroup),this.gridGroup.traverse(t=>{(t instanceof dl||t instanceof mu)&&(t.geometry?.dispose(),t.material?.dispose())}),this.gridGroup=null,this.gridXY=null,this.gridXZ=null,this.gridYZ=null),this.axisLabelsGroup&&(this.scene.remove(this.axisLabelsGroup),this.axisLabelsGroup.traverse(t=>{t instanceof hl&&(t.material.map?.dispose(),t.material.dispose())}),this.axisLabelsGroup=null),this.createGrid(),this.createAxisLabels())}computeVertices(){this.vertices.clear();const t=this.config.size/2,n=this.config.spacing;for(let a=-t;a<=t;a+=n)for(let o=-t;o<=t;o+=n)for(let c=-t;c<=t;c+=n){const u=`${a.toFixed(4)},${o.toFixed(4)},${c.toFixed(4)}`;this.vertices.set(u,{x:a,y:o,z:c})}}notifyListeners(){this.listeners.forEach(t=>t())}}const Pn=new _2,Pu=[{type:"cube",name:"Cube",icon:"◼",defaultSize:16,color:6514417},{type:"sphere",name:"Sphere",icon:"●",defaultSize:16,color:1096065},{type:"pyramid",name:"Pyramid",icon:"▲",defaultSize:16,color:16096779},{type:"cylinder",name:"Cylinder",icon:"▮",defaultSize:16,color:15485081},{type:"cone",name:"Cone",icon:"◆",defaultSize:16,color:9133302}];class x2{scene=null;objects=new Map;listeners=new Set;cachedObjectsArray=[];spawnCounter=0;init(t){this.scene=t}getObjects(){return this.cachedObjectsArray}getObjectLibrary(){return Pu}spawnObject(t,n){if(!this.scene)return null;const a=Pu.find(g=>g.type===t);if(!a)return null;this.spawnCounter++;const o=`ref-obj-${Date.now()}-${this.spawnCounter}`,c=this.createGeometry(t,a.defaultSize),u=new eb({color:a.color,transparent:!0,opacity:.85,flatShading:t==="pyramid"}),h=new rn(c,u),m=n?.clone()??new X(0,0,a.defaultSize/2);h.position.copy(m),h.userData.isReferenceObject=!0,h.userData.referenceObjectId=o,h.name=`reference-${t}-${o}`,this.scene.add(h);const p={id:o,type:t,name:`${a.name} ${this.spawnCounter}`,mesh:h,position:m,size:a.defaultSize};return this.objects.set(o,p),this.invalidateCache(),this.notifyListeners(),p}removeObject(t){const n=this.objects.get(t);!n||!this.scene||(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material instanceof Bi&&n.mesh.material.dispose(),this.objects.delete(t),this.invalidateCache(),this.notifyListeners())}clearAllObjects(){for(const t of this.objects.keys())this.removeObject(t)}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}dispose(){this.clearAllObjects(),this.listeners.clear(),this.scene=null}createGeometry(t,n){switch(t){case"cube":return new fs(n,n,n);case"sphere":return new Fu(n/2,32,32);case"pyramid":return new Ou(n/2,n,4);case"cylinder":return new Iu(n/2,n/2,n,32);case"cone":return new Ou(n/2,n,32);default:return new fs(n,n,n)}}invalidateCache(){this.cachedObjectsArray=Array.from(this.objects.values())}notifyListeners(){this.listeners.forEach(t=>t())}}const Hs=new x2,kx=Ht.forwardRef(({isMeasurementActive:r,hoveredMeasurementId:t,onMeasurementComplete:n,onMeasurementCancel:a,onMeasurementsChange:o},c)=>{const u=Ht.useRef(null),h=Ht.useRef(null),m=Ht.useRef(null),p=Ht.useRef(null),g=Ht.useRef(null),v=Ht.useRef(null),_=Ht.useRef(new ub),S=Ht.useRef([]),E=Ht.useRef(0);Ht.useImperativeHandle(c,()=>({measurementSystem:v.current,cameraSystem:g.current,scene:h.current,camera:m.current})),Ht.useEffect(()=>{if(!u.current)return;const U=u.current,D=U.clientWidth,w=U.clientHeight,O=new pE;O.background=new me(15791352),h.current=O;const I=new Ei(45,D/w,.1,1e3);I.position.set(0,-10,10),I.lookAt(0,0,0),m.current=I;const N=new o2({antialias:!0,alpha:!0,logarithmicDepthBuffer:!0});N.setSize(D,w),N.setPixelRatio(Math.min(window.devicePixelRatio,2)),N.sortObjects=!0,U.appendChild(N.domElement),p.current=N;const W=new c2(I,N.domElement,{enableRotate:!0,enablePan:!0,enableZoom:!0,dampingFactor:.1,minDistance:2,maxDistance:100});g.current=W,Pn.init(O),Hs.init(O);const A=40,L=new Sl({visible:!1,side:Pi}),H=new Rl(A,A),J=new rn(H.clone(),L.clone());J.position.z=A/2,J.name="clickable-front",O.add(J),S.current.push(J);const $=new rn(H.clone(),L.clone());$.position.z=-A/2,$.rotation.y=Math.PI,$.name="clickable-back",O.add($),S.current.push($);const ut=new rn(H.clone(),L.clone());ut.position.y=A/2,ut.rotation.x=-Math.PI/2,ut.name="clickable-top",O.add(ut),S.current.push(ut);const lt=new rn(H.clone(),L.clone());lt.position.y=-A/2,lt.rotation.x=Math.PI/2,lt.name="clickable-bottom",O.add(lt),S.current.push(lt);const B=new rn(H.clone(),L.clone());B.position.x=A/2,B.rotation.y=Math.PI/2,B.name="clickable-right",O.add(B),S.current.push(B);const G=new rn(H.clone(),L.clone());G.position.x=-A/2,G.rotation.y=-Math.PI/2,G.name="clickable-left",O.add(G),S.current.push(G);const st=new fb(3);O.add(st);const St=new lb(16777215,.7);O.add(St);const yt=new ob(16777215,.5);yt.position.set(10,10,20),O.add(yt);const z=g2.createReference();z.init({scene:O,camera:I}),v.current=z;const nt=()=>{E.current=requestAnimationFrame(nt),W.update(),N.render(O,I)};nt();const gt=()=>{if(!U||!I||!N)return;const Et=U.clientWidth,It=U.clientHeight;I.aspect=Et/It,I.updateProjectionMatrix(),N.setSize(Et,It)};return window.addEventListener("resize",gt),()=>{window.removeEventListener("resize",gt),cancelAnimationFrame(E.current),v.current&&v.current.dispose(),Pn.dispose(),Hs.dispose(),S.current.forEach(Et=>{O.remove(Et),Et.geometry.dispose(),Et.material.dispose()}),S.current=[],W.dispose(),N.dispose(),U.contains(N.domElement)&&U.removeChild(N.domElement),O.traverse(Et=>{Et instanceof rn&&(Et.geometry?.dispose(),Et.material instanceof Bi&&Et.material.dispose())})}},[]),Ht.useEffect(()=>{v.current&&(n&&v.current.setOnMeasurementComplete(n),a&&v.current.setOnMeasurementCancel(a),o&&v.current.setOnMeasurementsChange(o))},[n,a,o]),Ht.useEffect(()=>{v.current&&(r?(v.current.activate(),g.current&&(g.current.enableRotate=!1)):(v.current.deactivate(),g.current&&(g.current.enableRotate=!0)))},[r]),Ht.useEffect(()=>{v.current&&(t?v.current.highlightMeasurementById(t,!0):v.current.clearHighlight())},[t]);const T=Ht.useCallback((U,D)=>{if(!u.current||!m.current)return null;const w=u.current.getBoundingClientRect(),O=(U-w.left)/w.width*2-1,I=-((D-w.top)/w.height)*2+1;m.current.updateMatrixWorld();const N=new Pt(O,I);_.current.setFromCamera(N,m.current);const W=_.current.ray.origin.clone(),A=_.current.ray.direction.clone().normalize(),H=Pn.getSpacing()*.6;return Pn.snapToVertexAlongRay(W,A,H)},[]),M=Ht.useCallback(U=>{if(!v.current||!r)return;const D=T(U.clientX,U.clientY);D&&v.current.handleEvent(oi.MOUSE.CATEGORY,{type:oi.MOUSE.CLICK,position:{x:U.clientX,y:U.clientY},worldPosition:D,button:U.button,shiftKey:U.shiftKey,ctrlKey:U.ctrlKey})},[r,T]),x=Ht.useCallback(U=>{if(!v.current||!r)return;const D=T(U.clientX,U.clientY);D&&v.current.handleEvent(oi.MOUSE.CATEGORY,{type:oi.MOUSE.MOVE,position:{x:U.clientX,y:U.clientY},worldPosition:D,shiftKey:U.shiftKey,ctrlKey:U.ctrlKey})},[r,T]);return Ht.useEffect(()=>{const U=w=>{v.current&&v.current.handleEvent(oi.KEYBOARD.CATEGORY,{type:oi.KEYBOARD.KEY_DOWN,key:w.key,code:w.code})},D=w=>{v.current&&v.current.handleEvent(oi.KEYBOARD.CATEGORY,{type:oi.KEYBOARD.KEY_UP,key:w.key,code:w.code})};return window.addEventListener("keydown",U),window.addEventListener("keyup",D),()=>{window.removeEventListener("keydown",U),window.removeEventListener("keyup",D)}},[]),K.jsx("div",{ref:u,className:`three-canvas-container ${r?"measurement-active":""}`,onClick:M,onMouseMove:x})});kx.displayName="ThreeCanvas";class y2{tools=new Map;activeToolId=null;listeners=new Set;cachedToolsArray=[];snapshotVersion=0;register(t){const n={...t,isActive:!1};this.tools.set(n.id,n),this.invalidateCache(),this.notifyListeners()}unregister(t){this.activeToolId===t&&this.deactivate(t),this.tools.delete(t),this.invalidateCache(),this.notifyListeners()}activate(t){const n=this.tools.get(t);n&&(this.activeToolId&&this.activeToolId!==t&&this.deactivate(this.activeToolId),n.isActive=!0,n.onActivate?.(),this.activeToolId=t,this.invalidateCache(),this.notifyListeners())}deactivate(t){const n=this.tools.get(t);n&&(n.isActive=!1,n.onDeactivate?.(),this.activeToolId===t&&(this.activeToolId=null),this.invalidateCache(),this.notifyListeners())}toggle(t){const n=this.tools.get(t);n&&(n.isActive?this.deactivate(t):this.activate(t))}getActiveTool(){return this.activeToolId&&this.tools.get(this.activeToolId)||null}getActiveToolId(){return this.activeToolId}getAllTools(){return this.cachedToolsArray}getTool(t){return this.tools.get(t)}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}findToolByShortcut(t){const n=t.toUpperCase();for(const a of this.tools.values())if(a.shortcut?.toUpperCase()===n)return a}handleShortcut(t){const n=this.findToolByShortcut(t);return n?(this.toggle(n.id),!0):!1}invalidateCache(){this.cachedToolsArray=Array.from(this.tools.values()),this.snapshotVersion++}notifyListeners(){this.listeners.forEach(t=>t())}}const bi=new y2,Xx=Ht.memo(({tool:r,onClick:t})=>K.jsxs("button",{className:`toolbar-tool-btn ${r.isActive?"active":""}`,onClick:()=>t(r.id),title:r.tooltip||r.name,"aria-label":r.name,"aria-pressed":r.isActive,children:[K.jsx("span",{className:"tool-icon",children:r.icon}),r.shortcut&&K.jsx("span",{className:"tool-shortcut",children:r.shortcut})]}));Xx.displayName="ToolButton";const Wx=Ht.memo(({className:r="",onToolActivate:t,onToolDeactivate:n,onClearAll:a,measurementCount:o=0})=>{const c=Ht.useSyncExternalStore(p=>bi.subscribe(p),()=>bi.getAllTools()),u=Ht.useSyncExternalStore(p=>bi.subscribe(p),()=>bi.getActiveToolId());Ht.useEffect(()=>{u&&t?.(u)},[u,t]);const h=Ht.useCallback(p=>{const g=bi.getTool(p)?.isActive;bi.toggle(p),g&&n?.(p)},[n]),m=Ht.useCallback(()=>{a?.()},[a]);return K.jsxs("div",{className:`floating-toolbar ${r}`,children:[c.map(p=>K.jsx(Xx,{tool:p,onClick:h},p.id)),K.jsx("div",{className:"toolbar-divider"}),o>0&&K.jsx("span",{className:"toolbar-badge",children:o}),K.jsx("button",{className:"toolbar-action-btn",onClick:m,disabled:o===0,title:"Clear all measurements","aria-label":"Clear all measurements",children:K.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[K.jsx("path",{d:"M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14"}),K.jsx("line",{x1:"10",y1:"11",x2:"10",y2:"17"}),K.jsx("line",{x1:"14",y1:"11",x2:"14",y2:"17"})]})})]})});Wx.displayName="FloatingToolbar";const Is=Ht.memo(({value:r,axis:t,onChange:n})=>{const[a,o]=Ht.useState(r.toFixed(2)),c=Ht.useRef(null);Ht.useEffect(()=>{document.activeElement!==c.current&&o(r.toFixed(2))},[r]);const u=g=>{o(g.target.value)},h=()=>{const g=parseFloat(a);isNaN(g)?o(r.toFixed(2)):n(g)},m=g=>{g.key==="Enter"?g.target.blur():g.key==="Escape"&&(o(r.toFixed(2)),g.target.blur())},p={x:"#ff4444",y:"#44ff44",z:"#4444ff"};return K.jsxs("div",{className:"coordinate-input-wrapper",children:[K.jsx("span",{className:"coordinate-axis",style:{color:p[t]},children:t.toUpperCase()}),K.jsx("input",{ref:c,type:"text",className:"coordinate-input",value:a,onChange:u,onBlur:h,onKeyDown:m,onClick:g=>g.stopPropagation()})]})});Is.displayName="CoordinateInput";const Yx=Ht.memo(({isOpen:r,onToggle:t,measurements:n,selectedId:a,hoveredId:o,onSelect:c,onDelete:u,onHover:h,onUpdateMeasurement:m})=>{const p=Ht.useCallback((g,v,_,S)=>{const E=n.find(x=>x.id===g);if(!E||!m)return;const T={x:E.startPoint.x,y:E.startPoint.y,z:E.startPoint.z},M={x:E.endPoint.x,y:E.endPoint.y,z:E.endPoint.z};v==="start"?T[_]=S:M[_]=S,m(g,T,M)},[n,m]);return K.jsxs("aside",{className:`collapsible-sidebar ${r?"":"collapsed"}`,children:[K.jsx("button",{className:"sidebar-toggle",onClick:t,"aria-label":r?"Close sidebar":"Open sidebar","aria-expanded":r,children:K.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:K.jsx("polyline",{points:"15 18 9 12 15 6"})})}),K.jsxs("div",{className:"sidebar-header",children:[K.jsxs("h3",{className:"sidebar-title",children:[K.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[K.jsx("path",{d:"M2 12h4m4 0h4m4 0h4"}),K.jsx("path",{d:"M6 8v8M14 8v8"})]}),"Measurements"]}),n.length>0&&K.jsx("span",{className:"sidebar-count",children:n.length})]}),K.jsx("div",{className:"sidebar-content",children:n.length===0?K.jsxs("div",{className:"sidebar-empty",children:[K.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",children:[K.jsx("path",{d:"M2 12h4m4 0h4m4 0h4"}),K.jsx("path",{d:"M6 8v8M14 8v8"})]}),K.jsx("p",{children:"No measurements yet"}),K.jsx("p",{className:"hint",children:"Use the measure tool to create measurements"})]}):K.jsx("div",{className:"measurement-list",children:n.map((g,v)=>K.jsxs("div",{className:`measurement-item ${a===g.id?"selected":""} ${o===g.id?"highlighted":""}`,onClick:()=>c(g.id),onMouseEnter:()=>h(g.id),onMouseLeave:()=>h(null),children:[K.jsxs("div",{className:"measurement-header",children:[K.jsxs("span",{className:"measurement-index",children:["#",v+1]}),K.jsxs("span",{className:"measurement-distance",children:[g.distance.toFixed(2)," m"]}),K.jsx("button",{className:"measurement-delete",onClick:_=>{_.stopPropagation(),u(g.id)},title:"Delete measurement",children:K.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[K.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),K.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})})]}),K.jsxs("div",{className:"measurement-details-3d",children:[K.jsxs("div",{className:"measurement-point-3d",children:[K.jsx("span",{className:"point-label-3d",children:"Start"}),K.jsxs("div",{className:"coordinates-row",children:[K.jsx(Is,{value:g.startPoint.x,axis:"x",onChange:_=>p(g.id,"start","x",_)}),K.jsx(Is,{value:g.startPoint.y,axis:"y",onChange:_=>p(g.id,"start","y",_)}),K.jsx(Is,{value:g.startPoint.z,axis:"z",onChange:_=>p(g.id,"start","z",_)})]})]}),K.jsxs("div",{className:"measurement-point-3d",children:[K.jsx("span",{className:"point-label-3d",children:"End"}),K.jsxs("div",{className:"coordinates-row",children:[K.jsx(Is,{value:g.endPoint.x,axis:"x",onChange:_=>p(g.id,"end","x",_)}),K.jsx(Is,{value:g.endPoint.y,axis:"y",onChange:_=>p(g.id,"end","y",_)}),K.jsx(Is,{value:g.endPoint.z,axis:"z",onChange:_=>p(g.id,"end","z",_)})]})]})]})]},g.id))})})]})});Yx.displayName="CollapsibleSidebar";const qx=Ht.memo(({className:r=""})=>{const t=Ht.useSyncExternalStore(p=>Pn.subscribe(p),()=>Pn.getSpacing()),n=Ht.useSyncExternalStore(p=>Pn.subscribe(p),()=>Pn.canIncreaseSpacing()),a=Ht.useSyncExternalStore(p=>Pn.subscribe(p),()=>Pn.canDecreaseSpacing()),o=Ht.useSyncExternalStore(p=>Pn.subscribe(p),()=>Pn.getAxisVisibility()),c=Ht.useCallback(()=>{Pn.decreaseSpacing()},[]),u=Ht.useCallback(()=>{Pn.increaseSpacing()},[]),h=Ht.useCallback(p=>{Pn.toggleAxis(p)},[]),m={x:"#ff4444",y:"#44ff44",z:"#4444ff"};return K.jsxs("div",{className:`grid-controls ${r}`,children:[K.jsx("span",{className:"grid-controls-label",children:"Grid"}),K.jsxs("div",{className:"grid-controls-buttons",children:[K.jsx("button",{className:"grid-control-btn",onClick:c,disabled:!a,title:"Decrease grid spacing (Q)","aria-label":"Decrease grid spacing",children:K.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:K.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})})}),K.jsxs("span",{className:"grid-spacing-value",title:"Current grid spacing",children:[t,"m"]}),K.jsx("button",{className:"grid-control-btn",onClick:u,disabled:!n,title:"Increase grid spacing (E)","aria-label":"Increase grid spacing",children:K.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[K.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),K.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]})})]}),K.jsx("div",{className:"grid-controls-divider"}),K.jsx("span",{className:"grid-controls-label",children:"Axes"}),K.jsx("div",{className:"axis-toggles",children:["x","y","z"].map(p=>K.jsx("button",{className:`axis-toggle-btn ${o[p]?"active":""}`,onClick:()=>h(p),title:`Toggle ${p.toUpperCase()} axis`,style:{"--axis-color":m[p],borderColor:o[p]?m[p]:void 0,color:o[p]?m[p]:void 0},children:p.toUpperCase()},p))})]})});qx.displayName="GridControls";const jx=Ht.memo(({isOpen:r,onToggle:t})=>{const n=Ht.useSyncExternalStore(u=>Hs.subscribe(u),()=>Hs.getObjects()),a=Ht.useCallback(u=>{Hs.spawnObject(u)},[]),o=Ht.useCallback(u=>{Hs.removeObject(u)},[]),c=Ht.useCallback(()=>{Hs.clearAllObjects()},[]);return K.jsxs("aside",{className:`object-library-sidebar ${r?"":"collapsed"}`,children:[K.jsx("button",{className:"object-sidebar-toggle",onClick:t,title:r?"Hide Library":"Show Library",children:K.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:K.jsx("polyline",{points:"9,18 15,12 9,6"})})}),K.jsxs("header",{className:"object-sidebar-header",children:[K.jsxs("h2",{className:"object-sidebar-title",children:[K.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[K.jsx("path",{d:"M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"}),K.jsx("polyline",{points:"3.27,6.96 12,12.01 20.73,6.96"}),K.jsx("line",{x1:"12",y1:"22.08",x2:"12",y2:"12"})]}),"Object Library"]}),n.length>0&&K.jsx("span",{className:"object-sidebar-count",children:n.length})]}),K.jsxs("section",{className:"object-sidebar-section",children:[K.jsx("h3",{className:"object-section-title",children:"Add Objects"}),K.jsx("div",{className:"object-library-grid",children:Pu.map(u=>K.jsxs("button",{className:"object-library-item",onClick:()=>a(u.type),title:`Add ${u.name}`,style:{"--obj-color":`#${u.color.toString(16).padStart(6,"0")}`},children:[K.jsx("span",{className:"object-icon",children:u.icon}),K.jsx("span",{className:"object-name",children:u.name})]},u.type))})]}),K.jsxs("section",{className:"object-sidebar-section",children:[K.jsxs("div",{className:"object-section-header",children:[K.jsx("h3",{className:"object-section-title",children:"Spawned Objects"}),n.length>0&&K.jsx("button",{className:"object-clear-all-btn",onClick:c,title:"Remove All Objects",children:K.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[K.jsx("polyline",{points:"3,6 5,6 21,6"}),K.jsx("path",{d:"M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"})]})})]}),n.length===0?K.jsxs("div",{className:"object-empty-state",children:[K.jsx("p",{children:"No objects spawned"}),K.jsx("p",{className:"hint",children:"Click a shape above to add it to the scene"})]}):K.jsx("ul",{className:"spawned-objects-list",children:n.map(u=>{const h=Pu.find(m=>m.type===u.type);return K.jsxs("li",{className:"spawned-object-item",children:[K.jsx("span",{className:"spawned-object-icon",style:{color:`#${h?.color.toString(16).padStart(6,"0")??"888888"}`},children:h?.icon??"◼"}),K.jsx("span",{className:"spawned-object-name",children:u.name}),K.jsx("button",{className:"spawned-object-delete",onClick:()=>o(u.id),title:"Remove Object",children:K.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[K.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),K.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})})]},u.id)})})]})]})});jx.displayName="ObjectLibrarySidebar";const Zx=Ht.memo(()=>{const[r,t]=Ht.useState(!1),n=Ht.useCallback(()=>{t(o=>!o)},[]),a=Ht.useCallback(()=>{t(!1)},[]);return K.jsxs(K.Fragment,{children:[K.jsx("button",{className:"help-button",onClick:n,title:"Help & Controls","aria-label":"Help and controls","aria-expanded":r,children:"?"}),r&&K.jsx("div",{className:"help-overlay",onClick:a,children:K.jsxs("div",{className:"help-modal",onClick:o=>o.stopPropagation(),children:[K.jsxs("header",{className:"help-header",children:[K.jsx("h2",{children:"Controls & Usage"}),K.jsx("button",{className:"help-close",onClick:a,"aria-label":"Close help",children:K.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[K.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"20"}),K.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"20"})]})})]}),K.jsxs("div",{className:"help-content",children:[K.jsxs("section",{className:"help-section",children:[K.jsx("h3",{children:"Tools"}),K.jsxs("ul",{children:[K.jsxs("li",{children:[K.jsx("kbd",{children:"D"})," — Measure Tool (create dimension lines)"]}),K.jsxs("li",{children:[K.jsx("kbd",{children:"C"})," — Camera Tool (pan and rotate view)"]})]})]}),K.jsxs("section",{className:"help-section",children:[K.jsx("h3",{children:"Measuring"}),K.jsxs("ul",{children:[K.jsxs("li",{children:[K.jsx("strong",{children:"First click"})," — Set start point"]}),K.jsxs("li",{children:[K.jsx("strong",{children:"Second click"})," — Complete measurement"]}),K.jsxs("li",{children:[K.jsx("kbd",{children:"Esc"})," — Cancel in-progress measurement"]}),K.jsxs("li",{children:[K.jsx("kbd",{children:"Delete"})," — Remove selected measurement"]})]})]}),K.jsxs("section",{className:"help-section",children:[K.jsx("h3",{children:"Camera"}),K.jsxs("ul",{children:[K.jsxs("li",{children:[K.jsx("strong",{children:"Left drag"})," — Rotate view"]}),K.jsxs("li",{children:[K.jsx("strong",{children:"Right drag"})," — Pan view"]}),K.jsxs("li",{children:[K.jsx("strong",{children:"Scroll"})," — Zoom in/out"]})]})]}),K.jsxs("section",{className:"help-section",children:[K.jsx("h3",{children:"Grid"}),K.jsxs("ul",{children:[K.jsxs("li",{children:[K.jsx("kbd",{children:"Q"})," — Decrease grid spacing"]}),K.jsxs("li",{children:[K.jsx("kbd",{children:"E"})," — Increase grid spacing"]}),K.jsxs("li",{children:[K.jsx("strong",{children:"X / Y / Z buttons"})," — Toggle axis visibility"]})]})]}),K.jsxs("section",{className:"help-section",children:[K.jsx("h3",{children:"Sidebars"}),K.jsxs("ul",{children:[K.jsxs("li",{children:[K.jsx("strong",{children:"Left panel"})," — Spawn reference objects"]}),K.jsxs("li",{children:[K.jsx("strong",{children:"Right panel"})," — View and edit measurements"]})]})]})]})]})})]})});Zx.displayName="HelpButton";bi.register({id:"measure",name:"Measure",icon:K.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[K.jsx("path",{d:"M2 12h4m4 0h4m4 0h4"}),K.jsx("path",{d:"M6 8v8M14 8v8"})]}),shortcut:"D",tooltip:"Measure Tool (D)"});bi.register({id:"camera",name:"Camera",icon:K.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:[K.jsx("path",{d:"M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"}),K.jsx("circle",{cx:"12",cy:"13",r:"4"})]}),shortcut:"C",tooltip:"Camera Tool (C)"});function S2(){const[r,t]=Ht.useState([]),[n,a]=Ht.useState(null),[o,c]=Ht.useState(null),[u,h]=Ht.useState(!0),[m,p]=Ht.useState(!0),v=Ht.useSyncExternalStore(N=>bi.subscribe(N),()=>bi.getActiveToolId())==="measure",_=Ht.useRef(null),S=Ht.useCallback(N=>{},[]),E=Ht.useCallback(N=>{},[]);Ht.useEffect(()=>{const N=W=>{const A=W.target;if(A.tagName==="INPUT"||A.tagName==="TEXTAREA"||A.isContentEditable)return;if(W.key.toLowerCase()==="q"){W.preventDefault(),Pn.decreaseSpacing();return}if(W.key.toLowerCase()==="e"){W.preventDefault(),Pn.increaseSpacing();return}const L=bi.findToolByShortcut(W.key);L&&(W.preventDefault(),L.isActive||bi.activate(L.id))};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[]);const T=Ht.useCallback(N=>{t(W=>[...W,N])},[]),M=Ht.useCallback(()=>{},[]),x=Ht.useCallback(N=>{t(N)},[]),U=Ht.useCallback(()=>{_.current?.measurementSystem&&(_.current.measurementSystem.clearAllMeasurements(),t([]),a(null))},[]),D=Ht.useCallback(N=>{a(W=>W===N?null:N),_.current?.measurementSystem&&(n===N?_.current.measurementSystem.deselectMeasurement():_.current.measurementSystem.selectMeasurement(N))},[n]),w=Ht.useCallback(N=>{_.current?.measurementSystem&&(_.current.measurementSystem.removeMeasurement(N),n===N&&a(null))},[n]),O=Ht.useCallback(N=>{c(N)},[]),I=Ht.useCallback((N,W,A)=>{_.current?.measurementSystem&&_.current.measurementSystem.updateMeasurement(N,W,A)},[]);return K.jsxs("div",{className:"app",children:[K.jsx("main",{className:"app-main",children:K.jsx(kx,{ref:_,isMeasurementActive:v,hoveredMeasurementId:o,onMeasurementComplete:T,onMeasurementCancel:M,onMeasurementsChange:x})}),K.jsx(Wx,{onToolActivate:S,onToolDeactivate:E,onClearAll:U,measurementCount:r.length}),K.jsx(qx,{}),K.jsx(jx,{isOpen:m,onToggle:()=>p(!m)}),K.jsx(Yx,{isOpen:u,onToggle:()=>h(!u),measurements:r,selectedId:n,hoveredId:o,onSelect:D,onDelete:w,onHover:O,onUpdateMeasurement:I}),K.jsx(Zx,{})]})}cM.createRoot(document.getElementById("root")).render(K.jsx(Ht.StrictMode,{children:K.jsx(S2,{})}));
