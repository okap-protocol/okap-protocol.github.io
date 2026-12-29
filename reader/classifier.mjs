// Small supervised nearest-neighbour model for offline Pages. Original examples.
const training={
 Hypothesis:['我猜想对所有满足条件的整数都成立','我们提出以下猜想 尚未给出证明','猜测任意有限图都具有该性质','目前只是一个猜想','We conjecture that every graph satisfies this bound','I hypothesize that the effect persists','Our conjecture remains unproved'],
 Proposition:['命题 对任意整数存在一个正数','我提出命题 暂无证明','我们陈述如下引理','提出一个尚未证明的数学命题','Proposition for any pair of positive integers','I state the following theorem without proof','We formulate a lemma'],
 Proof:['我们给出了一个严格证明','我证明了该命题成立','通过归纳法证明了这个猜想','We give a proof of this conjecture','I proved the following theorem','We prove the bound by induction'],
 Refutation:['我们找到了反例推翻原猜想','我给出一个反例说明命题不成立','反例足以证伪这一结论','We disprove the conjecture with a counterexample','I found a counterexample','This refutes the claim'],
 Measurement:['我们在相同条件下做了对照实验','实验结果表明准确率从下降到没有提升','测试未见明显改善未发现显著差异','实验对比了基线和新方案的性能','经测量延迟降低精度下降','我们验证了这一假设','复现实验结果失败','未能改善效果','We evaluated the baseline against the proposed model','We observed no improvement in accuracy','Our experiments show no significant difference','Testing reduced latency but precision dropped','We report the measured results','We reproduced this experiment'],
 Application:['我们实现了新的接口','我编写了程序并完成了工程实现','我们将算法移植到浏览器','团队部署了该系统','We implemented the new interface','We built and deployed a prototype','I ported the implementation to the browser'],
 Method:['我们提出一种新的方法','我设计了一种算法','我们改进了原有架构','我们引入新的模型','我们构造并定义一个函数','We introduce a novel method','I propose a new architecture','We designed an improved algorithm','We present a new model'],
 Curation:['我补充了这项工作的来源','整理了原始出处和引用关系','补录一条历史资料','I traced the original source','We added the missing citation'],
 Context:['参考文献相关工作','研究背景与已有工作','根据前人研究该方法已被提出','本文其余部分安排如下','已有方法使用了','Related work and previous studies','References','In previous work other authors proposed','Figure shows the architecture','The rest of this paper is organized as follows']
}
function vector(text){
  const seq=text.toLowerCase().match(/[a-z]+|[\u3400-\u9fff]+/gu)||[]
  const out=new Set()
  for(const w of seq){
    const size=/^[a-z]/.test(w)?3:2
    out.add(w)
    for(let j=0;j<=w.length-size;j++)out.add(w.slice(j,j+size))
  }
  return out
}
const samples=Object.entries(training).flatMap(([label,texts])=>texts.map(s=>[label,vector(s)]))
const weights=new Map()
for(const [,set] of samples)for(const term of set)weights.set(term,(weights.get(term)||0)+1)
for(const [term,n] of weights)weights.set(term,Math.log(1+samples.length/n))
function predict(text){
  const v=vector(text)
  const scores=samples.map(([type,x])=>{
    let score=0
    for(const term of x)if(v.has(term))score+=weights.get(term)
    return {type,score:score/Math.sqrt(x.size*Math.max(1,v.size))}
  }).sort((a,b)=>b.score-a.score)
  const votes={}
  for(const s of scores.slice(0,3))votes[s.type]=(votes[s.type]||0)+s.score**2
  const type=Object.keys(votes).sort((a,b)=>votes[b]-votes[a])[0]
  // Keep an explicit statement of uncertainty from being classified as a proof.
  const noProof=/未(?:能|经|获|有|给出|得到)?证明|暂无证明|没有证明|without (?:a )?proof|unproven|no proof|not (?:yet )?prove/i.test(text)
  const guard=/猜想|\bconjectur(?:e|es)\b/i.test(text)&&!['Proof','Refutation'].includes(type)||noProof&&/猜想|conjecture/i.test(text)
  return {kind:guard?'Hypothesis':noProof&&type==='Proof'?'Proposition':scores[0].score<0.32?'Unresolved':type,score:scores[0].score}
}
export function rank(pages){
  const sentences=[]
  for(const {page,text} of pages){
    const lines=page?text.replace(/([^。.!?\n])\n(?=\S)/g,'$1 '):text
    for(const part of lines.split(/\n+|(?<=[。！？])|(?<=[.!?])\s+(?=[A-Z])/u)){
      const sentence=part.trim()
      if(!sentence)continue
      sentences.push({text:sentence,page,index:sentences.length+1,...predict(sentence)})
    }
  }
  return sentences
}
