const inputSlider = document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");

const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numbersCheck = document.querySelector("#numbers");
const symbolsCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateButton");
const allCheckBox = document.querySelectorAll("input[type=checkbox]");
const symbols = '~`!@#$%^&*()_-+={[}]|:;"<,>.?/';

// Default Case
let password = "";
let passwordLength = 15;
let checkCount = 0; 
handleSlider();
// set strength circle color to grey


// set passwordLength
// handleSlider() ka work sirf itna hain, passwordLength ko ye UI pr reflect krwata hain.
 function handleSlider() {
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;
    // or bhi kuch karna chahiye

 }

 function setIndicator(color) {
    indicator.style.backgroundColor = color;
    // shadow - HW
 }

function getRndInteger(min, max) {
    // Math.random() => Math.random() krne se no. 0 aur 1 ke beech main aayega 0 inclusive hota hain aur 1 exclusive hota hain 
 
    // Math.random()*(max - min) => ab no. 0 aur (max - min) ke beech main aayega

    // Math.floor => sirf integer hi dega....(round off) ke liye hota hain

    return Math.floor(Math.random() * (max - min)) + min; // min se max ke beech main ek random integer nikal liye
}

// getRndInteger() => reuse this function again
function generateRandomNumber() {
    return getRndInteger(0,9);
}

function generateLowerCase() {
  // a = ASCII value = 97
  // z = ASCII value = 123
 // ek No. ko "char" main kaise convert karte hain? => name of method => (String.fromCharCode ASCII value se lower main convert krna)
return String.fromCharCode(getRndInteger(97, 123));
}

// A = ASCII value = 65
// Z = ASCII value = 91
function generateUpperCase() {
  return String.fromCharCode(getRndInteger(65,91));
}

// .charAt => ye function btata hain ki us index pr kon sa character pdda hain wo .charAt wala function btata hain.
function generateSymbol() {
   const randNum = getRndInteger(0, symbols.length);
   return symbols.charAt(randNum);
}

function calcStrength() {
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSym = false;
    if(uppercaseCheck.checked) hasUpper = true;
    if(lowercaseCheck.checked) hasLower = true;
    if(numbersCheck.checked) hasNum = true;
    if(symbolsCheck.checked) hasSym = true;

    if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
      setIndicator("#0f0");
    } else if (
        (hasLower || hasUpper) && 
        (hasNum || hasSym) &&
        passwordLength >= 6
    ) {
        setIndicator("#ff0");
    } else {
        setIndicator("#f00");
    }
}

// .navigator.clipboard.writeText() => iss method ka use karke, main clipboard pe upar koi bhi chiz copy kar sakte hain.
// yeh method "Promise" return karta hain. ye copied wala text tabhi dekhaegae jb ye ressolve ho chuka hoga. "await" keyword se pata lagega ki ye ho chuka hain.uske baad copied wala text show kr dege.

// await tabhi work karta hain jb hm "async" ke andar usko likhte hain.

// kis kis property ke duara hm invisible kar sakte hain? =>   scale : 0, ya toh display : none, ya z-index ko change kar dege.....

async function copyContent() {
   // navigator.clipboard.writeText() iss method ke duara hm clipboard pr copy kar sakte hain.
   try {
    await navigator.clipboard.writeText(passwordDisplay.value);
    copyMsg.innerText = "copied";
   } catch (e) {
      copyMsg.innerText = "Failed";
   }
   // to make copy wala span visible
   copyMsg.classList.add("active");

   setTimeout(() => {
    copyMsg.classList.remove("active");
   }, 2000);

}

// shuffle karne ke liye ek method hoti hain => Fisher Yates Method

function shufflePassword(array) {
    //Fisher Yates Method
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
    }
    let str = "";
    array.forEach((el) => (str += el));
    return str;
}

function handleCheckBoxChange() {
     checkCount = 0;
     allCheckBox.forEach( (checkbox) => {
        if(checkbox.checked)
         checkCount++; //kisi bhi checkbox pe tick kiye,mujhe nahi pata kispe tick hua hain ya kispe untick hua hain, maine ek new sa process chala diya jo shuru se count krta huaa aa raha hain kitne checked hain ya unchecked hain.
     });
     
     //special condition
     if(passwordLength < checkCount) {
     passwordLength = checkCount;
     handleSlider();
    }
}

// change => it means jb bhi checkbox tick ho ya untick howo change mana jaega. jb bhi ye change ho toh ek function call ho raha "handleCheckBoxChange"
allCheckBox.forEach ( (checkbox) => {
    checkbox.addEventListener('change', handleCheckBoxChange);
})

// e.target => basically slider wale element ko darsata hain.

// slider ko forward ya backward karne se slider ke andar wala value change ho rahi hogi, us value ko passwordLength main copy karna chahte hain, e.target.value yha se jo value nikal ke ayegi wo copy kar dege passwordLength main.

// ab passwordLength main new wali value aa gayi jo ki slider ke current status ko darsati hain.....
inputSlider.addEventListener
('input', (e) => {
    passwordLength = e.target.value;
    handleSlider();
})

copyBtn.addEventListener('click', () => {
    if(passwordDisplay.value) // ye agar non-empty hain tbhi copy kar sakte hain
    copyContent();
})

generateBtn.addEventListener('click', () => {
    // none of the checkbox are selected
    if(checkCount <= 0) return;

    if(passwordLength < checkCount) {
        passwordLength = checkCount;
        handleSlider();
    }

    // let's start the journey to find new password
    console.log("Starting the Journey");

    //remove old password
    password = "";

    // let's put the stuff mentioned by checkboxes

    // if(uppercaseCheck.checked) {
    //     password += generateUpperCase();
    // }

    // if(lowercaseCheck.checked) {
    //     password += generateLowerCase();
    // }

    // if(numbersCheck.checked) {
    //     password += generateRandomNumber();
    // }

    // if(symbolsCheck.checked) {
    //     password += generateSymbol();
    // }

     let funcArray = [];
    // jo jo checkbox checked hain, unko funcArray ke andar daal diye.  
     if(uppercaseCheck.checked)
        funcArray.push(generateUpperCase);
     if(lowercaseCheck.checked)
        funcArray.push(generateLowerCase);
     if(numbersCheck.checked)
        funcArray.push(generateRandomNumber);
     if(symbolsCheck.checked)
        funcArray.push(generateSymbol);

     // compulsory addition  =>  // jo checkbox ticked hain unko compulsory add(atlease 1 char) toh krna hi krna hain.....
     for (let i = 0; i < funcArray.length; i++) {
        password += funcArray[i]();
     }
     console.log("Compulsory addition done");
     
     //remaining addition
     for (let i = 0; i < passwordLength-funcArray.length; i++) {
        let randIndex = getRndInteger(0, funcArray.length);
        console.log("randIndex" + randIndex);
        password += funcArray[randIndex]();
     }
     console.log("Remaining addition done");
     //shuffle the password
     password = shufflePassword(Array.from(password));
     console.log("shuffling done");
     // show in UI
     passwordDisplay.value = password;
     console.log("UI addition done");
     // calculate strength
     calcStrength();
      
});




 