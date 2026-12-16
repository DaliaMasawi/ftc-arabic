(()=>{
 if(document.getElementById('ftc-arabic-assistant'))return
 const url=new URL('./',document.currentScript.src)
 const host=document.createElement('div')
 host.id='ftc-arabic-assistant'
 const root=host.attachShadow({mode:'open'})
 root.innerHTML=`<style>
 :host{position:fixed;bottom:16px;left:16px;z-index:2147483000;direction:rtl}
 button{background:#006c5b;color:white;padding:13px 20px;border:0;border-radius:26px;box-shadow:0 6px 22px #1234;cursor:pointer;font:bold 16px Tahoma,Arial}
 iframe{display:block;width:min(480px,calc(100vw - 32px));height:min(690px,calc(100dvh - 99px));border:1px solid #ddd;border-radius:18px;box-shadow:0 10px 38px #1233;margin-bottom:9px;background:white}
 iframe[hidden]{display:none}</style><iframe hidden title="مساعد دليل FTC بالعربية" referrerpolicy="no-referrer"></iframe><button aria-expanded="false">اسأل عن FTC</button>`
 const btn=root.querySelector('button'),frame=root.querySelector('iframe')
 btn.onclick=()=>{
 if(!frame.hasAttribute('src'))frame.src=url.href
 frame.hidden=!frame.hidden
 btn.setAttribute('aria-expanded',String(!frame.hidden))
 btn.textContent=frame.hidden?'اسأل عن FTC':'إغلاق المحادثة ×'
 }
 document.body.append(host)
})()
