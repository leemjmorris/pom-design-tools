'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const svg = $('graph'), NS = 'http://www.w3.org/2000/svg';
  const seed = () => ({schema:'public-demo/passive-graph/1', nodes:[{id:'sample-node-a',name:'Start',x:150,y:290},{id:'sample-node-b',name:'Practice',x:350,y:180},{id:'sample-node-c',name:'Explore',x:350,y:400},{id:'sample-node-d',name:'Mastery',x:600,y:180}],edges:[['sample-node-a','sample-node-b'],['sample-node-a','sample-node-c'],['sample-node-b','sample-node-d']],groups:[{id:'sample-group-a',name:'Learning branch',nodes:['sample-node-b','sample-node-d']}]});
  let model = seed(), selected = new Set(), undo = [], redo = [], serial = 1, drag = null;
  const copy = value => JSON.parse(JSON.stringify(value));
  const message = (text,error=false) => { $('status').textContent = text; $('status').classList.toggle('error',error); };
  const remember = () => {undo.push(copy(model));if(undo.length>50)undo.shift();redo=[];};
  const clamp = (n,min,max) => Math.max(min,Math.min(max,n));
  function element(tag,attrs,parent,text) {const el=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,String(v)));if(text!==undefined)el.textContent=text;parent.append(el);return el;}
  function option(select,value,text) {const el=document.createElement('option');el.value=value;el.textContent=text;select.append(el);}
  function render() {
    svg.replaceChildren();
    model.groups.forEach(group=>{const nodes=model.nodes.filter(n=>group.nodes.includes(n.id));if(!nodes.length)return;const x=Math.min(...nodes.map(n=>n.x))-35,y=Math.min(...nodes.map(n=>n.y))-48;const w=Math.max(...nodes.map(n=>n.x))-x+35,h=Math.max(...nodes.map(n=>n.y))-y+35;element('rect',{x,y,width:w,height:h,rx:8,class:'group'},svg);element('text',{x:x+10,y:y+19,class:'group-label'},svg,group.name);});
    model.edges.forEach(([a,b])=>{const from=model.nodes.find(n=>n.id===a),to=model.nodes.find(n=>n.id===b);element('line',{x1:from.x,y1:from.y,x2:to.x,y2:to.y,class:'edge'},svg);});
    model.nodes.forEach(node=>{const g=element('g',{transform:`translate(${node.x} ${node.y})`,class:'node',tabindex:0,role:'button','aria-label':node.name,'aria-pressed':selected.has(node.id),'data-node':node.id},svg);element('circle',{r:23},g);element('text',{'text-anchor':'middle',y:46},g,node.name);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectNode(node.id,e.shiftKey||$('multi').checked);render();svg.querySelector(`[data-node="${node.id}"]`).focus();}});g.addEventListener('pointerdown',e=>beginDrag(e,node.id));});
    const single=selected.size===1?model.nodes.find(n=>selected.has(n.id)):null;
    $('selection').textContent = selected.size ? `${selected.size} selected · ${model.nodes.filter(n=>selected.has(n.id)).map(n=>n.name).join(', ')}` : 'Nothing selected.';
    ['node-name','node-x','node-y','apply-node'].forEach(id=>$(id).disabled=!single);
    $('node-name').value=single?single.name:'';$('node-x').value=single?single.x:'';$('node-y').value=single?single.y:'';
    const edgeValue=$('edge').value;$('edge').replaceChildren();option($('edge'),'','Choose a connection');model.edges.forEach((pair,i)=>option($('edge'),String(i),pair.map(id=>model.nodes.find(n=>n.id===id).name).join(' ↔ ')));if([...$('edge').options].some(o=>o.value===edgeValue))$('edge').value=edgeValue;
    const groupValue=$('group-select').value;$('group-select').replaceChildren();option($('group-select'),'','Choose a group');model.groups.forEach(g=>option($('group-select'),g.id,g.name));if(model.groups.some(g=>g.id===groupValue))$('group-select').value=groupValue;
    groupFields();$('undo').disabled=!undo.length;$('redo').disabled=!redo.length;
  }
  function selectNode(id,multiple) {if(multiple){if(selected.has(id))selected.delete(id);else selected.add(id);}else selected=new Set([id]);message('Selection updated.');}
  function point(e) {const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());return {x:clamp(Math.round(p.x),30,970),y:clamp(Math.round(p.y),40,555)};}
  function beginDrag(e,id) {if(e.button!==0)return;e.preventDefault();const start=point(e);drag={id,pointer:e.pointerId,start,before:copy(model),moved:false,multiple:e.shiftKey||$('multi').checked};svg.setPointerCapture(e.pointerId);}
  svg.addEventListener('pointermove',e=>{if(!drag||drag.pointer!==e.pointerId)return;const p=point(e);if(!drag.moved&&Math.hypot(p.x-drag.start.x,p.y-drag.start.y)<4)return;drag.moved=true;selected=new Set([drag.id]);const node=model.nodes.find(n=>n.id===drag.id);node.x=p.x;node.y=p.y;render();});
  function finish(e,cancelled=false) {if(!drag||drag.pointer!==e.pointerId)return;const current=drag;drag=null;if(cancelled){model=current.before;}else if(current.moved){undo.push(current.before);if(undo.length>50)undo.shift();redo=[];message('Node moved. Undo restores its previous position.');}else selectNode(current.id,current.multiple);if(svg.hasPointerCapture(e.pointerId))svg.releasePointerCapture(e.pointerId);render();}
  svg.addEventListener('pointerup',e=>finish(e));svg.addEventListener('pointercancel',e=>finish(e,true));
  function cancelDrag(){if(!drag)return;const current=drag;drag=null;model=current.before;selected=new Set([...selected].filter(id=>model.nodes.some(n=>n.id===id)));if(svg.hasPointerCapture(current.pointer))svg.releasePointerCapture(current.pointer);render();message('Move preview cancelled. Committed graph restored.');}
  svg.addEventListener('lostpointercapture',cancelDrag);
  window.addEventListener('blur',cancelDrag);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&drag){e.preventDefault();cancelDrag();}});
  document.addEventListener('click',()=>{if(drag)cancelDrag();},true);
  function groupFields(){const group=model.groups.find(g=>g.id===$('group-select').value);$('group-name').value=group?group.name:'';['group-name','apply-group','move-group','ungroup'].forEach(id=>$(id).disabled=!group);}
  $('group-select').addEventListener('change',groupFields);
  $('add').onclick=()=>{remember();let id;do{id='sample-node-'+serial++;}while(model.nodes.some(n=>n.id===id));model.nodes.push({id,name:'New node',x:500,y:300});selected=new Set([id]);render();message('Node added. Rename it in the inspector.');};
  $('connect').onclick=()=>{if(selected.size!==2)return message('Select exactly two nodes. Enable multi-select or hold Shift.',true);const pair=[...selected];if(model.edges.some(edge=>pair.every(id=>edge.includes(id))))return message('These nodes are already connected.',true);remember();model.edges.push(pair);render();message('Connection created.');};
  $('group').onclick=()=>{if(selected.size<2)return message('Select at least two nodes to create a group.',true);if(model.groups.some(g=>g.nodes.some(id=>selected.has(id))))return message('A selected node is already grouped. Ungroup it first.',true);remember();let id;do{id='sample-group-'+serial++;}while(model.groups.some(g=>g.id===id));model.groups.push({id,name:'New group',nodes:[...selected]});render();$('group-select').value=id;groupFields();message('Group created.');};
  $('apply-node').onclick=()=>{const node=model.nodes.find(n=>selected.has(n.id));const name=$('node-name').value.trim(),x=Number($('node-x').value),y=Number($('node-y').value);if(!node||selected.size!==1)return;if(!name||!$('node-x').value||!$('node-y').value||!Number.isFinite(x)||!Number.isFinite(y)||x<30||x>970||y<40||y>555)return message('Enter a name and coordinates within the displayed limits.',true);remember();Object.assign(node,{name,x,y});render();message('Node updated.');};
  $('delete').onclick=()=>{if(!selected.size)return message('Select nodes first.',true);remember();model.nodes=model.nodes.filter(n=>!selected.has(n.id));model.edges=model.edges.filter(pair=>!pair.some(id=>selected.has(id)));model.groups=model.groups.map(g=>({...g,nodes:g.nodes.filter(id=>!selected.has(id))})).filter(g=>g.nodes.length);selected.clear();render();message('Selected nodes and dependent connections removed.');};
  $('delete-edge').onclick=()=>{if($('edge').value==='')return message('Choose a connection first.',true);remember();model.edges.splice(Number($('edge').value),1);render();message('Connection removed.');};
  $('apply-group').onclick=()=>{const group=model.groups.find(g=>g.id===$('group-select').value),name=$('group-name').value.trim();if(!group||!name)return message('Choose a group and enter a name.',true);remember();group.name=name;render();message('Group renamed.');};
  $('move-group').onclick=()=>{const group=model.groups.find(g=>g.id===$('group-select').value),dx=Number($('dx').value),dy=Number($('dy').value);if(!group||!$('dx').value||!$('dy').value||!Number.isFinite(dx)||!Number.isFinite(dy))return message('Choose a group and enter finite offsets.',true);const nodes=model.nodes.filter(n=>group.nodes.includes(n.id));if(nodes.some(n=>n.x+dx<30||n.x+dx>970||n.y+dy<40||n.y+dy>555))return message('Group movement would leave the canvas. No nodes were moved.',true);remember();nodes.forEach(n=>{n.x+=dx;n.y+=dy;});render();message('Group moved; relative positions and connections preserved.');};
  $('ungroup').onclick=()=>{const id=$('group-select').value;if(!id)return;remember();model.groups=model.groups.filter(g=>g.id!==id);render();message('Group removed. Nodes and connections kept.');};
  $('undo').onclick=()=>{if(!undo.length)return;redo.push(copy(model));model=undo.pop();selected.clear();render();message('Undo applied.');};
  $('redo').onclick=()=>{if(!redo.length)return;undo.push(copy(model));model=redo.pop();selected.clear();render();message('Redo applied.');};
  $('reset').onclick=()=>{remember();model=seed();selected.clear();render();message('Synthetic example restored. Undo can recover your previous graph.');};
  $('export').onclick=()=>{const blob=new Blob([JSON.stringify(model,null,2)+'\n'],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='passive-graph-demo.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);message('Demo JSON download requested. This is not a production project file.');};
  render();
})();
