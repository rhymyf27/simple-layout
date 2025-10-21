import style from "./mainbar.module.css";
function Main() {
  const personal =[`faeze rahimi 23 sale`]
  const handlerClick =()=>{
    alert(personal)
  }

  return (
    <div className={style.mymain}>
      <h1 >Introduction</h1>
      <button onClick={handlerClick}>click to see!</button>
    </div>
  )
}

export default Main
