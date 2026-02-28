import { useState, useRef } from "react";

/* ══════════════════════════════════════════
   INITIAL DATA
══════════════════════════════════════════ */
const INIT_PROFILE = {
  username: "soy.rauldedominici",
  name: "Raúl Dedominici, Consultor IT",
  bio: "Consultor IT, Infraestructura Crítica\nTecnología predecible y estable para industrias\n📍 CBA🇦🇷\nTransformo con método, inspiro con propósito",
  website: "rauldedominici.com y 2 más",
  avatar: "https://i.pravatar.cc/150?img=52",
  followers: 334,
  following: 34,
};

const INIT_HIGHLIGHTS = [
  { id: 1, name: "Servicios",  cover: "https://picsum.photos/seed/h1/200/200", slides: [] },
  { id: 2, name: "Tips IT",    cover: "https://picsum.photos/seed/h2/200/200", slides: [] },
  { id: 3, name: "Clientes",   cover: "https://picsum.photos/seed/h3/200/200", slides: [] },
  { id: 4, name: "Podcast",    cover: "https://picsum.photos/seed/h4/200/200", slides: [] },
];

const INIT_POSTS = [
  { id:1, type:"reel",     images:["https://picsum.photos/seed/ig1/400/711"], caption:"¡DEJA DE DEPENDER DE TERCEROS! 💡", likes:210,  comments:18 },
  { id:2, type:"carousel", images:["https://picsum.photos/seed/ig2/600/600","https://picsum.photos/seed/ig22/600/600"], caption:"LA RAM SUBE: ¡NO COMPRES POR URGENCIA! 💵", likes:184, comments:12 },
  { id:3, type:"reel",     images:["https://picsum.photos/seed/ig3/400/711"], caption:"¡NO DIGAS ESTO EN TU EMPRESA! ⚠️", likes:320, comments:27 },
  { id:4, type:"reel",     images:["https://picsum.photos/seed/ig4/400/711"], caption:"TU PROVEEDOR NO ES TU MARIDO 💍", likes:198, comments:15 },
  { id:5, type:"carousel", images:["https://picsum.photos/seed/ig5/600/600","https://picsum.photos/seed/ig55/600/600","https://picsum.photos/seed/ig555/600/600"], caption:"TENER BACKUP NO ES ESTAR PROTEGIDO 🔒", likes:275, comments:33 },
  { id:6, type:"reel",     images:["https://picsum.photos/seed/ig6/400/711"], caption:"COSAS QUE TU PROVEEDOR NO TE EXPLICA", likes:412, comments:41 },
  { id:7, type:"reel",     images:["https://picsum.photos/seed/ig7/400/711"], caption:"¿IT ES UN GASTO O UNA INVERSIÓN? 💰", likes:356, comments:29 },
  { id:8, type:"carousel", images:["https://picsum.photos/seed/ig8/600/600","https://picsum.photos/seed/ig88/600/600"], caption:"NO ME PAGAN POR ARREGLAR COMPUTADORAS 🖥️", likes:290, comments:22 },
  { id:9, type:"reel",     images:["https://picsum.photos/seed/ig9/400/711"], caption:"#8 Final zaga - El proveedor ETERNO", likes:445, comments:38 },
];

const fmtNum = n => n >= 1000 ? (n/1000).toFixed(n>=10000?0:1)+"k" : String(n);

/* ══════════════════════════════════════════
   SVG ICONS
══════════════════════════════════════════ */
const GridSVG = ({active}) => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill={active?"#000":"none"} stroke={active?"#000":"#8e8e8e"} strokeWidth="1.5">
    <rect x="1" y="1" width="8" height="8" rx="1"/><rect x="13" y="1" width="8" height="8" rx="1"/>
    <rect x="1" y="13" width="8" height="8" rx="1"/><rect x="13" y="13" width="8" height="8" rx="1"/>
  </svg>
);
const ReelSVG = ({active}) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={active?"#000":"none"} stroke={active?"#000":"#8e8e8e"} strokeWidth="1.8">
    <rect x="2" y="2" width="20" height="20" rx="4"/><circle cx="12" cy="12" r="3"/>
    <line x1="2" y1="7" x2="22" y2="7"/><line x1="2" y1="17" x2="22" y2="17"/>
    <line x1="7" y1="2" x2="7" y2="7"/><line x1="17" y1="2" x2="17" y2="7"/>
  </svg>
);
const TagSVG = ({active}) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active?"#000":"#8e8e8e"} strokeWidth="1.8">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
    <line x1="7" y1="7" x2="7.01" y2="7" strokeWidth="2.5"/>
  </svg>
);

/* ══════════════════════════════════════════
   OVERLAY WRAPPER
══════════════════════════════════════════ */
function Overlay({onBgClick, children, z=300}) {
  return (
    <div onClick={e=>e.target===e.currentTarget&&onBgClick()}
      style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.78)",zIndex:z,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════
   MODAL: EDIT PROFILE
══════════════════════════════════════════ */
function EditProfileModal({profile, onSave, onClose}) {
  const [f,setF] = useState({...profile});
  const avRef = useRef();
  return (
    <Overlay onBgClick={onClose}>
      <div style={{background:"#fff",borderRadius:14,width:"100%",maxWidth:430,maxHeight:"90vh",display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 16px",borderBottom:"1px solid #dbdbdb",flexShrink:0}}>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:14}}>Cancelar</button>
          <span style={{fontWeight:700,fontSize:15}}>Editar perfil</span>
          <button onClick={()=>{onSave(f);onClose();}} style={{background:"none",border:"none",cursor:"pointer",fontSize:14,fontWeight:700,color:"#0095f6"}}>Listo</button>
        </div>
        <div style={{overflowY:"auto",padding:24,display:"flex",flexDirection:"column",gap:18}}>
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10}}>
            <div onClick={()=>avRef.current.click()} style={{width:80,height:80,borderRadius:"50%",overflow:"hidden",cursor:"pointer",border:"1px solid #dbdbdb"}}>
              <img src={f.avatar} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            </div>
            <button onClick={()=>avRef.current.click()} style={{background:"none",border:"none",cursor:"pointer",color:"#0095f6",fontWeight:700,fontSize:13}}>Cambiar foto de perfil</button>
            <input ref={avRef} type="file" accept="image/*" style={{display:"none"}} onChange={e=>{const file=e.target.files[0];if(file)setF(p=>({...p,avatar:URL.createObjectURL(file)}));}}/>
          </div>
          {[["name","Nombre","Nombre visible"],["username","Usuario","@usuario"],["website","Sitio web","ejemplo.com"]].map(([k,l,ph])=>(
            <div key={k} style={{display:"flex",flexDirection:"column",gap:4}}>
              <label style={{fontSize:12,fontWeight:600,color:"#737373"}}>{l}</label>
              <input value={f[k]||""} placeholder={ph} onChange={e=>setF(p=>({...p,[k]:e.target.value}))}
                style={{border:"1px solid #dbdbdb",borderRadius:6,padding:"9px 11px",fontSize:14,outline:"none",fontFamily:"inherit"}}/>
            </div>
          ))}
          <div style={{display:"flex",flexDirection:"column",gap:4}}>
            <label style={{fontSize:12,fontWeight:600,color:"#737373"}}>Biografía</label>
            <textarea value={f.bio||""} rows={5} onChange={e=>setF(p=>({...p,bio:e.target.value}))} placeholder="Describí tu cuenta..."
              style={{border:"1px solid #dbdbdb",borderRadius:6,padding:"9px 11px",fontSize:14,outline:"none",resize:"none",fontFamily:"inherit",lineHeight:1.6}}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[["followers","Seguidores"],["following","Seguidos"]].map(([k,l])=>(
              <div key={k} style={{display:"flex",flexDirection:"column",gap:4}}>
                <label style={{fontSize:12,fontWeight:600,color:"#737373"}}>{l}</label>
                <input type="number" value={f[k]||""} onChange={e=>setF(p=>({...p,[k]:+e.target.value}))}
                  style={{border:"1px solid #dbdbdb",borderRadius:6,padding:"9px 11px",fontSize:14,outline:"none"}}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Overlay>
  );
}

/* ══════════════════════════════════════════
   MODAL: EDIT HIGHLIGHT
══════════════════════════════════════════ */
function EditHighlightModal({highlight, isNew, onSave, onDelete, onClose}) {
  const [name,setName]   = useState(highlight?.name||"");
  const [cover,setCover] = useState(highlight?.cover||null);
  const [slides,setSlides] = useState(highlight?.slides||[]);
  const coverRef  = useRef();
  const slidesRef = useRef();

  return (
    <Overlay onBgClick={onClose} z={400}>
      <div style={{background:"#fff",borderRadius:14,width:"100%",maxWidth:420,maxHeight:"90vh",display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 16px",borderBottom:"1px solid #dbdbdb",flexShrink:0}}>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:14}}>Cancelar</button>
          <span style={{fontWeight:700,fontSize:15}}>{isNew?"Nueva historia destacada":"Editar destacada"}</span>
          <button onClick={()=>{onSave({name,cover,slides});onClose();}} style={{background:"none",border:"none",cursor:"pointer",fontSize:14,fontWeight:700,color:"#0095f6"}}>
            {isNew?"Crear":"Listo"}
          </button>
        </div>
        <div style={{overflowY:"auto",padding:24,display:"flex",flexDirection:"column",gap:20}}>
          {/* Cover */}
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:10}}>
            <div onClick={()=>coverRef.current.click()}
              style={{width:80,height:80,borderRadius:"50%",overflow:"hidden",cursor:"pointer",background:"#efefef",border:"2px dashed #dbdbdb",display:"flex",alignItems:"center",justifyContent:"center"}}>
              {cover
                ? <img src={cover} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                : <span style={{fontSize:28}}>📸</span>}
            </div>
            <button onClick={()=>coverRef.current.click()} style={{background:"none",border:"none",cursor:"pointer",color:"#0095f6",fontWeight:700,fontSize:13}}>
              {cover?"Cambiar portada":"Subir foto de portada"}
            </button>
            <input ref={coverRef} type="file" accept="image/*" style={{display:"none"}} onChange={e=>{const f=e.target.files[0];if(f)setCover(URL.createObjectURL(f));}}/>
          </div>
          {/* Name */}
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            <label style={{fontSize:12,fontWeight:600,color:"#737373"}}>Nombre de la historia destacada</label>
            <input value={name} onChange={e=>setName(e.target.value)} maxLength={15} placeholder="Ej: Servicios, Tips, Clientes..."
              style={{border:"1px solid #dbdbdb",borderRadius:8,padding:"10px 12px",fontSize:14,outline:"none",fontFamily:"inherit"}}/>
            <span style={{fontSize:11,color:"#8e8e8e",alignSelf:"flex-end"}}>{name.length}/15</span>
          </div>
          {/* Slides */}
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <label style={{fontSize:12,fontWeight:600,color:"#737373"}}>Imágenes de la historia ({slides.length})</label>
              <button onClick={()=>slidesRef.current.click()}
                style={{background:"#0095f6",color:"#fff",border:"none",borderRadius:6,padding:"5px 12px",fontSize:12,fontWeight:700,cursor:"pointer"}}>+ Agregar</button>
            </div>
            <input ref={slidesRef} type="file" accept="image/*" multiple style={{display:"none"}}
              onChange={e=>{
                const urls = Array.from(e.target.files).map(f=>URL.createObjectURL(f));
                setSlides(s=>[...s,...urls.map(url=>({url}))]);
              }}/>
            {slides.length>0 && (
              <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:4,flexWrap:"wrap"}}>
                {slides.map((s,i)=>(
                  <div key={i} style={{position:"relative",flexShrink:0}}>
                    <img src={s.url} alt="" style={{width:64,height:64,objectFit:"cover",borderRadius:8,border:"1px solid #dbdbdb"}}/>
                    <button onClick={()=>setSlides(ss=>ss.filter((_,j)=>j!==i))}
                      style={{position:"absolute",top:-6,right:-6,background:"#ed4956",border:"none",borderRadius:"50%",width:18,height:18,cursor:"pointer",color:"#fff",fontSize:12,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
                  </div>
                ))}
              </div>
            )}
          </div>
          {!isNew && (
            <button onClick={()=>{onDelete();onClose();}}
              style={{background:"none",border:"1.5px solid #ed4956",borderRadius:8,padding:10,color:"#ed4956",fontWeight:700,fontSize:13,cursor:"pointer"}}>
              Eliminar historia destacada
            </button>
          )}
        </div>
      </div>
    </Overlay>
  );
}

/* ══════════════════════════════════════════
   MODAL: UPLOAD POST
══════════════════════════════════════════ */
function UploadModal({onAdd, onClose}) {
  const [step,setStep]         = useState("type");
  const [postType,setPostType] = useState(null);
  const [images,setImages]     = useState([]);
  const [caption,setCaption]   = useState("");
  const [prev,setPrev]         = useState(0);
  const [ratio,setRatio]       = useState("1/1");
  const fileRef = useRef();

  const detectRatio = (url) => new Promise(res => {
    const img = new Image();
    img.onload = () => {
      const r = img.naturalWidth / img.naturalHeight;
      if (r < 0.88) res("4/5");       // portrait → 4:5
      else if (r > 1.1) res("16/9"); // landscape → no común pero por si acaso
      else res("1/1");                // cuadrado
    };
    img.src = url;
  });

  const loadFiles = async e => {
    const urls = Array.from(e.target.files).map(f=>URL.createObjectURL(f));
    const finalUrls = postType==="reel"?[urls[0]]:urls;
    setImages(finalUrls);
    if(postType !== "reel") {
      const detected = await detectRatio(finalUrls[0]);
      setRatio(detected);
    }
    setStep("details");
  };

  return (
    <Overlay onBgClick={onClose}>
      <div style={{background:"#fff",borderRadius:14,width:"100%",maxWidth:520,maxHeight:"90vh",overflow:"hidden",display:"flex",flexDirection:"column"}}>
        {/* Header */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 16px",borderBottom:"1px solid #dbdbdb",flexShrink:0}}>
          <button onClick={()=>step==="type"?onClose():setStep(step==="details"?"upload":"type")}
            style={{background:"none",border:"none",cursor:"pointer",fontSize:14}}>
            {step==="type"?"Cancelar":"← Atrás"}
          </button>
          <span style={{fontWeight:700,fontSize:15}}>
            {step==="type"?"Nuevo post":step==="upload"?"Subir imagen":"Detalles del post"}
          </span>
          {step==="details"
            ? <button onClick={()=>{onAdd({type:postType,images,caption,ratio});onClose();}}
                style={{background:"none",border:"none",cursor:"pointer",fontSize:14,fontWeight:700,color:"#0095f6"}}>Compartir</button>
            : <span style={{width:60}}/>}
        </div>

        {/* Type */}
        {step==="type" && (
          <div style={{padding:28}}>
            <p style={{textAlign:"center",color:"#737373",fontSize:13,marginBottom:24}}>¿Qué tipo de contenido querés agregar?</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
              {[
                {id:"post",     emoji:"📷",label:"Post",    sub:"Imagen única"},
                {id:"carousel", emoji:"🎠",label:"Carrusel", sub:"Varias imágenes"},
                {id:"reel",     emoji:"🎬",label:"Reel",     sub:"Portada 9:16"},
              ].map(t=>(
                <button key={t.id} onClick={()=>{setPostType(t.id);setStep("upload");}}
                  style={{background:"none",border:"1.5px solid #dbdbdb",borderRadius:12,padding:"20px 8px",cursor:"pointer",textAlign:"center"}}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor="#0095f6";e.currentTarget.style.background="#f0f8ff";}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="#dbdbdb";e.currentTarget.style.background="transparent";}}>
                  <div style={{fontSize:30,marginBottom:8}}>{t.emoji}</div>
                  <div style={{fontWeight:700,fontSize:13,marginBottom:3}}>{t.label}</div>
                  <div style={{fontSize:11,color:"#737373"}}>{t.sub}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Upload */}
        {step==="upload" && (
          <div style={{padding:28,textAlign:"center"}}>
            <div onClick={()=>fileRef.current.click()}
              onDragOver={e=>e.preventDefault()}
              onDrop={e=>{e.preventDefault();const urls=Array.from(e.dataTransfer.files).map(f=>URL.createObjectURL(f));setImages(postType==="reel"?[urls[0]]:urls);setStep("details");}}
              style={{border:"2px dashed #dbdbdb",borderRadius:16,padding:"50px 24px",cursor:"pointer"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="#0095f6";e.currentTarget.style.background="#f8faff";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="#dbdbdb";e.currentTarget.style.background="transparent";}}>
              <div style={{fontSize:56,marginBottom:14}}>{postType==="reel"?"🎬":postType==="carousel"?"🎠":"📷"}</div>
              <p style={{fontWeight:700,fontSize:16,margin:"0 0 6px",color:"#262626"}}>
                {postType==="carousel"?"Arrastrá tus imágenes aquí":"Arrastrá tu imagen aquí"}
              </p>
              <p style={{fontSize:12,color:"#8e8e8e",margin:"0 0 22px"}}>
                {postType==="reel"?"Imagen de portada en formato vertical (9:16)":postType==="carousel"?"Podés subir hasta 10 imágenes":"JPG, PNG, WebP"}
              </p>
              <button style={{background:"#0095f6",color:"#fff",border:"none",borderRadius:8,padding:"10px 24px",fontSize:13,fontWeight:700,cursor:"pointer"}}>
                Seleccionar archivo
              </button>
            </div>
            <input ref={fileRef} type="file" accept="image/*" multiple={postType==="carousel"} style={{display:"none"}} onChange={loadFiles}/>
          </div>
        )}

        {/* Details */}
        {step==="details" && images.length>0 && (
          <div style={{display:"flex",flex:1,overflow:"hidden"}}>
            <div style={{width:240,flexShrink:0,background:"#000",position:"relative",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <img src={images[prev]} alt="" style={{width:"100%",aspectRatio:postType==="reel"?"9/16":ratio,objectFit:"cover",display:"block",maxHeight:"70vh"}}/>
              {postType==="reel" && (
                <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none"}}>
                  <svg width="52" height="52" viewBox="0 0 24 24" fill="rgba(255,255,255,0.8)" style={{filter:"drop-shadow(0 2px 10px rgba(0,0,0,0.6))"}}>
                    <polygon points="5 3 19 12 5 21 5 3"/>
                  </svg>
                </div>
              )}
              {images.length>1 && <>
                {prev>0 && <button onClick={()=>setPrev(p=>p-1)} style={{position:"absolute",left:6,top:"50%",transform:"translateY(-50%)",background:"rgba(0,0,0,0.5)",border:"none",borderRadius:"50%",width:28,height:28,cursor:"pointer",color:"#fff",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center"}}>‹</button>}
                {prev<images.length-1 && <button onClick={()=>setPrev(p=>p+1)} style={{position:"absolute",right:6,top:"50%",transform:"translateY(-50%)",background:"rgba(0,0,0,0.5)",border:"none",borderRadius:"50%",width:28,height:28,cursor:"pointer",color:"#fff",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center"}}>›</button>}
                <div style={{position:"absolute",top:8,right:8,background:"rgba(0,0,0,0.6)",color:"#fff",fontSize:11,fontWeight:700,borderRadius:10,padding:"2px 8px"}}>{prev+1}/{images.length}</div>
                <div style={{position:"absolute",bottom:10,left:0,right:0,display:"flex",justifyContent:"center",gap:4}}>
                  {images.map((_,i)=><div key={i} style={{width:5,height:5,borderRadius:"50%",background:i===prev?"#0095f6":"rgba(255,255,255,0.7)"}}/>)}
                </div>
              </>}
            </div>
            <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
              <div style={{flex:1,overflowY:"auto",padding:16}}>
                <textarea value={caption} onChange={e=>setCaption(e.target.value)}
                  placeholder="Escribí el pie de foto / descripción..."
                  style={{width:"100%",minHeight:140,border:"none",outline:"none",resize:"none",fontSize:14,fontFamily:"inherit",lineHeight:1.6,boxSizing:"border-box"}}/>
              </div>
              <div style={{borderTop:"1px solid #efefef",padding:"10px 16px"}}>
                <div style={{fontSize:11,color:"#8e8e8e"}}>{postType==="carousel"?`🎠 Carrusel · ${images.length} imágenes`:postType==="reel"?"▶️ Reel · portada vertical":"🖼️ Post · imagen única"}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Overlay>
  );
}

/* ══════════════════════════════════════════
   MODAL: POST DETAIL
══════════════════════════════════════════ */
function PostDetailModal({post, profile, onDelete, onEditCaption, onClose}) {
  const [slide,setSlide]       = useState(0);
  const [liked,setLiked]       = useState(false);
  const [editing,setEditing]   = useState(false);
  const [caption,setCaption]   = useState(post.caption);
  const total = post.images.length;

  return (
    <Overlay onBgClick={onClose} z={400}>
      <div style={{background:"#fff",borderRadius:8,display:"flex",maxWidth:860,width:"100%",maxHeight:"90vh",overflow:"hidden"}}>
        {/* Image */}
        <div style={{background:"#000",position:"relative",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,width:Math.min(460,window.innerWidth*0.55)}}>
          <img src={post.images[slide]} alt="" style={{width:"100%",objectFit:"contain",display:"block",maxHeight:"90vh",aspectRatio:post.type==="reel"?"9/16":(post.ratio||"1/1")}}/>
          {post.type==="reel" && (
            <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none"}}>
              <svg width="56" height="56" viewBox="0 0 24 24" fill="rgba(255,255,255,0.75)" style={{filter:"drop-shadow(0 2px 12px rgba(0,0,0,0.5))"}}>
                <polygon points="5 3 19 12 5 21 5 3"/>
              </svg>
            </div>
          )}
          {total>1 && <>
            {slide>0 && <button onClick={()=>setSlide(s=>s-1)} style={{position:"absolute",left:10,top:"50%",transform:"translateY(-50%)",background:"rgba(0,0,0,0.55)",border:"none",borderRadius:"50%",width:32,height:32,cursor:"pointer",color:"#fff",fontSize:20,display:"flex",alignItems:"center",justifyContent:"center"}}>‹</button>}
            {slide<total-1 && <button onClick={()=>setSlide(s=>s+1)} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"rgba(0,0,0,0.55)",border:"none",borderRadius:"50%",width:32,height:32,cursor:"pointer",color:"#fff",fontSize:20,display:"flex",alignItems:"center",justifyContent:"center"}}>›</button>}
            <div style={{position:"absolute",top:12,right:12,background:"rgba(0,0,0,0.6)",color:"#fff",fontSize:12,fontWeight:700,borderRadius:10,padding:"3px 10px"}}>{slide+1}/{total}</div>
            <div style={{position:"absolute",bottom:12,left:0,right:0,display:"flex",justifyContent:"center",gap:5}}>
              {post.images.map((_,i)=><div key={i} style={{width:6,height:6,borderRadius:"50%",background:i===slide?"#0095f6":"rgba(255,255,255,0.7)"}}/>)}
            </div>
          </>}
        </div>
        {/* Sidebar */}
        <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:260}}>
          <div style={{display:"flex",alignItems:"center",padding:"12px 14px",borderBottom:"1px solid #efefef",gap:10}}>
            <img src={profile.avatar} alt="" style={{width:32,height:32,borderRadius:"50%",objectFit:"cover"}}/>
            <span style={{flex:1,fontWeight:700,fontSize:13}}>{profile.username}</span>
            <button onClick={()=>{onDelete(post.id);onClose();}} style={{background:"none",border:"none",cursor:"pointer",color:"#ed4956",fontSize:12,fontWeight:700,display:"flex",alignItems:"center",gap:3}}>
              🗑 Eliminar
            </button>
            <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:"#8e8e8e",padding:"0 4px",lineHeight:1}}>×</button>
          </div>
          <div style={{flex:1,overflowY:"auto",padding:14}}>
            <div style={{display:"flex",gap:10,alignItems:"flex-start",marginBottom:16}}>
              <img src={profile.avatar} alt="" style={{width:28,height:28,borderRadius:"50%",objectFit:"cover",flexShrink:0,marginTop:2}}/>
              <div style={{flex:1}}>
                <span style={{fontWeight:700,fontSize:13}}>{profile.username} </span>
                {editing
                  ? <div style={{marginTop:6}}>
                      <textarea value={caption} onChange={e=>setCaption(e.target.value)} rows={5}
                        style={{width:"100%",border:"1px solid #dbdbdb",borderRadius:6,padding:8,fontSize:13,fontFamily:"inherit",lineHeight:1.5,outline:"none",resize:"none",boxSizing:"border-box"}}/>
                      <div style={{display:"flex",gap:8,marginTop:8}}>
                        <button onClick={()=>{onEditCaption(post.id,caption);setEditing(false);}}
                          style={{background:"#0095f6",color:"#fff",border:"none",borderRadius:6,padding:"6px 14px",fontSize:12,fontWeight:700,cursor:"pointer"}}>Guardar</button>
                        <button onClick={()=>{setCaption(post.caption);setEditing(false);}}
                          style={{background:"#efefef",border:"none",borderRadius:6,padding:"6px 14px",fontSize:12,fontWeight:700,cursor:"pointer"}}>Cancelar</button>
                      </div>
                    </div>
                  : <span style={{fontSize:13,color:"#262626",lineHeight:1.5}}>{caption||<em style={{color:"#8e8e8e"}}>Sin descripción</em>}</span>
                }
                {!editing && (
                  <button onClick={()=>setEditing(true)}
                    style={{display:"block",marginTop:8,background:"none",border:"none",cursor:"pointer",color:"#0095f6",fontSize:12,fontWeight:600,padding:0}}>✏️ Editar descripción</button>
                )}
              </div>
            </div>
            <div style={{paddingTop:10,borderTop:"1px solid #efefef",fontSize:12,color:"#737373"}}>
              <div style={{marginBottom:3}}>{post.type==="carousel"?`🎠 Carrusel · ${post.images.length} imágenes`:post.type==="reel"?"▶️ Reel":"🖼️ Post"}</div>
              <div>{fmtNum(post.likes||0)} Me gusta · {fmtNum(post.comments||0)} comentarios</div>
            </div>
          </div>
          <div style={{borderTop:"1px solid #efefef",padding:"10px 14px"}}>
            <div style={{display:"flex",gap:14,marginBottom:8}}>
              <button onClick={()=>setLiked(l=>!l)} style={{background:"none",border:"none",cursor:"pointer",padding:2,transition:"transform 0.15s",transform:liked?"scale(1.25)":"scale(1)"}}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill={liked?"#ed4956":"none"} stroke={liked?"#ed4956":"#262626"} strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
              <button style={{background:"none",border:"none",cursor:"pointer",padding:2}}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
              </button>
            </div>
            <div style={{fontSize:13,fontWeight:700,color:"#262626"}}>{fmtNum((post.likes||0)+(liked?1:0))} Me gusta</div>
          </div>
        </div>
      </div>
    </Overlay>
  );
}

/* ══════════════════════════════════════════
   MODAL: HIGHLIGHT VIEWER
══════════════════════════════════════════ */
function HighlightViewer({highlight, onClose}) {
  const [idx,setIdx] = useState(0);
  const slides = highlight.slides||[];

  if(slides.length===0) return (
    <Overlay onBgClick={onClose} z={500}>
      <div style={{background:"#1a1a1a",borderRadius:16,padding:40,textAlign:"center",color:"#fff",maxWidth:300,width:"100%"}}>
        <div style={{fontSize:48,marginBottom:12}}>📭</div>
        <p style={{fontWeight:700,fontSize:16,marginBottom:6}}>{highlight.name}</p>
        <p style={{fontSize:13,color:"#aaa",marginBottom:20}}>Esta historia destacada no tiene contenido todavía.<br/>Editala para agregar imágenes.</p>
        <button onClick={onClose} style={{background:"#fff",color:"#000",border:"none",borderRadius:8,padding:"8px 20px",fontWeight:700,cursor:"pointer"}}>Cerrar</button>
      </div>
    </Overlay>
  );

  return (
    <Overlay onBgClick={onClose} z={500}>
      <div style={{position:"relative",width:Math.min(340,window.innerWidth-32),borderRadius:16,overflow:"hidden",background:"#000"}}>
        <div style={{position:"absolute",top:10,left:10,right:10,display:"flex",gap:4,zIndex:10}}>
          {slides.map((_,i)=>(
            <div key={i} style={{flex:1,height:2.5,borderRadius:2,background:i<=idx?"rgba(255,255,255,0.9)":"rgba(255,255,255,0.4)"}}/>
          ))}
        </div>
        <div style={{position:"absolute",top:22,left:12,right:12,display:"flex",alignItems:"center",gap:8,zIndex:10}}>
          <img src={highlight.cover||""} alt="" style={{width:32,height:32,borderRadius:"50%",objectFit:"cover",border:"1.5px solid rgba(255,255,255,0.6)"}} onError={e=>e.target.style.display="none"}/>
          <span style={{color:"#fff",fontWeight:700,fontSize:13,textShadow:"0 1px 4px rgba(0,0,0,0.8)"}}>{highlight.name}</span>
          <button onClick={onClose} style={{marginLeft:"auto",background:"none",border:"none",cursor:"pointer",color:"#fff",fontSize:24,lineHeight:1}}>×</button>
        </div>
        <img src={slides[idx].url} alt="" style={{width:"100%",aspectRatio:"9/16",objectFit:"cover",display:"block"}}/>
        <div onClick={()=>idx>0&&setIdx(i=>i-1)} style={{position:"absolute",left:0,top:0,bottom:0,width:"35%",cursor:idx>0?"pointer":"default"}}/>
        <div onClick={()=>idx<slides.length-1?setIdx(i=>i+1):onClose()} style={{position:"absolute",right:0,top:0,bottom:0,width:"65%",cursor:"pointer"}}/>
      </div>
    </Overlay>
  );
}

/* ══════════════════════════════════════════
   MAIN
══════════════════════════════════════════ */
export default function InstagramProfile() {
  const [profile,setProfile]         = useState(INIT_PROFILE);
  const [posts,setPosts]             = useState(INIT_POSTS);
  const [highlights,setHighlights]   = useState(INIT_HIGHLIGHTS);
  const [activeTab,setActiveTab]     = useState("grid");
  const [showUpload,setShowUpload]   = useState(false);
  const [showEditPro,setShowEditPro] = useState(false);
  const [selPost,setSelPost]         = useState(null);
  const [editHL,setEditHL]           = useState(null);  // {highlight, isNew}
  const [viewHL,setViewHL]           = useState(null);

  const addPost = ({type,images,caption,ratio}) =>
    setPosts(ps=>[{id:Date.now(),type,images,caption,ratio:ratio||"1/1",likes:0,comments:0},...ps]);
  const delPost = id => setPosts(ps=>ps.filter(p=>p.id!==id));
  const editCaption = (id,cap) => setPosts(ps=>ps.map(p=>p.id===id?{...p,caption:cap}:p));

  const saveHL = (id,data) => setHighlights(hs=>hs.map(h=>h.id===id?{...h,...data}:h));
  const createHL = data => setHighlights(hs=>[...hs,{id:Date.now(),...data}]);
  const delHL = id => setHighlights(hs=>hs.filter(h=>h.id!==id));

  const gridPosts = activeTab==="reels" ? posts.filter(p=>p.type==="reel") : posts;

  return (
    <div style={{fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,sans-serif",background:"#fff",maxWidth:470,margin:"0 auto",minHeight:"100vh"}}>

      {/* Top Nav */}
      <div style={{display:"flex",alignItems:"center",padding:"10px 16px",gap:8,background:"#fff",borderBottom:"1px solid #dbdbdb",position:"sticky",top:0,zIndex:100}}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.2" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
        <span style={{flex:1,fontWeight:700,fontSize:17,letterSpacing:-0.3}}>{profile.username}</span>
        <button onClick={()=>setShowUpload(true)} style={{background:"none",border:"none",cursor:"pointer",padding:4}}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="3"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
        </button>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </div>

      {/* Profile Header */}
      <div style={{padding:"16px 16px 0"}}>
        <div style={{display:"flex",alignItems:"center",gap:20,marginBottom:14}}>
          <div style={{flexShrink:0,width:86,height:86,borderRadius:"50%",padding:2,background:"linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)"}}>
            <div style={{width:"100%",height:"100%",borderRadius:"50%",overflow:"hidden",border:"3px solid #fff"}}>
              <img src={profile.avatar} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
            </div>
          </div>
          <div style={{flex:1,display:"flex",justifyContent:"space-around",textAlign:"center"}}>
            {[{val:posts.length,label:"publicaciones"},{val:fmtNum(profile.followers),label:"seguidores"},{val:fmtNum(profile.following),label:"seguidos"}].map(s=>(
              <div key={s.label} style={{cursor:"pointer"}}>
                <div style={{fontSize:17,fontWeight:700,color:"#262626",lineHeight:1.3}}>{s.val}</div>
                <div style={{fontSize:12,color:"#262626"}}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bio */}
        <div style={{marginBottom:12}}>
          <div style={{fontSize:14,fontWeight:700,color:"#262626",marginBottom:2}}>{profile.name}</div>
          <div style={{fontSize:14,color:"#262626",lineHeight:1.5,whiteSpace:"pre-line"}}>{profile.bio}</div>
          {profile.website && (
            <div style={{display:"flex",alignItems:"center",gap:5,marginTop:4}}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00376b" strokeWidth="2.5"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
              <span style={{fontSize:14,color:"#00376b",fontWeight:600}}>{profile.website}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div style={{display:"flex",gap:6,marginBottom:14}}>
          <button onClick={()=>setShowEditPro(true)} style={{flex:1,background:"#efefef",border:"none",borderRadius:8,padding:"7px 0",fontWeight:600,fontSize:14,cursor:"pointer",color:"#262626"}}>Editar perfil</button>
          <button style={{flex:1,background:"#efefef",border:"none",borderRadius:8,padding:"7px 0",fontWeight:600,fontSize:14,cursor:"pointer",color:"#262626"}}>Compartir perfil</button>
          <button style={{background:"#efefef",border:"none",borderRadius:8,padding:"7px 10px",fontWeight:600,fontSize:14,cursor:"pointer",color:"#262626"}}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#262626" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
          </button>
        </div>
      </div>

      {/* Highlights */}
      <div style={{overflowX:"auto",display:"flex",gap:16,padding:"4px 16px 16px",scrollbarWidth:"none"}}>
        {highlights.map(h=>(
          <div key={h.id} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6,flexShrink:0}}>
            <div style={{position:"relative"}}>
              <div onClick={()=>h.slides?.length>0?setViewHL(h):setEditHL({highlight:h,isNew:false})}
                style={{width:62,height:62,borderRadius:"50%",overflow:"hidden",border:"1px solid #dbdbdb",cursor:"pointer",background:"#efefef"}}>
                {h.cover
                  ? <img src={h.cover} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                  : <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>📷</div>}
              </div>
              <button onClick={e=>{e.stopPropagation();setEditHL({highlight:h,isNew:false});}}
                style={{position:"absolute",bottom:-2,right:-2,background:"#fff",border:"1px solid #dbdbdb",borderRadius:"50%",width:20,height:20,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,padding:0}}>✏️</button>
            </div>
            <span style={{fontSize:11,color:"#262626",maxWidth:66,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",textAlign:"center"}}>{h.name}</span>
          </div>
        ))}
        {/* Add new */}
        <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6,flexShrink:0,cursor:"pointer"}}
          onClick={()=>setEditHL({highlight:{name:"",cover:null,slides:[]},isNew:true})}>
          <div style={{width:62,height:62,borderRadius:"50%",border:"1.5px dashed #dbdbdb",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,color:"#8e8e8e"}}>+</div>
          <span style={{fontSize:11,color:"#8e8e8e"}}>Nueva</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",borderTop:"1px solid #dbdbdb"}}>
        {[{id:"grid",icon:<GridSVG active={activeTab==="grid"}/>},{id:"reels",icon:<ReelSVG active={activeTab==="reels"}/>},{id:"tagged",icon:<TagSVG active={activeTab==="tagged"}/>}].map(t=>(
          <button key={t.id} onClick={()=>setActiveTab(t.id)}
            style={{flex:1,background:"none",border:"none",cursor:"pointer",padding:"12px 0",display:"flex",alignItems:"center",justifyContent:"center",borderBottom:activeTab===t.id?"1.5px solid #262626":"1.5px solid transparent",marginBottom:"-1px"}}>
            {t.icon}
          </button>
        ))}
      </div>

      {/* Grid */}
      {activeTab==="tagged" ? (
        <div style={{textAlign:"center",padding:"60px 20px",color:"#8e8e8e"}}>
          <div style={{width:62,height:62,borderRadius:"50%",border:"2px solid #8e8e8e",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
            <TagSVG active={false}/>
          </div>
          <p style={{fontWeight:700,fontSize:18,color:"#262626",marginBottom:6}}>Fotos y videos de ti</p>
          <p style={{fontSize:14}}>Cuando te etiqueten en fotos y videos, aparecerán aquí.</p>
        </div>
      ) : gridPosts.length===0 ? (
        <div style={{textAlign:"center",padding:"60px 20px",color:"#8e8e8e"}}>
          <div style={{width:62,height:62,borderRadius:"50%",border:"2px solid #8e8e8e",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#8e8e8e" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          </div>
          <p style={{fontWeight:700,fontSize:18,color:"#262626",marginBottom:6}}>Sin publicaciones</p>
          <p style={{fontSize:14,marginBottom:20}}>Cuando subas fotos y videos, aparecerán aquí.</p>
          <button onClick={()=>setShowUpload(true)} style={{background:"#0095f6",color:"#fff",border:"none",borderRadius:8,padding:"10px 24px",fontSize:14,fontWeight:700,cursor:"pointer"}}>Subir primer post</button>
        </div>
      ) : (
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:2}}>
          {gridPosts.map(post=>(
            <div key={post.id} onClick={()=>setSelPost(post)}
              style={{position:"relative",aspectRatio:"1/1",overflow:"hidden",cursor:"pointer",background:"#000"}}>
              <img src={post.images[0]} alt="" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
              {/* Reel badge */}
              {post.type==="reel" && (
                <div style={{position:"absolute",top:7,right:7}}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{filter:"drop-shadow(0 1px 3px rgba(0,0,0,0.8))"}}>
                    <rect x="2" y="2" width="20" height="20" rx="4"/><circle cx="12" cy="12" r="3"/>
                    <line x1="2" y1="7" x2="22" y2="7"/><line x1="2" y1="17" x2="22" y2="17"/>
                    <line x1="7" y1="2" x2="7" y2="7"/><line x1="17" y1="2" x2="17" y2="7"/>
                  </svg>
                </div>
              )}
              {/* Carousel badge */}
              {post.type==="carousel" && (
                <div style={{position:"absolute",top:7,right:7}}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" style={{filter:"drop-shadow(0 1px 3px rgba(0,0,0,0.8))"}}>
                    <rect x="2" y="7" width="14" height="14" rx="2"/><path d="M16 5h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      {showUpload   && <UploadModal onAdd={addPost} onClose={()=>setShowUpload(false)}/>}
      {showEditPro  && <EditProfileModal profile={profile} onSave={setProfile} onClose={()=>setShowEditPro(false)}/>}
      {selPost      && <PostDetailModal post={selPost} profile={profile} onDelete={id=>{delPost(id);setSelPost(null);}} onEditCaption={editCaption} onClose={()=>setSelPost(null)}/>}
      {editHL       && <EditHighlightModal highlight={editHL.highlight} isNew={editHL.isNew}
                          onSave={data=>editHL.isNew?createHL(data):saveHL(editHL.highlight.id,data)}
                          onDelete={()=>delHL(editHL.highlight.id)}
                          onClose={()=>setEditHL(null)}/>}
      {viewHL       && <HighlightViewer highlight={viewHL} onClose={()=>setViewHL(null)}/>}
    </div>
  );
}