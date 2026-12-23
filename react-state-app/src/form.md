

1. `useState()` – state create karna.
2. Object state – multiple values ek object mein store karna.
3. `onChange` – input mein changes detect karna.
4. `event` – user ne kya type kiya aur kis input mein kiya, ye pata karna.
5. `setFormData()` – state update karna.
6. Spread operator (`...`) – purane object ki values preserve karna.
7. Computed property name (`[event.target.name]`) – dynamically correct property update karna.
8. `onSubmit` – form submit handle karna.
9. `preventDefault()` – page reload hone se rokna.

Sabse pehle ek important baat:

**Hum har input ke liye alag state nahi bana rahe. Hum ek object bana rahe hain jisme multiple input values store hongi.**

## **1. useState se shuruaat**

```
let [formData, setFormData] = useState({
    fullName: "",
    userName: ""
});
```

Isko break karte hain:

| Part          | Meaning                          |
| ------------- | -------------------------------- |
| `formData`    | Current state variable           |
| `setFormData` | State update karne wala function |
| `useState()`  | State create karta hai           |
| `fullName`    | Full name store karega           |
| `userName`    | Username store karega            |

Initially hamara object aisa hai:

```
formData = {
    fullName: "",
    userName: ""
}
```

Maan lo user apna naam `Ali` aur username `ali123` enter karta hai.

Toh final state hogi:

```
formData = {
    fullName: "Ali",
    userName: "ali123"
}
```

Dono values ek hi state object mein hain.

## **2. Ab main function samjho: handleInputChange**

```
let handleInputChange = (event) => {
    setFormData((currData) => {
        return {
            ...currData,
            [event.target.name]: event.target.value
        };
    });
};
```

Yahi tumhare code ka most important part hai.

Pehle samjho function kyu banaya?

```
let handleInputChange = (event) => {
    // logic
}
```

Hum chahte hain ki jab bhi user kisi input mein type kare, ek function automatically run ho.

Isliye `onChange` event use karte hain.

```
onChange={handleInputChange}
```

Ab user Full Name mein kuch type kare ya User Name mein, dono ke liye same function call hoga.

## **3. Event kya hai?**

```
(event) => {
    // logic
}
```

`event` ek object hai jo browser humein deta hai jab koi event hota hai.

For example, user Full Name input mein `Ali` type karta hai.

```
event.target.name
```

Output:

```
"fullName"
```

Aur:

```
event.target.value
```

Output:

```
"Ali"
```

Dono mein difference dekho:

- `name` batata hai ki kaunsa input hai.
- `value` batata hai ki us input mein kya likha hai.

Isi tarah username input mein `ali123` type karne par:

```
event.target.name  // "userName"
event.target.value // "ali123"
```

## **4. Ab setFormData ke andar currData kyu likha?**

```
setFormData((currData) => {
    return {
        // updated object
    };
});
```

Yahan hum `setFormData` ko ek callback function de rahe hain.

`currData` ka matlab hai **previous/current state value**, jiske basis par React next state calculate karega.

Initially:

```
currData = {
    fullName: "",
    userName: ""
}
```

Maan lo user Full Name mein `Ali` type karta hai.

Ab humein `fullName` update karna hai, lekin `userName` ko delete nahi karna.

Isliye next concept aata hai: Spread Operator.

## **5. Spread Operator (...) kyu use kar rahe hain?**

```
return {
    ...currData,
    [event.target.name]: event.target.value
};
```

Spread operator `...` object ki existing properties ko naye object mein copy karta hai.

Example:

```
let currData = {
    fullName: "",
    userName: ""
};
```

Ab:

```
{
    ...currData,
    fullName: "Ali"
}
```

Result:

```
{
    fullName: "Ali",
    userName: ""
}
```

Dekha? Purana `userName` preserve raha aur `fullName` update ho gaya.



Important

&#x20;React mein object state update karte waqt generally naya object return karte hain. Existing state object ko directly mutate nahi karte.



### **Spread operator kab use karna hai?**

Jab tumhe object ya array ki existing values preserve karke usmein kuch update/add karna ho.

Example:

```
let user = {
    name: "Ali",
    age: 22
};

let updatedUser = {
    ...user,
    age: 23
};
```

Result:

```
{
    name: "Ali",
    age: 23
}
```

Lekin agar tumhe completely naya object banana hai aur purani values ki zarurat nahi hai, toh spread ki zarurat nahi.

## **6. Ye&#x20;**`[event.target.name]`**&#x20;kya hai?**

Ye concept hai **Computed Property Name**.

Tumhare code mein:

```
[event.target.name]: event.target.value
```

Square brackets ka matlab hai ki property ka naam dynamically decide hoga.

Example:

Agar user Full Name input mein type karta hai:

```
event.target.name = "fullName";
event.target.value = "Ali";
```

Toh:

```
{
    [event.target.name]: event.target.value
}
```

Actually ban jayega:

```
{
    fullName: "Ali"
}
```

Aur agar user Username input mein type karta hai:

```
event.target.name = "userName";
event.target.value = "ali123";
```

Toh ban jayega:

```
{
    userName: "ali123"
}
```

**Yahi wajah hai ki humne dono inputs mein&#x20;**`name`**&#x20;attribute diya hai.**

```
name="fullName"
```

```
name="userName"
```

Agar `name` nahi doge toh function ko pata nahi chalega ki object ki kaunsi property update karni hai.

## **7. Ab dono inputs ko dekho**

Full Name:

```
<input
    value={formData.fullName}
    onChange={handleInputChange}
    id="fullName"
    name="fullName"
/>
```

Username:

```
<input
    value={formData.userName}
    onChange={handleInputChange}
    id="userName"
    name="userName"
/>
```

Yahan 3 important cheezein hain:

| Attribute  | Kaam                                                     |
| ---------- | -------------------------------------------------------- |
| `value`    | State se input ki value display karta hai                |
| `onChange` | User ke type karne par function call karta hai           |
| `name`     | Batata hai ki object ki kaunsi property update karni hai |

Notice karo: dono inputs same function use kar rahe hain!

Isi ko multiple input handling kehte hain.

## **8. Ab handlesubmit samjho**

```
let handlesubmit = (event) => {
    event.preventDefault();

    setFormData({
        fullName: "",
        userName: ""
    });
};
```

Sabse pehle:

```
<form onSubmit={handlesubmit}>
```

Jab user Submit button click karta hai, form submit hota hai aur `handlesubmit` function run hota hai.

`event.preventDefault()`**&#x20;kya karta hai?**

Normally HTML form submit hone par browser page reload kar sakta hai.

React mein hum nahi chahte ki page automatically reload ho.

Isliye:

```
event.preventDefault();
```

Ye default browser behaviour ko rokta hai.

Uske baad:

```
setFormData({
    fullName: "",
    userName: ""
});
```

Hum state ko empty object values se update kar rahe hain.

Result: Dono input fields clear ho jayengi.

## **9. Tumhara complete data flow**

**User Full Name mein Ali type karta hai**

`onChange={handleInputChange}`

`event.target.name` = fullName

`event.target.value` = Ali

`setFormData()` updates the object

**React re-renders and displays updated value**

## **10. Tumhara main confusion: Methods ke andar variables kyu bana rahe hain?**

Actually hum har jagah same type ka function nahi bana rahe.

| Function            | Kyu banaya?                          | Event chahiye?                            |
| ------------------- | ------------------------------------ | ----------------------------------------- |
| `handleInputChange` | Input changes handle karne ke liye   | Yes                                       |
| `handlesubmit`      | Form submission handle karne ke liye | Yes                                       |
| `setFormData`       | State update karne ke liye           | No, isko event automatically nahi chahiye |

**Event kab use karna hai?**

Jab function ko browser ke kisi event ki information chahiye.

Examples:

- `onClick` → button click ki information.
- `onChange` → input change ki information.
- `onSubmit` → form submission ki information.

Agar function ko event ki information nahi chahiye, toh event parameter dene ki zarurat nahi.

Example:

```
let resetForm = () => {
    setFormData({
        fullName: "",
        userName: ""
    });
};
```

Yahan event ki zarurat nahi hai. Hum simply state reset kar rahe hain.

## **11. Ek aur important question:&#x20;**`setFormData`**&#x20;mein callback kyu use kiya?**

Tumhare paas do ways hain:

**Way 1: Direct value pass karna**

```
setFormData({
    ...formData,
    fullName: event.target.value
});
```

**Way 2: Callback function pass karna**

```
setFormData((currData) => {
    return {
        ...currData,
        [event.target.name]: event.target.value
    };
});
```

Dono valid hain.

Lekin callback wala method useful hota hai jab next state calculate karne ke liye previous state ki zarurat ho.

Example:

```
setCount((currCount) => currCount + 1);
```

Yahan hum previous count ke basis par new count calculate kar rahe hain.

Tumhare form mein bhi previous object ki values preserve karni hain, isliye callback approach achhi hai.

## **12. Tumhare code ka corrected version**

Bas `type=" text"` ko `type="text"` karna hai. Baaki tumhara approach correct hai.

```
import { useState } from "react";

export default function Form() {
    let [formData, setFormData] = useState({
        fullName: "",
        userName: ""
    });

    let handleInputChange = (event) => {
        setFormData((currData) => {
            return {
                ...currData,
                [event.target.name]: event.target.value
            };
        });
    };

    let handlesubmit = (event) => {
        event.preventDefault();

        console.log(formData);

        setFormData({
            fullName: "",
            userName: ""
        });
    };

    return (
        <form onSubmit={handlesubmit}>
            <label htmlFor="fullName">Full Name</label>
            <input
                placeholder="Enter Your Name"
                type="text"
                value={formData.fullName}
                onChange={handleInputChange}
                id="fullName"
                name="fullName"
            />

            <br /><br />

            <label htmlFor="userName">User Name</label>
            <input
                placeholder="Enter User Name"
                type="text"
                value={formData.userName}
                onChange={handleInputChange}
                id="userName"
                name="userName"
            />

            <button type="submit">Submit</button>
        </form>
    );
}
```

