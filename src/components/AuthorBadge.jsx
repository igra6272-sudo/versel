export default function AuthorBadge() {
  return (
    <div style={{display:"inline-flex",alignItems:"center",gap:8,background:"linear-gradient(135deg,#1a0a08,#3d1410)",border:"1px solid rgba(192,57,43,0.4)",borderRadius:20,padding:"6px 16px"}}>
      <div style={{width:28,height:28,borderRadius:"50%",background:"linear-gradient(135deg,#c0392b,#e74c3c)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.75rem",fontWeight:900,color:"#fff",flexShrink:0,boxShadow:"0 2px 8px rgba(192,57,43,0.5)"}}>ЖЭ</div>
      <div>
        <div style={{fontSize:"0.78rem",fontWeight:800,color:"#fff",letterSpacing:"0.01em"}}>Жусупов Элдос</div>
        <div style={{fontSize:"0.64rem",color:"rgba(255,255,255,0.45)",marginTop:1}}>Developer & Designer</div>
      </div>
    </div>
  );
}
