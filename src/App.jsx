function App() {

  const name="이경규";
  const age = 23;
  const mj = "컴소";

  return(
    <div className="card" style={{
      border : "10px solid gray",
      backgroundColor : "orange",
      width : "50%",
      }}>
    <h1 style={{fontSize : "70px"}}>프로필</h1>
    <h2 style={{color : "green", fontSize : "50px"}}>{name}</h2>
    <p>나이 : {age}</p>
    <p>전공 : {mj}</p>
    <h2 style={{color : "blue", fontSize : "50px"}}>좋아하는것</h2>
    <li>힙합</li>
    <li>농구</li>
    <li>게임</li>
    </div>
  )

}
export default App