let users=[
    {email:"imane@gmail.com",
     password:"123",
     name:"imane",
     balance:50000,
     transactions:[
          {type:"+",description:"salaire",montant:"9000",date:"1-12-2025"},
          {type:"-",description:"shopping",montant:"500",date:"1-12-2025"},
          {type:"-",description:"restaurant",montant:"100",date:"1-12-2025"}
     ]
    },
    {email:"meryem@gmail.com",
     password:"qwerty",
     name:"meryem",
     balance:70000,
     transactions:[
          {type:"+",description:"salaire",montant:"10000",date:"1-12-2025"},
          {type:"-",description:"restaurant",montant:"300",date:"1-12-2025"}
     ]
    },
    {email:"ali@gmail.com",
     password:"abcd",
     name:"ali",
     balance:10000,
     transactions:[
          {type:"+",description:"salaire",montant:"7000",date:"1-12-2025"},
          {type:"-",description:"transport",montant:"50",date:"1-12-2025"},
          {type:"-",description:"restaurant",montant:"80",date:"1-12-2025"}
     ]
    },
]

function findUser(email, password) {
    let user = users.find(
        (u) => u.email === email && u.password === password
    );
    return user;
}


export{findUser};