/* ═══════════════════════════════════════════════════════════
   烟火人间 · 中国味道地图  /  交互逻辑
   数据：data/food.json + data/provinces-food.geojson（预置维度字段）
   切维度只换 fill-color 表达式，不 setData。
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var FOOD = null, GEO = null;
  var byName = {}, dimKey = 'cuisine', activeGroup = null;
  var selectedName = null, map = null, labelsOn = true, bordersOn = true;
  var REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var FIELD = { cuisine: 'foodCuisine', staple: 'foodStaple', taste: 'foodTaste' };
  var AMAP = {
    none: null,
    sat: ['01','02','03','04'].map(function(s){return 'https://wprd'+s+'.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scl=1&style=6';}),
    vec: ['01','02','03','04'].map(function(s){return 'https://wprd'+s+'.is.autonavi.com/appmaptile?x={x}&y={y}&z={z}&lang=zh_cn&size=1&scl=2&style=7';})
  };
  var BM = 'none';

  function $(id){ return document.getElementById(id); }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }

  function toast(msg){
    var t=$('toast'); t.textContent=msg; t.hidden=false;
    clearTimeout(toast._t); toast._t=setTimeout(function(){t.hidden=true;},2200);
  }

  // ── 颜色表达式 ──────────────────────────────────────
  function colorExpr(){
    var g=FOOD.dimensions[dimKey].groups, field=FIELD[dimKey];
    var e=['match',['get',field]];
    Object.keys(g).forEach(function(k){ e.push(k, g[k].color); });
    e.push('rgba(120,100,80,0.55)'); // 九段线等无属性要素
    return e;
  }
  // 高亮组：非当前组压暗；无筛选时全部正常；无属性要素（九段线）透明
  function opacityExpr(){
    var field=FIELD[dimKey];
    var base=['case',['==',['get','foodOk'],0],0.0,0.66];
    if(activeGroup){
      base=['case',['==',['get','foodOk'],0],0.0,
            ['case',['==',['get',field],activeGroup],0.9,0.14]];
    }
    return base;
  }

  // ── 初始化 ──────────────────────────────────────────
  function boot(){
    Promise.all([
      fetch('data/food.json').then(function(r){return r.json();}),
      fetch('data/provinces-food.geojson').then(function(r){return r.json();})
    ]).then(function(arr){
      FOOD=arr[0]; GEO=arr[1];
      FOOD.provinces.forEach(function(p){ byName[p.name]=p; });
      $('statProv').textContent=FOOD.meta.provinceCount;
      $('statDish').textContent=FOOD.meta.dishCount;
      buildDimTabs(); renderPanel(); initMap();
    }).catch(function(e){
      console.error(e);
      document.body.insertAdjacentHTML('beforeend',
        '<div style="position:absolute;inset:0;display:grid;place-items:center;background:#1a1410;color:#f6ede2;font:14px sans-serif;z-index:99">数据加载失败，请刷新重试</div>');
    });
  }

  // ── 维度标签 ────────────────────────────────────────
  function buildDimTabs(){
    var wrap=$('dimTabs'); wrap.innerHTML='';
    FOOD.meta.dimOrder.forEach(function(k){
      var d=FOOD.dimensions[k], b=document.createElement('button');
      b.type='button'; b.textContent=d.short; b.dataset.k=k;
      b.className=(k===dimKey?'on':'');
      b.addEventListener('click',function(){
        if(dimKey===k) return;
        dimKey=k; activeGroup=null;
        Array.prototype.forEach.call(wrap.children,function(x){x.className=(x.dataset.k===k?'on':'');});
        if(map && map.getLayer('food-fill')){
          map.setPaintProperty('food-fill','fill-color',colorExpr());
          map.setPaintProperty('food-fill','fill-opacity',opacityExpr());
        }
        renderPanel();
      });
      wrap.appendChild(b);
    });
  }

  function renderPanel(){
    var d=FOOD.dimensions[dimKey];
    $('dimNote').textContent=d.note;
    var lg=$('legend'); lg.innerHTML='';
    Object.keys(d.groups).forEach(function(k){
      var g=d.groups[k], item=document.createElement('div');
      item.className='legend-item'+(activeGroup===k?' active':'')+(activeGroup&&activeGroup!==k?' dim':'');
      item.title=g.desc;
      item.innerHTML='<i class="legend-dot" style="background:'+g.color+'"></i><b>'+esc(g.label)+'</b><small>'+esc(g.desc)+'</small>';
      item.addEventListener('click',function(){
        activeGroup=(activeGroup===k?null:k);
        if(map && map.getLayer('food-fill')) map.setPaintProperty('food-fill','fill-opacity',opacityExpr());
        renderPanel();
      });
      lg.appendChild(item);
    });
  }

  // ── 地图 ────────────────────────────────────────────
  function initMap(){
    var mobile=window.innerWidth<=900;
    map=new maplibregl.Map({
      container:'map',
      style:{version:8,sources:{},layers:[{id:'bg',type:'background',paint:{'background-color':'#1a1410'}}]},
      center:mobile?[106,31.5]:[104,35], zoom:mobile?2.9:3.6, minZoom:2.5, maxZoom:10,
      attributionControl:false, dragRotate:false, pitchWithRotate:false
    });
    window.__map=map;
    map.addControl(new maplibregl.AttributionControl({compact:true}),'bottom-right');
    map.touchZoomRotate.disableRotation();

    map.on('load',function(){
      // 移动端底部抽屉遮挡约 52% 高度：用 padding 把地图有效中心抬到可见区
      if(mobile){ map.setPadding({top:20,bottom:Math.round(window.innerHeight*0.54),left:10,right:10}); }
      map.addSource('bm-sat',{type:'raster',tiles:AMAP.sat,tileSize:256,attribution:'© 高德地图'});
      map.addSource('bm-vec',{type:'raster',tiles:AMAP.vec,tileSize:256,attribution:'© 高德地图'});
      map.addLayer({id:'bm-sat-layer',type:'raster',source:'bm-sat',layout:{visibility:'none'},paint:{'raster-opacity':0.62,'raster-saturation':-0.35}});
      map.addLayer({id:'bm-vec-layer',type:'raster',source:'bm-vec',layout:{visibility:'none'},paint:{'raster-opacity':0.5,'raster-saturation':-0.6,'raster-brightness-max':0.75}});

      map.addSource('food',{type:'geojson',data:GEO});
      map.addLayer({id:'food-fill',type:'fill',source:'food',
        paint:{'fill-color':colorExpr(),'fill-opacity':opacityExpr()}});
      map.addLayer({id:'food-line',type:'line',source:'food',
        paint:{'line-color':'rgba(246,237,226,0.35)','line-width':['interpolate',['linear'],['zoom'],3,0.5,6,1.1,9,2]}});
      // 选中描边层
      map.addSource('sel',{type:'geojson',data:{type:'FeatureCollection',features:[]}});
      map.addLayer({id:'sel-line',type:'line',source:'sel',
        paint:{'line-color':'#ffd98a','line-width':2.6,'line-opacity':0.95}});

      map.on('mousemove','food-fill',function(e){
        if(e.features && e.features.length && e.features[0].properties.foodOk){
          map.getCanvas().style.cursor='pointer';
        } else { map.getCanvas().style.cursor=''; }
      });
      map.on('mouseleave','food-fill',function(){ map.getCanvas().style.cursor=''; });
      map.on('click','food-fill',function(e){
        if(!e.features || !e.features.length) return;
        var pr=e.features[0].properties;
        if(!pr.foodOk) return;
        selectProvince(pr.name,true);
      });
      map.on('click',function(e){
        var f=map.queryRenderedFeatures(e.point,{layers:['food-fill']});
        if(!f.length || !f[0].properties.foodOk){ clearSelection(); }
      });

      buildLabels();
      map.on('move',positionLabels);
      map.on('zoom',positionLabels);
      map.on('resize',positionLabels);
      positionLabels();
      // 首屏轻微呼吸：桌面放大到全国合适视野；移动端保持低位视野
      if(!REDUCED && !mobile){ map.easeTo({zoom:3.9,duration:900}); }
    });
  }

  // ── DOM 省名标注 ────────────────────────────────────
  var labelItems=[];
  function buildLabels(){
    var host=$('labels'); host.innerHTML=''; labelItems=[];
    GEO.features.forEach(function(f){
      var pr=f.properties;
      if(!pr.foodOk || !pr.center) return;
      var el=document.createElement('div');
      el.className='maplabel'+(pr.foodShort&&pr.foodShort.length>1?' tiny':'');
      el.textContent=pr.foodShort||'';
      el.title=pr.name||'';
      el.addEventListener('click',function(ev){ ev.stopPropagation(); selectProvince(pr.name,true); });
      host.appendChild(el);
      labelItems.push({el:el,coord:pr.center,name:pr.name});
    });
  }
  function positionLabels(){
    if(!map) return;
    var z,show,c,w,h;
    try{
      z=map.getZoom(); c=map.getCanvas();
      w=window.innerWidth; h=window.innerHeight;
    }catch(e){ return; }
    show=z>=3.4 && labelsOn;
    labelItems.forEach(function(it){
      var p;
      try{ p=map.project(it.coord); }catch(e){ it.el.style.display='none'; return; }
      var vis=show && p.x>-30 && p.x<w+30 && p.y>-20 && p.y<h+20;
      it.el.style.display=vis?'':'none';
      if(vis){ it.el.style.left=p.x+'px'; it.el.style.top=p.y+'px'; }
      it.el.classList.toggle('on',it.name===selectedName);
    });
  }

  // ── 选中省份 ────────────────────────────────────────
  function selectProvince(name,fly){
    var p=byName[name];
    if(!p) return;
    selectedName=name;
    // 选中描边
    var feats=GEO.features.filter(function(f){return f.properties.name===name;});
    map.getSource('sel').setData({type:'FeatureCollection',features:feats});
    renderDetail(p);
    if(fly){
      var b=bboxOf(feats[0]);
      if(b){
        var pad = window.innerWidth<=900 ? 90 : 150;
        map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:{top:pad,bottom:pad,left:pad,right:pad},maxZoom:6.6,duration:REDUCED?0:850});
      }
    }
    $('overview').hidden=false;
    positionLabels();
  }
  function clearSelection(){
    if(!selectedName) return;
    selectedName=null;
    if(map&&map.getSource('sel')) map.getSource('sel').setData({type:'FeatureCollection',features:[]});
    $('detail').hidden=true;
    $('overview').hidden=true;
    positionLabels();
  }

  function renderDetail(p){
    var dt=$('detail');
    dt.classList.add('enter');
    $('dtSeal').textContent=p.short;
    $('dtAdcode').textContent=p.adcode;
    $('dtName').textContent=p.name;
    $('dtTagline').textContent=p.tagline;
    // 三个维度徽章
    var badges='';
    ['cuisine','staple','taste'].forEach(function(k){
      var d=FOOD.dimensions[k], g=d.groups[p[k]];
      badges+='<span class="dt-badge"><i style="background:'+g.color+'"></i>'+esc(d.short)+' <b>'+esc(g.label)+'</b></span>';
    });
    $('dtBadges').innerHTML=badges;
    $('dtDishCount').textContent=p.dishes.length+' 道';
    var list='';
    p.dishes.forEach(function(d){
      list+='<li class="dish-item"><div class="dish-name">'+esc(d.name)+
            '<span class="dish-type">'+esc(d.type)+'</span></div>'+
            '<div class="dish-desc">'+esc(d.desc)+'</div>'+
            '<div class="dish-place">'+esc(d.place)+'</div></li>';
    });
    $('dishList').innerHTML=list;
    $('dtFooter').textContent='首府/中心城市：'+p.capital+' · 共收录 '+p.dishes.length+' 道代表性美食';
    dt.hidden=false;
    requestAnimationFrame(function(){ dt.classList.remove('enter'); });
  }

  // ── 搜索 ────────────────────────────────────────────
  function doSearch(q){
    q=(q||'').trim().toLowerCase();
    var res=$('searchResults');
    if(!q){ res.innerHTML=''; return; }
    var hits=[];
    FOOD.provinces.forEach(function(p){
      var score=0;
      if(p.name.toLowerCase().indexOf(q)>=0) score=100;
      else if(p.short===q) score=95;
      else if(p.capital.toLowerCase().indexOf(q)>=0) score=70;
      else if(p.tagline.toLowerCase().indexOf(q)>=0) score=40;
      else p.dishes.forEach(function(d){
        if(d.name.toLowerCase().indexOf(q)>=0) score=Math.max(score,60);
        else if(d.desc.toLowerCase().indexOf(q)>=0) score=Math.max(score,25);
      });
      if(score) hits.push({p:p,score:score,matched:findMatched(p,q)});
    });
    hits.sort(function(a,b){return b.score-a.score;});
    if(!hits.length){
      res.innerHTML='<div style="padding:12px;font-size:11px;color:var(--cream-faint)">没找到相关省份或菜品</div>'; return;
    }
    var html='';
    hits.slice(0,12).forEach(function(h){
      html+='<div class="sr-item" data-n="'+esc(h.p.name)+'"><span class="sr-seal">'+esc(h.p.short)+'</span>'+
            '<span class="sr-body"><b>'+esc(h.p.name)+'</b><small>'+esc(h.matched)+'</small></span><span class="sr-arrow">›</span></div>';
    });
    res.innerHTML=html;
    Array.prototype.forEach.call(res.querySelectorAll('.sr-item'),function(el){
      el.addEventListener('click',function(){ selectProvince(el.dataset.n,true); });
    });
  }
  function findMatched(p,q){
    for(var i=0;i<p.dishes.length;i++){
      if(p.dishes[i].name.toLowerCase().indexOf(q)>=0) return p.dishes[i].name;
    }
    for(var j=0;j<p.dishes.length;j++){
      if(p.dishes[j].desc.toLowerCase().indexOf(q)>=0) return p.dishes[j].name;
    }
    return p.tagline;
  }

  // ── 掷签 ────────────────────────────────────────────
  function fortune(){
    var all=[];
    FOOD.provinces.forEach(function(p){ p.dishes.forEach(function(d){ all.push({p:p,d:d}); }); });
    var pick=all[Math.floor(Math.random()*all.length)];
    var box=$('fortuneResult'); box.hidden=false;
    box.innerHTML='<div class="fr-top"><span class="fr-prov">'+esc(pick.p.short)+' · '+esc(pick.p.name)+'</span></div>'+
      '<div class="fr-name">'+esc(pick.d.name)+'</div>'+
      '<div class="fr-desc">'+esc(pick.d.desc)+'</div>'+
      '<span class="fr-cta" id="frGo">在地图上看看 ›</span>';
    $('frGo').addEventListener('click',function(){ selectProvince(pick.p.name,true); });
  }

  // ── 工具 ────────────────────────────────────────────
  function bboxOf(f){
    if(!f||!f.geometry) return null;
    var b=[Infinity,Infinity,-Infinity,-Infinity];
    (function walk(c){
      if(typeof c[0]==='number'){ if(c[0]<b[0])b[0]=c[0]; if(c[1]<b[1])b[1]=c[1]; if(c[0]>b[2])b[2]=c[0]; if(c[1]>b[3])b[3]=c[1]; }
      else for(var i=0;i<c.length;i++) walk(c[i]);
    })(f.geometry.coordinates);
    if(b[0]===Infinity) return null;
    return b;
  }

  // ── 事件绑定 ────────────────────────────────────────
  function bindUI(){
    $('dtClose').addEventListener('click',clearSelection);
    $('overview').addEventListener('click',function(){
      clearSelection();
      map.fitBounds([[73,17],[136,54]],{padding:20,duration:REDUCED?0:800});
    });
    var si=$('searchInput');
    si.addEventListener('input',function(){ doSearch(si.value); });
    si.addEventListener('keydown',function(e){ if(e.key==='Escape'){ si.value=''; doSearch(''); si.blur(); } });
    $('fortuneBtn').addEventListener('click',fortune);

    $('brandFold').addEventListener('click',function(){ $('brand').classList.toggle('folded'); });
    $('panelFold').addEventListener('click',function(){ $('panel').classList.toggle('folded'); });

    $('gear').classList.add('show');
    $('gear').addEventListener('click',function(){ $('settings').hidden=!$('settings').hidden; });
    $('settingsClose').addEventListener('click',function(){ $('settings').hidden=true; });
    Array.prototype.forEach.call($('bmSeg').children,function(b){
      b.addEventListener('click',function(){
        BM=b.dataset.bm;
        Array.prototype.forEach.call($('bmSeg').children,function(x){x.className=(x===b?'on':'');});
        setBasemap(BM);
      });
    });
    $('ckLabel').addEventListener('change',function(){ labelsOn=this.checked; positionLabels(); });
    $('ckBorder').addEventListener('change',function(){
      bordersOn=this.checked;
      if(map&&map.getLayer('food-line')) map.setLayoutProperty('food-line','visibility',bordersOn?'visible':'none');
    });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'){ clearSelection(); $('settings').hidden=true; } });
  }

  function setBasemap(bm){
    if(!map||!map.loaded()) return;
    var sat=map.getLayer('bm-sat-layer'), vec=map.getLayer('bm-vec-layer');
    map.setLayoutProperty('bm-sat-layer','visibility',bm==='sat'?'visible':'none');
    map.setLayoutProperty('bm-vec-layer','visibility',bm==='vec'?'visible':'none');
    var fillColor=bm==='none'?'#1a1410':'rgba(26,20,16,0)';
    map.setPaintProperty('bg','background-color',fillColor);
  }

  bindUI();
  boot();
})();
