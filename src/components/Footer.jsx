import Logo from './Logo';
import AuthorBadge from './AuthorBadge';

export default function Footer() {
  return (
    <footer style={{background:"linear-gradient(135deg,#0f0604,#1a0a08,#2d0d0d)",borderTop:"1px solid rgba(192,57,43,0.25)",padding:"32px 24px 20px",marginTop:40}}>
      <div style={{maxWidth:1060,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:24,marginBottom:28}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
              <Logo size={34}/>
              <span style={{fontWeight:900,fontSize:"1.3rem",background:"linear-gradient(135deg,#fadbd8,#e74c3c)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",letterSpacing:"-0.03em"}}>Versel</span>
            </div>
            <p style={{color:"rgba(255,255,255,0.4)",fontSize:"0.8rem",maxWidth:220,lineHeight:1.7}}>Кыргызстандын эң ишенимдүү онлайн дүкөнү. 2018-жылдан бери.</p>
          </div>
          <div>
            <div style={{color:"rgba(255,255,255,0.6)",fontSize:"0.72rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:10}}>Байланыш</div>
            {[["📞","+996 312 000 000"],["✉️","info@versel.kg"],["📍","Бишкек, Чүй 115"],["⏰","9:00-21:00 күн сайын"]].map(([icon,val])=>(
              <div key={val} style={{display:"flex",alignItems:"center",gap:8,marginBottom:6,color:"rgba(255,255,255,0.5)",fontSize:"0.8rem"}}>
                <span style={{fontSize:"0.9rem"}}>{icon}</span>{val}
              </div>
            ))}
          </div>
          <div>
            <div style={{color:"rgba(255,255,255,0.6)",fontSize:"0.72rem",fontWeight:700,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12}}>Иштеген адам</div>
            <AuthorBadge/>
            <div style={{marginTop:10,display:"flex",gap:8}}>
              {["React","JavaScript","REST API"].map(tag=>(
                <span key={tag} style={{fontSize:"0.62rem",fontWeight:700,color:"rgba(192,57,43,0.9)",background:"rgba(192,57,43,0.12)",border:"1px solid rgba(192,57,43,0.25)",padding:"3px 8px",borderRadius:20}}>{tag}</span>
              ))}
            </div>
          </div>
        </div>
        <div style={{borderTop:"1px solid rgba(255,255,255,0.07)",paddingTop:16,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8}}>
          <div style={{color:"rgba(255,255,255,0.25)",fontSize:"0.75rem"}}>© 2025 Versel. Бардык укуктар корголгон.</div>
          <div style={{display:"flex",alignItems:"center",gap:6,color:"rgba(255,255,255,0.25)",fontSize:"0.75rem"}}>
            <span>Иштеген:</span><span style={{color:"#e74c3c",fontWeight:700}}>Жусупов Элдос</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
