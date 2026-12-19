const {profile,roles,publications}=window.portfolio
document.querySelectorAll('[data-field]').forEach(el=>el.textContent=profile[el.dataset.field])
document.querySelectorAll('[data-link]').forEach(el=>{const k=el.dataset.link;if(k==='email')el.href='mailto:'+profile.email;else if(/^https:\/\//.test(profile[k]))el.href=profile[k]})
const current=document.querySelector('[data-current]')
if(current)current.textContent=roles[0].title+' · '+roles[0].institution
function add(parent,tag,value,url){
 if(!value)return
 const node=document.createElement(tag)
 node.textContent=value
 if(url){node.href=url;node.className='text'}
 parent.append(node)
}
for(const [key,list] of Object.entries({roles,publications})){
 const container=document.getElementById(key)
 if(!container)continue
 for(const item of list){
 const a=document.createElement('article')
 add(a,'small',item.dates||item.date)
 add(a,'h3',item.title)
 add(a,'strong',item.institution||item.venue)
 add(a,'p',item.authors)
 add(a,'p',item.summary||item.description)
 if(/^https?:\/\//.test(item.url))add(a,'a','Read publication',item.url)
 if(item.certificate==='media/certificate_publication.jpg')add(a,'a','Author certificate',item.certificate)
 container.append(a)
 }
}
