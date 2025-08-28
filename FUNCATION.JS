        function addNumbers(a,b){

            return a+b;
        }

        let results = addNumbers(5,10);
        console.log(results);

        // 1. Normal (Named) Function

// যেটা আমরা সাধারণভাবে নাম দিয়ে লিখি এবং পরে কল করি।


function greet(name){
    return 'hello '+name;
}

console.log(greet("doli"))



// 🔹 2. Anonymous Function (নামহীন ফাংশন)

// যার কোন নাম থাকে না, সাধারণত ভেরিয়েবলে রাখা হয়।

let youth = function(name){
    return 'hello'+ name;
}
console.log(youth('sabikun'))

// 🔹 3. Arrow Function (=>)

// ES6 এ নতুনভাবে এসেছে। ছোট করে ফাংশন লেখার জন্য ব্যবহার হয়।


let web = (name) => {
  return "Welcome, " + name;
};

console.log(web("Nahar")); 

// 👉 এক লাইনের হলে আরও ছোট করে লেখা যায়:
let web2 = name => "Welcome, " + name;
console.log(web2("Nahar"));

// 🔹 4. Function Expression

// যখন ফাংশনকে ভেরিয়েবলের ভেতর রাখা হয়।
const add = function(a, b) {
  return a + b;
};

console.log(add(10, 5)); 

// 🔹 5. Immediately Invoked Function Expression (IIFE)

// যে ফাংশন সাথে সাথে কল হয়ে যায়।
(function() {
  console.log("I am IIFE Function");
})();

// 🔹 6. Default Parameter Function

// যেখানে প্যারামিটারের ডিফল্ট মান সেট করা থাকে।
function greet(name = "Guest") {
  return "Hello, " + name;
}

console.log(greet());        // Output: Hello, Guest
console.log(greet("Doli")); 