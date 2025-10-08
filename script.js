// let age = 70;

// if (age > 18 && age <= 70) {
//     console.log("Eligible to vote");
// } else if (age > 70) {
//     console.log("Too much old to vote")
// } else {
//     console.log("Not Eligible to vote")
// }



// for (let i = 10;i > 0; i --) {
//     console.log(i);
// }

// function func() {
//     console.log(5);
// func()
// }

// var func = () => {
//     console.log(5)
// }
// console.log(func());

// function func(a = 10, b = 10) {
//     console.log(a + b);
// }
// func(5,6)


// alert("Hello");


// var conf = confirm("Hello");
// alert(conf)

// var conf = prompt("What's your name?");
// alert(conf);

// var conf1 = prompt("Give 1st number?");
// var conf2 = prompt("Give 2nd number?");
// alert('${conf1},${conf2}')

// var conf = prompt("What is your name?");
// alert('$ My name is' (conf))

// var conf1 = prompt("Give 1st number?");
// var conf2 = prompt("Give 2nd number?");
// alert(Number(conf1) + conf2)

// var conf1 = prompt("Give 1st number?");
// var conf2 = prompt("Give 2nd number?");
// alert(Number(conf1) + Number(conf2))

// var conf1 = prompt("Give a Expression")

function calculate() {
let username = document.getElementById("expression").value;

if (username.includes("+")) {
    var conf2 = username.split("+");
    console.log(Number(conf2[0])+Number(conf2[1]));
    document.getElementById("kuchbhi").innerText = Number(conf2[0])+Number(conf2[1]);
} else if (username.includes("-")){
    var conf2 = username.split("-");
    console.log(Number(conf2[0])-Number(conf2[1]));
    document.getElementById("kuchbhi").innerText = Number(conf2[0])+Number(conf2[1]);
} else if (username.includes("*")){
    var conf2 = username.split("*");
    console.log(Number(conf2[0])*Number(conf2[1]));
    document.getElementById("kuchbhi").innerText = (Number(conf2[0])+Number(conf2[1]));
} else if (username.includes("/")){
    var conf2 = username.split("/");
    console.log(Number(conf2[0])/Number(conf2[1]));
    document.getElementById("kuchbhi").innerText = Number(conf2[0])+Number(conf2[1]);
}
}