const bodyRegions = [
  {id:'ensemble', label:'Corps entier', topics:['Fièvre'], point:null, effect:'sun', color:'#b85a37', detail:'Les fiches rapportent des usages liés à la fièvre.'},
  {id:'inflammation', label:'Réaction inflammatoire', topics:['Inflammation'], point:null, effect:'sparkle', color:'#a25d4f', detail:'Retrouvez des usages traditionnels et des études sur certains marqueurs de l’inflammation.'},
  {id:'gonflement', label:'Zone variable', topics:['Gonflement'], point:null, effect:'sparkle', color:'#a25d4f', detail:'Les fiches présentent des observations dans des modèles expérimentaux de gonflement.'},
  {id:'stress', label:'Bien-être général', topics:['Stress'], point:null, effect:'wind', color:'#6478ad', detail:'Un essai chez l’adulte a étudié le stress ressenti avec un extrait standardisé de Tolsi.'},
  {id:'sommeil', label:'Repos', topics:['Sommeil'], point:null, effect:'moon', color:'#6566a4', detail:'Un essai sur le Tolsi a évalué des symptômes d’insomnie déclarés et des mesures du sommeil.'},
  {id:'muscles', label:'Bras et muscles', mapLabel:'Bras', short:'Muscles', topics:['Douleurs musculaires'], point:[.105,.470,.017], rail:['right',61], screen:[58.8,42.9], effect:'body', color:'#616bb4', detail:'Ces fiches documentent des pratiques rapportées pour les douleurs musculaires.'},
  {id:'tete', label:'Nez et gorge', topics:['Rhume'], point:[0,.583,.108], rail:['right',17], screen:[50,32.9], effect:'drop', color:'#477fbc', detail:'Retrouvez les usages populaires liés au rhume.'},
  {id:'thorax', label:'Poitrine', topics:['Toux'], point:[.001,.468,.073], rail:['right',39], screen:[50.1,43.0], effect:'wind', color:'#397959', detail:'Explorez les usages rapportés dans les fiches à propos de la toux.'},
  {id:'abdomen', label:'Abdomen', topics:['Digestion','Ballonnements','Diarrhée'], point:[-.006,.390,.070], rail:['left',52], screen:[49.5,49.7], effect:'leaf', color:'#9365a5', detail:'Retrouvez les usages digestifs rapportés et les pistes étudiées chez l’animal.'},
  {id:'bassin', label:'Bas-ventre', short:'Règles', topics:['Douleurs de règles'], point:[.053,.352,.088], rail:['right',83], screen:[54.6,52.9], effect:'body', color:'#a15b7c', detail:'La fiche de la fleur jaune rapporte son emploi traditionnel pour les règles douloureuses.'},
  {id:'articulations', label:'Genoux et articulations', mapLabel:'Genoux', topics:['Articulations'], point:[-.033,.191,.076], rail:['left',74], screen:[47.2,66.8], effect:'body', color:'#487668', detail:'Ces fiches rapportent des usages liés aux douleurs articulaires.'},
  {id:'peau', label:'Peau et irritations', mapLabel:'Irritations', topics:['Peau','Démangeaisons'], point:[-.145,.466,.018], rail:['left',30], screen:[37.9,43.3], effect:'drop', color:'#996154', detail:'Découvrez les usages cutanés rapportés dans les traditions réunionnaises.'}
];

function loadMascotMap(url) {
  return new Promise((resolve,reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = url;
  });
}

async function decodeMascotGeometry() {
  const base64 = atob(mascotAsset.geometry);
  const compressed = new Uint8Array(base64.length);
  for (let i=0; i<base64.length; i++) compressed[i] = base64.charCodeAt(i);
  const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream(mascotAsset.encoding));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  if (mascotAsset.layout !== 'planar') return bytes;
  const header = new DataView(bytes.buffer);
  const vertexCount = header.getUint32(0,true);
  const indexCount = header.getUint32(4,true);
  const indexOffset = 8+vertexCount*14;
  if (indexOffset+indexCount*4 !== bytes.length) throw new Error('Invalid model data');
  const geometry = new Uint8Array(bytes.length);
  geometry.set(bytes.subarray(0,8));
  for (let channel=0; channel<14; channel++) {
    let value = 0;
    for (let i=0; i<vertexCount; i++) {
      value = (value+bytes[8+channel*vertexCount+i])&255;
      geometry[8+i*14+channel] = value;
    }
  }
  for (let channel=0; channel<4; channel++) {
    for (let i=0; i<indexCount; i++) geometry[indexOffset+i*4+channel] = bytes[indexOffset+channel*indexCount+i];
  }
  return geometry;
}

async function createMascotSurface(canvas) {
  const gl = canvas.getContext('webgl',{alpha:true,antialias:true,depth:true,premultipliedAlpha:false});
  if (!gl || !gl.getExtension('OES_element_index_uint') || typeof DecompressionStream === 'undefined') return;
  const derivatives = Boolean(gl.getExtension('OES_standard_derivatives'));
  const fullPrecision = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT)?.precision > 0;
  const precision = fullPrecision ? 'highp' : 'mediump';
  const anisotropic = gl.getExtension('EXT_texture_filter_anisotropic');
  const textureURLs = [mascotAsset.colorMap,mascotAsset.materialMap];
  if (derivatives) textureURLs.push(mascotAsset.normalMap);
  const [images,geometry] = await Promise.all([Promise.all(textureURLs.map(loadMascotMap)),decodeMascotGeometry()]);
  const header = new DataView(geometry.buffer);
  const indexOffset = 8 + header.getUint32(0,true)*14;
  const indexCount = header.getUint32(4,true);

  const vertexSource = `
    attribute vec3 aPosition, aNormal;
    attribute vec2 aUV;
    uniform vec2 uTurn, uScale;
    varying ${precision} vec3 vNormal, vPosition;
    varying ${precision} vec2 vUV;

    vec3 rotate(vec3 p) {
      return vec3(p.x*uTurn.x+p.z*uTurn.y,p.y,p.z*uTurn.x-p.x*uTurn.y);
    }

    void main() {
      vec3 p = rotate(aPosition*1.77-vec3(0.,.704,0.));
      float w = 1. - p.z*.25;
      gl_Position = vec4(uScale.x*p.x,uScale.y*p.y+.020*w,-p.z*.90,w);
      vNormal = rotate(aNormal);
      vPosition = p;
      vUV = aUV;
    }`;
  const normalMap = derivatives ? `
    vec3 dpdx = dFdx(vPosition), dpdy = dFdy(vPosition);
    vec2 duvdx = dFdx(vUV), duvdy = dFdy(vUV);
    vec3 tangent = cross(dpdy, normal)*duvdx.x + cross(normal, dpdx)*duvdy.x;
    vec3 bitangent = cross(dpdy, normal)*duvdx.y + cross(normal, dpdx)*duvdy.y;
    float magnitude = max(dot(tangent,tangent),dot(bitangent,bitangent));
    if (magnitude > .000000001) {
      vec3 relief = texture2D(uNormal,vUV).rgb*2.-1.;
      relief.xy *= .30;
      normal = normalize(mat3(tangent*inversesqrt(magnitude),bitangent*inversesqrt(magnitude),normal)*relief);
    }` : '';
  const fragmentSource = `${derivatives ? '#extension GL_OES_standard_derivatives : enable\n' : ''}
    precision ${precision} float;
    uniform sampler2D uColor, uMaterial, uNormal;
    varying ${precision} vec3 vNormal, vPosition;
    varying ${precision} vec2 vUV;

    void main() {
      vec3 normal = normalize(vNormal);
      ${normalMap}
      vec3 color = texture2D(uColor,vUV).rgb;
      float roughness = texture2D(uMaterial,vUV).g;
      vec3 key = normalize(vec3(-.45,.65,.66));
      float light = dot(normal,key)*.5+.5;
      float glow = pow(max(0.,dot(normal,normalize(key+vec3(0.,0.,1.)))),mix(42.,10.,roughness));
      color = color*(.86+.20*light)+vec3(.050,.044,.034)*glow*(1.-.65*roughness);
      gl_FragColor = vec4(color,1.);
    }`;
  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader,gl.COMPILE_STATUS)) return shader;
    const error = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(error);
  }

  const vertex = compile(gl.VERTEX_SHADER,vertexSource);
  const fragment = compile(gl.FRAGMENT_SHADER,fragmentSource);
  const program = gl.createProgram();
  gl.attachShader(program,vertex);
  gl.attachShader(program,fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) {
    const error = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(error);
  }
  gl.useProgram(program);
  const vertices = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,vertices);
  gl.bufferData(gl.ARRAY_BUFFER,geometry.subarray(8,indexOffset),gl.STATIC_DRAW);
  for (const [name,count,type,offset] of [
    ['aPosition',3,gl.SHORT,0],['aNormal',3,gl.BYTE,6],['aUV',2,gl.UNSIGNED_SHORT,10]
  ]) {
    const attribute = gl.getAttribLocation(program,name);
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute,count,type,true,14,offset);
  }
  const indices = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indices);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,geometry.subarray(indexOffset),gl.STATIC_DRAW);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  const textures = images.map((image,index) => {
    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0+index);
    gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    const isPowerOfTwo = size => size > 0 && (size & (size-1)) === 0;
    const mipmaps = isPowerOfTwo(image.naturalWidth) && isPowerOfTwo(image.naturalHeight);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mipmaps ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    if (mipmaps) {
      gl.generateMipmap(gl.TEXTURE_2D);
      if (anisotropic) {
        const limit = gl.getParameter(anisotropic.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
        gl.texParameterf(gl.TEXTURE_2D,anisotropic.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,limit));
      }
    }
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(program,['uColor','uMaterial','uNormal'][index]),index);
    return texture;
  });
  const turn = gl.getUniformLocation(program,'uTurn');
  const scale = gl.getUniformLocation(program,'uScale');
  gl.enable(gl.DEPTH_TEST);

  return {
    draw(width,height,size,cos,sin) {
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clearColor(0,0,0,0);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(turn,cos,sin);
      gl.uniform2f(scale,2*size/width,2*size/height);
      gl.drawElements(gl.TRIANGLES,indexCount,gl.UNSIGNED_INT,0);
    },
    dispose() {
      textures.forEach(texture => gl.deleteTexture(texture));
      gl.deleteBuffer(vertices);
      gl.deleteBuffer(indices);
      gl.deleteProgram(program);
    }
  };
}

function atlasConnectorPoints([side,endY],[x,y]) {
  const end = side === 'left' ? 31 : 69;
  const bend = side === 'left' ? Math.min(x,end+7) : Math.max(x,end-7);
  return `${x.toFixed(2)},${y.toFixed(2)} ${bend.toFixed(2)},${endY} ${end},${endY}`;
}

function positionAtlasLabels(figure,pointFor,hovered) {
  for (const region of bodyRegions) {
    if (!region.rail) continue;
    const label = figure.querySelector(`[data-atlas-label="${region.id}"]`);
    const connector = figure.querySelector(`[data-atlas-link="${region.id}"]`);
    const highlight = region.id === figure.dataset.activeRegion || region === hovered;
    label.dataset.preview = String(region === hovered);
    connector.dataset.highlight = String(highlight);
    const point = pointFor(region);
    connector.style.visibility = point ? '' : 'hidden';
    if (!point) continue;
    connector.setAttribute('points',atlasConnectorPoints(region.rail,point));
  }
}

function createBodyAtlas(container) {
  const figure = container.querySelector('.atlas-figure');
  const canvas = figure.querySelector('canvas');
  const status = container.querySelector('.atlas-status');
  const tau = Math.PI*2;
  let surface, observer, drag, frame, hovered;
  const localRegions = bodyRegions.filter(region => region.point);
  let disposed = false;
  let yaw = 0;

  function setAngle(angle) {
    yaw = (angle%tau+tau)%tau;
    schedule();
  }
  function schedule() {
    if (surface && frame === undefined) {
      frame = requestAnimationFrame(() => {frame = undefined; draw();});
    }
  }
  function draw() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return;
    const density = Math.min(Math.max(window.devicePixelRatio || 1,2),3);
    const pixelWidth = Math.round(width*density), pixelHeight = Math.round(height*density);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    const cos = Math.cos(yaw), sin = Math.sin(yaw);
    const scale = Math.min(width,height)*.47;
    surface.draw(width,height,scale,cos,sin);
    refreshLabel();
  }

  function regionPoint(region) {
    if (!region.point) return;
    if (!surface) return region.screen;
    const cos = Math.cos(yaw), sin = Math.sin(yaw);
    if (cos <= .45) return;
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height) return region.screen;
    const scale = Math.min(width,height)*.47;
    const [x,y,z] = region.point;
    const worldX = x*1.77, worldY = y*1.77-.704, worldZ = z*1.77;
    const depth = worldZ*cos-worldX*sin;
    const zoom = 4/(4-depth);
    return [
      50+(worldX*cos+worldZ*sin)*scale*zoom/width*100,
      49.0-worldY*scale*zoom/height*100
    ];
  }

  function refreshLabel() {
    positionAtlasLabels(figure,regionPoint,hovered);
  }

  function previewRegion(event) {
    const bounds = figure.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = (event.clientX-bounds.left)*100/bounds.width;
    const y = (event.clientY-bounds.top)*100/bounds.height;
    let candidate;
    let nearest = 10;
    for (const region of localRegions) {
      const point = regionPoint(region);
      if (!point) continue;
      const distance = Math.hypot(x-point[0],y-point[1]);
      if (distance < nearest) {
        candidate = region;
        nearest = distance;
      }
    }
    if (candidate === hovered) return;
    hovered = candidate;
    refreshLabel();
  }

  figure.addEventListener('keydown',event => {
    if (!surface || event.target !== figure) return;
    const direction = {ArrowLeft:-1,ArrowRight:1}[event.key];
    if (!direction && event.key !== 'Home') return;
    event.preventDefault();
    hovered = undefined;
    setAngle(direction ? yaw+direction*Math.PI/8 : 0);
  });
  figure.addEventListener('pointerdown',event => {
    if (!surface || event.button !== 0 || event.target.closest('button') || drag) return;
    hovered = undefined;
    refreshLabel();
    drag = {id:event.pointerId,x:event.clientX,yaw};
    figure.setPointerCapture(event.pointerId);
  });
  figure.addEventListener('pointermove',event => {
    if (!drag) {
      if (event.pointerType === 'mouse') previewRegion(event);
      return;
    }
    if (drag.id !== event.pointerId) return;
    const delta = event.clientX-drag.x;
    if (Math.abs(delta)>5) setAngle(drag.yaw+delta*.024);
  });
  figure.addEventListener('pointerleave',() => {
    if (!hovered) return;
    hovered = undefined;
    refreshLabel();
  });
  figure.addEventListener('lostpointercapture',() => {drag = undefined;});

  function showStill() {
    if (disposed) return;
    figure.classList.remove('model-ready');
    status.textContent = 'Rotation 3D indisponible sur cet appareil. Les zones restent accessibles.';
    hovered = undefined;
    refreshLabel();
  }
  canvas.addEventListener('webglcontextlost',() => {
    surface = undefined;
    observer?.disconnect();
    if (frame !== undefined) cancelAnimationFrame(frame);
    frame = undefined;
    showStill();
  });
  createMascotSurface(canvas).then(model => {
    if (disposed) {model?.dispose();return;}
    if (!model) {showStill();return;}
    surface = model;
    figure.classList.add('model-ready');
    status.textContent = '';
    observer = new ResizeObserver(schedule);
    observer.observe(canvas);
    schedule();
  }).catch(showStill);

  return {
    update() {hovered = undefined; refreshLabel();},
    dispose() {
      disposed = true;
      observer?.disconnect();
      surface?.dispose();
      if (frame !== undefined) cancelAnimationFrame(frame);
    }
  };
}
