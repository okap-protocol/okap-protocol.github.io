// Each document has an ephemeral demo key. No browser storage is opened.
const algorithm={name:'ECDSA',namedCurve:'P-256'}
const signing={name:'ECDSA',hash:'SHA-256'}
const profile='OKAP-demo/P256-SHA256/1'
const encode=b=>btoa(String.fromCharCode(...new Uint8Array(b)))
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('')
const digest=async b=>'sha256:'+hex(await crypto.subtle.digest('SHA-256',b))
let identity
async function loadIdentity(){
  const pair=await crypto.subtle.generateKey(algorithm,false,['sign','verify'])
  const spki=await crypto.subtle.exportKey('spki',pair.publicKey)
  return {key:pair.privateKey,publicKey:encode(spki),fingerprint:await digest(spki)}
}
export function signer(){
  return identity??=loadIdentity().catch(e=>{identity=null;throw e})
}
// Canonical JSON for the prototype's JSON-only data (string keys, arrays and primitives).
function canonical(x){
  if(Array.isArray(x))return '['+x.map(canonical).join(',')+']'
  if(x&&typeof x==='object')return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}'
  return JSON.stringify(x)
}
const bytes=record=>new TextEncoder().encode(profile+'\n'+canonical(record))
export async function seal(record){
  const data=JSON.parse(JSON.stringify(record))
  const {key,publicKey,fingerprint}=await signer()
  const body=bytes(data)
  const signature=encode(await crypto.subtle.sign(signing,key,body))
  return {...data,attestation:{profile,publicKey,fingerprint,digest:await digest(body),signature}}
}
export async function verify(record){
  try{
    const {attestation:a,...data}=record
    if(a.profile!==profile||!data.id||!data.author||!data.body)return false
    const spki=decode(a.publicKey),body=bytes(data)
    if(a.fingerprint!==await digest(spki)||a.digest!==await digest(body))return false
    const key=await crypto.subtle.importKey('spki',spki,algorithm,false,['verify'])
    return await crypto.subtle.verify(signing,key,decode(a.signature),body)
  }catch{return false}
}
// Optional demo contacts are page-scoped and never exported.
const contacts=new Map()
export function contactFor(id){return contacts.get(id)||''}
export function removeContact(id){contacts.delete(id)}
export function storeContact(id,value){if(value)contacts.set(id,value)}
