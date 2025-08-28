var korimColor='green';
var korimAge=78;
var korimLocation='dhaka';
var korimEmail='reqrwq@gmail.com';
var korimStatus='single';


var korim={ 
    color:'black',
    age:78,
    location:'dhaka',
    email:'reqrwq@gmail.com',
    status:'single',
    nextobj: {
        color: 'blue',
        age: 30,
        location: 'chittagong',
       
        status: 'married'
    }
};
delete korim.nextobj.status;

console.log(korim);


// undefined
var x;
console.log(x);


var person='rohim'
var newPerson=person;


console.log(person);