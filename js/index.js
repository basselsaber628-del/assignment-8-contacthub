var overlay = document.getElementById('contactOverlay');
var fullnameinput = document.getElementById('fullname');
var phoneinput = document.getElementById('phone');
var emailinput = document.getElementById('email');
var adressinput = document.getElementById('adress');
var groupinput = document.getElementById('group');
var noteinput = document.getElementById('notes');
var savebtn = document.getElementById("save");
var updatebtn = document.getElementById("update");
var total = document.getElementById('totalCount');
var fav = document.getElementById('favCount');
var emergency = document.getElementById('emergencyCount');
var sideFavorites = document.getElementById('sideFavorites');
var sideEmergency = document.getElementById('sideEmergency');
var favvv = document.getElementById('fav-d')
var emerg = document.getElementById('emerg-d')
var totalNum = 0;
var favNum = 0;
var emergencyNum = 0;
var currentindex;
var cardlist = []

if(localStorage.getItem("cardcontainer")!==null){
  cardlist = JSON.parse(localStorage.getItem("cardcontainer"))
  display()

}

function addContact() {
  overlay.classList.remove('d-none');
  document.body.classList.add('overflow-hidden');

}

function closeContact() {
  overlay.classList.add('d-none');
  document.body.classList.remove('overflow-hidden');

}


function addcard(){
  var card = {

  
  name:fullnameinput.value,
  phone:phoneinput.value,
  email:emailinput.value,
  adress:adressinput.value,
  group:groupinput.value,
  note:noteinput.value,


  }

 cardlist.push(card)
 console.log(cardlist);
 localStorage.setItem("cardcontainer",JSON.stringify(cardlist))
  display()
 clearproduct()

  
}


function clearproduct(){
  fullnameinput.value = ''
  phoneinput.value = ''
  emailinput.value = ''
  adressinput.value = ''
  groupinput.value = ''
  noteinput.value = ''

}


function display(){
  var cartona = ""

  for(var i = 0; i < cardlist.length ; i++ ){

    cartona+=`
    <div class="contact-item">
  <div class="contact-item-top">
    <div class="contact-item-avatar">
      <span>LY</span>
      <i class="fa-solid fa-star contact-item-badge"></i>
    </div>

    <div class="contact-item__info">
      <h3 class="contact-item-name">${cardlist[i].name}</h3>
      <div class="contact-item-phone">
        <span class="icon-box icon-blue"><i class="fa-solid fa-phone"></i></span>
        <span>${cardlist[i].phone}</span>
      </div>
    </div>
  </div>

  <div class="contact-item-row">
    <span class="icon-box icon-purple"><i class="fa-solid fa-envelope"></i></span>
    <span>${cardlist[i].email}</span>
  </div>

  <div class="contact-item-row">
    <span class="icon-box icon-green"><i class="fa-solid fa-location-dot"></i></span>
    <span>${cardlist[i].adress}</span>
  </div>

  <span class="contact-item-group">${cardlist[i].group}</span>

  <div class="contact-item-footer">
    <div class="footer-left">
      <button type="button" class="action-btn call-btn"><i class="fa-solid fa-phone"></i></button>
      <button type="button" class="action-btn mail-btn"><i class="fa-solid fa-envelope"></i></button>
    </div>

    <div class="footer-right">
      <button type="button" class="action-btn fav-btn"><i class="fa-solid fa-star"></i></button>
      <button type="button" class="action-btn hearrrrt"><i class="fa-regular fa-heart"></i></button>
      <button onclick=upadetecard(${i}) type="button" class="action-btn pencil"><i class="fa-solid fa-pencil"></i></button>
      <button onclick ="deletecard(${i})" type="button" class="action-btn trash"><i class="fa-solid  fa-trash"></i></button>
    </div>
  </div>
</div>


    `

  }

  document.getElementById('rowdata').innerHTML=cartona

  document.getElementById('fady').classList.add('d-none')
  document.getElementById('p-fady').classList.add('d-none')
  document.getElementById('pp-fady').classList.add('d-none')

}


function deletecard(index){
  cardlist.splice(index,1)
  localStorage.setItem("cardcontainer", JSON.stringify(cardlist))
  display()

}


function upadetecard(index)
{
  currentindex = index

   fullnameinput.value = cardlist[index].name
  phoneinput.value = cardlist[index].phone
  emailinput.value = cardlist[index].email
  adressinput.value = cardlist[index].adress
  groupinput.value = cardlist[index].group
  noteinput.value = cardlist[index].note
   overlay.classList.remove('d-none');
  document.body.classList.add('overflow-hidden');
  savebtn.classList.add('d-none')
 updatebtn.classList.remove('d-none')


}



function setupdate()
{ 
  var card = {
   name:fullnameinput.value,
  phone:phoneinput.value,
  email:emailinput.value,
  adress:adressinput.value,
  group:groupinput.value,
  note:noteinput.value,

  }
  cardlist.splice(currentindex , 1  , card)
  localStorage.setItem("cardcontainer",JSON.stringify(cardlist))
  display()
 clearproduct()
  savebtn.classList.remove('d-none')
 updatebtn.classList.add('d-none')


}



function favrouite(){

  var box = ""

  for(var i = 0; i < cardlist.length ; i++ ){

    

  

  box += `
  <div class="content-card-favorite">
        <div class="content-info-favorite">
            <div class="avatar-favorite">FH</div>
            <div class="details-favorite">
                <h3>${cardlist[i].name}</h3>
                <p>${cardlist[i].phone}</p>
            </div>
        </div>
        <span  class="call-btn-favorite">
            <i class="fa-solid fa-phone"></i>
        </span>
    </div>
        `
        favvv.classList.add('d-none')
  }

        document.getElementById('fav-card').innerHTML=box

}



function emergency()
{

   var box = ""

  for(var i = 0; i < cardlist.length ; i++ ){

    

  

  box += `
  <div class="content-card-favorite">
        <div class="content-info-favorite">
            <div class="avatar-favorite">FH</div>
            <div class="details-favorite">
                <h3>${cardlist[i].name}</h3>
                <p>${cardlist[i].phone}</p>
            </div>
        </div>
        <span  class="call-btn-favorite">
            <i class="fa-solid fa-phone"></i>
        </span>
    </div>
        `
        favvv.classList.add('d-none')
  }

        document.getElementById('fav-card').innerHTML=box

}