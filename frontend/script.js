const reviewform = document.getElementById('review-form');
const reviewtext = document.getElementById('review-text');
const reviewscore = document.getElementById('review-score');
const reviewlist = document.getElementById('review-list');
const negative = document.getElementById('negative-total');
const scoredisplay = document.getElementById('score-display');
const positive = document.getElementById('positive-total');
const balance = document.getElementById('balance-total');
let reviews = JSON.parse(localStorage.getItem('reviews')) || [];
    localStorage.setItem('reviews',JSON.stringify(reviews));
    reviewlist.innerHTML = ''
    reviews.forEach((review)=>{buildreview(review)});
    UpdateValues();
const q1 = "The important thing is not to stop questioning. Curiosity has its own reason for existing.";
const q2 = "Nothing in life is to be feared, it is only to be understood.";
const q3 = "We are a way for the cosmos to know itself.";
const q4 = "In physics, you don't have to go around making trouble for yourself; nature does it for you.";
const q5 = "A physicist is just an atom's way of looking at itself.";
const q6 = "Look deep into nature, and then you will understand everything better.";
const q7 = "Not only is the Universe stranger than we think, it is stranger than we can think.";
const q8 = "Imagination is more important than knowledge.";
const q9 = "Science is a way of thinking much more than it is a body of knowledge.";
const q10 = "The laws of nature are written in the language of mathematics.";
const quoteslist = [q1,q2,q3,q4,q5,q6,q7,q8,q9,q10];
const randomquote = quoteslist[Math.floor(Math.random() * quoteslist.length)];
document.getElementById('randomquote').textContent = '"' + randomquote + '"'
window.addEventListener('load',function(){
    document.getElementById('preloader').style.display = 'none'
})
document.querySelector('.res').addEventListener('click',function(){
    document.querySelector('.vertical').style.display = 'flex'
})
document.querySelector('#x').addEventListener('click',function(){
    document.querySelector('.vertical').style.display = 'none'
})


let submissions = JSON.parse(localStorage.getItem('subs')) || [];
const form = document.getElementById('subform');
DisplaySubmissions();
form.addEventListener('submit', function(e) {
    e.preventDefault();

const formData = new FormData(form);
    fetch('/upload', {
        method: 'POST',
        body: formData
    })

    .then(response => {
        if (!response.ok) {
            alert('Upload failed');
            
        }

        return response.text();
    })

    .then(message => {
        alert(message);
    })
const sub = {
    fullname : e.target.elements.uname.value,
    Sex : e.target.elements.sex.value,
    Semester : e.target.elements.semester.value,
    Major : e.target.elements.majors.value,
    Email : e.target.elements.email.value,
    UFile : e.target.elements.file.name,
    School : e.target.elements.school.value
}
submissions.push(sub);
localStorage.setItem('subs',JSON.stringify(submissions));
DisplaySubmissions()
});
function DisplaySubmissions(){
     const subcontainers = document.querySelector('.submissions');
     subcontainers.innerHTML = '';
    submissions.forEach(sub => {
       
        const actions = document.createElement('div');
        const deletebtn = document.createElement('button');
        const editbtn = document.createElement('button');
        const infos = document.createElement('div');
        const Name = document.createElement('p');
        const email = document.createElement('p');
        const sex = document.createElement('p');
        const semester = document.createElement('p');
        const filename = document.createElement('p');
        const subcontainer = document.createElement('div');
        const major = document.createElement('p');
        const school = document.createElement('p');
major.innerHTML = `<input name="Major" value="${sub.Major}" readonly>`;
        infos.appendChild(major);
        deletebtn.innerHTML = 'Delete';
        editbtn.innerHTML = 'Edit';
        Name.innerHTML = `<input name="fullname" value="${sub.fullname}" readonly>`;
        email.innerHTML = `<input name="Email" value="${sub.Email}" readonly>`;
        sex.innerHTML = `<input name="Sex" value="${sub.Sex}" readonly>`;
        semester.innerHTML = `<input name="Semester" value="${sub.Semester}" readonly>`;
        filename.innerHTML = `<input name="UFile" value="${sub.UFile}" readonly>`;
        school.innerHTML = `<input name="school" value="${sub.School}" readonly>`
        editbtn.classList.add('edit');
        deletebtn.classList.add('delete')
        infos.appendChild(Name);
         infos.appendChild(email);
          infos.appendChild(sex);
          infos.appendChild(semester);
           infos.appendChild(filename);
           infos.appendChild(school)
        actions.appendChild(editbtn);
        actions.appendChild(deletebtn);
        subcontainer.appendChild(infos);
        subcontainer.appendChild(actions);
        subcontainer.classList.add('subcontainer');
        subcontainers.appendChild(subcontainer);
        deletebtn.addEventListener('click',(e)=>{
            submissions = submissions.filter(t => t != sub);
            localStorage.setItem('subs',JSON.stringify(submissions));
            DisplaySubmissions()
        })
editbtn.addEventListener('click', () => {
    major.querySelector('input').focus();
    Name.querySelector('input').removeAttribute('readonly');
    email.querySelector('input').removeAttribute('readonly');
    sex.querySelector('input').removeAttribute('readonly');
    semester.querySelector('input').removeAttribute('readonly');
    major.querySelector('input').removeAttribute('readonly');
    filename.querySelector('input').removeAttribute('readonly');
    school.querySelector('input').removeAttribute('readonly')

    Name.querySelector('input').addEventListener('blur', (e) => {
        sub.fullname = e.target.value;
        e.target.setAttribute('readonly');
        localStorage.setItem('subs', JSON.stringify(submissions));
    });
        school.querySelector('input').addEventListener('blur', (e) => {
        sub.fullname = e.target.value;
        e.target.setAttribute('readonly');
        localStorage.setItem('subs', JSON.stringify(submissions));
    });

    email.querySelector('input').addEventListener('blur', (e) => {
        sub.Email = e.target.value;
        e.target.setAttribute('readonly', '');
        localStorage.setItem('subs', JSON.stringify(submissions));
    });

    sex.querySelector('input').addEventListener('blur', (e) => {
        sub.Sex = e.target.value;
        e.target.setAttribute('readonly', '');
        localStorage.setItem('subs', JSON.stringify(submissions));
    });

    semester.querySelector('input').addEventListener('blur', (e) => {
        sub.Semester = e.target.value;
        e.target.setAttribute('readonly', '');
        localStorage.setItem('subs', JSON.stringify(submissions));
    });

    major.querySelector('input').addEventListener('blur', (e) => {
        sub.Major = e.target.value;
        e.target.setAttribute('readonly', '');
        localStorage.setItem('subs', JSON.stringify(submissions));
    });

    filename.querySelector('input').addEventListener('blur', (e) => {
        sub.UFile = e.target.value;
        e.target.setAttribute('readonly', '');
        localStorage.setItem('subs', JSON.stringify(submissions));
    });

});

    });
}

const srcbtn = document.getElementById('searchschool');
srcbtn.addEventListener('click',function(){
const city = document.getElementById('city').value;
searchCity(city)
})
function searchCity(city) {
    fetch('/schools?city=' + encodeURIComponent(city))
        .then(res => res.json())
        .then(data => {
            const schoolList = document.getElementById('schoolList');
            schoolList.innerHTML = '<option disabled selected value="">Choose a school</option>';

            data.forEach(school => {
                const option = document.createElement('option');
                option.value = school.name || school.display_name;
                option.textContent = option.value;
                schoolList.appendChild(option);
            });
        });
}
const fnrange = document.getElementById('fnrange');
const income = document.getElementById('income');
const netcostp = document.getElementById('netcost');

const tuition = 60000;

fnrange.addEventListener('input', function () {
  const val = Number(fnrange.value);
  income.textContent = 'Income: ' + val.toLocaleString() + '$';

  let netcost = 0;
  if (val > tuition) {
    netcost = Math.min(tuition, Math.round(val - tuition));
  }

  netcostp.textContent = 'Netcost: '+  netcost.toLocaleString() + '$';
});


reviewform.addEventListener('submit', addreview);
function addreview(e){
    e.preventDefault();
    if (reviewtext.value.trim() === ''){
        alert('The Description is Empty');
        return
    }
    const review = {
        id : generateID(),
        description : reviewtext.value,
        score : +reviewscore.value,
    }
        function generateID(){
        return Math.floor(Math.random() * 1000)
    }
    reviews.push(review);
    localStorage.setItem('reviews',JSON.stringify(reviews));
    reviewlist.innerHTML = '';
    reviews.forEach((review)=>{buildreview(review)});
    UpdateValues();
}
function buildreview(review){
    const sign = review.score<0? '-' : '+';
    const value = Math.abs(review.score)
    const li = document.createElement('li');
    li.classList.add('review-item');
    li.classList.add(review.score<0? 'negative-item' : 'positive-item');
    const textspan = document.createElement('span');
    textspan.textContent = review.description;
    const signspan = document.createElement('span');
    signspan.classList.add('review-note');
    signspan.innerHTML = `${sign} ${value}  <button class="delete-btn" onclick="removeReview(${review.id})" type="button">X</button>`;
    li.appendChild(textspan);
    li.appendChild(signspan);
    reviewlist.appendChild(li);  
}
function UpdateValues() {
  const totalnumber = reviews.map((review) => review.score);

  const positives = totalnumber
    .filter((nb) => nb > 0)
    .reduce((total, nb) => total + nb, 0)
    .toFixed(2);

  const negatives = Math.abs(
    totalnumber
      .filter((nb) => nb < 0)
      .reduce((total, nb) => total + nb, 0)
  ).toFixed(2);

  const balancenb = totalnumber
    .reduce((total, nb) => total + nb, 0)
    .toFixed(2);

  positive.textContent = positives;
  negative.textContent = negatives;
  balance.textContent = balancenb;
}
function removeReview(id){
    reviews = reviews.filter( review => review.id !== id);
    localStorage.setItem('reviews',JSON.stringify(reviews));
    reviewlist.innerHTML = ''
    reviews.forEach((review)=>{buildreview(review)});
    UpdateValues();
}
reviewscore.addEventListener('input',()=>{ scoredisplay.textContent = reviewscore.value;});
document.querySelector('#buttons button:first-child').addEventListener('click',function(){
    document.getElementById('displayfaculty').style.setProperty('background-image', 'url("fp.png")')
})
document.querySelector('#buttons button:nth-child(2)').addEventListener('click',function(){
    document.getElementById('displayfaculty').style.setProperty('background-image', 'url("ap.png")')
})
document.querySelector('#buttons button:nth-child(3)').addEventListener('click',function(){
    document.getElementById('displayfaculty').style.setProperty('background-image', 'url("asp.png")')
})
document.querySelector('#buttons button:nth-child(4)').addEventListener('click',function(){
    document.getElementById('displayfaculty').style.setProperty('background-image', 'url("ip.png")')
})


const searchBtn = document.getElementById('searchBtn');

searchBtn.addEventListener('click', function() {
    const book = document.getElementById('bookname').value.trim();

    fetch(`/library?q=${encodeURIComponent(book)}`)
        .then(response => response.json())
        .then(data => {
            document.getElementById('result').textContent = data.title;

            if (data.imgid) {
                document.getElementById('cover').src =
                    `https://covers.openlibrary.org/b/id/${data.imgid}-M.jpg`;
            } else {
                document.getElementById('cover').src = '';
            }
        })
 
});