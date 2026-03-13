export default function StockTag({ n, sm }) {
  const sz = sm ? "0.63rem" : "0.78rem";
  const pd = sm ? "2px 7px" : "4px 12px";
  if (n === 0) return <span style={{fontSize:sz,fontWeight:700,color:"#dc2626",background:"#fef2f2",padding:pd,borderRadius:20,whiteSpace:"nowrap"}}>✕ Жок</span>;
  if (n <= 3)  return <span style={{fontSize:sz,fontWeight:700,color:"#d97706",background:"#fffbeb",padding:pd,borderRadius:20,whiteSpace:"nowrap"}}>⚠ {n} калды</span>;
  return              <span style={{fontSize:sz,fontWeight:700,color:"#16a34a",background:"#f0fdf4",padding:pd,borderRadius:20,whiteSpace:"nowrap"}}>✓ {n} бар</span>;
}
