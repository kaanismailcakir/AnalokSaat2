import './App.css';

function App() {
  return (
    <div className="App">
        <div id="clock">
        <h2> Dijital Saat</h2>
        <div class="clock-container">
            <div class="clock-items"><p id="hour">07</p></div>
            <div class="clock-items"><p id="minute">34</p></div>
            <div class="clock-items"><p id="second">06</p></div>
         </div>
         <div className='date-t ' >
          <div className='date' ><p id="day"></p></div>
          <div className='date' ><p id="mounth"></p></div>
          <div className='date' ><p id="year"></p></div>
         </div>
    </div>
    </div>
  );
}


function GetTime() {
  let date = new Date();
  let hour = date.getHours();
  let minute = date.getMinutes();
  let second = date.getSeconds();



  let day = date.getDate();
  let mounth = date.getMonth()+1;
  let year = date.getFullYear();


  if (hour<10) {
    document.getElementById("hour").innerText = "0 "+ hour;
  }else{
    document.getElementById("hour").innerText = hour
  }
  if (minute<10) {
    document.getElementById("minute").innerText = "0"+ minute;
  }else{
    document.getElementById("minute").innerText = minute
  }

  if (second<10) {
    document.getElementById("second").innerText = "0"+second;
  }else{
    document.getElementById("second").innerText = second;
  }

   if (day<10) {
     document.getElementById("day").innerText = "0"+ day;
  }else{
     document.getElementById("day").innerText = day
   }

   if (mounth<10) {
     document.getElementById("mounth").innerText = "0"+ mounth;
   }else{
     document.getElementById("mounth").innerText = mounth
   }

   document.getElementById("year").innerText = year;



}
setInterval(function () {
  GetTime()
},1000);
export default App;
