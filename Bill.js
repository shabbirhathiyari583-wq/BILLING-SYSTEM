let product = ["Milk", "Bread", "Eggs"];

alert("---------SHOP IS OPEN NOW----------");
alert("PLEASE GIVE ORDER");

let choice = prompt("Enter Your Choice: \n Enter 1 for Milk, \n Enter 2 for Bread, \n Enter 3 for Eggs");
let bill = 0;

switch (choice) {

    case "1": choice = Number(prompt("Enter Quantity:"));
        if (choice <= 10) {
            bill += (10* choice);
            alert("Your Bill is: " +bill);

        } else {
            bill += (choice * 10) - ((choice * 10) * 0.5);
            alert("Your Bill With Discount is: " +bill);
        }
        break;

    case "2": choice = Number(prompt("Enter Quantity:"));

        if (choice <= 10) {
            bill += (choice * 20);
            alert("Your Bill is: " +bill);
        }

        else {
            bill += (choice * 20) - ((choice * 20) * 0.10);
           alert("Your Bill With Discount is: " +bill);
        }
        break;

    case "3": choice = Number(prompt("Enter Quantity:"));

        if (choice <= 10) {
            bill += (choice * 30);
            alert("Your Bill is: " +bill);
        }

        else {
            bill += (choice * 30) - ((choice * 30) * 0.15); 
            alert("Your Bill With Discount is: " +bill);
        }
        break;

    default: alert("Invalid Choice");
        break;
}