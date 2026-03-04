
const cl = console.log;


let person = {
    fname : 'jhon',
    lname : 'doe',
    age : 20,
    email : 'jhondoe@gmail.com',
    place : 'pune'
}

function persondetails({fname, lname, age, email, place}){
        let result = `Hello There, I A'M ${fname} ${lname} ${age} Yesrs Old I Am From ${place}`
        const para1 = document.getElementById('para1').innerHTML = result
}

persondetails(person)

let student = {
    fname : 'Rahul',
    lname : 'Patil',
    age : 21,
    course : 'BCA',
    college : 'SP College',
    city : 'Pune',
    state : 'Maharashtra',
    marks : 78,
    email : 'rahulpatil@gmail.com',
    phone : 9876543210
}


// Hello, My Name Is Rahul Patil. I Am 21 Years Old. I Am Studying BCA In SP College Pune And I Got 78% Marks.

function studentdetails({ fname,   lname, age, course,  college , city,  state,  marks, email, phone}){
        let result1 = `Hello, My Name Is ${fname} ${lname}. I Am ${age} Years Old.I Am Studying ${course} In 
        ${college} ${city}  And I Got ${marks}% Marks My Email id ${email} And Number ${phone}. `

        const para2 = document.getElementById('para2').innerHTML = result1
}

studentdetails(student)


let employee = {
    fname : 'Amit',
    lname : 'Shinde',
    age : 30,
    designation : 'Software Developer',
    company : 'Infosys',
    experience : 5,
    salary : 75000,
    city : 'Mumbai'
}

// Hello, My Name Is Amit Shinde. I Am 30 Years Old. I Work As A Software Developer In Infosys And I Have 5 Years Experience.

function employeedetails({fname, lname, age, designation, company, experience, salary, city}){
    let result2 = ` Hello, My Name Is ${fname} ${lname}. I Am ${age} Years Old. I Work As A ${designation}
    In ${company} And I have ${experience} Years Experience and currently living in ${city} `

    const para3 = document.getElementById('para3').innerHTML = result2
}

employeedetails(employee)


let car = {
    brand : 'Toyota',
    model : 'Fortuner',
    color : 'Black',
    price : 4500000,
    fuel : 'Diesel',
    mileage : 12,
    seating : 7
}

// This Car Is Toyota Fortuner. Its Color Is Black And It Runs On Diesel. 
// The Car Has 7 Seats And Mileage Of 12 Km Per Liter.



function cardetailes({brand, model, color, price, fuel, mileage, seating}){
        let result3 = `This Car Is ${brand} ${model}. Its Color Is ${color} And It Runs On ${fuel}.
       The Car Has ${seating}  Seats And Mileage Of ${mileage}  Km Per Liter.
`
const para3 = document.getElementById('para3').innerHTML = result3

}

cardetailes(car)



let mobile = {
    brand : 'Apple',
    model : 'iPhone 15',
    color : 'Blue',
    price : 80000,
    storage : '256GB',
    ram : '8GB',
    camera : '48MP'
}

// This Mobile Is Apple iPhone 15. It Has 256GB Storage And 8GB RAM.
//  The Camera Is 48MP And The Price Is 80000 Rupees.

function mobiledetailes({mobile, brand, model, color, price, storage, ram, camera}){
    let result4 = `This Mobile ${brand} ${model}. It Has ${storage} storage And ${ram} Ram. The Camera Is ${camera}
     And The Price Is ${price} `
     const para4 = document.getElementById('para4').innerHTML = result4
}

mobiledetailes(mobile)



let teacher = {
    fname : 'Suresh',
    lname : 'Kulkarni',
    age : 40,
    subject : 'Mathematics',
    school : 'Modern High School',
    experience : 15,
    city : 'Pune'
}


// Hello, My Name Is Suresh Kulkarni. I Am 40 Years Old. 
// I Teach Mathematics In Modern High School And I Have 15 Years Teaching Experience.


function teacherdetailes({fname, lname, age, subject, school, experience, city}){
    let result5 = `Hello, My Name Is ${fname} ${lname}. I Am ${age} Years Old. I Teach ${subject} In ${school}
    And I Have ${experience} Years Teaching experience`
    const para5 = document.getElementById('para5').innerHTML = result5

}

teacherdetailes(teacher)

let laptop = {
    brand : 'Dell',
    model : 'Inspiron 15',
    processor : 'Intel i7',
    ram : '16GB',
    storage : '512GB SSD',
    price : 85000
}
// This Laptop Is Dell Inspiron 15. It Has Intel i7 Processor With 16GB RAM And 512GB SSD.

function laptopdetailes({brand, model, processor, ram, storage, price}){
    let result6 = `This Laptop is ${brand} ${model} . it has intel i7 processor with ${ram} ram and ${storage}`
    const para6 = document.getElementById('para6').innerHTML = result6
}

laptopdetailes(laptop)



let bank = {
    name : 'State Bank of India',
    branch : 'Shivaji Nagar',
    city : 'Pune',
    manager : 'Rajesh Sharma',
    employees : 25
}

// This Is State Bank Of India Shivaji Nagar Branch Located In Pune And Managed By Rajesh Sharma.


function bankdetailes({name, branch, city, manager, employees}){
    let result7 = `this is ${name} ${branch} branch located in ${city} and managed by ${manager}`
    const para7 = document.getElementById('para7').innerHTML = result7

}

bankdetailes(bank)



let hospital = {
    name : 'Ruby Hall Clinic',
    city : 'Pune',
    doctors : 120,
    nurses : 200,
    beds : 500
}


// Ruby Hall Clinic Is A Hospital In Pune With 120 Doctors And 500 Beds.

function hospitaldetailes({name,city, doctors, nurses, beds}){
    let result8 = `${name} is a hospital In ${city} with ${doctors} and ${beds} beds`

    const para8 = document.getElementById('para8').innerHTML = result8
}

hospitaldetailes(hospital)



let movie = {
    name : 'KGF',
    hero : 'Yash',
    director : 'Prashanth Neel',
    language : 'Kannada',
    rating : 8.5
}
// KGF Is A Kannada Movie Directed By Prashanth Neel And Starring Yash.

function moviedetailes({name, hero, director, language, rating}){
    let result9 = `${name} is a ${language} movie directed By ${director} and Starring Yash`
    const para9 = document.getElementById('para9').innerHTML = result9

}

moviedetailes(movie)


let company = {
    name : 'TCS',
    ceo : 'K Krithivasan',
    founded : 1968,
    headquarters : 'Mumbai',
    employees : 600000
}

// TCS Is An IT Company Founded In 1968 And Its Headquarters Is In Mumbai.

function companydetailes({name, ceo, founded, headquarters, employee}){
    let result10 = `${name} is an it company founded In ${founded} And Its headquarters Is In ${headquarters}`
    const para10 = document.getElementById('para10').innerHTML = result10

}

companydetailes(company)
